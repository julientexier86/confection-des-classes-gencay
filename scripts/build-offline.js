#!/usr/bin/env node
'use strict';

// Assemble une édition hors-ligne autonome (un seul fichier HTML sans serveur)
// dans dist/Outil_confection_classes_hors_ligne.html à partir des sources modulaires de public/.

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_FILE = path.join(DIST_DIR, 'Outil_confection_classes_hors_ligne.html');

function escapeClosingScript(js) {
  return js.replace(/<\/script>/gi, '<\\/script>');
}

function buildOfflineBundle() {
  let html = fs.readFileSync(path.join(PUBLIC_DIR, 'app.html'), 'utf8');
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'app.css'), 'utf8');
  const xlsxJs = fs.readFileSync(path.join(PUBLIC_DIR, 'xlsx.full.min.js'), 'utf8');
  const qrJs = fs.readFileSync(path.join(PUBLIC_DIR, 'vendor', 'qrcode.js'), 'utf8');
  const dialoguesJs = fs.readFileSync(path.join(PUBLIC_DIR, 'dialogues.js'), 'utf8');
  let appJs = fs.readFileSync(path.join(PUBLIC_DIR, 'app.js'), 'utf8');

  // Bascule automatique en mode hors-ligne local à l'ouverture
  appJs = appJs.replace(
    'const SERVER_SYNC_ENABLED = true;',
    'const SERVER_SYNC_ENABLED = false;'
  );

  const logoPath = path.join(PUBLIC_DIR, 'logo-etablissement.png');
  if (fs.existsSync(logoPath)) {
    const logoB64 = fs.readFileSync(logoPath).toString('base64');
    const dataUri = `data:image/png;base64,${logoB64}`;
    html = html.replace(/src="logo-etablissement\.png"/g, () => `src="${dataUri}"`);
  }

  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="app\.css"\s*>/i,
    () => `<style>\n${css}\n</style>`
  );
  html = html.replace(
    /<script\s+src="xlsx\.full\.min\.js"\s*><\/script>/i,
    () => `<script>\n${escapeClosingScript(xlsxJs)}\n</script>`
  );
  html = html.replace(
    /<script\s+src="vendor\/qrcode\.js"\s*><\/script>/i,
    () => `<script>\n${escapeClosingScript(qrJs)}\n</script>`
  );
  html = html.replace(
    /<script\s+src="dialogues\.js"\s*><\/script>/i,
    () => `<script>\n${escapeClosingScript(dialoguesJs)}\n</script>`
  );
  html = html.replace(
    /<script\s+src="app\.js"\s*><\/script>/i,
    () => `<script>\n${escapeClosingScript(appJs)}\n</script>`
  );

  // Vérifier la validité syntaxique de tous les blocs <script> assemblés
  const scriptBlocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  if (scriptBlocks.length !== 4) {
    throw new Error(`Nombre de blocs <script> inattendu (${scriptBlocks.length} au lieu de 4).`);
  }
  scriptBlocks.forEach((m, idx) => {
    new vm.Script(m[1], { filename: `offline-script-${idx + 1}.js` });
  });

  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, html, 'utf8');
  return { outFile: OUT_FILE, bytes: Buffer.byteLength(html, 'utf8') };
}

if (require.main === module) {
  const res = buildOfflineBundle();
  console.log(`Fichier hors-ligne généré : ${res.outFile} (${Math.round(res.bytes / 1024)} Ko)`);
}

module.exports = { buildOfflineBundle };
