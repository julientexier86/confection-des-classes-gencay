const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { promisify } = require('util');
const rateLimit = require('express-rate-limit');

const pbkdf2Async = promisify(crypto.pbkdf2);

function writeFileAtomic(filePath, content) {
  const tmpPath = `${filePath}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmpPath, content, 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function escapeHtmlServer(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

// Lecture du fichier .env (sans dépendance). Une variable déjà définie par l'hébergeur garde la priorité.
(function loadDotEnv() {
  const file = path.join(__dirname, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    let value = m[2];
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    if (process.env[m[1]] === undefined) {
      process.env[m[1]] = value;
      process.env.__FROM_DOTENV = `${process.env.__FROM_DOTENV || ''},${m[1]}`;
    }
  }
})();

const app = express();
// Derrière Passenger / Apache (O2Switch), seule l'adresse du proxy local est digne de confiance pour X-Forwarded-For.
app.set('trust proxy', process.env.TRUST_PROXY || 'loopback');

const PORT = process.env.PORT || 'passenger';
const ALLOWED_LEVELS = new Set(['6e', '5e', '4e', '3e']);
const BEHAVIOUR_ROLE = 'vie-scolaire';
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : __dirname;
const SESSIONS_DIR = path.join(DATA_DIR, 'sessions');
const BACKUPS_DIR = path.join(SESSIONS_DIR, 'backups');
const LOGS_DIR = path.join(DATA_DIR, 'logs');
const SESSION_TTL_MS = Number(process.env.SESSION_TTL_HOURS || 8) * 60 * 60 * 1000;
const LOCK_TTL_MS = 10 * 60 * 1000;
const HISTORY_LIMIT = 50;
const COMMENTS_LIMIT = 100;
const SERVER_VERSIONS_LIMIT = 30;
const AUTO_SERVER_VERSION_MIN_INTERVAL_MS = 5 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_FAILURES = 8;
const BACKUP_KEEP_LIMIT = 20;
const LOG_KEEP_DAYS = 30;

for (const dir of [SESSIONS_DIR, BACKUPS_DIR, LOGS_DIR]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

cleanOldLogs();

let ENC_KEY_HEX = process.env.SESSION_ENCRYPTION_KEY || null;
if (ENC_KEY_HEX && !/^[0-9a-fA-F]{64}$/.test(ENC_KEY_HEX) && String(process.env.__FROM_DOTENV || '').split(',').includes('SESSION_ENCRYPTION_KEY')) {
  // Valeur d'exemple laissée dans .env : on l'ignore plutôt que d'arrêter le serveur.
  console.warn('[securite] SESSION_ENCRYPTION_KEY du fichier .env ignoree : 64 caracteres hexadecimaux attendus.');
  ENC_KEY_HEX = null;
}
const ENC_KEY = ENC_KEY_HEX ? Buffer.from(ENC_KEY_HEX, 'hex') : null;

if (!ENC_KEY) {
  if (process.env.NODE_ENV === 'production') {
    console.error('[securite] SESSION_ENCRYPTION_KEY obligatoire en production. Arret.');
    process.exit(1);
  }
  console.warn('[securite] SESSION_ENCRYPTION_KEY non definie : sessions stockees en clair.');
} else if (ENC_KEY.length !== 32) {
  console.error('SESSION_ENCRYPTION_KEY invalide : 64 caracteres hexadecimaux attendus.');
  process.exit(1);
} else {
  console.log('[securite] Chiffrement AES-256-GCM des sessions active.');
}

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de requetes. Reessayez dans une minute.' },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de tentatives de connexion. Reessayez dans 15 minutes.' },
});

const sessionCreationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: Number(process.env.SESSION_CREATION_LIMIT || 5),
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de sessions creees. Reessayez dans une heure.' },
  skip: (req, res) => req.method !== 'POST',
});

app.use(express.json({ limit: process.env.JSON_LIMIT || '10mb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';"
  );
  next();
});
app.use('/api/', apiLimiter);

// Bloquer les fichiers sensibles AVANT express.static
app.use((req, res, next) => {
  const blockedPaths = [
    '/package.json',
    '/package-lock.json',
    '/.gitignore',
    '/.htaccess',
    '/app_status.json',
    '/admin-control.sh',
    '/README.md',
    '/README_Codex.md',
    '/FERMETURE_APPLICATION.md',
    '/INSTALLATION_O2SWITCH.md',
  ];
  if (blockedPaths.includes(req.path)) {
    auditLog('BLOCKED_FILE_ACCESS', { file: req.path, ip: clientIp(req) });
    return res.status(403).json({ error: 'Acces refuse.' });
  }
  next();
});

// Comparaison de secrets à durée constante (les deux valeurs sont d'abord hachées à la même longueur).
function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a ?? '')).digest();
  const hb = crypto.createHash('sha256').update(String(b ?? '')).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// HTTP Basic Auth pour /admin-panel.html : aucun identifiant par défaut.
const ADMIN_PANEL_USER = process.env.ADMIN_PANEL_USER || '';
const ADMIN_PANEL_PASS = process.env.ADMIN_PANEL_PASS || '';
if (!ADMIN_PANEL_USER || !ADMIN_PANEL_PASS) {
  console.warn('[securite] ADMIN_PANEL_USER / ADMIN_PANEL_PASS non definis : panneau d administration desactive.');
}

function basicAuthMiddleware(req, res, next) {
  if (!ADMIN_PANEL_USER || !ADMIN_PANEL_PASS) {
    return res.status(503).json({ error: 'Panneau d administration non configure (ADMIN_PANEL_USER et ADMIN_PANEL_PASS).' });
  }
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Administration Panel"');
    return res.status(401).json({ error: 'Authentification requise' });
  }

  try {
    const credentials = Buffer.from(auth.slice(6), 'base64').toString('utf-8');
    const sep = credentials.indexOf(':');
    const user = sep === -1 ? credentials : credentials.slice(0, sep);
    const pass = sep === -1 ? '' : credentials.slice(sep + 1);
    const userOk = safeEqual(user, ADMIN_PANEL_USER);
    const passOk = safeEqual(pass, ADMIN_PANEL_PASS);

    if (!userOk || !passOk) {
      auditLog('ADMIN_PANEL_AUTH_FAILED', { ip: clientIp(req), user });
      res.setHeader('WWW-Authenticate', 'Basic realm="Administration Panel"');
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    auditLog('ADMIN_PANEL_AUTH_SUCCESS', { ip: clientIp(req), user });
    next();
  } catch (err) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Administration Panel"');
    return res.status(401).json({ error: 'Format d\'authentification invalide' });
  }
}

// === Gestion du statut de l'application (ouverte/fermée) ===
const APP_STATUS_FILE = path.join(DATA_DIR, 'app_status.json');
const DEFAULT_APP_STATUS_FILE = path.join(__dirname, 'app_status.json');

function loadAppStatus() {
  for (const candidate of [APP_STATUS_FILE, DEFAULT_APP_STATUS_FILE]) {
    try {
      if (fs.existsSync(candidate)) {
        const data = JSON.parse(fs.readFileSync(candidate, 'utf8'));
        return { isOpen: !!data.isOpen, closedAt: data.closedAt, closedBy: data.closedBy, message: data.message };
      }
    } catch (_) {}
  }
  return { isOpen: true, closedAt: null, closedBy: null, message: null };
}

function saveAppStatus(status) {
  try {
    writeFileAtomic(APP_STATUS_FILE, JSON.stringify(status, null, 2));
    auditLog('APP_STATUS_CHANGED', { details: `isOpen=${status.isOpen}` });
  } catch (e) {
    console.error('[ERROR] Impossible de sauvegarder app_status.json:', e.message);
  }
}

let appStatus = loadAppStatus();

function renderClosedHtml() {
  const tpl = fs.readFileSync(path.join(__dirname, 'public', 'closed.html'), 'utf8');
  const msg = appStatus.message ? escapeHtmlServer(appStatus.message) : '';
  return tpl.replace('<!--CLOSED_MESSAGE-->', msg);
}

// Middleware : bloquer tout accès (y compris fichiers statiques) quand l'application est fermée
function checkAppStatus(req, res, next) {
  if (appStatus.isOpen) return next();
  if (
    req.path === '/admin-panel.html' ||
    req.path.startsWith('/api/admin') ||
    req.path === '/health' ||
    req.path === '/logo-etablissement.png'
  ) {
    return next();
  }
  if (req.path.startsWith('/api/')) {
    return res.status(503).json({
      error: appStatus.message || 'Application temporairement fermée.',
      closed: true,
    });
  }
  return res.status(503).type('html').send(renderClosedHtml());
}

app.get('/admin-panel.html', basicAuthMiddleware, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-panel.html'));
});

app.use(checkAppStatus);

app.use(express.static(path.join(__dirname, 'public')));

const activeTokens = new Map();
const loadedSessions = {};
const loginFailures = new Map();
// Un fichier de journal par jour, calculé à chaque écriture (et non figé au démarrage du serveur).
function logFileFor(date = new Date()) {
  return path.join(LOGS_DIR, `access_${date.toISOString().slice(0, 10)}.log`);
}

// Lignes de journal d'une session, sur toute la période conservée, des plus anciennes aux plus récentes.
function sessionLogLines(sessionCode) {
  const needle = `"session":"${sessionCode}"`;
  let files = [];
  try { files = fs.readdirSync(LOGS_DIR).filter(f => /^access_\d{4}-\d{2}-\d{2}\.log$/.test(f)).sort(); } catch (_) {}
  const out = [];
  for (const f of files) {
    for (const line of fs.readFileSync(path.join(LOGS_DIR, f), 'utf8').split('\n')) {
      if (line.includes(needle)) out.push(line);
    }
  }
  return out;
}

setInterval(() => {
  const now = Date.now();
  for (const [token, auth] of activeTokens.entries()) {
    if (auth.expiresAt <= now) activeTokens.delete(token);
  }
  cleanOldLogs();
  for (const [key, record] of loginFailures.entries()) {
    if (now - record.firstAt > LOGIN_WINDOW_MS) loginFailures.delete(key);
  }
  for (const code of Object.keys(loadedSessions)) {
    const s = loadedSessions[code];
    if (s && s._lastAccessedAt && now - s._lastAccessedAt > 60 * 60 * 1000) {
      try { saveSession(code); } catch (_) {}
      delete loadedSessions[code];
    }
  }
}, 15 * 60 * 1000).unref();

function encryptData(plaintext) {
  if (!ENC_KEY) return plaintext;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', ENC_KEY, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([iv, authTag, encrypted]).toString('base64');
}

function decryptData(ciphertext) {
  if (!ENC_KEY) return ciphertext;
  const buf = Buffer.from(ciphertext, 'base64');
  const iv = buf.subarray(0, 12);
  const authTag = buf.subarray(12, 28);
  const encrypted = buf.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', ENC_KEY, iv);
  decipher.setAuthTag(authTag);
  return decipher.update(encrypted, undefined, 'utf8') + decipher.final('utf8');
}

function cleanOldLogs() {
  try {
    const cutoff = Date.now() - LOG_KEEP_DAYS * 24 * 60 * 60 * 1000;
    for (const file of fs.readdirSync(LOGS_DIR)) {
      const full = path.join(LOGS_DIR, file);
      if (fs.statSync(full).mtimeMs < cutoff) fs.unlinkSync(full);
    }
  } catch (_) {}
}

function auditLog(action, { sessionCode, username, role, ip, details } = {}) {
  const entry = {
    ts: new Date().toISOString(),
    action,
    ...(sessionCode && { session: sessionCode }),
    ...(username && { user: username }),
    ...(role && { role }),
    ...(ip && { ip }),
    ...(details && { details }),
  };
  fs.appendFile(logFileFor(), JSON.stringify(entry) + '\n', () => {});
  console.log(`[${entry.ts.slice(0, 19)}] ${action.padEnd(20)} ${sessionCode || ''} ${username ? `"${username}"` : ''} ${role || ''} ${ip || ''} ${details || ''}`.trimEnd());
}

function safeCode(sessionCode) {
  return String(sessionCode || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 80);
}

function clientIp(req) {
  return req.ip || req.socket.remoteAddress || '';
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const digest = crypto.pbkdf2Sync(String(password), salt, 210000, 32, 'sha256').toString('hex');
  return `pbkdf2_sha256$210000$${salt}$${digest}`;
}

async function hashPasswordAsync(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const digest = (await pbkdf2Async(String(password), salt, 210000, 32, 'sha256')).toString('hex');
  return `pbkdf2_sha256$210000$${salt}$${digest}`;
}

function verifyPassword(password, stored) {
  if (!stored) return false;
  if (typeof stored === 'string' && stored.startsWith('pbkdf2_sha256$')) {
    const [, iterations, salt, digest] = stored.split('$');
    const candidate = crypto.pbkdf2Sync(String(password), salt, Number(iterations), 32, 'sha256');
    return crypto.timingSafeEqual(Buffer.from(digest, 'hex'), candidate);
  }
  return false;
}

async function verifyPasswordAsync(password, stored) {
  if (!stored) return false;
  if (typeof stored === 'string' && stored.startsWith('pbkdf2_sha256$')) {
    const [, iterations, salt, digest] = stored.split('$');
    const candidate = await pbkdf2Async(String(password), salt, Number(iterations), 32, 'sha256');
    return crypto.timingSafeEqual(Buffer.from(digest, 'hex'), candidate);
  }
  return false;
}

function defaultAliasPasswordMatches(role, password, stored, session = null) {
  const isDefault = session ? defaultRolesOf(session).includes(role) : passwordIsDefault(role, stored);
  if (role !== BEHAVIOUR_ROLE || !isDefault) return false;
  const normalized = String(password || '').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
  return normalized === 'viescolaire' || normalized === 'viescol';
}

function verifyRolePassword(role, password, stored) {
  return verifyPassword(password, stored) || defaultAliasPasswordMatches(role, password, stored);
}

async function verifyRolePasswordAsync(role, password, stored, session = null) {
  if (await verifyPasswordAsync(password, stored)) return true;
  return defaultAliasPasswordMatches(role, password, stored, session);
}

function decodeBase32(str) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const cleaned = str.replace(/=+$/, '').toUpperCase();
  let bits = '';
  const body = [];
  for (let i = 0; i < cleaned.length; i++) {
    const val = alphabet.indexOf(cleaned[i]);
    if (val === -1) throw new Error('Invalid base32 character');
    bits += val.toString(2).padStart(5, '0');
  }
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    body.push(parseInt(bits.slice(i, i + 8), 2));
  }
  return Buffer.from(body);
}

function getTOTPForCounter(secret, counter) {
  const key = decodeBase32(secret);
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(counter, 4);

  const hmac = crypto.createHmac('sha1', key);
  hmac.update(buf);
  const hmacResult = hmac.digest();

  const offset = hmacResult[hmacResult.length - 1] & 0xf;
  const code = ((hmacResult[offset] & 0x7f) << 24) |
               ((hmacResult[offset + 1] & 0xff) << 16) |
               ((hmacResult[offset + 2] & 0xff) << 8) |
               (hmacResult[offset + 3] & 0xff);

  const otp = code % 1000000;
  return String(otp).padStart(6, '0');
}

function getTOTP(secret, timeOffset = 0) {
  const epoch = Math.floor(Date.now() / 1000);
  return getTOTPForCounter(secret, Math.floor(epoch / 30) + timeOffset);
}

function verifyTOTP(secret, code, session = null) {
  const sanitizedCode = String(code || '').trim();
  if (!/^\d{6}$/.test(sanitizedCode)) return false;
  const baseCounter = Math.floor(Date.now() / 1000 / 30);
  for (let offset = -2; offset <= 2; offset++) {
    const step = baseCounter + offset;
    if (session && Number.isFinite(session.lastTotpStep) && step <= session.lastTotpStep) continue;
    if (safeEqual(getTOTPForCounter(secret, step), sanitizedCode)) {
      if (session) session.lastTotpStep = step;
      return true;
    }
  }
  return false;
}

function generateBase32Secret() {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const buf = crypto.randomBytes(10);
  let bin = '';
  for (const b of buf) {
    bin += b.toString(2).padStart(8, '0');
  }
  let secret = '';
  for (let i = 0; i + 5 <= bin.length; i += 5) {
    secret += alphabet[parseInt(bin.slice(i, i + 5), 2)];
  }
  return secret;
}

function passwordIsDefault(role, stored) {
  return verifyPassword(defaultPasswords()[role], stored);
}

// Rôles dont le code est encore le code par défaut historique (mis en cache : PBKDF2 est coûteux).
function defaultRolesOf(session) {
  if (!Array.isArray(session._defaultRoles)) {
    session._defaultRoles = Object.keys(defaultPasswords()).filter(role => passwordIsDefault(role, session.passwords[role]));
  }
  return session._defaultRoles;
}

function hasDefaultPasswords(session) {
  return defaultRolesOf(session).length > 0;
}

// Code d'accès aléatoire lisible : 3 groupes de 4 caractères, sans caractères ambigus (0/o, 1/l/i).
function generateAccessCode() {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  for (;;) {
    let raw = '';
    for (const b of crypto.randomBytes(12)) raw += alphabet[b % alphabet.length];
    const code = `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
    if (/[a-z]/.test(code) && /[0-9]/.test(code)) return code;
  }
}

