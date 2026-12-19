// Tests du serveur : connexion, création de session, codes par défaut, droits, administration.
// Lancement : npm test   (Node 18+, aucune dépendance supplémentaire)
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.join(__dirname, '..');
const servers = [];

function startServer(env = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'confection-test-'));
  const port = 20000 + Math.floor(Math.random() * 20000);
  const child = spawn(process.execPath, ['server.js'], {
    cwd: ROOT,
    env: { PATH: process.env.PATH, PORT: String(port), DATA_DIR: dataDir, SESSION_CREATION_LIMIT: '100', ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const srv = { child, dataDir, base: `http://127.0.0.1:${port}` };
  servers.push(srv);
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + 10000;
    const tick = async () => {
      try {
        const r = await fetch(`${srv.base}/health`);
        if (r.ok) return resolve(srv);
      } catch (_) {}
      if (Date.now() > deadline) return reject(new Error('serveur non demarre'));
      setTimeout(tick, 100);
    };
    tick();
  });
}

// Petit client avec cookie et jeton CSRF.
function client(base) {
  let cookie = '';
  let csrf = '';
  return {
    async call(method, url, body, headers = {}) {
      const res = await fetch(base + url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(cookie ? { Cookie: cookie } : {}),
          ...(csrf ? { 'X-CSRF-Token': csrf } : {}),
          ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const set = res.headers.get('set-cookie');
      if (set && set.startsWith('cc_session=')) cookie = set.split(';')[0];
      const text = await res.text();
      let data = null;
      try { data = JSON.parse(text); } catch (_) { data = text; }
      if (data && data.csrfToken) csrf = data.csrfToken;
      return { status: res.status, data };
    },
    dropCsrf() { csrf = ''; },
  };
}

function writeLegacySession(srv, code, passwords) {
  fs.writeFileSync(path.join(srv.dataDir, 'sessions', `${code}.json`), JSON.stringify({ levels: {}, passwords }), 'utf8');
}

let srv;
before(async () => { srv = await startServer(); });
after(async () => {
  for (const s of servers) {
    const exited = new Promise(resolve => s.child.once('exit', resolve));
    s.child.kill();
    await exited;
    fs.rmSync(s.dataDir, { recursive: true, force: true, maxRetries: 5 });
  }
});

test('une connexion sur un code inconnu ne crée plus de session', async () => {
  const c = client(srv.base);
  const r = await c.call('POST', '/api/login', { sessionCode: 'inconnue-1', password: 'guru', username: 'X' });
  assert.equal(r.status, 404);
  assert.equal(r.data.unknownSession, true);
  assert.equal(fs.existsSync(path.join(srv.dataDir, 'sessions', 'inconnue-1.json')), false);
});

test('la création génère des codes aléatoires, montrés une seule fois', async () => {
  const c = client(srv.base);
  const r = await c.call('POST', '/api/sessions', { sessionCode: 'college-test', username: 'Mme Guru' });
  assert.equal(r.status, 201);
  assert.equal(r.data.role, 'guru');
  const codes = r.data.initialCodes;
  assert.deepEqual(Object.keys(codes).sort(), ['3e', '4e', '5e', '6e', 'guru', 'reader', 'vie-scolaire'].sort());
  for (const v of Object.values(codes)) assert.match(v, /^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/);
  assert.equal(new Set(Object.values(codes)).size, 7);
  assert.equal(r.data.passwords, null, 'aucune empreinte renvoyée');

  const g = await c.call('GET', '/api/session/college-test');
  assert.equal(g.status, 200);
  assert.equal(g.data.initialCodes, undefined);
  assert.equal(g.data.passwords, null);

  // chaque code ouvre son profil ; les anciens codes par défaut sont refusés
  const c6 = client(srv.base);
  assert.equal((await c6.call('POST', '/api/login', { sessionCode: 'college-test', password: codes['6e'], username: 'P' })).data.role, '6e');
  assert.equal((await client(srv.base).call('POST', '/api/login', { sessionCode: 'college-test', password: 'guru', username: 'P' })).status, 401);

  // une session existante ne peut pas être recréée
  assert.equal((await client(srv.base).call('POST', '/api/sessions', { sessionCode: 'college-test', username: 'Z' })).status, 409);
});

test('droits : un profil de niveau ne modifie pas un autre niveau, ni les codes', async () => {
  const g = client(srv.base);
  const codes = (await g.call('POST', '/api/sessions', { sessionCode: 'droits-test', username: 'G' })).data.initialCodes;
  const p = client(srv.base);
  await p.call('POST', '/api/login', { sessionCode: 'droits-test', password: codes['6e'], username: 'P6' });
  assert.equal((await p.call('PUT', '/api/session/droits-test/level/5e', { state: {} })).status, 403);
  assert.equal((await p.call('PUT', '/api/session/droits-test/level/6e', { state: { a: 1 } })).status, 200);
  assert.equal((await p.call('PUT', '/api/session/droits-test/passwords', { passwords: { guru: 'abcd1234efgh' } })).status, 403);
  assert.equal((await p.call('PUT', '/api/session/droits-test/establishment', { establishment: { name: 'X' } })).status, 403);
  // autre session : refus
  assert.equal((await p.call('GET', '/api/session/college-test')).status, 403);
  // sans jeton CSRF : refus
  p.dropCsrf();
  assert.equal((await p.call('PUT', '/api/session/droits-test/level/6e', { state: { a: 2 } })).status, 403);
});

test('ancienne session aux codes par défaut : profils fermés, Guru obligé de changer les codes', async () => {
  writeLegacySession(srv, 'ancienne', { guru: 'guru', reader: 'lecteur', 'vie-scolaire': 'viescolaire', '6e': 'sixieme', '5e': 'cinquieme', '4e': 'quatrieme', '3e': 'troisieme' });
  const p = client(srv.base);
  const refused = await p.call('POST', '/api/login', { sessionCode: 'ancienne', password: 'sixieme', username: 'P' });
  assert.equal(refused.status, 403);
  assert.equal(refused.data.defaultCodeRefused, true);

  const g = client(srv.base);
  const login = await g.call('POST', '/api/login', { sessionCode: 'ancienne', password: 'guru', username: 'G' });
  assert.equal(login.status, 200);
  assert.equal(login.data.security.mustChangePasswords, true);
  assert.deepEqual(login.data.levels, {});
  assert.equal((await g.call('PUT', '/api/session/ancienne/level/6e', { state: {} })).status, 423);
  assert.equal((await g.call('GET', '/api/session/ancienne/export')).status, 423);
  // le code Guru est exigé en premier
  assert.equal((await g.call('PUT', '/api/session/ancienne/passwords', { passwords: { '6e': 'six6-codez-2027' } })).status, 400);
  // code trop faible refusé
  assert.equal((await g.call('PUT', '/api/session/ancienne/passwords', { passwords: { guru: 'guru' } })).status, 400);
  const ok = await g.call('PUT', '/api/session/ancienne/passwords', { passwords: { guru: 'nouveau-guru-42', '6e': 'six6-codez-2027' } });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.data.security.defaultRoles.sort(), ['3e', '4e', '5e', 'reader', 'vie-scolaire'].sort());
  assert.equal(ok.data.security.mustChangePasswords, false);
  assert.equal((await g.call('PUT', '/api/session/ancienne/level/6e', { state: { b: 1 } })).status, 200);
  assert.equal((await client(srv.base).call('POST', '/api/login', { sessionCode: 'ancienne', password: 'six6-codez-2027', username: 'P' })).data.role, '6e');
  assert.equal((await client(srv.base).call('POST', '/api/login', { sessionCode: 'ancienne', password: 'guru', username: 'X' })).status, 401);
  // le fichier ne contient que des empreintes
  const raw = fs.readFileSync(path.join(srv.dataDir, 'sessions', 'ancienne.json'), 'utf8');
  assert.ok(!raw.includes('nouveau-guru-42'));
});

