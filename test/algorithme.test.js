// Tests unitaires des algorithmes métier côté client :
// CSP zéro script en ligne, dates/INE/XML Pronote, regroupement PIAL ULIS/AESH,
// diagnostic des barrettes EDT, échanges 1 contre 1, et Kit Liaison Écoles -> 6e.
'use strict';

const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const XLSX = require(path.join(ROOT, 'public', 'xlsx.full.min.js'));
global.XLSX = XLSX;

const app = require(path.join(ROOT, 'public', 'app.js'));
const { buildOfflineBundle } = require(path.join(ROOT, 'scripts', 'build-offline.js'));

beforeEach(() => {
  app.resetClientSessionState();
});

test('architecture modulaire & CSP stricte : aucun script ni gestionnaire on*= en ligne dans public/', () => {
  for (const rel of ['public/app.html', 'public/admin-panel.html', 'public/dialogues.js', 'public/app.js', 'public/admin-panel.js']) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const inlineAttrs = content.match(/\s(on(?:click|change|blur|focus|input|submit|keydown|keyup|load|error))\s*=\s*["']/gi) || [];
    assert.deepEqual(inlineAttrs, [], `attributs inline trouvés dans ${rel}`);
  }
  for (const rel of ['public/app.html', 'public/admin-panel.html']) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const scripts = [...content.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    assert.ok(scripts.length >= 1);
    for (const [, attrs, body] of scripts) {
      assert.match(attrs, /\bsrc\s*=/, `balise <script> sans src dans ${rel}`);
      assert.equal(body.trim(), '', `code JS inline dans ${rel}`);
    }
  }
  const bundle = buildOfflineBundle();
  assert.ok(fs.existsSync(bundle.outFile));
  assert.ok(bundle.bytes > 500 * 1024, 'le fichier hors-ligne autonome embarque SheetJS, CSS et JS');
});

test('dates de naissance (Excel, ISO, JJ/MM/AAAA) et INE sont conservés de l import jusqu au XML Pronote', () => {
  assert.equal(app.formatBirthDate('2015-05-14'), '14/05/2015');
  assert.equal(app.formatBirthDate('4/3/2015'), '04/03/2015');
  assert.equal(app.formatBirthDate(new Date(Date.UTC(2015, 10, 9))), '09/11/2015');
  assert.equal(app.formatBirthDate(42138), '14/05/2015');
  assert.equal(app.normalizeIne(' 123456789 ab '), '123456789AB');

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet([
    { Nom: 'DUPONT', Prénom: 'Léa', 'Né(e) le': '2015-05-14', INE: '086123456AA', Sexe: 'F', Classe: '6A', LV2: 'ESPAGNOL', 'Niveau scolaire': 'Bon' },
    { Nom: 'DUPONT', Prénom: 'Léa', 'Né(e) le': '22/09/2015', INE: '086999999BB', Sexe: 'F', Classe: '6A', LV2: 'ALLEMAND', 'Niveau scolaire': 'Moyen' },
  ]);
  XLSX.utils.book_append_sheet(wb, ws, 'Futurs 5e');

  const { imported } = app.readStudentsWorkbook(wb);
  assert.equal(imported.studentsByLevel['5e'].length, 2);
  assert.equal(imported.studentsByLevel['5e'][0].dob, '14/05/2015');
  assert.equal(imported.studentsByLevel['5e'][0].ine, '086123456AA');

  // Fusion : les deux homonymes portant des INE/dates distincts ne s'écrasent pas
  app.mergeLevelStudents('5e', imported.studentsByLevel['5e']);
  assert.equal(app.state.studentsByLevel['5e'].length, 2);

  app.state.level = '5e';
  app.state.config['5e'] = { structMode: 'manual', mNb: 2 };
  app.compute();

  const xml = app.buildPronoteXml('5e');
  assert.match(xml, /<DATE_NAISS>14\/05\/2015<\/DATE_NAISS>/);
  assert.match(xml, /<INE>086123456AA<\/INE>/);
  assert.match(xml, /<INE>086999999BB<\/INE>/);
});

test('regroupement PIAL (ULIS / AESH) sur <= 2 divisions cibles vs dispersion PAP / PPRE / PAI', () => {
  const students = [];
  for (let i = 0; i < 48; i++) {
    let acc = '';
    if (i < 5) acc = i % 2 === 0 ? 'ULIS, AESH' : 'AESH';
    else if (i < 13) acc = ['PAP', 'PPRE', 'PAI'][i % 3];
    students.push({
      nom: `ELEVE_${String(i).padStart(2, '0')}`,
      prenom: `Prenom${i}`,
      sexe: i % 2 === 0 ? 'F' : 'M',
      origine: ['6A', '6B', '6C'][i % 3],
      acc,
      lv2: '', latin: '', cham: '', chorale: '', options: ''
    });
  }
  app.state.studentsByLevel['5e'] = students;
  app.state.structByLevel['5e'] = [
    { nom: '5A', offers: [] },
    { nom: '5B', offers: [] },
    { nom: '5C', offers: [] },
    { nom: '5D', offers: [] }
  ];
  app.state.level = '5e';
  app.state.config['5e'] = {
    structMode: 'auto',
    pialClusterMax: 2,
    pialTargets: ['5B', '5C'],
    weights: { eff: 8, sex: 7, acc: 8, brass: 5, behav: 6, relation: 8, academic: 5 }
  };
  app.compute();

  const pialClasses = app.state.result.filter(c =>
    c.ids.some(id => app.isClusterAcc(app.state.students[id]))
  ).map(c => c.nom);
  assert.ok(pialClasses.length <= 2, `ULIS/AESH regroupés sur <= 2 classes (obtenu : ${pialClasses.join(', ')})`);
  assert.ok(pialClasses.every(nom => ['5B', '5C'].includes(nom)), `ULIS/AESH placés dans les cibles 5B/5C (obtenu : ${pialClasses.join(', ')})`);

  // Les 8 élèves PAP/PPRE/PAI restent quant à eux répartis sur l'ensemble des divisions
  const dispCounts = app.state.result.map(c =>
    c.ids.filter(id => app.isDispersionAcc(app.state.students[id])).length
  );
  assert.ok(Math.max(...dispCounts) - Math.min(...dispCounts) <= 2, `PAP/PPRE/PAI équilibrés : ${dispCounts.join(', ')}`);
});

test('diagnostic des barrettes EDT : classe pure OK vs barrette inutile sur 3+ divisions', () => {
  const students = Array.from({ length: 24 }, (_, i) => ({
    nom: `EL_${i}`,
    prenom: 'Test',
    sexe: i % 2 ? 'M' : 'F',
    origine: '6A',
    acc: '',
    lv2: i < 12 ? 'ALLEMAND' : 'ESPAGNOL',
    latin: i < 9 ? 'LATIN' : '',
    cham: '',
    chorale: '',
    options: ''
  }));
  const classes = [
    { nom: '5A', offers: ['ALLEMAND', 'ESPAGNOL', 'LATIN'], ids: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    { nom: '5B', offers: ['ESPAGNOL', 'LATIN'], ids: [12, 13, 14, 15, 16, 17] },
    { nom: '5C', offers: ['ESPAGNOL', 'LATIN'], ids: [18, 19, 20, 21, 22, 23] }
  ];
  // Plaçons 9 latinistes sur 3 divisions différentes (3 + 3 + 3) alors qu'un seul groupe <= 28 suffit
  classes[0].ids = [0, 1, 2, 12, 13, 14, 15, 16];
  classes[1].ids = [3, 4, 5, 17, 18, 19, 20, 21];
  classes[2].ids = [6, 7, 8, 9, 10, 11, 22, 23];

  app.state.studentsByLevel['5e'] = students;
  app.state.level = '5e';
  const diag = app.analyzeEdtBarrettes('5e', classes, students);
  const latinItem = diag.items.find(i => i.option === 'LATIN');
  assert.ok(latinItem);
  assert.equal(latinItem.total, 9);
  assert.equal(latinItem.minGroups, 1);
  assert.equal(latinItem.classesTouched, 3);
  assert.equal(latinItem.severity, 'warn');
});

test('assistant d échange 1 contre 1 : améliore la parité à effectifs constants, respecte les séparations et s annule', () => {
  const students = [
    { nom: 'FA', prenom: 'Un', sexe: 'F', origine: '6A', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'FB', prenom: 'Deux', sexe: 'F', origine: '6A', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'FC', prenom: 'Trois', sexe: 'F', origine: '6B', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'FD', prenom: 'Quatre', sexe: 'F', origine: '6B', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'MA', prenom: 'Cinq', sexe: 'M', origine: '6A', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'MB', prenom: 'Six', sexe: 'M', origine: '6A', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'MC', prenom: 'Sept', sexe: 'M', origine: '6B', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
    { nom: 'MD', prenom: 'Huit', sexe: 'M', origine: '6B', acc: '', lv2: '', latin: '', cham: '', chorale: '', options: '' },
  ];
  app.state.studentsByLevel['5e'] = students;
  app.state.level = '5e';
  app.state.classes = [{ nom: '5A', offers: [] }, { nom: '5B', offers: [] }];
  app.state.binding = new Set();
  app.state.students = app.hydrate('5e', app.state.binding, app.state.classes);
  // 5A a 4 filles, 5B a 4 garçons : effectifs égaux (4 et 4) mais parité déséquilibrée
  app.state.result = [
    { nom: '5A', offers: [], ids: [0, 1, 2, 3] },
    { nom: '5B', offers: [], ids: [4, 5, 6, 7] }
  ];
  app.state.result.forEach((c, ci) => c.ids.forEach(id => { app.state.students[id].cls = ci; }));

  // Interdire la mise ensemble de FA (0) avec MB (5) : si on échange FA vers 5B où reste MB, cet échange doit être écarté
  app.relationsOf('5e').push({ a: app.skey(students[0]), b: app.skey(students[5]), type: 'separate' });
  const swapsForFA = app.findBestSwapsForStudent(0, 4);
  // Seul l'échange FA <-> MB (qui retire MB de 5B) évite de laisser FA avec MB en 5B !
  assert.ok(swapsForFA.swaps.every(sw => sw.idB === 5), 'les échanges créant un conflit "à séparer" sont exclus');
  assert.ok(swapsForFA.swaps[0].exactGain > 0, 'l échange F <-> M améliore le score de qualité');

  // Les suggestions globales proposent aussi des échanges 1 contre 1 malgré l'égalité des effectifs
  const suggestions = app.findSuggestions(5);
  assert.ok(suggestions.some(s => s.type === 'swap'), 'Proposer corrections inclut les échanges 1 contre 1');

  const ok = app.executeStudentSwap(0, 5);
  assert.equal(ok, true);
  assert.deepEqual(app.state.result[0].ids.sort(), [1, 2, 3, 5]);
  assert.deepEqual(app.state.result[1].ids.sort(), [0, 4, 6, 7]);

  app.historyStack.undo();
  assert.deepEqual(app.state.result[0].ids.sort(), [0, 1, 2, 3]);
});

test('Kit Liaison Écoles -> 6e : génération navette, fusion multi-écoles, dédoublonnage et contraintes inter-écoles', () => {
  const wb = app.buildLiaisonWorkbook(['École de Gençay', 'École de Magné'], XLSX);
  assert.ok(wb.SheetNames.includes('Mode d\'emploi'));
  assert.equal(wb.SheetNames.length, 3);

  const htmlForm = app.buildStandaloneLiaisonHtml(['École de Gençay', 'École de Magné']);
  assert.ok(htmlForm.includes('liaison-ecole-6e'));

  // Retour JSON de l'École de Gençay + doublon mis à jour + relation vers un élève de Magné
  const jsonGencay = {
    _type: 'liaison-ecole-6e',
    version: 1,
    school: 'École de Gençay',
    students: [
      { nom: 'MARTIN', prenom: 'Léo', dob: '12/04/2015', ine: '111111111AA', sexe: 'M', academic: 'bon', acc: 'PAP', options: 'CHAM', behaviour: '1', profile: 'moteur', priority: true, separate: 'BERNARD Hugo', together: '', note: 'Très investi' },
      { nom: 'PETIT', prenom: 'Chloé', dob: '03/09/2015', ine: '222222222BB', sexe: 'F', academic: 'moyen', acc: '', options: '', behaviour: '0', profile: 'autonome', priority: false, separate: '', together: 'ROUX Emma', note: '' }
    ]
  };

  // Retour Excel de l'École de Magné (avec un doublon de MARTIN Léo renvoyé par erreur et les deux camarades cités)
  const wbMagne = XLSX.utils.book_new();
  const wsMagne = XLSX.utils.json_to_sheet([
    { "École d'origine": 'École de Magné', Nom: 'BERNARD', Prénom: 'Hugo', 'Né(e) le': '19/06/2015', INE: '333333333CC', Sexe: 'M', 'Niveau scolaire': 'Faible', "Projet d'accompagnement": 'ULIS, AESH', Comportement: 'Perturbateur' },
    { "École d'origine": 'École de Magné', Nom: 'ROUX', Prénom: 'Emma', 'Né(e) le': '25/11/2015', INE: '444444444DD', Sexe: 'F', 'Niveau scolaire': 'Bon' },
    { "École d'origine": 'École de Gençay', Nom: 'MARTIN', Prénom: 'Léo', 'Né(e) le': '12/04/2015', INE: '111111111AA', Sexe: 'M', 'Niveau scolaire': 'Bon' }
  ]);
  XLSX.utils.book_append_sheet(wbMagne, wsMagne, '6e - École de Magné');

  const rep = app.mergeLiaisonPayloads([
    { kind: 'json', data: jsonGencay, name: 'gencay.json' },
    { kind: 'workbook', wb: wbMagne, XLSXLib: XLSX, name: 'magne.xlsx' }
  ]);

  assert.equal(rep.filesProcessed, 2);
  assert.equal(rep.added, 4);
  assert.equal(rep.updated, 1, 'le doublon MARTIN Léo a été consolidé sans créer de 5e élève');
  assert.equal(rep.total6e, 4);
  assert.equal(rep.relationsCreated, 2, '1 séparation + 1 regroupement créés automatiquement');
  assert.deepEqual(rep.unresolvedRelations, []);

  const rels = app.relationsOf('6e');
  assert.equal(rels.filter(r => r.type === 'separate').length, 1);
  assert.equal(rels.filter(r => r.type === 'together').length, 1);
});