async function createSessionWithRandomCodesAsync(code) {
  const plain = {};
  const hashed = {};
  for (const role of Object.keys(defaultPasswords())) {
    plain[role] = generateAccessCode();
    hashed[role] = await hashPasswordAsync(plain[role]);
  }
  loadedSessions[code] = normalizeLoadedSession({ levels: {}, passwords: hashed });
  loadedSessions[code]._lastAccessedAt = Date.now();
  loadedSessions[code]._defaultRoles = [];
  saveSession(code);
  return plain;
}

function weakPasswordReason(role, value) {
  const password = String(value || '');
  if (password.length < 8) return '8 caracteres minimum';
  if (defaultPasswords()[role] && password.toLowerCase() === defaultPasswords()[role].toLowerCase()) return 'ne pas reutiliser le code par defaut';
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) return 'inclure au moins une lettre et un chiffre';
  return null;
}

function loginFailureKey(req, sessionCode) {
  return `${clientIp(req)}:${sessionCode}`;
}

function isLoginLimited(req, sessionCode) {
  const key = loginFailureKey(req, sessionCode);
  const record = loginFailures.get(key);
  if (!record) return false;
  if (Date.now() - record.firstAt > LOGIN_WINDOW_MS) {
    loginFailures.delete(key);
    return false;
  }
  return record.count >= LOGIN_MAX_FAILURES;
}

function recordLoginFailure(req, sessionCode) {
  const key = loginFailureKey(req, sessionCode);
  const now = Date.now();
  const record = loginFailures.get(key);
  if (!record || now - record.firstAt > LOGIN_WINDOW_MS) {
    loginFailures.set(key, { count: 1, firstAt: now });
  } else {
    record.count += 1;
  }
}

function clearLoginFailures(req, sessionCode) {
  loginFailures.delete(loginFailureKey(req, sessionCode));
}

function defaultPasswords() {
  return {
    guru: 'guru',
    reader: 'lecteur',
    [BEHAVIOUR_ROLE]: 'viescolaire',
    '6e': 'sixieme',
    '5e': 'cinquieme',
    '4e': 'quatrieme',
    '3e': 'troisieme',
  };
}

// === Établissement (instance mono ou multi-établissements) ===
// MULTI_ETABLISSEMENTS=1 : une même installation sert plusieurs établissements, chacun configuré dans sa session.
const MULTI_ESTABLISHMENTS = /^(1|true|oui|yes)$/i.test(String(process.env.MULTI_ETABLISSEMENTS || ''));
const LEVEL_ORDER = ['6e', '5e', '4e', '3e'];

function defaultEstablishment() {
  const now = new Date();
  const startYear = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  return {
    name: process.env.ETABLISSEMENT_NOM || (MULTI_ESTABLISHMENTS ? 'Établissement' : 'Collège Jean Jaurès'),
    city: process.env.ETABLISSEMENT_VILLE || (MULTI_ESTABLISHMENTS ? '' : 'Gençay'),
    academy: process.env.ETABLISSEMENT_ACADEMIE || (MULTI_ESTABLISHMENTS ? '' : 'Académie de Poitiers'),
    schoolYear: `${startYear}-${startYear + 1}`,
    activeLevels: LEVEL_ORDER.slice(),
    commonOptions: [],
  };
}

function normalizeEstablishment(value) {
  const base = defaultEstablishment();
  const raw = value && typeof value === 'object' ? value : {};
  const levels = Array.isArray(raw.activeLevels) ? LEVEL_ORDER.filter(level => raw.activeLevels.includes(level)) : base.activeLevels;
  return {
    name: String(raw.name || base.name).trim().slice(0, 120) || base.name,
    city: String(raw.city ?? base.city).trim().slice(0, 120),
    academy: String(raw.academy ?? base.academy).trim().slice(0, 120),
    schoolYear: String(raw.schoolYear || base.schoolYear).trim().slice(0, 30) || base.schoolYear,
    activeLevels: levels.length ? levels : base.activeLevels,
    commonOptions: Array.isArray(raw.commonOptions)
      ? raw.commonOptions.map(x => String(x || '').trim().toUpperCase().slice(0, 60)).filter(Boolean).slice(0, 40)
      : base.commonOptions,
  };
}