test('un changement de code déconnecte les personnes de ce profil', async () => {
  const g = client(srv.base);
  const codes = (await g.call('POST', '/api/sessions', { sessionCode: 'revoque', username: 'G' })).data.initialCodes;
  const p = client(srv.base);
  await p.call('POST', '/api/login', { sessionCode: 'revoque', password: codes['5e'], username: 'P5' });
  assert.equal((await p.call('GET', '/api/session/revoque')).status, 200);
  await g.call('PUT', '/api/session/revoque/passwords', { passwords: { '5e': 'cinq5-nouveau-9' } });
  assert.equal((await p.call('GET', '/api/session/revoque')).status, 401);
  assert.equal((await g.call('GET', '/api/session/revoque')).status, 200);
});

test('établissement et « Tout effacer »', async () => {
  const g = client(srv.base);
  await g.call('POST', '/api/sessions', { sessionCode: 'a-effacer', username: 'G' });
  const e = await g.call('PUT', '/api/session/a-effacer/establishment', { establishment: { name: 'Collège <b>Test</b>', activeLevels: ['6e', 'zz', '5e'] } });
  assert.equal(e.status, 200);
  assert.deepEqual(e.data.establishment.activeLevels, ['6e', '5e']);
  assert.equal((await g.call('GET', '/api/session/a-effacer')).data.establishment.name, 'Collège <b>Test</b>');
  assert.equal((await g.call('DELETE', '/api/session/a-effacer', { confirmCode: 'a-effacer', confirmText: 'oui' })).status, 400);
  const d = await g.call('DELETE', '/api/session/a-effacer', { confirmCode: 'a-effacer', confirmText: 'EFFACER' });
  assert.equal(d.status, 200);
  assert.equal(fs.existsSync(path.join(srv.dataDir, 'sessions', 'a-effacer.json')), false);
  assert.equal((await g.call('GET', '/api/session/a-effacer')).status, 401);
});

test('fichiers du serveur non publiés, configuration publique sans secret', async () => {
  for (const f of ['/server.js', '/package.json', '/.env', '/sessions/college-test.json', '/README_Codex.md']) {
    const r = await fetch(srv.base + f);
    assert.ok([403, 404].includes(r.status), `${f} -> ${r.status}`);
  }
  const cfg = await (await fetch(srv.base + '/api/config')).json();
  assert.equal(cfg.multiEstablishments, false);
  assert.equal(cfg.brand.name, 'Collège Jean Jaurès');
  const csp = (await fetch(srv.base + '/')).headers.get('content-security-policy');
  assert.ok(!csp.includes('qrserver'));
  assert.match(csp, /script-src 'self'(?:;|$)/, 'CSP script-src strict sans unsafe-inline');
  assert.ok(!csp.includes("script-src 'self' 'unsafe-inline'"));
});

test('corps de requête limité', async () => {
  const big = 'x'.repeat(11 * 1024 * 1024);
  const r = await fetch(srv.base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sessionCode: 'a', password: big }) });
  assert.equal(r.status, 413);
});

test('panneau d administration : désactivé sans configuration', async () => {
  const r = await fetch(srv.base + '/admin-panel.html', { headers: { Authorization: 'Basic ' + Buffer.from('admin:admin').toString('base64') } });
  assert.equal(r.status, 503);
  const s = await fetch(srv.base + '/api/admin/status?token=nimportequoi');
  assert.equal(s.status, 403);
});

test('création de sessions limitée par adresse', async () => {
  const s4 = await startServer({ SESSION_CREATION_LIMIT: '2' });
  const codes = [];
  for (let i = 0; i < 3; i++) codes.push((await client(s4.base).call('POST', '/api/sessions', { sessionCode: `limite-${i}`, username: 'G' })).status);
  assert.deepEqual(codes, [201, 201, 429]);
});