function instanceConfig() {
  const est = defaultEstablishment();
  return {
    multiEstablishments: MULTI_ESTABLISHMENTS,
    brand: MULTI_ESTABLISHMENTS ? null : { name: est.name, city: est.city, academy: est.academy },
    creationCodeRequired: !!process.env.SESSION_CREATION_CODE,
  };
}

function defaultWorkflow() {
  return {
    status: 'draft',
    updatedAt: null,
    updatedBy: null,
  };
}

function normalizeWorkflow(workflow) {
  if (!workflow || typeof workflow !== 'object') return defaultWorkflow();
  const allowed = new Set(['draft', 'submitted', 'validated']);
  return {
    status: allowed.has(workflow.status) ? workflow.status : 'draft',
    updatedAt: workflow.updatedAt || null,
    updatedBy: workflow.updatedBy || null,
  };
}

function ensureLevel(session, level) {
  if (!session.levels[level]) {
    session.levels[level] = {
      state: null,
      history: [],
      revision: 0,
      updatedAt: null,
      updatedBy: null,
      workflow: defaultWorkflow(),
      comments: [],
      guruNote: '',
      lastAutoVersionAt: 0,
      lock: null,
    };
  }
  if (!session.levels[level].workflow) {
    session.levels[level].workflow = defaultWorkflow();
  }
  if (!Array.isArray(session.levels[level].comments)) {
    session.levels[level].comments = [];
  }
  if (typeof session.levels[level].guruNote !== 'string') {
    session.levels[level].guruNote = '';
  }
  if (!Number.isFinite(Number(session.levels[level].lastAutoVersionAt))) {
    session.levels[level].lastAutoVersionAt = 0;
  }
  return session.levels[level];
}

function normalizeLoadedSession(parsed) {
  // Un rôle sans code enregistré reste fermé (null) jusqu'à ce que le Guru lui en attribue un.
  const passwords = {};
  for (const role of Object.keys(defaultPasswords())) {
    const value = parsed.passwords ? parsed.passwords[role] : null;
    if (value == null || value === '') passwords[role] = null;
    else passwords[role] = String(value).startsWith('pbkdf2_sha256$') ? value : hashPassword(value);
  }
  const session = {
    levels: parsed.levels || {},
    passwords,
    serverVersions: Array.isArray(parsed.serverVersions) ? parsed.serverVersions.slice(0, SERVER_VERSIONS_LIMIT) : [],
    users: {},
    lastBackupTime: parsed.lastBackupTime || 0,
    totpSecret: parsed.totpSecret || null,
    lastTotpStep: Number.isFinite(parsed.lastTotpStep) ? parsed.lastTotpStep : null,
    establishment: normalizeEstablishment(parsed.establishment),
  };

  for (const level of Object.keys(session.levels)) {
    const entry = session.levels[level] || {};
    session.levels[level] = {
      state: entry.state || null,
      history: Array.isArray(entry.history) ? entry.history : [],
      revision: Number(entry.revision || entry.rev || entry.history?.length || 0),
      updatedAt: entry.updatedAt || null,
      updatedBy: entry.updatedBy || null,
      workflow: normalizeWorkflow(entry.workflow),
      comments: Array.isArray(entry.comments) ? entry.comments.slice(-COMMENTS_LIMIT) : [],
      guruNote: typeof entry.guruNote === 'string' ? entry.guruNote : '',
      lastAutoVersionAt: Number(entry.lastAutoVersionAt || 0),
      lock: null,
    };
  }

  return session;
}

function readSessionPayload(raw, code) {
  const trimmed = raw.trim();
  if (!ENC_KEY || trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return { parsed: JSON.parse(raw), shouldPersist: !!ENC_KEY };
  }
  return { parsed: JSON.parse(decryptData(raw)), shouldPersist: false };
}

function hasLegacyPasswords(parsed) {
  const passwords = parsed?.passwords || {};
  return Object.values(passwords).some(value => !String(value).startsWith('pbkdf2_sha256$'));
}

function loadSession(sessionCode) {
  const code = safeCode(sessionCode);
  if (!code) return null;
  if (loadedSessions[code]) {
    loadedSessions[code]._lastAccessedAt = Date.now();
    return loadedSessions[code];
  }

  const filePath = path.join(SESSIONS_DIR, `${code}.json`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  let parsed;
  let shouldPersist = false;
  try {
    const payload = readSessionPayload(raw, code);
    parsed = payload.parsed;
    shouldPersist = payload.shouldPersist || hasLegacyPasswords(parsed);
  } catch (err) {
    console.error(`[session] Impossible de dechiffrer la session "${code}". Cle incorrecte ou fichier corrompu.`, err.message);
    throw Object.assign(new Error(`SESSION_UNREADABLE:${code}`), { sessionCode: code });
  }
  loadedSessions[code] = normalizeLoadedSession(parsed);
  loadedSessions[code]._lastAccessedAt = Date.now();
  if (shouldPersist) saveSession(code);
  return loadedSessions[code];
}

function serializableSession(session) {
  const levels = {};
  for (const [level, entry] of Object.entries(session.levels)) {
    levels[level] = {
      state: entry.state,
      history: entry.history || [],
      revision: entry.revision || 0,
      updatedAt: entry.updatedAt || null,
      updatedBy: entry.updatedBy || null,
      workflow: normalizeWorkflow(entry.workflow),
      comments: Array.isArray(entry.comments) ? entry.comments.slice(-COMMENTS_LIMIT) : [],
      guruNote: typeof entry.guruNote === 'string' ? entry.guruNote : '',
      lastAutoVersionAt: Number(entry.lastAutoVersionAt || 0),
    };
  }
  return {
    levels,
    passwords: session.passwords,
    serverVersions: Array.isArray(session.serverVersions) ? session.serverVersions.slice(0, SERVER_VERSIONS_LIMIT) : [],
    lastBackupTime: session.lastBackupTime || 0,
    totpSecret: session.totpSecret || null,
    lastTotpStep: Number.isFinite(session.lastTotpStep) ? session.lastTotpStep : null,
    establishment: normalizeEstablishment(session.establishment),
  };
}

// Efface une session et toutes ses traces : fichier, sauvegardes, lignes de journal.
function purgeSessionFiles(sessionCode) {
  const code = safeCode(sessionCode);
  const removed = { session: false, backups: 0, logLines: 0 };
  if (!code) return removed;
  const sessionFile = path.join(SESSIONS_DIR, `${code}.json`);
  if (fs.existsSync(sessionFile)) {
    fs.unlinkSync(sessionFile);
    removed.session = true;
  }
  for (const file of fs.readdirSync(BACKUPS_DIR)) {
    if (file.startsWith(`${code}_`) && file.endsWith('.json')) {
      fs.unlinkSync(path.join(BACKUPS_DIR, file));
      removed.backups += 1;
    }
  }
  for (const file of fs.readdirSync(LOGS_DIR)) {
    if (!/^access_\d{4}-\d{2}-\d{2}\.log$/.test(file)) continue;
    const filePath = path.join(LOGS_DIR, file);
    const lines = fs.readFileSync(filePath, 'utf8').split('\n');
    const kept = lines.filter(line => {
      try { return JSON.parse(line).session !== code; } catch (_) { return true; }
    });
    if (kept.length !== lines.length) {
      removed.logLines += lines.length - kept.length;
      writeFileAtomic(filePath, kept.join('\n'));
    }
  }
  closeSseClients(code);
  for (const [token, auth] of activeTokens.entries()) {
    if (auth.sessionCode === code) activeTokens.delete(token);
  }
  delete loadedSessions[code];
  return removed;
}

function exportableSession(sessionCode, session) {
  const data = serializableSession(session);
  delete data.passwords;
  return {
    _type: 'confection-classes-server-export',
    version: 1,
    sessionCode,
    exportedAt: new Date().toISOString(),
    levels: data.levels,
  };
}

function pruneBackups(sessionCode) {
  try {
    const prefix = `${sessionCode}_`;
    const files = fs.readdirSync(BACKUPS_DIR)
      .filter(f => f.startsWith(prefix))
      .sort();
    for (const old of files.slice(0, -BACKUP_KEEP_LIMIT)) {
      fs.unlinkSync(path.join(BACKUPS_DIR, old));
    }
  } catch (_) {}
}

const sseClients = new Map();

function sseSubscribe(sessionCode, client) {
  if (!sseClients.has(sessionCode)) sseClients.set(sessionCode, new Set());
  sseClients.get(sessionCode).add(client);
}

function sseUnsubscribe(sessionCode, client) {
  sseClients.get(sessionCode)?.delete(client);
}

function closeSseClients(sessionCode, predicate = () => true) {
  const clients = sseClients.get(sessionCode);
  if (!clients) return;
  for (const client of [...clients]) {
    if (predicate(client)) {
      clients.delete(client);
      try { client.res.end(); } catch (_) {}
    }
  }
  if (!clients.size) sseClients.delete(sessionCode);
}

function closeAllSseClients() {
  for (const sessionCode of [...sseClients.keys()]) {
    closeSseClients(sessionCode);
  }
}

function notifySession(sessionCode, event, data, level = null) {
  const clients = sseClients.get(sessionCode);
  if (!clients?.size) return;
  for (const client of [...clients]) {
    if (level && !canAccessLevel(client.auth, level)) continue;
    const resolved = typeof data === 'function' ? data(client.auth) : data;
    const payload = `event: ${event}\ndata: ${JSON.stringify(resolved)}\n\n`;
    try { client.res.write(payload); } catch (_) { clients.delete(client); }
  }
}

function saveSession(sessionCode) {
  const session = loadedSessions[sessionCode];
  if (!session) return;

  const plaintext = JSON.stringify(serializableSession(session), null, 2);
  writeFileAtomic(path.join(SESSIONS_DIR, `${sessionCode}.json`), encryptData(plaintext));

  const now = Date.now();
  if (now - (session.lastBackupTime || 0) > 10 * 60 * 1000) {
    session.lastBackupTime = now;
    const dateStr = new Date().toISOString().replace(/:/g, '-').slice(0, 16).replace('T', '_');
    const backupPath = path.join(BACKUPS_DIR, `${sessionCode}_${dateStr}.json`);
    writeFileAtomic(backupPath, encryptData(plaintext));
    pruneBackups(sessionCode);
  }
}

function studentCountForSnapshot(snapshot) {
  return Object.values(snapshot?.data?.studentsByLevel || {})
    .reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
}

function makeServerVersion({ snapshot, name, auth, level = null, automatic = false }) {
  return {
    id: crypto.randomBytes(12).toString('hex'),
    name: String(name || snapshot?.name || 'Sauvegarde serveur').trim().slice(0, 120),
    savedAt: new Date().toISOString(),
    username: auth?.username || 'Serveur',
    role: auth?.role || 'system',
    level,
    automatic,
    studentCount: studentCountForSnapshot(snapshot),
    snapshot,
  };
}

function snapshotForLevel(entry, level, name) {
  const source = entry?.state;
  if (!source || source._type !== 'confection-classes-version') return null;
  return {
    _type: source._type,
    v: source.v || 3,
    name,
    savedAt: new Date().toISOString(),
    data: {
      studentsByLevel: { [level]: source.data?.studentsByLevel?.[level] || [] },
      structByLevel: { [level]: source.data?.structByLevel?.[level] || [] },
    },
    behaviour: { [level]: source.behaviour?.[level] || {} },
    studentMeta: { [level]: source.studentMeta?.[level] || {} },
    relations: { [level]: source.relations?.[level] || [] },
    customOptions: { [level]: source.customOptions?.[level] || [] },
    config: { [level]: source.config?.[level] || {} },
    locks: { [level]: source.locks?.[level] || {} },
    classLocks: { [level]: source.classLocks?.[level] || [] },
    level,
    resultByLevel: { [level]: source.resultByLevel?.[level] || null },
  };
}

function addServerVersion(session, version) {
  const list = [version, ...(session.serverVersions || [])];
  while (list.length > SERVER_VERSIONS_LIMIT) {
    // Évincer d'abord la plus ancienne sauvegarde automatique ou de niveau avant une archive manuelle du Guru.
    let idxToRemove = -1;
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].automatic || list[i].role !== 'guru') {
        idxToRemove = i;
        break;
      }
    }
    if (idxToRemove === -1) idxToRemove = list.length - 1;
    list.splice(idxToRemove, 1);
  }
  session.serverVersions = list;
}