test('panneau d administration et jeton : configurés', async () => {
  const token = crypto.randomBytes(16).toString('hex');
  const s2 = await startServer({ ADMIN_PANEL_USER: 'direction', ADMIN_PANEL_PASS: 'mot:de:passe', ADMIN_TOKEN: token, SESSION_CREATION_CODE: 'cree-2027' });
  const basic = (u, p) => ({ Authorization: 'Basic ' + Buffer.from(`${u}:${p}`).toString('base64') });
  assert.equal((await fetch(s2.base + '/admin-panel.html', { headers: basic('admin', 'admin') })).status, 401);
  assert.equal((await fetch(s2.base + '/admin-panel.html', { headers: basic('direction', 'mot:de:passe') })).status, 200);
  assert.equal((await fetch(`${s2.base}/api/admin/status?token=${token}`)).status, 403, 'jeton refusé dans l adresse');
  assert.equal((await fetch(`${s2.base}/api/admin/status`, { headers: { 'X-Admin-Token': token } })).status, 200);
  // code de création exigé
  const c = client(s2.base);
  assert.equal((await c.call('POST', '/api/sessions', { sessionCode: 'avec-code', username: 'G' })).status, 403);
  assert.equal((await c.call('POST', '/api/sessions', { sessionCode: 'avec-code', username: 'G', creationCode: 'cree-2027' })).status, 201);
  assert.equal((await client(s2.base).call('POST', '/api/login', { sessionCode: 'autre', password: 'x', username: 'G' })).data.creationCodeRequired, true);
});

test('mode multi-établissements', async () => {
  const s3 = await startServer({ MULTI_ETABLISSEMENTS: '1' });
  const cfg = await (await fetch(s3.base + '/api/config')).json();
  assert.equal(cfg.multiEstablishments, true);
  assert.equal(cfg.brand, null);
  const g = client(s3.base);
  const r = await g.call('POST', '/api/sessions', { sessionCode: 'lycee-nord', username: 'G' });
  assert.equal(r.data.establishment.name, 'Établissement');
});

test('historique élève et journal : réservés aux bons profils', async () => {
  const g = client(srv.base);
  const codes = (await g.call('POST', '/api/sessions', { sessionCode: 'histo', username: 'G' })).data.initialCodes;
  const p6 = client(srv.base);
  await p6.call('POST', '/api/login', { sessionCode: 'histo', password: codes['6e'], username: 'P6' });
  await g.call('PUT', '/api/session/histo/level/5e', { state: { a: 1 } });
  const id = Buffer.from('DUPONT|LEA|').toString('hex');
  assert.equal((await p6.call('GET', `/api/session/histo/level/5e/student/${id}/history`)).status, 403);
  assert.equal((await g.call('GET', `/api/session/histo/level/5e/student/${id}/history`)).status, 200);
  assert.equal((await p6.call('GET', '/api/session/histo/audit')).status, 403);
  const audit = await g.call('GET', '/api/session/histo/audit');
  assert.equal(audit.status, 200);
  assert.ok(audit.data.entries.some(l => l.includes('SESSION_CREATED')));
  assert.ok(audit.data.entries.every(l => l.includes('"session":"histo"')));
});

test('relations : l année de signalement est conservée', async () => {
  const g = client(srv.base);
  await g.call('POST', '/api/sessions', { sessionCode: 'relations', username: 'G' });
  await g.call('PUT', '/api/session/relations/level/5e', { state: { _type: 'confection-classes-version', data: {} } });
  const r = await g.call('PUT', '/api/session/relations/level/5e/relations', { force: true, relations: [{ a: 'A|B|', b: 'C|D|', type: 'separate', since: '2025-2026' }, { a: 'A|B|', b: 'E|F|', type: 'together' }] });
  assert.equal(r.status, 200);
  const s = await g.call('GET', '/api/session/relations');
  const rels = s.data.levels['5e'].state.relations['5e'];
  assert.deepEqual(rels[0], { a: 'A|B|', b: 'C|D|', type: 'separate', since: '2025-2026' });
  assert.equal(rels[1].since, undefined);
});

test('contrôle de concurrence (baseRevision) et verrouillage après validation Guru', async () => {
  const g = client(srv.base);
  const codes = (await g.call('POST', '/api/sessions', { sessionCode: 'concurrence', username: 'Guru' })).data.initialCodes;
  const p6 = client(srv.base);
  await p6.call('POST', '/api/login', { sessionCode: 'concurrence', password: codes['6e'], username: 'Prof6' });
  const vs = client(srv.base);
  await vs.call('POST', '/api/login', { sessionCode: 'concurrence', password: codes['vie-scolaire'], username: 'VS' });

  const r1 = await p6.call('PUT', '/api/session/concurrence/level/6e', {
    baseRevision: 0,
    state: { _type: 'confection-classes-version', data: { studentsByLevel: { '6e': [{ nom: 'MARTIN', prenom: 'Lea', origine: 'CM2' }] } } },
  });
  assert.equal(r1.status, 200);
  assert.equal(r1.data.revision, 1);

  // Vie scolaire enregistre un comportement sur rev 1 -> passe à rev 2
  const r2 = await vs.call('PUT', '/api/session/concurrence/level/6e/behaviour', {
    baseRevision: 1,
    behaviour: { 'MARTIN|LEA|CM2': 1 },
    studentMeta: {},
  });
  assert.equal(r2.status, 200);
  assert.equal(r2.data.revision, 2);

  // Prof6 tente d'écraser avec l'ancienne révision 1 sans force -> 409 Conflict
  const conflict = await p6.call('PUT', '/api/session/concurrence/level/6e', {
    baseRevision: 1,
    state: { _type: 'confection-classes-version', data: {} },
  });
  assert.equal(conflict.status, 409);
  assert.equal(conflict.data.revision, 2);

  // Validation par le Guru : ni Prof6 ni Vie scolaire ne peuvent modifier le niveau validé
  await g.call('PUT', '/api/session/concurrence/level/6e/workflow', { action: 'validate' });
  assert.equal((await p6.call('PUT', '/api/session/concurrence/level/6e/behaviour', { baseRevision: 2, behaviour: {} })).status, 403);
  assert.equal((await vs.call('PUT', '/api/session/concurrence/level/6e/behaviour', { baseRevision: 2, behaviour: {} })).status, 403);
  assert.equal((await vs.call('PUT', '/api/session/concurrence/level/6e/relations', { baseRevision: 2, relations: [] })).status, 403);
  assert.equal((await p6.call('POST', '/api/session/concurrence/server-versions', { name: 'test', snapshot: { _type: 'confection-classes-version', data: {} } })).status, 403);

  // Sauvegarde serveur du Guru sur 5e : invisible dans la liste de Prof6
  await g.call('POST', '/api/session/concurrence/server-versions', {
    name: 'Archive 5e',
    snapshot: { _type: 'confection-classes-version', level: '5e', data: { studentsByLevel: { '5e': [] } } },
  });
  const vList6 = await p6.call('GET', '/api/session/concurrence/server-versions');
  assert.equal(vList6.status, 200);
  assert.ok(vList6.data.versions.every(v => v.level === '6e'));
});

test('fermeture de l application : bloque aussi les fichiers statiques, affiche le message et garde /health', async () => {
  const token = crypto.randomBytes(16).toString('hex');
  const s5 = await startServer({ ADMIN_PANEL_USER: 'dir', ADMIN_PANEL_PASS: 'secret-123', ADMIN_TOKEN: token });
  const closeRes = await fetch(`${s5.base}/api/admin/close`, {
    method: 'POST',
    headers: { 'X-Admin-Token': token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Maintenance <test> 18h' }),
  });
  assert.equal(closeRes.status, 200);

  const rootRes = await fetch(`${s5.base}/`);
  assert.equal(rootRes.status, 503);
  const rootHtml = await rootRes.text();
  assert.ok(rootHtml.includes('Maintenance &lt;test&gt; 18h'));

  const directHtmlRes = await fetch(`${s5.base}/Outil_confection_classes%20copie.html`);
  assert.equal(directHtmlRes.status, 503);

  const apiCfgRes = await fetch(`${s5.base}/api/config`);
  assert.equal(apiCfgRes.status, 503);
  assert.equal((await apiCfgRes.json()).closed, true);

  const healthRes = await fetch(`${s5.base}/health`);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.appStatus, 'closed');
  assert.equal(healthJson.memory, undefined);

  const reopenRes = await fetch(`${s5.base}/api/admin/open`, {
    method: 'POST',
    headers: { 'X-Admin-Token': token },
  });
  assert.equal(reopenRes.status, 200);
  const redirRes = await fetch(`${s5.base}/Outil_confection_classes%20copie.html`, { redirect: 'manual' });
  assert.equal(redirRes.status, 302);
  assert.equal((await fetch(`${s5.base}/Outil_confection_classes%20copie.html`)).status, 200);
});