function maybeAutoServerVersion(session, entry, level, auth, reason) {
  if (!entry?.state) return null;
  const now = Date.now();
  if (now - Number(entry.lastAutoVersionAt || 0) < AUTO_SERVER_VERSION_MIN_INTERVAL_MS) return null;
  const name = `(auto) ${level} - ${reason} - ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}`;
  const snapshot = snapshotForLevel(entry, level, name);
  if (!snapshot) return null;
  const version = makeServerVersion({ snapshot, name, auth, level, automatic: true });
  addServerVersion(session, version);
  entry.lastAutoVersionAt = now;
  return version;
}

function cleanupLocks(session) {
  const now = Date.now();
  for (const entry of Object.values(session.levels)) {
    if (entry.lock && entry.lock.expiresAt <= now) entry.lock = null;
  }
}

function publicLocks(session, auth) {
  cleanupLocks(session);
  const locks = {};
  for (const [level, entry] of Object.entries(session.levels)) {
    if (entry.lock) {
      locks[level] = {
        username: entry.lock.username,
        expiresAt: entry.lock.expiresAt,
        isMine: entry.lock.token === auth.token,
      };
    }
  }
  return locks;
}

function parseSinceRevs(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const map = {};
  for (const part of raw.split(',')) {
    const [lvl, rev] = part.split(':');
    if (lvl && ALLOWED_LEVELS.has(lvl) && rev !== undefined && !isNaN(Number(rev))) {
      map[lvl] = Number(rev);
    }
  }
  return Object.keys(map).length ? map : null;
}

function visibleLevels(session, auth, sinceRevs = null) {
  const levels = {};
  for (const [level, entry] of Object.entries(session.levels)) {
    if (auth.role !== 'guru' && auth.role !== 'reader' && auth.role !== BEHAVIOUR_ROLE && auth.role !== level) continue;
    const rev = entry.revision || 0;
    const unchanged = !!(sinceRevs && sinceRevs[level] !== undefined && sinceRevs[level] === rev);
    levels[level] = {
      state: unchanged ? undefined : entry.state,
      ...(unchanged ? { stateUnchanged: true } : {}),
      revision: rev,
      updatedAt: entry.updatedAt || null,
      updatedBy: entry.updatedBy || null,
      workflow: normalizeWorkflow(entry.workflow),
      hasHistory: (entry.history || []).length > 0,
      commentCount: Array.isArray(entry.comments) ? entry.comments.length : 0,
      latestCommentAt: Array.isArray(entry.comments) && entry.comments.length ? entry.comments[entry.comments.length - 1].createdAt : null,
      guruNote: auth.role === 'guru' ? (entry.guruNote || '') : undefined,
    };
  }
  return levels;
}

function securityPayload(session, auth) {
  if (auth.role !== 'guru') return null;
  return {
    defaultPasswordsActive: hasDefaultPasswords(session),
    defaultRoles: defaultRolesOf(session),
    mustChangePasswords: defaultRolesOf(session).includes('guru'),
    encryptedStorage: !!ENC_KEY,
    sessionTtlHours: Math.round(SESSION_TTL_MS / (60 * 60 * 1000)),
    totpActive: !!session.totpSecret,
  };
}

function activeUsers(session) {
  const now = Date.now();
  for (const [token, user] of Object.entries(session.users || {})) {
    if (user.expiresAt <= now) delete session.users[token];
  }
  return Object.values(session.users || {}).map(({ username, role, lastSeenAt }) => ({ username, role, lastSeenAt }));
}

function cookieOptions(req) {
  return {
    httpOnly: true,
    sameSite: 'strict',
    secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
    maxAge: SESSION_TTL_MS,
    path: '/',
  };
}

function readCookie(req, name) {
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function authMiddleware(req, res, next) {
  const token = readCookie(req, 'cc_session') || (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const auth = token ? activeTokens.get(token) : null;
  if (!auth || auth.expiresAt <= Date.now()) {
    if (token) activeTokens.delete(token);
    return res.status(401).json({ error: 'Session expiree ou absente.' });
  }

  auth.expiresAt = Date.now() + SESSION_TTL_MS;
  auth.lastSeenAt = new Date().toISOString();
  req.auth = Object.assign({ token }, auth);

  const session = loadSession(auth.sessionCode);
  if (!session) {
    activeTokens.delete(token);
    return res.status(404).json({ error: 'Session introuvable.' });
  }
  if (session?.users?.[token]) {
    session.users[token].expiresAt = auth.expiresAt;
    session.users[token].lastSeenAt = auth.lastSeenAt;
  }
  if (auth.restricted) {
    if (!defaultRolesOf(session).includes('guru')) {
      auth.restricted = false;
      req.auth.restricted = false;
    } else if (!restrictedRouteAllowed(req)) {
      return res.status(423).json({ error: 'Changez d abord les codes d acces par defaut de la session.', mustChangePasswords: true });
    }
  }
  next();
}

// Un Guru connecté avec le code par défaut ne peut que changer les codes ou se déconnecter.
function restrictedRouteAllowed(req) {
  if (req.method === 'POST' && req.path === '/api/logout') return true;
  if (req.method === 'GET' && /^\/api\/session\/[^/]+$/.test(req.path)) return true;
  if (req.method === 'PUT' && /^\/api\/session\/[^/]+\/passwords$/.test(req.path)) return true;
  return false;
}

// Ouvre une connexion (jeton + cookie) et renvoie la charge utile commune à la connexion et à la création.
function openUserSession(req, res, { session, sessionCode, username, role, restricted = false }) {
  const token = crypto.randomBytes(32).toString('hex');
  const auth = {
    sessionCode,
    username,
    role,
    restricted,
    csrfToken: crypto.randomBytes(24).toString('hex'),
    expiresAt: Date.now() + SESSION_TTL_MS,
    lastSeenAt: new Date().toISOString(),
  };
  activeTokens.set(token, auth);
  session.users[token] = { username, role, expiresAt: auth.expiresAt, lastSeenAt: auth.lastSeenAt };
  res.cookie('cc_session', token, cookieOptions(req));
  const usersList = activeUsers(session);
  notifySession(sessionCode, 'users_updated', { users: usersList });
  return {
    sessionCode,
    role,
    username,
    levels: restricted ? {} : visibleLevels(session, { role, token }),
    locks: restricted ? {} : publicLocks(session, { role, token }),
    users: usersList,
    passwords: null,
    security: securityPayload(session, { role }),
    establishment: normalizeEstablishment(session.establishment),
    csrfToken: auth.csrfToken,
  };
}

function csrfMiddleware(req, res, next) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  const expected = req.auth?.csrfToken;
  const actual = req.headers['x-csrf-token'];
  if (!expected || actual !== expected) {
    auditLog('CSRF_REJECTED', {
      sessionCode: req.auth?.sessionCode,
      username: req.auth?.username,
      role: req.auth?.role,
      ip: clientIp(req),
      details: `${req.method} ${req.path}`,
    });
    return res.status(403).json({ error: 'Jeton de securite invalide. Rechargez la page.' });
  }
  next();
}

function requireLevel(req, res, next) {
  const level = req.params.level;
  if (level !== undefined && !ALLOWED_LEVELS.has(level)) {
    return res.status(400).json({ error: 'Niveau invalide.' });
  }
  next();
}

function requireSession(req, res, next) {
  const code = safeCode(req.params.code);
  if (!code || code !== req.auth.sessionCode) {
    return res.status(403).json({ error: 'Acces refuse a cette session.' });
  }
  req.sessionCode = code;
  req.sessionData = loadSession(code);
  if (!req.sessionData) return res.status(404).json({ error: 'Session introuvable.' });
  cleanupLocks(req.sessionData);
  next();
}

function canEdit(auth, level, entry = null) {
  if (auth.role === 'guru') return true;
  if (auth.role === BEHAVIOUR_ROLE) return false;
  if (auth.role === 'reader') return false;
  if (auth.role !== level) return false;
  const status = normalizeWorkflow(entry?.workflow).status;
  return status === 'draft';
}

function canAccessLevel(auth, level) {
  return auth.role === 'guru' || auth.role === 'reader' || auth.role === BEHAVIOUR_ROLE || auth.role === level;
}

function canEditBehaviour(auth, level, entry = null) {
  if (auth.role === 'guru') return true;
  const status = normalizeWorkflow(entry?.workflow).status;
  if (status === 'validated') return false;
  if (auth.role === BEHAVIOUR_ROLE) return true;
  if (auth.role === level) return status === 'draft';
  return false;
}

function canEditRelations(auth, level, entry = null) {
  if (auth.role === 'guru') return true;
  const status = normalizeWorkflow(entry?.workflow).status;
  if (status === 'validated') return false;
  if (auth.role === BEHAVIOUR_ROLE) return true;
  if (auth.role === level) return status === 'draft';
  return false;
}

function normalizeBehaviourMap(value) {
  const out = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [key, raw] of Object.entries(value)) {
    const behaviour = Number(raw);
    if ([0, 1, 2].includes(behaviour)) out[String(key).slice(0, 220)] = behaviour;
  }
  return out;
}

function normalizeRelationList(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') continue;
    const type = raw.type === 'together' ? 'together' : 'separate';
    const a = String(raw.a || '').trim().slice(0, 220);
    const b = String(raw.b || '').trim().slice(0, 220);
    if (!a || !b || a === b) continue;
    const pair = [a, b].sort().join('::');
    const key = `${type}::${pair}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const since = String(raw.since || '').trim().slice(0, 30);
    out.push(since ? { a, b, type, since } : { a, b, type });
  }
  return out.slice(0, 500);
}

function normalizeStudentMetaMap(value) {
  const out = {};
  const allowedProfiles = new Set(['', 'autonome', 'fragile', 'moteur', 'cadre']);
  const allowedAcademics = new Set(['', 'bon', 'moyen', 'faible']);
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [key, raw] of Object.entries(value)) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const profile = allowedProfiles.has(String(raw.profile || '')) ? String(raw.profile || '') : '';
    const academic = allowedAcademics.has(String(raw.academic || '')) ? String(raw.academic || '') : '';
    const priority = !!raw.priority;
    const note = String(raw.note || '').trim().slice(0, 500);
    const moyenneGen = raw.moyenneGen != null && !isNaN(Number(raw.moyenneGen)) ? Number(raw.moyenneGen) : null;
    const hyperMoyenne = raw.hyperMoyenne != null && !isNaN(Number(raw.hyperMoyenne)) ? Number(raw.hyperMoyenne) : null;
    const competenceScore = raw.competenceScore != null && !isNaN(Number(raw.competenceScore)) ? Number(raw.competenceScore) : null;
    const competenceCounts = raw.competenceCounts && typeof raw.competenceCounts === 'object' && !Array.isArray(raw.competenceCounts)
      ? {
          ap: Math.max(0, Number(raw.competenceCounts.ap || 0) || 0),
          a: Math.max(0, Number(raw.competenceCounts.a || 0) || 0),
          c: Math.max(0, Number(raw.competenceCounts.c || 0) || 0),
          e: Math.max(0, Number(raw.competenceCounts.e || 0) || 0),
        }
      : null;
    const academicSource = ['average', 'competence'].includes(String(raw.academicSource || '')) ? String(raw.academicSource || '') : '';
    out[String(key).slice(0, 220)] = { profile, priority, note, academic, moyenneGen, hyperMoyenne, competenceScore, competenceCounts, academicSource };
  }
  return out;
}

app.get('/api/config', (req, res) => {
  res.json(instanceConfig());
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

app.get(['/Outil_confection_classes copie.html', '/Outil_confection_classes%20copie.html'], (req, res) => {
  res.redirect(302, '/');
});

app.post('/api/sessions', sessionCreationLimiter, async (req, res, next) => {
  try {
    const requiredCreationCode = process.env.SESSION_CREATION_CODE || '';
    if (requiredCreationCode && !safeEqual(String(req.body.creationCode || '').trim(), requiredCreationCode)) {
      auditLog('SESSION_CREATION_REFUSED', { ip: clientIp(req), details: 'code de creation invalide' });
      return res.status(403).json({ error: 'Code de création incorrect.', creationCodeRequired: true });
    }
    const sessionCode = safeCode(req.body.sessionCode);
    const username = String(req.body.username || 'Guru').trim().slice(0, 80) || 'Guru';
    if (!sessionCode) return res.status(400).json({ error: 'Code de session invalide.' });
    if (!/^[a-zA-Z0-9\-_]{3,50}$/.test(sessionCode)) {
      auditLog('SESSION_CREATION_INVALID_FORMAT', { sessionCode, ip: clientIp(req) });
      return res.status(400).json({ error: 'Code de session invalide : caracteres alphanumeriques, tirets et underscores seulement (3-50 caracteres).' });
    }
    const filePath = path.join(SESSIONS_DIR, `${sessionCode}.json`);
    if (fs.existsSync(filePath) || loadedSessions[sessionCode]) return res.status(409).json({ error: 'Une session avec ce code existe deja.' });
    const initialCodes = await createSessionWithRandomCodesAsync(sessionCode);
    auditLog('SESSION_CREATED', { sessionCode, username, role: 'guru', ip: clientIp(req) });
    const payload = openUserSession(req, res, { session: loadedSessions[sessionCode], sessionCode, username, role: 'guru' });
    // Les codes en clair ne sont transmis qu'une seule fois, à la création.
    res.status(201).json({ ok: true, ...payload, initialCodes });
  } catch (err) {
    next(err);
  }
});

app.get('/api/session/:code/events', authMiddleware, requireSession, (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  res.write(': connected\n\n');

  const clientEntry = { res, auth: req.auth };
  sseSubscribe(req.sessionCode, clientEntry);

  const heartbeat = setInterval(() => {
    try { res.write(': ping\n\n'); } catch (_) { clearInterval(heartbeat); }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseUnsubscribe(req.sessionCode, clientEntry);
  });
});

app.post('/api/login', loginLimiter, async (req, res, next) => {
  try {
    const sessionCode = safeCode(req.body.sessionCode);
    const password = String(req.body.password || '').trim();
    const username = String(req.body.username || 'Enseignant').trim().slice(0, 80) || 'Enseignant';

    if (!sessionCode || !password) {
      return res.status(400).json({ error: 'Code de session et mot de passe obligatoires.' });
    }
    if (isLoginLimited(req, sessionCode)) {
      auditLog('AUTH_LIMITED', { sessionCode, username, ip: clientIp(req), details: 'trop de tentatives' });
      return res.status(429).json({ error: 'Trop de tentatives. Reessayez dans quelques minutes.' });
    }

    const session = loadSession(sessionCode);
    if (!session) {
      // Plus de création implicite : la création passe par POST /api/sessions, avec des codes aléatoires.
      auditLog('AUTH_UNKNOWN_SESSION', { sessionCode, username, ip: clientIp(req) });
      return res.status(404).json({
        error: 'Aucune session ne porte ce code.',
        unknownSession: true,
        creationCodeRequired: !!process.env.SESSION_CREATION_CODE,
      });
    }
    const roles = Object.keys(defaultPasswords());
    const matches = await Promise.all(roles.map(async key => (
      (await verifyRolePasswordAsync(key, password, session.passwords[key], session)) ? key : null
    )));
    const role = matches.find(Boolean) || null;

    if (!role) {
      recordLoginFailure(req, sessionCode);
      auditLog('AUTH_FAILURE', { sessionCode, username, ip: clientIp(req), details: 'code invalide' });
      return res.status(401).json({ error: 'Code d acces incorrect pour cette session.' });
    }

    if (role === 'guru' && session.totpSecret) {
      const otp = req.body.otp;
      if (!otp) {
        return res.json({ require2FA: true });
      }
      if (!verifyTOTP(session.totpSecret, otp, session)) {
        recordLoginFailure(req, sessionCode);
        auditLog('AUTH_FAILURE', { sessionCode, username, ip: clientIp(req), details: 'code 2FA invalide ou rejoue' });
        return res.status(401).json({ error: 'Code de double authentification incorrect.' });
      }
      saveSession(sessionCode);
    }

    const defaults = defaultRolesOf(session);
    if (defaults.includes(role) && role !== 'guru') {
      recordLoginFailure(req, sessionCode);
      auditLog('AUTH_DEFAULT_REFUSED', { sessionCode, username, role, ip: clientIp(req) });
      return res.status(403).json({
        error: "Ce code d'accès par défaut n'est plus accepté. Demandez au Guru de la session le code de votre profil.",
        defaultCodeRefused: true,
      });
    }
    const restricted = role === 'guru' && defaults.includes('guru');

    clearLoginFailures(req, sessionCode);
    auditLog('AUTH_SUCCESS', { sessionCode, username, role, ip: clientIp(req), details: restricted ? 'code guru par defaut : changement exige' : undefined });
    res.json(openUserSession(req, res, { session, sessionCode, username, role, restricted }));
  } catch (err) {
    next(err);
  }
});

app.post('/api/logout', authMiddleware, csrfMiddleware, (req, res) => {
  const session = loadSession(req.auth.sessionCode);
  closeSseClients(req.auth.sessionCode, c => c.auth.token === req.auth.token);
  if (!session) {
    activeTokens.delete(req.auth.token);
    res.clearCookie('cc_session', { path: '/' });
    return res.status(404).json({ error: 'Session introuvable.' });
  }
  delete session.users[req.auth.token];
  for (const entry of Object.values(session.levels)) {
    if (entry.lock?.token === req.auth.token) entry.lock = null;
  }
  activeTokens.delete(req.auth.token);
  notifySession(req.auth.sessionCode, 'users_updated', { users: activeUsers(session) });
  notifySession(req.auth.sessionCode, 'locks', clientAuth => ({ locks: publicLocks(session, clientAuth) }));
  auditLog('LOGOUT', { sessionCode: req.auth.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.clearCookie('cc_session', { path: '/' });
  res.json({ ok: true });
});

app.get('/api/session/:code', authMiddleware, requireSession, (req, res) => {
  const session = req.sessionData;
  const restricted = !!req.auth.restricted;
  const sinceRevs = parseSinceRevs(req.query.sinceRevs);
  res.json({
    sessionCode: req.sessionCode,
    role: req.auth.role,
    username: req.auth.username,
    levels: restricted ? {} : visibleLevels(session, req.auth, sinceRevs),
    locks: restricted ? {} : publicLocks(session, req.auth),
    users: activeUsers(session),
    passwords: null,
    security: securityPayload(session, req.auth),
    establishment: normalizeEstablishment(session.establishment),
  });
});

app.post('/api/session/:code/level/:level/lock', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = ensureLevel(session, level);
  if (!canEdit(req.auth, level, entry)) return res.status(403).json({ error: `Vous ne pouvez pas modifier le niveau ${level}.` });

  const action = req.body.action === 'release' ? 'release' : 'acquire';
  cleanupLocks(session);

  if (action === 'release') {
    if (entry.lock?.token === req.auth.token || req.auth.role === 'guru') entry.lock = null;
    auditLog('RELEASE_LOCK', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req), details: `level=${level}` });
    notifySession(req.sessionCode, 'locks', clientAuth => ({ locks: publicLocks(session, clientAuth) }));
    return res.json({ ok: true, locks: publicLocks(session, req.auth) });
  }

  if (entry.lock && entry.lock.token !== req.auth.token) {
    return res.status(409).json({ error: `Niveau verrouille par ${entry.lock.username}.`, lock: entry.lock });
  }

  entry.lock = {
    token: req.auth.token,
    username: req.auth.username,
    role: req.auth.role,
    expiresAt: Date.now() + LOCK_TTL_MS,
  };
  auditLog('ACQUIRE_LOCK', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req), details: `level=${level}` });
  notifySession(req.sessionCode, 'locks', clientAuth => ({ locks: publicLocks(session, clientAuth) }));
  res.json({ ok: true, locks: publicLocks(session, req.auth) });
});

app.put('/api/session/:code/level/:level', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = ensureLevel(session, level);
  if (!canEdit(req.auth, level, entry)) return res.status(403).json({ error: `Vous ne pouvez pas modifier le niveau ${level}.` });
  cleanupLocks(session);

  if (entry.lock && entry.lock.token !== req.auth.token) {
    return res.status(409).json({ error: `Niveau verrouille par ${entry.lock.username}.` });
  }

  if (req.body.state !== null && req.body.state !== undefined && (typeof req.body.state !== 'object' || Array.isArray(req.body.state))) {
    return res.status(400).json({ error: 'Format d etat invalide.' });
  }

  const forceUpdate = req.body.force === true;
  const baseRevision = Number(req.body.baseRevision ?? entry.revision);
  if (!forceUpdate && entry.revision && baseRevision !== entry.revision) {
    return res.status(409).json({
      error: 'Une version plus recente existe deja sur le serveur.',
      revision: entry.revision,
      state: entry.state,
    });
  }

  if (entry.state) {
    entry.history.unshift({
      savedAt: new Date().toISOString(),
      username: req.auth.username,
      revision: entry.revision,
      state: entry.state,
    });
    entry.history = entry.history.slice(0, HISTORY_LIMIT);
  }

  entry.state = req.body.state || null;
  entry.revision = (entry.revision || 0) + 1;
  entry.updatedAt = new Date().toISOString();
  entry.updatedBy = req.auth.username;
  if (entry.lock?.token === req.auth.token) entry.lock.expiresAt = Date.now() + LOCK_TTL_MS;

  maybeAutoServerVersion(session, entry, level, req.auth, 'sauvegarde');
  saveSession(req.sessionCode);
  auditLog('UPDATE_LEVEL', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req), details: `level=${level} rev=${entry.revision}` });
  notifySession(req.sessionCode, 'level_updated', { level, revision: entry.revision, updatedAt: entry.updatedAt, updatedBy: entry.updatedBy }, level);

  res.json({
    ok: true,
    level,
    revision: entry.revision,
    updatedAt: entry.updatedAt,
    updatedBy: entry.updatedBy,
    hasHistory: entry.history.length > 0,
    locks: publicLocks(session, req.auth),
  });
});

app.put('/api/session/:code/level/:level/behaviour', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = ensureLevel(session, level);
  if (!canEditBehaviour(req.auth, level, entry)) {
    return res.status(403).json({ error: `Vous ne pouvez pas modifier le comportement du niveau ${level}.` });
  }
  if (!entry.state || entry.state._type !== 'confection-classes-version') {
    return res.status(400).json({ error: 'Aucun etat de niveau disponible pour enregistrer le comportement.' });
  }

  if (req.body.state !== null && req.body.state !== undefined && (typeof req.body.state !== 'object' || Array.isArray(req.body.state))) {
    return res.status(400).json({ error: 'Format d etat invalide.' });
  }

  const forceUpdate = req.body.force === true;
  const baseRevision = Number(req.body.baseRevision ?? entry.revision);
  if (!forceUpdate && entry.revision && baseRevision !== entry.revision) {
    return res.status(409).json({
      error: 'Une version plus recente existe deja sur le serveur.',
      revision: entry.revision,
      state: entry.state,
    });
  }

  entry.history.unshift({
    savedAt: new Date().toISOString(),
    username: req.auth.username,
    revision: entry.revision,
    state: entry.state,
  });
  entry.history = entry.history.slice(0, HISTORY_LIMIT);

  const nextState = JSON.parse(JSON.stringify(entry.state));
  nextState.behaviour = nextState.behaviour || {};
  nextState.studentMeta = nextState.studentMeta || {};
  nextState.behaviour[level] = normalizeBehaviourMap(req.body.behaviour);
  nextState.studentMeta[level] = normalizeStudentMetaMap(req.body.studentMeta);
  nextState.savedAt = new Date().toISOString();

  entry.state = nextState;
  entry.revision = (entry.revision || 0) + 1;
  entry.updatedAt = new Date().toISOString();
  entry.updatedBy = req.auth.username;

  saveSession(req.sessionCode);
  auditLog('UPDATE_BEHAVIOUR', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `level=${level} rev=${entry.revision}`,
  });
  notifySession(req.sessionCode, 'level_updated', { level, revision: entry.revision, updatedAt: entry.updatedAt, updatedBy: entry.updatedBy }, level);

  res.json({
    ok: true,
    level,
    revision: entry.revision,
    updatedAt: entry.updatedAt,
    updatedBy: entry.updatedBy,
    hasHistory: entry.history.length > 0,
    locks: publicLocks(session, req.auth),
  });
});

app.put('/api/session/:code/level/:level/relations', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = ensureLevel(session, level);
  if (!canEditRelations(req.auth, level, entry)) {
    return res.status(403).json({ error: `Vous ne pouvez pas modifier les contraintes relationnelles du niveau ${level}.` });
  }
  if (!entry.state || entry.state._type !== 'confection-classes-version') {
    return res.status(400).json({ error: 'Aucun etat de niveau disponible pour enregistrer les contraintes relationnelles.' });
  }

  if (req.body.state !== null && req.body.state !== undefined && (typeof req.body.state !== 'object' || Array.isArray(req.body.state))) {
    return res.status(400).json({ error: 'Format d etat invalide.' });
  }

  const forceUpdate = req.body.force === true;
  const baseRevision = Number(req.body.baseRevision ?? entry.revision);
  if (!forceUpdate && entry.revision && baseRevision !== entry.revision) {
    return res.status(409).json({
      error: 'Une version plus recente existe deja sur le serveur.',
      revision: entry.revision,
      state: entry.state,
    });
  }

  entry.history.unshift({
    savedAt: new Date().toISOString(),
    username: req.auth.username,
    revision: entry.revision,
    state: entry.state,
  });
  entry.history = entry.history.slice(0, HISTORY_LIMIT);

  const nextState = JSON.parse(JSON.stringify(entry.state));
  nextState.relations = nextState.relations || {};
  nextState.relations[level] = normalizeRelationList(req.body.relations);
  nextState.savedAt = new Date().toISOString();

  entry.state = nextState;
  entry.revision = (entry.revision || 0) + 1;
  entry.updatedAt = new Date().toISOString();
  entry.updatedBy = req.auth.username;

  saveSession(req.sessionCode);
  auditLog('UPDATE_RELATIONS', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `level=${level} rev=${entry.revision}`,
  });
  notifySession(req.sessionCode, 'level_updated', { level, revision: entry.revision, updatedAt: entry.updatedAt, updatedBy: entry.updatedBy }, level);

  res.json({
    ok: true,
    level,
    revision: entry.revision,
    updatedAt: entry.updatedAt,
    updatedBy: entry.updatedBy,
    hasHistory: entry.history.length > 0,
    locks: publicLocks(session, req.auth),
  });
});

app.post('/api/session/:code/level/:level/restore', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = session.levels[level];
  if (!canEdit(req.auth, level, entry)) return res.status(403).json({ error: `Vous ne pouvez pas restaurer le niveau ${level}.` });
  if (!entry?.history?.length) return res.status(404).json({ error: 'Aucun historique disponible.' });
  if (entry.lock && entry.lock.token !== req.auth.token && req.auth.role !== 'guru') {
    return res.status(409).json({ error: `Niveau verrouille par ${entry.lock.username}.` });
  }

  const current = entry.state;
  const restored = entry.history.shift();
  if (current) {
    entry.history.unshift({
      savedAt: new Date().toISOString(),
      username: `Avant restauration par ${req.auth.username}`,
      revision: entry.revision,
      state: current,
    });
  }
  entry.state = restored.state;
  entry.revision = (entry.revision || 0) + 1;
  entry.updatedAt = new Date().toISOString();
  entry.updatedBy = `Restauration par ${req.auth.username}`;

  saveSession(req.sessionCode);
  auditLog('RESTORE_LEVEL', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req), details: `level=${level}` });
  notifySession(req.sessionCode, 'level_updated', { level, revision: entry.revision, updatedAt: entry.updatedAt, updatedBy: entry.updatedBy }, level);
  res.json({ ok: true, level, state: entry.state, revision: entry.revision, hasHistory: entry.history.length > 0 });
});

app.put('/api/session/:code/level/:level/workflow', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  const session = req.sessionData;
  const entry = ensureLevel(session, level);
  const action = String(req.body.action || '');
  const current = normalizeWorkflow(entry.workflow).status;

  if (action === 'submit') {
    if (req.auth.role !== 'guru' && req.auth.role !== level) {
      return res.status(403).json({ error: `Vous ne pouvez pas terminer le niveau ${level}.` });
    }
    if (current === 'validated' && req.auth.role !== 'guru') {
      return res.status(409).json({ error: 'Ce niveau est deja valide.' });
    }
    entry.workflow = { status: 'submitted', updatedAt: new Date().toISOString(), updatedBy: req.auth.username };
    if (entry.lock?.token === req.auth.token) entry.lock = null;
  } else if (action === 'validate') {
    if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut valider un niveau.' });
    entry.workflow = { status: 'validated', updatedAt: new Date().toISOString(), updatedBy: req.auth.username };
    entry.lock = null;
    maybeAutoServerVersion(session, entry, level, req.auth, 'validation');
  } else if (action === 'reopen') {
    if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut rouvrir un niveau.' });
    entry.workflow = { status: 'draft', updatedAt: new Date().toISOString(), updatedBy: req.auth.username };
  } else {
    return res.status(400).json({ error: 'Action de workflow inconnue.' });
  }

  saveSession(req.sessionCode);
  auditLog('WORKFLOW_LEVEL', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `level=${level} action=${action} status=${entry.workflow.status}`,
  });
  notifySession(req.sessionCode, 'workflow_updated', { level, workflow: entry.workflow }, level);
  res.json({ ok: true, level, workflow: entry.workflow, locks: publicLocks(session, req.auth) });
});

app.get('/api/session/:code/level/:level/student/:id/history', authMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  if (!canAccessLevel(req.auth, level)) return res.status(403).json({ error: `Vous ne pouvez pas consulter le niveau ${level}.` });
  const studentSkey = Buffer.from(req.params.id, 'hex').toString('utf8');
  const session = req.sessionData;
  const entry = session.levels[level];
  if (!entry) return res.status(404).json({ error: 'Niveau introuvable.' });

  const history = [];

  function getStudentClassFromState(state, skey) {
    if (!state || !state.data || !state.data.studentsByLevel) return null;
    const students = state.data.studentsByLevel[level] || [];
    const studentIndex = students.findIndex(s => {
      const norm = str => String(str || '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const sKey = `${norm(s.nom)}|${norm(s.prenom)}|${norm(s.origine)}`;
      return sKey === skey;
    });
    if (studentIndex === -1) return null;

    const result = state.resultByLevel?.[level];
    if (result && Array.isArray(result.classes)) {
      const cls = result.classes.find(c => Array.isArray(c.ids) && c.ids.includes(studentIndex));
      if (cls) return cls.nom;
    }
    return 'Non affecté';
  }

  if (entry.state) {
    const currentClass = getStudentClassFromState(entry.state, studentSkey);
    if (currentClass) {
      history.push({
        revision: entry.revision,
        updatedAt: entry.updatedAt,
        updatedBy: entry.updatedBy,
        classe: currentClass
      });
    }
  }

  if (Array.isArray(entry.history)) {
    for (const h of entry.history) {
      const cls = getStudentClassFromState(h.state, studentSkey);
      if (cls) {
        history.push({
          revision: h.revision,
          updatedAt: h.savedAt,
          updatedBy: h.username,
          classe: cls
        });
      }
    }
  }

  res.json({ skey: studentSkey, history });
});

app.get('/api/session/:code/level/:level/comments', authMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  if (!canAccessLevel(req.auth, level)) return res.status(403).json({ error: `Vous ne pouvez pas consulter les commentaires du niveau ${level}.` });
  const entry = ensureLevel(req.sessionData, level);
  res.json({ comments: entry.comments || [] });
});

app.post('/api/session/:code/level/:level/comments', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  const level = req.params.level;
  if (req.auth.role === 'reader' || req.auth.role === BEHAVIOUR_ROLE) return res.status(403).json({ error: 'Ce profil ne peut pas ajouter de commentaire.' });
  if (!canAccessLevel(req.auth, level)) return res.status(403).json({ error: `Vous ne pouvez pas commenter le niveau ${level}.` });
  const entry = ensureLevel(req.sessionData, level);
  const text = String(req.body.text || '').trim().slice(0, 1200);
  if (!text) return res.status(400).json({ error: 'Commentaire vide.' });
  const comment = {
    id: crypto.randomBytes(10).toString('hex'),
    createdAt: new Date().toISOString(),
    username: req.auth.username,
    role: req.auth.role,
    text,
  };
  entry.comments = [...(entry.comments || []), comment].slice(-COMMENTS_LIMIT);
  saveSession(req.sessionCode);
  auditLog('ADD_COMMENT', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `level=${level}`,
  });
  notifySession(req.sessionCode, 'comment_added', { level, comment, commentCount: entry.comments.length }, level);
  res.json({ ok: true, comment, commentCount: entry.comments.length });
});

app.put('/api/session/:code/level/:level/guru-note', authMiddleware, csrfMiddleware, requireLevel, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut modifier les notes privees.' });
  const level = req.params.level;
  const entry = ensureLevel(req.sessionData, level);
  entry.guruNote = String(req.body.note || '').trim().slice(0, 5000);
  saveSession(req.sessionCode);
  auditLog('UPDATE_GURU_NOTE', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `level=${level} chars=${entry.guruNote.length}`,
  });
  res.json({ ok: true, level, guruNote: entry.guruNote });
});

app.put('/api/session/:code/passwords', authMiddleware, csrfMiddleware, requireSession, async (req, res, next) => {
  try {
    if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut modifier les codes.' });
    const incoming = req.body.passwords || {};
    const session = req.sessionData;
    if (req.auth.restricted && !String(incoming.guru || '').trim()) {
      return res.status(400).json({ error: 'Choisissez d abord un nouveau code Guru.' });
    }
    const updates = {};
    for (const role of Object.keys(defaultPasswords())) {
      const value = String(incoming[role] || '').trim();
      if (value) {
        const reason = weakPasswordReason(role, value);
        if (reason) return res.status(400).json({ error: `Code ${role} trop faible : ${reason}.` });
        updates[role] = value;
      }
    }
    const changed = Object.keys(updates);
    if (!changed.length) return res.status(400).json({ error: 'Aucun nouveau code saisi.' });
    for (const role of changed) session.passwords[role] = await hashPasswordAsync(updates[role]);
    delete session._defaultRoles;
    // Les personnes connectées avec un code qui vient de changer doivent se reconnecter.
    let revoked = 0;
    for (const [token, auth] of activeTokens.entries()) {
      if (auth.sessionCode === req.sessionCode && token !== req.auth.token && changed.includes(auth.role)) {
        closeSseClients(req.sessionCode, c => c.auth.token === token);
        activeTokens.delete(token);
        delete session.users[token];
        revoked += 1;
      }
    }
    const own = activeTokens.get(req.auth.token);
    if (own && !defaultRolesOf(session).includes('guru')) own.restricted = false;
    saveSession(req.sessionCode);
    auditLog('UPDATE_PASSWORDS', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req), details: `roles=${changed.join('|')} deconnectes=${revoked}` });
    res.json({ ok: true, changed, revoked, security: securityPayload(session, req.auth) });
  } catch (err) {
    next(err);
  }
});

app.put('/api/session/:code/establishment', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut modifier les parametres etablissement.' });
  req.sessionData.establishment = normalizeEstablishment(req.body.establishment || {});
  saveSession(req.sessionCode);
  auditLog('UPDATE_ESTABLISHMENT', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.json({ ok: true, establishment: req.sessionData.establishment });
});

// « Tout effacer » : le Guru supprime la session et toutes ses traces (confirmation par le code et le mot EFFACER).
app.delete('/api/session/:code', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut effacer une session.' });
  const confirmCode = safeCode(req.body.confirmCode);
  const confirmText = String(req.body.confirmText || '').trim().toUpperCase();
  if (confirmCode !== req.sessionCode || confirmText !== 'EFFACER') {
    return res.status(400).json({ error: 'Confirmation incorrecte : retapez le code de session et EFFACER.' });
  }
  const removed = purgeSessionFiles(req.sessionCode);
  console.log(`[${new Date().toISOString().slice(0, 19)}] SESSION_PURGED        (code masque) ${clientIp(req)}`);
  res.clearCookie('cc_session', { path: '/' });
  res.json({ ok: true, removed });
});

app.post('/api/session/:code/2fa/setup', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Acces refuse.' });
  const secret = generateBase32Secret();
  const otpauthUrl = `otpauth://totp/ClassesConfection:${req.sessionCode}?secret=${secret}&issuer=ClassesConfection`;
  res.json({ secret, otpauthUrl });
});