test('synchronisation différentielle (?sinceRevs=) et flux temps réel SSE (/events)', async () => {
  const g = client(srv.base);
  await g.call('POST', '/api/sessions', { sessionCode: 'temps-reel', username: 'Guru' });
  const put1 = await g.call('PUT', '/api/session/temps-reel/level/6e', {
    baseRevision: 0,
    state: { _type: 'confection-classes-version', data: { studentsByLevel: { '6e': [{ nom: 'TEST', prenom: 'A', origine: 'CM2' }] } } },
  });
  assert.equal(put1.status, 200);
  assert.equal(put1.data.revision, 1);

  // Avec sinceRevs=6e:1, le serveur omet le lourd objet state et indique stateUnchanged: true
  const diffSame = await g.call('GET', '/api/session/temps-reel?sinceRevs=6e:1');
  assert.equal(diffSame.status, 200);
  assert.equal(diffSame.data.levels['6e'].stateUnchanged, true);
  assert.equal(diffSame.data.levels['6e'].state, undefined);

  // Avec une révision plus ancienne (6e:0), le serveur renvoie l'état complet
  const diffOld = await g.call('GET', '/api/session/temps-reel?sinceRevs=6e:0');
  assert.equal(diffOld.status, 200);
  assert.equal(diffOld.data.levels['6e'].stateUnchanged, undefined);
  assert.ok(diffOld.data.levels['6e'].state);

  // Vérification du flux SSE /api/session/temps-reel/events
  const login2 = await fetch(`${srv.base}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionCode: 'temps-reel', password: 'x', username: 'X' }),
  });
  assert.equal(login2.status, 401);

  // Ouvrir un flux SSE authentifié avec un nouveau client Guru
  const g2Session = await fetch(`${srv.base}/api/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionCode: 'sse-live', username: 'GuruSSE' }),
  });
  const sseCookie = (g2Session.headers.get('set-cookie') || '').split(';')[0];
  const sseJson = await g2Session.json();
  const ac = new AbortController();
  const sseRes = await fetch(`${srv.base}/api/session/sse-live/events`, {
    headers: { Cookie: sseCookie },
    signal: ac.signal,
  });
  assert.equal(sseRes.status, 200);
  assert.match(sseRes.headers.get('content-type') || '', /text\/event-stream/);

  const reader = sseRes.body.getReader();
  const dec = new TextDecoder();
  let buffer = '';
  // Premier paquet : commentaire SSE : connected
  const firstChunk = await reader.read();
  buffer += dec.decode(firstChunk.value || new Uint8Array(), { stream: true });
  assert.match(buffer, /:\s*connected/);

  // Déclencher un verrouillage de niveau et vérifier la réception immédiate de l'événement locks personnalisé
  await fetch(`${srv.base}/api/session/sse-live/level/6e/lock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sseCookie,
      'X-CSRF-Token': sseJson.csrfToken,
    },
    body: JSON.stringify({ action: 'acquire' }),
  });
  const secondChunk = await reader.read();
  buffer += dec.decode(secondChunk.value || new Uint8Array(), { stream: true });
  assert.match(buffer, /event:\s*locks/);
  assert.match(buffer, /"isMine":true/);
  ac.abort();
});