app.post('/api/session/:code/2fa/enable', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Acces refuse.' });
  const { secret, code } = req.body;
  if (!secret || !code) return res.status(400).json({ error: 'Secret et code OTP obligatoires.' });
  if (!verifyTOTP(secret, code)) {
    return res.status(400).json({ error: 'Code de validation incorrect.' });
  }
  req.sessionData.totpSecret = secret;
  saveSession(req.sessionCode);
  auditLog('ENABLE_2FA', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.json({ ok: true, security: securityPayload(req.sessionData, req.auth) });
});

app.post('/api/session/:code/2fa/disable', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Acces refuse.' });
  const { code } = req.body;
  if (req.sessionData.totpSecret) {
    if (!code) return res.status(400).json({ error: 'Code OTP obligatoire pour desactiver la 2FA.' });
    if (!verifyTOTP(req.sessionData.totpSecret, code)) {
      return res.status(400).json({ error: 'Code de validation incorrect.' });
    }
  }
  req.sessionData.totpSecret = null;
  req.sessionData.lastTotpStep = null;
  saveSession(req.sessionCode);
  auditLog('DISABLE_2FA', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.json({ ok: true, security: securityPayload(req.sessionData, req.auth) });
});

app.get('/api/session/:code/audit', authMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut consulter le journal.' });
  const lines = sessionLogLines(req.sessionCode).slice(-200).reverse();
  res.json({ entries: lines });
});

app.get('/api/session/:code/audit/export', authMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut exporter le journal.' });
  const entries = sessionLogLines(req.sessionCode);
  auditLog('EXPORT_AUDIT', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.type('text/plain').send(entries.join('\n'));
});

app.get('/api/session/:code/export', authMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut exporter la session serveur.' });
  auditLog('EXPORT_SESSION', { sessionCode: req.sessionCode, username: req.auth.username, role: req.auth.role, ip: clientIp(req) });
  res.json(exportableSession(req.sessionCode, req.sessionData));
});

app.get('/api/session/:code/server-versions', authMiddleware, requireSession, (req, res) => {
  const visible = (req.sessionData.serverVersions || []).filter(v => {
    if (req.auth.role === 'guru' || req.auth.role === 'reader') return true;
    if (ALLOWED_LEVELS.has(req.auth.role)) return v.level === req.auth.role;
    return false;
  });
  const versions = visible.map(v => ({
    id: v.id,
    name: v.name,
    savedAt: v.savedAt,
    username: v.username,
    role: v.role,
    level: v.level || null,
    automatic: !!v.automatic,
    studentCount: v.studentCount || 0,
  }));
  res.json({ versions });
});

app.post('/api/session/:code/server-versions', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru' && !ALLOWED_LEVELS.has(req.auth.role)) {
    return res.status(403).json({ error: 'Ce profil ne peut pas creer de sauvegarde serveur.' });
  }
  if (req.auth.role !== 'guru') {
    const levelEntry = ensureLevel(req.sessionData, req.auth.role);
    if (!canEdit(req.auth, req.auth.role, levelEntry)) {
      return res.status(403).json({ error: `Le niveau ${req.auth.role} est en lecture seule.` });
    }
  }
  const snapshot = req.body.snapshot;
  if (!snapshot || snapshot._type !== 'confection-classes-version') {
    return res.status(400).json({ error: 'Version invalide.' });
  }

  let storedSnapshot = snapshot;
  let level = snapshot.level || null;
  if (req.auth.role !== 'guru') {
    level = req.auth.role;
    storedSnapshot = {
      _type: snapshot._type,
      v: snapshot.v,
      name: snapshot.name,
      savedAt: snapshot.savedAt,
      data: {
        studentsByLevel: { [level]: snapshot.data?.studentsByLevel?.[level] || [] },
        structByLevel: { [level]: snapshot.data?.structByLevel?.[level] || [] },
      },
      behaviour: { [level]: snapshot.behaviour?.[level] || {} },
      studentMeta: { [level]: snapshot.studentMeta?.[level] || {} },
      relations: { [level]: snapshot.relations?.[level] || [] },
      customOptions: { [level]: snapshot.customOptions?.[level] || [] },
      config: { [level]: snapshot.config?.[level] || {} },
      locks: { [level]: snapshot.locks?.[level] || {} },
      classLocks: { [level]: snapshot.classLocks?.[level] || [] },
      level,
      resultByLevel: { [level]: snapshot.resultByLevel?.[level] || null },
    };
  }

  const version = makeServerVersion({
    snapshot: storedSnapshot,
    name: req.body.name || snapshot.name || 'Sauvegarde serveur',
    auth: req.auth,
    level,
    automatic: false,
  });

  addServerVersion(req.sessionData, version);
  saveSession(req.sessionCode);
  auditLog('SAVE_SERVER_VERSION', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `name="${version.name}" students=${version.studentCount}`,
  });
  res.json({ ok: true, version: { id: version.id, name: version.name, savedAt: version.savedAt, username: version.username, role: version.role, level: version.level, automatic: false, studentCount: version.studentCount } });
});

app.get('/api/session/:code/server-versions/:id', authMiddleware, requireSession, (req, res) => {
  const version = (req.sessionData.serverVersions || []).find(v => v.id === req.params.id);
  if (!version) return res.status(404).json({ error: 'Sauvegarde serveur introuvable.' });
  if (req.auth.role !== 'guru' && version.level !== req.auth.role) {
    return res.status(403).json({ error: 'Acces refuse a cette sauvegarde serveur.' });
  }
  res.json(version.snapshot);
});

app.post('/api/session/:code/server-versions/:id/restore', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut restaurer une sauvegarde serveur nommee.' });
  const version = (req.sessionData.serverVersions || []).find(v => v.id === req.params.id);
  if (!version) return res.status(404).json({ error: 'Sauvegarde serveur introuvable.' });
  const snapshot = version.snapshot;
  const levels = version.level
    ? [version.level]
    : Object.keys(snapshot?.data?.studentsByLevel || {});
  if (!levels.length) return res.status(400).json({ error: 'Aucun niveau restaurable dans cette sauvegarde.' });

  const restored = [];
  for (const level of levels) {
    const entry = ensureLevel(req.sessionData, level);
    if (entry.state) {
      entry.history.unshift({
        savedAt: new Date().toISOString(),
        username: `Avant restauration nommee par ${req.auth.username}`,
        revision: entry.revision,
        state: entry.state,
      });
      entry.history = entry.history.slice(0, HISTORY_LIMIT);
    }
    const levelSnapshot = snapshotForLevel({ state: snapshot }, level, `Restauration ${version.name}`);
    if (!levelSnapshot) continue;
    entry.state = levelSnapshot;
    entry.revision = (entry.revision || 0) + 1;
    entry.updatedAt = new Date().toISOString();
    entry.updatedBy = `Restauration par ${req.auth.username}`;
    entry.workflow = { status: 'draft', updatedAt: new Date().toISOString(), updatedBy: req.auth.username };
    entry.lock = null;
    restored.push(level);
  }
  saveSession(req.sessionCode);
  auditLog('RESTORE_SERVER_VERSION', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `version="${version.name}" levels=${restored.join(',')}`,
  });
  res.json({ ok: true, restored, levels: visibleLevels(req.sessionData, req.auth), locks: publicLocks(req.sessionData, req.auth) });
});

app.post('/api/session/:code/disconnect-others', authMiddleware, csrfMiddleware, requireSession, (req, res) => {
  if (req.auth.role !== 'guru') return res.status(403).json({ error: 'Seul le Guru peut deconnecter les utilisateurs.' });
  const session = req.sessionData;
  let disconnected = 0;
  for (const [token, auth] of activeTokens.entries()) {
    if (auth.sessionCode === req.sessionCode && token !== req.auth.token) {
      closeSseClients(req.sessionCode, c => c.auth.token === token);
      activeTokens.delete(token);
      delete session.users[token];
      disconnected += 1;
    }
  }
  for (const entry of Object.values(session.levels)) {
    if (entry.lock && entry.lock.token !== req.auth.token) entry.lock = null;
  }
  notifySession(req.sessionCode, 'users_updated', { users: activeUsers(session) });
  notifySession(req.sessionCode, 'locks', clientAuth => ({ locks: publicLocks(session, clientAuth) }));
  auditLog('DISCONNECT_OTHERS', {
    sessionCode: req.sessionCode,
    username: req.auth.username,
    role: req.auth.role,
    ip: clientIp(req),
    details: `count=${disconnected}`,
  });
  res.json({ ok: true, disconnected, users: activeUsers(session), locks: publicLocks(session, req.auth) });
});

// === Endpoints d'administration : contrôle d'accès ===
// Middleware pour vérifier le token admin (simple, basé sur une variable d'environnement)
function adminAuthMiddleware(req, res, next) {
  const adminToken = process.env.ADMIN_TOKEN;
  if (!adminToken) {
    return res.status(403).json({ error: 'Administration non configurée (ADMIN_TOKEN manquant).' });
  }
  const token = req.headers['x-admin-token'];
  if (!token || !safeEqual(token, adminToken)) {
    auditLog('ADMIN_AUTH_FAILED', { ip: clientIp(req) });
    return res.status(403).json({ error: 'Token administrateur invalide.' });
  }
  next();
}

// GET /api/admin/status - Consulter l'état de l'application
app.get('/api/admin/status', adminAuthMiddleware, (req, res) => {
  res.json(appStatus);
});

// POST /api/admin/close - Fermer l'application
app.post('/api/admin/close', adminAuthMiddleware, express.json(), (req, res) => {
  const message = String(req.body?.message || '').trim().slice(0, 200) || null;
  appStatus = {
    isOpen: false,
    closedAt: new Date().toISOString(),
    closedBy: 'admin',
    message: message,
  };
  saveAppStatus(appStatus);
  auditLog('APP_CLOSED', { details: message || 'sans message' });
  res.json({ ok: true, status: appStatus });
});

// POST /api/admin/open - Rouvrir l'application
app.post('/api/admin/open', adminAuthMiddleware, (req, res) => {
  appStatus = {
    isOpen: true,
    closedAt: null,
    closedBy: null,
    message: null,
  };
  saveAppStatus(appStatus);
  auditLog('APP_REOPENED');
  res.json({ ok: true, status: appStatus });
});

// POST /api/admin/purge - Supprimer toutes les données
app.post('/api/admin/purge', adminAuthMiddleware, express.json(), (req, res) => {
  try {
    const confirm = req.body?.confirm;
    if (confirm !== 'PURGE_ALL_DATA') {
      return res.status(400).json({ error: 'Token de confirmation invalide.' });
    }

    // Supprimer toutes les sessions (fichiers et dossier backups)
    const sessionsDir = SESSIONS_DIR;
    if (fs.existsSync(sessionsDir)) {
      const files = fs.readdirSync(sessionsDir);
      for (const file of files) {
        const filePath = path.join(sessionsDir, file);
        const stat = fs.statSync(filePath);

        if (file === 'backups' && stat.isDirectory()) {
          // Supprimer le contenu du dossier backups
          const backupFiles = fs.readdirSync(filePath);
          for (const backupFile of backupFiles) {
            fs.unlinkSync(path.join(filePath, backupFile));
          }
        } else if (stat.isFile()) {
          // Supprimer les fichiers de session
          fs.unlinkSync(filePath);
        }
      }
    }

    // Supprimer les journaux d'activité existants
    if (fs.existsSync(LOGS_DIR)) {
      for (const file of fs.readdirSync(LOGS_DIR)) {
        const logPath = path.join(LOGS_DIR, file);
        if (fs.statSync(logPath).isFile()) fs.unlinkSync(logPath);
      }
    }

    // Réinitialiser l'état de l'app
    appStatus = {
      isOpen: true,
      closedAt: null,
      closedBy: null,
      message: null,
    };
    saveAppStatus(appStatus);

    // Vider les sessions en mémoire et déconnecter tout le monde
    closeAllSseClients();
    for (const code of Object.keys(loadedSessions)) {
      delete loadedSessions[code];
    }
    activeTokens.clear();
    loginFailures.clear();

    auditLog('DATA_PURGED', { ip: clientIp(req) });
    res.json({ ok: true, message: 'Toutes les données ont été supprimées.' });
  } catch (err) {
    console.error('[ERROR] Erreur lors de la purge:', err.message);
    auditLog('DATA_PURGE_FAILED', { ip: clientIp(req), details: err.message });
    res.status(500).json({ error: 'Erreur lors de la suppression des données.' });
  }
});

function getDirSize(dirPath) {
  try {
    let size = 0;
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      for (const file of files) {
        const filePath = path.join(dirPath, file);
        const stat = fs.statSync(filePath);
        if (stat.isFile()) size += stat.size;
        else if (stat.isDirectory()) size += getDirSize(filePath);
      }
    }
    return size;
  } catch (_) { return 0; }
}

app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    appStatus: appStatus.isOpen ? 'open' : 'closed',
  });
});

app.use((err, req, res, next) => {
  if (err?.message?.startsWith('SESSION_UNREADABLE:')) {
    return res.status(503).json({
      error: 'Les donnees de cette session ne peuvent pas etre lues (cle de chiffrement incorrecte ou fichier corrompu). Contactez l\'administrateur.',
      code: 'SESSION_UNREADABLE',
    });
  }
  // Erreurs de lecture des requêtes (JSON invalide, corps trop gros) : réponse claire, sans trace interne.
  const status = Number(err?.status || err?.statusCode) || 500;
  if (status === 413) return res.status(413).json({ error: 'Donnees trop volumineuses.' });
  if (status >= 400 && status < 500) return res.status(status).json({ error: 'Requete invalide.' });
  console.error(err);
  res.status(500).json({ error: 'Erreur serveur.' });
});

const server = app.listen(PORT, () => {
  console.log(`=== Serveur Confection des Classes HTTP demarre sur ${PORT} ===`);
});

function gracefulShutdown(signal) {
  console.log(`[shutdown] Signal ${signal} recu. Sauvegarde des sessions en cours...`);
  for (const code of Object.keys(loadedSessions)) {
    try { saveSession(code); } catch (e) { console.error(`[shutdown] Erreur sauvegarde ${code}:`, e); }
  }
  server.close(() => {
    console.log('[shutdown] Serveur arrete proprement.');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
