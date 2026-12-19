const HAS_DOM = typeof document !== "undefined" && typeof window !== "undefined";
if (typeof globalThis.uiAlert !== "function") {
  globalThis.uiAlert = (msg) => (HAS_DOM && typeof window.alert === "function" ? Promise.resolve(window.alert(msg)) : Promise.resolve());
}
if (typeof globalThis.uiConfirm !== "function") {
  globalThis.uiConfirm = (msg) => (HAS_DOM && typeof window.confirm === "function" ? Promise.resolve(window.confirm(msg)) : Promise.resolve(true));
}
if (typeof globalThis.uiPrompt !== "function") {
  globalThis.uiPrompt = (msg, def = "") => (HAS_DOM && typeof window.prompt === "function" ? Promise.resolve(window.prompt(msg, def)) : Promise.resolve(null));
}

const DEMO = {
  "students": {
    "5e": [
      {"nom": "MARTIN", "prenom": "Camille", "dob": "14/03/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "BERNARD", "prenom": "Lucas", "dob": "22/07/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "THOMAS", "prenom": "Emma", "dob": "05/11/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "PETIT", "prenom": "Hugo", "dob": "19/01/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "ROBERT", "prenom": "Chloé", "dob": "30/04/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "RICHARD", "prenom": "Nathan", "dob": "08/09/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "ULIS, AESH", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "DURAND", "prenom": "Léa", "dob": "12/06/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "DUBOIS", "prenom": "Gabriel", "dob": "25/02/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "MOREAU", "prenom": "Manon", "dob": "03/10/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "LAURENT", "prenom": "Louis", "dob": "17/08/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "SIMON", "prenom": "Jade", "dob": "29/05/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "PAP", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "MICHEL", "prenom": "Jules", "dob": "11/12/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "LEFEBVRE", "prenom": "Louise", "dob": "07/04/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "PAP", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "LEROY", "prenom": "Arthur", "dob": "21/09/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "ROUX", "prenom": "Alice", "dob": "16/01/2015", "ine": "", "sexe": "F", "origine": "6A", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "DAVID", "prenom": "Adam", "dob": "04/06/2015", "ine": "", "sexe": "M", "origine": "6A", "acc": "ULIS", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "BERTRAND", "prenom": "Lina", "dob": "13/02/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "MOREL", "prenom": "Raphaël", "dob": "27/10/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "FOURNIER", "prenom": "Rose", "dob": "09/05/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "GIRARD", "prenom": "Maël", "dob": "18/11/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "AESH", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "BONNET", "prenom": "Anna", "dob": "02/03/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "DUPONT", "prenom": "Noah", "dob": "24/08/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "LAMBERT", "prenom": "Inès", "dob": "15/07/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "FONTAINE", "prenom": "Liam", "dob": "06/12/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "ROUSSEAU", "prenom": "Mila", "dob": "20/04/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "VINCENT", "prenom": "Ethan", "dob": "10/01/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "MULLER", "prenom": "Ambre", "dob": "28/09/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "LEFEVRE", "prenom": "Sacha", "dob": "01/06/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "PAP", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "FAURE", "prenom": "Julia", "dob": "14/11/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "ANDRE", "prenom": "Tom", "dob": "23/03/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "MERCIER", "prenom": "Zoé", "dob": "07/08/2015", "ine": "", "sexe": "F", "origine": "6B", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "BLANC", "prenom": "Gabin", "dob": "19/05/2015", "ine": "", "sexe": "M", "origine": "6B", "acc": "PPRE", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "GUERIN", "prenom": "Agathe", "dob": "12/02/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "CHAM", "chorale": "FORMATION VOCALE", "options": "FORMATION VOCALE CHAM"},
      {"nom": "BOYER", "prenom": "Paul", "dob": "26/07/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "CHAM", "chorale": "FORMATION VOCALE", "options": "FORMATION VOCALE CHAM"},
      {"nom": "GARNIER", "prenom": "Romy", "dob": "03/12/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "CHEVALIER", "prenom": "Théo", "dob": "15/04/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "FRANCOIS", "prenom": "Léonie", "dob": "29/09/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "LEGRAND", "prenom": "Victor", "dob": "08/01/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "GAUTHIER", "prenom": "Iris", "dob": "21/06/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "PAP", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "GARCIA", "prenom": "Nino", "dob": "11/10/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "PERRIN", "prenom": "Eva", "dob": "04/03/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "ROBIN", "prenom": "Yanis", "dob": "17/07/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "CLEMENT", "prenom": "Clara", "dob": "25/11/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "CHAM", "chorale": "FORMATION VOCALE", "options": "FORMATION VOCALE CHAM"},
      {"nom": "MORIN", "prenom": "Axel", "dob": "09/02/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "NICOLAS", "prenom": "Margot", "dob": "31/05/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "HENRY", "prenom": "Antoine", "dob": "14/08/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "ULIS, AESH", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""},
      {"nom": "ROUSSEL", "prenom": "Lucie", "dob": "02/10/2015", "ine": "", "sexe": "F", "origine": "6C", "acc": "", "lv2": "", "latin": "", "cham": "", "chorale": "CHANT CHORAL COLLECT", "options": "CHANT CHORAL COLLECT"},
      {"nom": "MATHIEU", "prenom": "Léo", "dob": "20/01/2015", "ine": "", "sexe": "M", "origine": "6C", "acc": "PAI", "lv2": "", "latin": "", "cham": "", "chorale": "", "options": ""}
    ]
  },
  "structures": {
    "5e": [
      {"nom": "5A", "offers": ["CHAM", "FORMATION VOCALE"]},
      {"nom": "5B", "offers": ["CHANT CHORAL COLLECT"]},
      {"nom": "5C", "offers": []},
      {"nom": "5D", "offers": []}
    ]
  }
};

const KW_LABELS = {ALLEMAND:"Allemand LV2", ESPAGNOL:"Espagnol LV2", LATIN:"Latin / LCA", GREC:"Grec", CHAM:"CHAM", "FORMATION VOCALE":"Formation vocale", "CHANT CHORAL COLLECT": "Chorale", "SECTION SPORTIVE":"Section sportive", BILANGUE:"Bilangue", THEATRE:"Théâtre", "EURO ANGLAIS":"Euro anglais", LCE:"LCE", "CLASSE ORCHESTRE":"Classe orchestre"};
const ALL_KW = ["ALLEMAND","ESPAGNOL","LATIN","GREC","CHAM","FORMATION VOCALE","CHANT CHORAL COLLECT","SECTION SPORTIVE","BILANGUE","THEATRE","EURO ANGLAIS","LCE","CLASSE ORCHESTRE"];
const ACC_TOKENS = ["PAI","PAP","PPS","PPRE","ULIS","AESH","GEVASCO"];
const CLUSTER_ACC_TOKENS = ["ULIS","AESH"];
const EDT_GROUP_MAX = 28;
const CLASS_HUES = ["--c0","--c1","--c2","--c3","--c4","--c5"];

// État client global
const state = {
  studentsByLevel: {},
  structByLevel: {},
  level: null,
  classes: [],
  result: null,
  seed: 1,
  weights: {},
  binding: new Set(),
  behaviour: {},
  studentMeta: {},
  relations: {},
  customOptions: {},
  config: {},
  resultByLevel: {},
  locks: {},
  classLocks: {},
  moveHistory: []
};
let simulationMode = false;
let simulationBackup = null;

// Undo/Redo stack
const historyStack = {
  undoQueue: [],
  redoQueue: [],
  maxSize: 15,
  pushState(actionLabel = "Action") {
    if (!state.level || !state.result) return;
    const snap = JSON.stringify({
      result: state.result,
      locks: state.locks[state.level] || {},
      classLocks: state.classLocks[state.level] || [],
      studentMeta: state.studentMeta[state.level] || {},
      relations: state.relations[state.level] || []
    });
    
    this.undoQueue.push({ label: actionLabel, snap });
    if (this.undoQueue.length > this.maxSize) this.undoQueue.shift();
    this.redoQueue = [];
    this.updateButtons();
  },
  undo() {
    if (!this.undoQueue.length) return;
    const action = this.undoQueue.pop();
    
    const currentSnap = JSON.stringify({
      result: state.result,
      locks: state.locks[state.level] || {},
      classLocks: state.classLocks[state.level] || [],
      studentMeta: state.studentMeta[state.level] || {},
      relations: state.relations[state.level] || []
    });
    this.redoQueue.push({ label: action.label, snap: currentSnap });
    
    const parsed = JSON.parse(action.snap);
    state.result = parsed.result;
    state.locks[state.level] = parsed.locks;
    state.classLocks[state.level] = parsed.classLocks;
    state.studentMeta[state.level] = parsed.studentMeta || {};
    state.relations[state.level] = parsed.relations || [];
    
    if (state.resultByLevel[state.level]) {
      state.resultByLevel[state.level].classes = state.result.map(c => ({
        nom: c.nom, offers: [...c.offers], ids: [...c.ids]
      }));
    }
    
    render(false);
    this.updateButtons();
    toast(`Annulé : ${action.label}`);
    syncLevelToServer();
  },
  redo() {
    if (!this.redoQueue.length) return;
    const action = this.redoQueue.pop();
    
    const currentSnap = JSON.stringify({
      result: state.result,
      locks: state.locks[state.level] || {},
      classLocks: state.classLocks[state.level] || [],
      studentMeta: state.studentMeta[state.level] || {},
      relations: state.relations[state.level] || []
    });
    this.undoQueue.push({ label: action.label, snap: currentSnap });
    
    const parsed = JSON.parse(action.snap);
    state.result = parsed.result;
    state.locks[state.level] = parsed.locks;
    state.classLocks[state.level] = parsed.classLocks;
    state.studentMeta[state.level] = parsed.studentMeta || {};
    state.relations[state.level] = parsed.relations || [];
    
    if (state.resultByLevel[state.level]) {
      state.resultByLevel[state.level].classes = state.result.map(c => ({
        nom: c.nom, offers: [...c.offers], ids: [...c.ids]
      }));
    }
    
    render(false);
    this.updateButtons();
    toast(`Rétabli : ${action.label}`);
    syncLevelToServer();
  },
  updateButtons() {
    if (!HAS_DOM) return;
    const u = document.getElementById("undoBtn");
    const r = document.getElementById("redoBtn");
    if (u) u.disabled = this.undoQueue.length === 0;
    if (r) r.disabled = this.redoQueue.length === 0;
  },
  clear() {
    this.undoQueue = [];
    this.redoQueue = [];
    this.updateButtons();
  }
};

const LS = (function(){try{const k="__cc_test";localStorage.setItem(k,"1");localStorage.removeItem(k);return localStorage;}catch(e){return null;}})();
const LS_KEY="confection_classes_versions";
const skey = s => s ? (norm(s.nom)+"|"+norm(s.prenom)+"|"+norm(s.origine)) : "";

function bhavOf(level,s){return (s && state.behaviour[level] && state.behaviour[level][skey(s)])||0;}
function setBhav(level,s,v){
  if(s) {
    (state.behaviour[level]=state.behaviour[level]||{})[skey(s)]=v;
    if(state.students && state.level === level) {
      const found = state.students.find(x => skey(x) === skey(s));
      if(found) found.bhav = v;
    }
  }
}
function lockOf(level,s){return (s && state.locks[level] && state.locks[level][skey(s)])||null;}
function setLock(level,s,classNom){if(s) (state.locks[level]=state.locks[level]||{})[skey(s)]=classNom;}
function clearLock(level,s){if(s && state.locks[level])delete state.locks[level][skey(s)];}
function isClassLocked(level,nom){return (state.classLocks[level]||[]).includes(nom);}
function metaOf(level,s){
  if(!s)return {priority:false, note:"", profile:"", academic:""};
  const bucket=state.studentMeta[level]=state.studentMeta[level]||{};
  const key=skey(s);
  bucket[key]=Object.assign({priority:false, note:"", profile:"", academic:""}, bucket[key]||{});
  return bucket[key];
}
function setMeta(level,s,patch){if(s)Object.assign(metaOf(level,s),patch||{});}
function relationsOf(level){state.relations[level]=Array.isArray(state.relations[level])?state.relations[level]:[];return state.relations[level];}
function classCapacity(level, className, fallback=999){
  const cfg=getConfig(level);
  const cap=Number(cfg.capacities?.[className] || 0);
  return cap>0 ? cap : fallback;
}
const RELATION_SEPARATE_PLACEMENT_PENALTY = 6000;
const RELATION_TOGETHER_PLACEMENT_PENALTY = 4500;
const RELATION_SEPARATE_SCORE_PENALTY = 16000;
const RELATION_TOGETHER_SCORE_PENALTY = 12000;
const RELATION_TOGETHER_PAIR_SCORE_PENALTY = 1400;
function relationWeightFactor(level){
  const raw = Number(getConfig(level)?.weights?.relation ?? 8);
  return Math.max(0, Math.min(10, raw)) / 8;
}
function relationLooseKeyFromStored(key){
  return String(key||"").split("|").slice(0,2).join("|");
}
function relationLooseKeyForStudent(s){
  return `${norm(s?.nom||"")}|${norm(s?.prenom||"")}`;
}
function relationStudentResolver(students){
  const exact=new Map(students.map(s=>[skey(s),s]));
  const looseBuckets=new Map();
  students.forEach(s=>{
    const k=relationLooseKeyForStudent(s);
    if(!looseBuckets.has(k))looseBuckets.set(k,[]);
    looseBuckets.get(k).push(s);
  });
  const looseUnique=new Map([...looseBuckets.entries()].filter(([,arr])=>arr.length===1).map(([k,arr])=>[k,arr[0]]));
  return key=>exact.get(key)||looseUnique.get(relationLooseKeyFromStored(key))||null;
}
function relationIndexFor(level, students){
  const resolve=relationStudentResolver(students);
  const idx={separate:new Map(),together:new Map(),relations:[]};
  const add=(map,a,b)=>{if(!map.has(a))map.set(a,new Set());map.get(a).add(b);};
  relationsOf(level).forEach(rel=>{
    const a=resolve(rel.a), b=resolve(rel.b);
    if(!a||!b||a===b)return;
    const ka=skey(a), kb=skey(b);
    idx.relations.push({type:rel.type,a,b});
    if(rel.type==="separate"){add(idx.separate,ka,kb);add(idx.separate,kb,ka);}
    if(rel.type==="together"){add(idx.together,ka,kb);add(idx.together,kb,ka);}
  });
  return idx;
}
function relationPenaltyForPlacement(level, students, s, ci){
  let p=0;
  const factor=relationWeightFactor(level);
  if(!factor)return 0;
  const idx=relationIndexFor(level, students);
  const key=skey(s);
  const separated=[...(idx.separate.get(key)||[])].map(k=>students.find(x=>skey(x)===k)).filter(x=>x&&x.cls!=null);
  const partners=[...(idx.together.get(key)||[])].map(k=>students.find(x=>skey(x)===k)).filter(x=>x&&x.cls!=null);
  separated.forEach(other=>{if(other.cls===ci)p+=RELATION_SEPARATE_PLACEMENT_PENALTY*factor;});
  if(partners.length){
    const withPartner=partners.some(other=>other.cls===ci);
    p+=withPartner ? -RELATION_TOGETHER_PLACEMENT_PENALTY*factor*.8 : RELATION_TOGETHER_PLACEMENT_PENALTY*factor;
  }
  return p;
}
function relationScorePenalty(level, students){
  const factor=relationWeightFactor(level);
  if(!factor)return 0;
  const idx=relationIndexFor(level, students);
  let score=0;
  idx.relations.forEach(rel=>{
    if(rel.a.cls==null||rel.b.cls==null)return;
    if(rel.type==="separate"&&rel.a.cls===rel.b.cls)score+=RELATION_SEPARATE_SCORE_PENALTY*factor;
    if(rel.type==="together"&&rel.a.cls!==rel.b.cls)score+=RELATION_TOGETHER_PAIR_SCORE_PENALTY*factor;
  });
  students.forEach(s=>{
    if(s.cls==null)return;
    const partners=[...(idx.together.get(skey(s))||[])].map(k=>students.find(x=>skey(x)===k)).filter(Boolean);
    if(partners.length && !partners.some(p=>p.cls===s.cls))score+=RELATION_TOGETHER_SCORE_PENALTY*factor;
  });
  return score;
}
function relationOutcomeSummary(level, students){
  const idx=relationIndexFor(level, students);
  const separateBad=[];
  const togetherLonely=[];
  idx.relations.forEach(rel=>{
    if(rel.type==="separate"&&rel.a.cls!=null&&rel.b.cls!=null&&rel.a.cls===rel.b.cls)separateBad.push(rel);
  });
  students.forEach(s=>{
    if(s.cls==null)return;
    const partners=[...(idx.together.get(skey(s))||[])].map(k=>students.find(x=>skey(x)===k)).filter(p=>p&&p.cls!=null);
    if(partners.length&&!partners.some(p=>p.cls===s.cls))togetherLonely.push({student:s,partners});
  });
  return {separateBad,togetherLonely};
}
function cloneCoreState(){
  return JSON.stringify({
    result: state.result,
    resultByLevel: state.resultByLevel,
    locks: state.locks,
    classLocks: state.classLocks,
    seed: state.seed
  });
}
function restoreCoreState(raw){
  if(!raw)return;
  const parsed=JSON.parse(raw);
  state.result=parsed.result;
  state.resultByLevel=parsed.resultByLevel||{};
  state.locks=parsed.locks||{};
  state.classLocks=parsed.classLocks||{};
  state.seed=parsed.seed||1;
  if(state.level && state.resultByLevel[state.level]) loadLevel(state.level);
  else render(false);
}
function setSimulationMode(on){
  if(on && !simulationMode) simulationBackup=cloneCoreState();
  simulationMode=!!on;
  document.getElementById("simulationStrip")?.classList.toggle("active", simulationMode);
  document.getElementById("simulationBtn").textContent=simulationMode?"Simulation active":"Mode simulation";
  updateSaveIndicator(simulationMode ? "saving" : saveState.status, simulationMode ? "Simulation non sauvegardée" : saveState.message);
}

function toggleClassLock(level,nom,memberIds){
  const arr=state.classLocks[level]=state.classLocks[level]||[];
  const i=arr.indexOf(nom);
  if(i<0){arr.push(nom);memberIds.forEach(id=>setLock(level,studentById(id),nom));}
  else{arr.splice(i,1);memberIds.forEach(id=>{const s=studentById(id);if(lockOf(level,s)===nom)clearLock(level,s);});}
}

function toast(msg){if(!HAS_DOM)return;const t=document.getElementById("toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),2200);}

/* ---------- Client HTTP + SSE temps réel pour la collaboration ---------- */
let ws = null; // Petit indicateur de compatibilite avec l'ancien code UI.
let sessionEventSource = null;
let sseConnected = false;
let connectionId = null;
let currentSessionCode = null;
let currentUsername = 'Enseignant';
let currentUserRole = null; // 'guru', 'reader', 'vie-scolaire', '6e', '5e', '4e', '3e'
let currentPasswords = null; // Uniquement si Guru
let serverLocks = {};
let serverBaseUrl = "";
let pollTimer = null;
let currentRevisionByLevel = {};
let serverLevelMeta = {};
let currentActiveUsers = [];
let securityFlags = null;
let csrfToken = null;
let saveState = { status: 'idle', message: 'Non connecté' };
let commentsByLevel = {};
let cardDensity = (LS && LS.getItem("__cc_card_density")) || "normal";
let resultViewMode = "future";
const SERVER_SYNC_ENABLED = true;
const IDLE_LOCK_MS = 30 * 60 * 1000;
let idleTimer = null;
let idleLocked = false;
const relationSaveTimers = {};
const relationSaveInFlight = {};
const relationSaveQueued = {};
const levelSaveInFlight = {};
const levelSaveQueued = {};
const levelSaveDirty = {};

function apiUrl(path) {
  return `${serverBaseUrl}${path}`;
}

async function apiFetch(path, options = {}) {
  const opts = Object.assign({
    credentials: "include",
    headers: {}
  }, options);
  if (opts.body && typeof opts.body !== "string") {
    opts.body = JSON.stringify(opts.body);
    opts.headers["Content-Type"] = "application/json";
  }
  if (csrfToken && /^(POST|PUT|PATCH|DELETE)$/i.test(opts.method || "GET")) {
    opts.headers["X-CSRF-Token"] = csrfToken;
  }
  const res = await fetch(apiUrl(path), opts);
  let data = null;
  try { data = await res.json(); } catch(e) {}
  if (!res.ok) {
    const err = new Error((data && data.error) || `Erreur HTTP ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

function markHttpOnline() {
  ws = { readyState: 1, close: disconnectCollaborativeServer };
}

function connectCollaborativeServer(serverUrl, sessionCode, password, username, otp = "") {
  if (pollTimer) clearInterval(pollTimer);
  
  let url = serverUrl.trim();
  if (!url) {
    url = window.location.origin;
  } else {
    url = url.replace(/^ws:/, "http:").replace(/^wss:/, "https:").replace(/\/$/, "");
  }
  serverBaseUrl = url;
  
  setPortalLoadingState(true);
  const body = { sessionCode, password, username };
  if (otp) body.otp = otp;
  
  hidePortalCreate();
  apiFetch("/api/login", {
    method: "POST",
    body
  }).then(async payload => {
    if (payload.require2FA) {
      setPortalLoadingState(false);
      const f = document.getElementById("portal2FAField");
      if (f) {
        f.classList.remove("hidden");
        const otpInput = document.getElementById("portalOTP");
        otpInput.focus();
        showPortalError("Veuillez saisir votre code de double authentification (2FA).");
      } else {
        const promptOtp = (await uiPrompt("Entrez votre code 2FA :"));
        if (promptOtp) {
          connectCollaborativeServer(serverUrl, sessionCode, password, username, promptOtp);
        }
      }
      return;
    }
    const f = document.getElementById("portal2FAField");
    if (f) {
      f.classList.add("hidden");
      document.getElementById("portalOTP").value = "";
    }
    await onSessionOpened(payload, { sessionCode, username, password, url });
  }).catch(err => {
    if (err.data && err.data.unknownSession) {
      setPortalLoadingState(false);
      if (document.getElementById("startupPortal").classList.contains("active")) showPortalCreate(sessionCode, !!err.data.creationCodeRequired);
      else uiAlert("Aucune session ne porte ce code. Pour en créer une, revenez à l'écran d'accueil.");
      return;
    }
    toast("Erreur de connexion au serveur");
    if (document.getElementById("startupPortal").classList.contains("active")) {
      showPortalError("Erreur lors de la tentative de connexion : " + err.message);
      setPortalLoadingState(false);
    }
  });
}

// === Établissement de la session (instance mono ou multi-établissements) ===
let instanceConfig = { multiEstablishments: false, brand: null, creationCodeRequired: false };
let currentEstablishment = null;

function activeLevels() {
  const lv = currentEstablishment && Array.isArray(currentEstablishment.activeLevels) ? currentEstablishment.activeLevels : [];
  return lv.length ? lv : ["6e", "5e", "4e", "3e"];
}

function establishmentLabel(est) {
  if (!est) return instanceConfig.multiEstablishments ? "Portail multi-établissements" : "Collège Jean Jaurès — Gençay · Académie de Poitiers";
  const place = [est.name, est.city].filter(Boolean).join(" — ");
  return [place, est.academy].filter(Boolean).join(" · ") || "Établissement";
}

function safeFilePart(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);
}

// Préfixe des fichiers exportés : nom de l'établissement en mode multi, rien sinon (noms inchangés à Gençay).
function exportPrefix() {
  if (!instanceConfig.multiEstablishments || !currentEstablishment) return "";
  const part = safeFilePart(currentEstablishment.name);
  return part ? `${part}_` : "";
}

function applyEstablishmentBranding() {
  const est = currentEstablishment;
  const label = establishmentLabel(est);
  document.title = `Confection des classes — ${est ? est.name : (instanceConfig.multiEstablishments ? "multi-établissements" : "Collège Jean Jaurès")}`;
  document.getElementById("portalBrand").textContent = est ? label : (instanceConfig.multiEstablishments ? "Portail multi-établissements" : "Collège Jean Jaurès — Gençay");
  document.getElementById("brandKicker").textContent = label;
  document.querySelectorAll(".establishment-logo").forEach(img => { img.style.display = instanceConfig.multiEstablishments ? "none" : ""; });
}

function fillEstablishmentForm() {
  const est = currentEstablishment || {};
  document.getElementById("estName").value = est.name || "";
  document.getElementById("estCity").value = est.city || "";
  document.getElementById("estAcademy").value = est.academy || "";
  document.getElementById("estYear").value = est.schoolYear || "";
  document.getElementById("estOptions").value = (est.commonOptions || []).map(optionLabel).join(", ");
  document.querySelectorAll("#estLevels input").forEach(cb => {
    cb.checked = activeLevels().includes(cb.value);
    cb.closest(".tog").classList.toggle("on", cb.checked);
  });
}

async function saveEstablishmentSettings() {
  if (currentUserRole !== "guru" || !currentSessionCode) return;
  const selected = [...document.querySelectorAll("#estLevels input:checked")].map(cb => cb.value);
  const establishment = {
    name: document.getElementById("estName").value.trim(),
    city: document.getElementById("estCity").value.trim(),
    academy: document.getElementById("estAcademy").value.trim(),
    schoolYear: document.getElementById("estYear").value.trim(),
    activeLevels: selected.length ? selected : ["6e", "5e", "4e", "3e"],
    commonOptions: document.getElementById("estOptions").value.split(/[,;]+/).map(x => x.trim()).filter(Boolean)
  };
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/establishment`, { method: "PUT", body: { establishment } });
    currentEstablishment = payload.establishment || establishment;
    applyEstablishmentBranding();
    fillEstablishmentForm();
    renderGuruDashboard();
    toast("Établissement enregistré.");
  } catch (err) {
    (await uiAlert(err.message || "Enregistrement impossible."));
  }
}

async function purgeCurrentSession() {
  if (currentUserRole !== "guru" || !currentSessionCode) return;
  const code = currentSessionCode;
  if (!(await uiConfirm(`Tout effacer pour la session « ${code} » ?\n\nSeront supprimés sur le serveur : les données des élèves, les sauvegardes automatiques, les versions, les commentaires et les lignes de journal de cette session.\n\nFaites d'abord un « Export serveur » si vous devez garder une archive.`))) return;
  const typedCode = (await uiPrompt(`Pour confirmer, retapez le code de session : ${code}`));
  if (typedCode == null) return;
  const typedWord = (await uiPrompt("Dernière sécurité : tapez EFFACER en majuscules."));
  if (typedWord == null) return;
  try {
    await apiFetch(`/api/session/${encodeURIComponent(code)}`, { method: "DELETE", body: { confirmCode: typedCode, confirmText: typedWord } });
  } catch (err) {
    (await uiAlert(err.message || "Effacement impossible."));
    return;
  }
  if (LS) ["__cc_sync_session", "__cc_sync_user", "__cc_sync_password", LS_KEY].forEach(k => LS.removeItem(k));
  currentSessionCode = null;
  currentEstablishment = null;
  applyEstablishmentBranding();
  disconnectCollaborativeServer("La session a été entièrement effacée du serveur.");
}

if (HAS_DOM && typeof fetch === "function" && window.location.protocol !== "file:") {
  fetch("/api/config", { credentials: "same-origin" })
    .then(r => r.ok ? r.json() : null)
    .then(cfg => { if (cfg) { instanceConfig = cfg; applyEstablishmentBranding(); } })
    .catch(() => {});
}

function closeSessionEvents() {
  if (sessionEventSource) {
    try { sessionEventSource.close(); } catch (_) {}
    sessionEventSource = null;
  }
  sseConnected = false;
}

function scheduleSessionPolling(intervalMs) {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(pollServerSession, intervalMs);
}

function connectSessionEvents() {
  closeSessionEvents();
  if (!HAS_DOM || typeof EventSource === "undefined" || !currentSessionCode || !ws) return;
  try {
    const es = new EventSource(apiUrl(`/api/session/${encodeURIComponent(currentSessionCode)}/events`), { withCredentials: true });
    sessionEventSource = es;
    es.addEventListener("open", () => {
      if (sessionEventSource !== es) return;
      sseConnected = true;
      const dot = document.getElementById("statusDot");
      if (dot && ws) dot.className = "status-dot online sse";
      scheduleSessionPolling(25000);
    });
    es.addEventListener("locks", ev => {
      try {
        const data = JSON.parse(ev.data || "{}");
        if (data.locks) {
          serverLocks = data.locks;
          updateLockUI();
          renderGuruDashboard();
        }
      } catch (_) {}
    });
    es.addEventListener("users_updated", ev => {
      try {
        const data = JSON.parse(ev.data || "{}");
        if (Array.isArray(data.users)) {
          updateActiveUsers(data.users);
          renderGuruDashboard();
        }
      } catch (_) {}
    });
    es.addEventListener("workflow_updated", ev => {
      try {
        const data = JSON.parse(ev.data || "{}");
        if (data.level && data.workflow) {
          if (!serverLevelMeta[data.level]) serverLevelMeta[data.level] = {};
          serverLevelMeta[data.level].workflow = data.workflow;
          updateLockUI();
          renderHome();
          renderGuruDashboard();
          renderReviewPanel();
        }
      } catch (_) {}
    });
    es.addEventListener("comment_added", ev => {
      try {
        const data = JSON.parse(ev.data || "{}");
        if (data.level) {
          if (!serverLevelMeta[data.level]) serverLevelMeta[data.level] = {};
          if (typeof data.commentCount === "number") serverLevelMeta[data.level].commentCount = data.commentCount;
          if (state.level === data.level && canAccessCurrentLevelComments()) refreshComments(data.level);
          renderHome();
          renderGuruDashboard();
        }
      } catch (_) {}
    });
    es.addEventListener("level_updated", () => {
      pollServerSession();
    });
    es.addEventListener("error", () => {
      if (sessionEventSource !== es) return;
      sseConnected = false;
      const dot = document.getElementById("statusDot");
      if (dot && ws) dot.className = "status-dot online";
      scheduleSessionPolling(8000);
    });
  } catch (_) {
    sseConnected = false;
  }
}

// Connexion ou création réussie.
async function onSessionOpened(payload, { sessionCode, username, password = "", url = serverBaseUrl, initialCodes = null } = {}) {
  markHttpOnline();
  currentSessionCode = payload.sessionCode || sessionCode;
  currentUsername = username;
  currentUserRole = payload.role;
  currentPasswords = null;
  currentRevisionByLevel = {};
  csrfToken = payload.csrfToken || csrfToken;
  securityFlags = payload.security || securityFlags;
  if (payload.security && payload.security.mustChangePasswords) {
    // Code Guru par défaut : rien n'est chargé tant que les codes n'ont pas été remplacés.
    setPortalLoadingState(false);
    showAccessCodes("change");
    return;
  }
  await processSessionPayload(payload, { initial: true, password, url });
  scheduleSessionPolling(8000);
  connectSessionEvents();
  if (initialCodes) showAccessCodes("show", initialCodes);
}

const ACCESS_ROLE_LABELS = [
  ["guru", "Guru (pilotage)"],
  ["reader", "Lecture seule"],
  ["vie-scolaire", "Vie scolaire"],
  ["6e", "Équipe 6e"],
  ["5e", "Équipe 5e"],
  ["4e", "Équipe 4e"],
  ["3e", "Équipe 3e"],
];
let accessCodesMode = null;
let accessCodesShown = null;

function generateClientAccessCode() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  for (;;) {
    const bytes = crypto.getRandomValues(new Uint8Array(12));
    const raw = Array.from(bytes, b => alphabet[b % alphabet.length]).join("");
    const code = `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
    if (/[a-z]/.test(code) && /[0-9]/.test(code)) return code;
  }
}

function accessCodesText(codes) {
  return [`Confection des classes — session « ${currentSessionCode} »`, `Adresse : ${window.location.origin}${window.location.pathname}`, ""]
    .concat(ACCESS_ROLE_LABELS.map(([role, label]) => `${label} : ${codes[role] || "—"}`))
    .join("\n");
}

function showAccessCodes(mode, codes = null) {
  accessCodesMode = mode;
  const table = document.getElementById("accessCodesTable");
  const intro = document.getElementById("accessCodesIntro");
  const okBtn = document.getElementById("accessCodesOkBtn");
  document.getElementById("accessCodesError").classList.add("hidden");
  const change = mode === "change";
  document.getElementById("accessCodesTitle").textContent = change ? "Remplacez les codes par défaut" : "Codes d'accès de la session";
  intro.innerHTML = change
    ? `La session <b>${escapeHtml(currentSessionCode)}</b> utilise encore les anciens codes par défaut, connus de tous. Des codes aléatoires vous sont proposés : vous pouvez les modifier (8 caractères minimum, lettres et chiffres), puis enregistrez-les. Les profils restés sur un code par défaut sont fermés tant qu'ils n'ont pas de nouveau code.`
    : `Notez ces codes maintenant : <b>ils ne seront plus affichés</b>. Communiquez à chaque équipe uniquement le code de son profil. Vous pourrez les changer dans l'onglet Versions.`;
  const defaults = new Set((securityFlags && securityFlags.defaultRoles) || []);
  table.innerHTML = ACCESS_ROLE_LABELS.map(([role, label]) => {
    if (change) {
      const value = defaults.has(role) || role === "guru" ? generateClientAccessCode() : "";
      const hint = defaults.has(role) || role === "guru" ? "" : "déjà personnalisé : laisser vide pour le garder";
      return `<tr><th scope="row"><label for="accessCode_${escapeHtml(role)}">${escapeHtml(label)}</label></th><td><input type="text" id="accessCode_${escapeHtml(role)}" data-role="${escapeHtml(role)}" value="${escapeHtml(value)}" placeholder="${escapeHtml(hint)}" autocomplete="off" spellcheck="false"></td></tr>`;
    }
    return `<tr><th scope="row">${escapeHtml(label)}</th><td><code>${escapeHtml((codes || {})[role] || "—")}</code></td></tr>`;
  }).join("");
  accessCodesShown = change ? null : codes;
  okBtn.textContent = change ? "Enregistrer ces codes" : "J'ai noté les codes";
  document.getElementById("accessCodesCopyBtn").style.display = change ? "none" : "";
  document.getElementById("accessCodesDownloadBtn").style.display = change ? "none" : "";
  document.getElementById("accessCodesOverlay").classList.add("active");
  const first = table.querySelector("input");
  if (first) first.focus(); else okBtn.focus();
}

async function submitAccessCodesChange() {
  const errBox = document.getElementById("accessCodesError");
  const passwords = {};
  document.querySelectorAll("#accessCodesTable input[data-role]").forEach(inp => {
    const v = inp.value.trim();
    if (v) passwords[inp.dataset.role] = v;
  });
  if (!passwords.guru) {
    errBox.textContent = "Le code Guru est obligatoire.";
    errBox.classList.remove("hidden");
    return;
  }
  try {
    await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/passwords`, { method: "PUT", body: { passwords } });
  } catch (err) {
    errBox.textContent = err.message || "Enregistrement impossible.";
    errBox.classList.remove("hidden");
    return;
  }
  accessCodesAfterChange = passwords.guru;
  showAccessCodes("show", passwords);
}
let accessCodesAfterChange = null;

function closeAccessCodes() {
  document.getElementById("accessCodesOverlay").classList.remove("active");
  accessCodesShown = null;
  if (accessCodesAfterChange) {
    // Reconnexion avec le nouveau code Guru : la session se charge normalement.
    const guruCode = accessCodesAfterChange;
    accessCodesAfterChange = null;
    connectCollaborativeServer(serverBaseUrl, currentSessionCode, guruCode, currentUsername);
  }
}

function showPortalCreate(sessionCode, creationCodeRequired) {
  showPortalError(null);
  const box = document.getElementById("portalCreateBox");
  document.getElementById("portalCreateText").innerHTML =
    `Aucune session ne porte le code <b>${escapeHtml(sessionCode)}</b>. Vérifiez l'orthographe, ou créez-la : vous en serez le Guru, et un code d'accès aléatoire sera généré pour chaque profil.`;
  document.getElementById("portalCreationCodeField").classList.toggle("hidden", !creationCodeRequired);
  box.dataset.sessionCode = sessionCode;
  box.classList.remove("hidden");
}

function hidePortalCreate() {
  const box = document.getElementById("portalCreateBox");
  if (box) box.classList.add("hidden");
}

async function createSessionFromPortal() {
  const box = document.getElementById("portalCreateBox");
  const sessionCode = box.dataset.sessionCode || document.getElementById("portalSessionCode").value.trim();
  const username = document.getElementById("portalUsername").value.trim();
  if (!username) { showPortalError("Indiquez votre nom avant de créer la session."); return; }
  const url = (LS && LS.getItem("__cc_sync_url")) || "";
  serverBaseUrl = url ? url.replace(/\/$/, "") : window.location.origin;
  setPortalLoadingState(true);
  try {
    const payload = await apiFetch("/api/sessions", {
      method: "POST",
      body: { sessionCode, username, creationCode: document.getElementById("portalCreationCode").value.trim() }
    });
    hidePortalCreate();
    await onSessionOpened(payload, { sessionCode, username, url: serverBaseUrl, initialCodes: payload.initialCodes });
  } catch (err) {
    setPortalLoadingState(false);
    if (err.data && err.data.creationCodeRequired) document.getElementById("portalCreationCodeField").classList.remove("hidden");
    showPortalError(err.message || "Création impossible.");
  }
}

async function processSessionPayload(payload, { initial = false, password = "", url = serverBaseUrl } = {}) {
  if (payload.locks) serverLocks = payload.locks;
  else if (initial) serverLocks = {};
  currentUserRole = payload.role || currentUserRole;
  currentPasswords = payload.passwords || currentPasswords;
  if (payload.levels) {
    if (initial) {
      serverLevelMeta = payload.levels;
    } else {
      const nextMeta = {};
      for (const [lvl, incoming] of Object.entries(payload.levels)) {
        const prev = serverLevelMeta[lvl] || {};
        nextMeta[lvl] = incoming.stateUnchanged
          ? Object.assign({}, prev, incoming, { state: prev.state })
          : incoming;
      }
      serverLevelMeta = nextMeta;
    }
  }
  securityFlags = payload.security || securityFlags;
  csrfToken = payload.csrfToken || csrfToken;
  if (payload.establishment) {
    const changed = JSON.stringify(payload.establishment) !== JSON.stringify(currentEstablishment);
    currentEstablishment = payload.establishment;
    if (changed) {
      applyEstablishmentBranding();
      if (currentUserRole === "guru" && (initial || !document.getElementById("establishmentSection").contains(document.activeElement))) fillEstablishmentForm();
    }
  }
  document.getElementById("establishmentSection").style.display = currentUserRole === 'guru' ? "block" : "none";
  document.getElementById("supervisionTabBtn").style.display = currentUserRole === 'guru' ? "" : "none";
          
  if (currentUserRole === 'guru') {
    document.getElementById("guruSecuritySection").style.display = "block";
    if (initial) {
      document.getElementById("pwGuru").value = "";
      document.getElementById("pwReader").value = "";
      document.getElementById("pwVieScolaire").value = "";
      document.getElementById("pw6e").value = "";
      document.getElementById("pw5e").value = "";
      document.getElementById("pw4e").value = "";
      document.getElementById("pw3e").value = "";
      generateShareLinks();
    }
    const totpActive = !!(securityFlags && securityFlags.totpActive);
    const statusText = document.getElementById("guru2faStatusText");
    if (statusText) {
      statusText.textContent = totpActive ? "Activé" : "Désactivé";
      statusText.style.color = totpActive ? "var(--good)" : "var(--bad)";
    }
    const toggleBtn = document.getElementById("guru2faToggleBtn");
    if (toggleBtn) {
      toggleBtn.style.display = totpActive ? "none" : "";
    }
    const disableArea = document.getElementById("guru2faDisableArea");
    if (disableArea) {
      disableArea.className = totpActive ? "" : "hidden";
    }
    const setupArea = document.getElementById("guru2faSetupArea");
    if (setupArea && totpActive) setupArea.classList.add("hidden");
  } else {
    document.getElementById("guruSecuritySection").style.display = "none";
  }

  if (initial) {
    document.getElementById("lockControlArea").style.display = isBehaviourRole(currentUserRole) ? "none" : "block";
    document.getElementById("serverHistorySection").style.display = isBehaviourRole(currentUserRole) ? "none" : "block";
    document.getElementById("serverVersionsSection").style.display = isBehaviourRole(currentUserRole) ? "none" : "block";
    document.getElementById("pushLocalDataBtn").onclick = async () => {
      if ((await uiConfirm("Attention : Envoyer tout votre travail local actuel sur le serveur en ligne ? Cela écrasera les données de cette session sur le serveur."))) {
        syncAllLevelsToServer(true);
      }
    };

    let serverHasData = Object.values(payload.levels || {}).some(levelData => levelData.state);
    let clientHasData = Object.keys(state.studentsByLevel).length > 0;
    let useLocalData = false;
    if (clientHasData) {
      if (!serverHasData) {
        useLocalData = true;
        toast("Session vide détectée. Envoi de vos données locales vers le serveur...");
      } else {
        useLocalData = (await uiConfirm("Des données locales existent dans votre navigateur, et des données existent aussi sur le serveur.\n\nVoulez-vous écraser le serveur avec votre travail local ?\n\nAnnuler récupère les données du serveur."));
      }
    }

    if (isBehaviourRole(currentUserRole)) {
      useLocalData = false;
      toast("Session Vie scolaire connectée : onglet Comportement modifiable.");
    }

    if (useLocalData) {
      syncAllLevelsToServer(true);
    } else {
      for (const lvl in payload.levels || {}) {
        const levelData = payload.levels[lvl];
        currentRevisionByLevel[lvl] = levelData.revision || 0;
        if (levelData.state) restoreLevelState(lvl, levelData.state);
      }
    }
    clearAutoLocalSnapshot();
  } else {
    for (const lvl in payload.levels || {}) {
      const levelData = payload.levels[lvl];
      const remoteRevision = levelData.revision || 0;
      if (remoteRevision !== (currentRevisionByLevel[lvl] || 0)) {
        currentRevisionByLevel[lvl] = remoteRevision;
        if (isRelationSavePending(lvl) || levelSaveInFlight[lvl] || levelSaveDirty[lvl]) continue;
        if (levelData.state) {
          restoreLevelState(lvl, levelData.state);
          if (state.level === lvl) loadLevel(lvl);
          toast(`Mise à jour du niveau ${lvl} reçue (${levelData.updatedBy || "serveur"})`);
        }
      }
    }
  }

  updateLoadedBadges();
  updateActiveUsers(payload.users || []);
  updateLockUI();
  renderHome();
  renderGuruDashboard();
  const roleLabel = roleLabelFor(currentUserRole);
  document.getElementById("statusDot").className = sseConnected ? "status-dot online sse" : "status-dot online";
  document.getElementById("statusText").textContent = `Session: ${currentSessionCode} (${roleLabel})`;
  document.getElementById("openSyncBtn").style.display = "none";
  document.getElementById("leaveSyncBtn").style.display = "inline-block";
  document.getElementById("pushLocalDataBtn").style.display = isBehaviourRole(currentUserRole) ? "none" : "inline-block";
  document.getElementById("syncModalOverlay").classList.remove("active");
  document.getElementById("startupPortal").classList.remove("active");
  document.getElementById("idleLock").classList.remove("active");
  idleLocked = false;
  setPortalLoadingState(false);
  showPortalError(null);
  if (LS && initial) {
    LS.setItem("__cc_sync_url", url);
    LS.setItem("__cc_sync_session", currentSessionCode);
    LS.setItem("__cc_sync_user", currentUsername);
    LS.removeItem("__cc_sync_password");
  }
  if (initial) {
    toast(`Session connectée (${roleLabel}). Synchronisation HTTP active.`);
    renderHome();
    setupBhavLevels();
    
    let levelToLoad = null;
    if (isLevelRole(currentUserRole)) {
      levelToLoad = currentUserRole;
    } else {
      levelToLoad = state.level || Object.keys(state.studentsByLevel)[0];
    }
    
    if (levelToLoad && state.studentsByLevel[levelToLoad]) {
      state.level = levelToLoad;
      loadLevel(levelToLoad);
    }

    if (isBehaviourRole(currentUserRole)) {
      switchTab("comportement");
    } else if (isLevelRole(currentUserRole)) {
      switchTab("repartition");
      openConfig();
    } else {
      switchTab("accueil");
    }
    resetIdleTimer();
  }
}

function updateLoadedBadges() {
  const loadedLevels = Object.keys(state.studentsByLevel).filter(lvl => state.studentsByLevel[lvl] && state.studentsByLevel[lvl].length > 0);
  if (loadedLevels.length > 0) {
    const dropSt = document.getElementById("dropStudents");
    dropSt.classList.add("loaded");
    dropSt.querySelector(".fn").textContent = "(Données serveur)";
  }
  const hasStructure = Object.values(state.structByLevel).some(v => v && v.length);
  if (hasStructure) {
    const dropStr = document.getElementById("dropStructure");
    dropStr.classList.add("loaded");
    dropStr.querySelector(".fn").textContent = "(Structure serveur)";
  }
}

function updateActiveUsers(users) {
  currentActiveUsers = users || [];
  const badge = document.getElementById("activeUsersBadge");
  if (users.length > 0) {
    badge.classList.remove("hidden");
    badge.textContent = `👥 ${users.length}`;
    badge.title = "Collaborateurs connectés : " + users.map(u => {
              const rLabel = roleLabelFor(u.role);
      return `${u.username} (${rLabel})`;
    }).join(', ');
  } else {
    badge.classList.add("hidden");
  }
}

function resetClientSessionState() {
  Object.assign(state, {
    studentsByLevel: {},
    structByLevel: {},
    level: null,
    classes: [],
    result: null,
    seed: 1,
    weights: {},
    binding: new Set(),
    behaviour: {},
    studentMeta: {},
    relations: {},
    customOptions: {},
    config: {},
    resultByLevel: {},
    locks: {},
    classLocks: {},
    moveHistory: []
  });
  simulationMode = false;
  simulationBackup = null;
  if (!HAS_DOM) return;
  document.getElementById("results")?.classList.add("hidden");
  document.getElementById("bhavEmpty").style.display = "block";
  document.getElementById("bhavMain").style.display = "none";
  document.getElementById("homeSummary").innerHTML = "";
  document.getElementById("homeActions").innerHTML = `<a class="btn ghost" href="docs/modes_emploi_enseignants/mode_emploi_complet.html" target="_blank" rel="noopener">Mode d'emploi général</a>`;
  document.getElementById("homeLevels").innerHTML = "";
  document.querySelectorAll(".drop").forEach(drop => {
    drop.classList.remove("loaded");
    const fn = drop.querySelector(".fn");
    if (fn) fn.textContent = "";
  });
  switchTab("accueil");
}

function buildSinceRevsParam() {
  const pairs = [];
  for (const [lvl, rev] of Object.entries(currentRevisionByLevel)) {
    const n = Number(rev);
    const hasLocalLevel = Array.isArray(state.studentsByLevel[lvl]) || !!(serverLevelMeta[lvl] && serverLevelMeta[lvl].state);
    if (Number.isInteger(n) && n > 0 && hasLocalLevel) {
      pairs.push(`${lvl}:${n}`);
    }
  }
  return pairs.join(",");
}

async function pollServerSession() {
  if (!currentSessionCode || !ws) return;
  try {
    const sinceRevs = buildSinceRevsParam();
    const qs = sinceRevs ? `?sinceRevs=${encodeURIComponent(sinceRevs)}` : "";
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}${qs}`);
    await processSessionPayload(payload, { initial: false });
  } catch (err) {
    if (err.status === 401 || err.status === 403) disconnectCollaborativeServer("Session expirée.");
  }
}

function disconnectCollaborativeServer(message) {
  closeSessionEvents();
  if (pollTimer) clearInterval(pollTimer);
  clearTimeout(idleTimer);
  pollTimer = null;
  if (currentSessionCode) {
    apiFetch("/api/logout", { method: "POST" }).catch(() => {});
  }
  document.getElementById("statusDot").className = "status-dot local";
  document.getElementById("statusText").textContent = "Déconnecté";
  updateSaveIndicator("idle", "Non connecté");
  document.getElementById("activeUsersBadge").classList.add("hidden");
  document.getElementById("openSyncBtn").style.display = "inline-block";
  document.getElementById("leaveSyncBtn").style.display = "none";
  document.getElementById("pushLocalDataBtn").style.display = "none";
  document.getElementById("lockControlArea").style.display = "none";
  document.getElementById("serverHistorySection").style.display = "none";
  document.getElementById("serverVersionsSection").style.display = "none";
  document.getElementById("readOnlyBanner").style.display = "none";
  document.getElementById("guruSecuritySection").style.display = "none";
  document.getElementById("establishmentSection").style.display = "none";
  currentUserRole = null;
  currentPasswords = null;
  serverLocks = {};
  currentRevisionByLevel = {};
  serverLevelMeta = {};
  currentActiveUsers = [];
  securityFlags = null;
  csrfToken = null;
  commentsByLevel = {};
  document.getElementById("supervisionTabBtn").style.display = "none";
  ws = null;
  clearAutoLocalSnapshot();
  if (window.location.protocol !== 'file:') {
    resetClientSessionState();
    document.getElementById("portalPassword").value = "";
    document.getElementById("startupPortal").classList.add("active");
    showPortalError(message || null);
    setPortalLoadingState(false);
  } else if (Object.keys(state.studentsByLevel).length) {
    openConfig();
  }
}

async function syncLevelToServer(attempt = 0, forcedSnap = null, forcedLevel = null, forceOverwrite = false) {
  if (!SERVER_SYNC_ENABLED) return;
  if (simulationMode) return;
  if (!ws || ws.readyState !== 1 || !(forcedLevel || state.level)) return;
  if (isBehaviourRole(currentUserRole)) return;
  const activeLevel = forcedLevel || state.level;
  const lock = serverLocks[activeLevel];
  if (lock && !lock.isMine) return;
  if (levelSaveInFlight[activeLevel] && attempt === 0) {
    levelSaveQueued[activeLevel] = true;
    return;
  }
  
  const snap = forcedSnap || snapshot(activeLevel + " - collaboratif");
  levelSaveInFlight[activeLevel] = true;
  levelSaveDirty[activeLevel] = true;
  try {
    updateSaveIndicator("saving", attempt ? "Resynchronisation..." : "Sauvegarde...");
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(activeLevel)}`, {
      method: "PUT",
      body: {
        state: snap,
        baseRevision: currentRevisionByLevel[activeLevel] ?? 0,
        force: !!forceOverwrite
      }
    });
    currentRevisionByLevel[activeLevel] = payload.revision || currentRevisionByLevel[activeLevel] || 0;
    serverLocks = payload.locks || serverLocks;
    updateLockUI();
    updateSaveIndicator("saved", `Sauvegardé ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
    levelSaveDirty[activeLevel] = false;
    renderHome();
    renderReviewPanel();
  } catch (err) {
    if (err.status === 409 && err.data && err.data.state) {
      currentRevisionByLevel[activeLevel] = err.data.revision || currentRevisionByLevel[activeLevel] || 0;
      const remoteSnap = err.data.state;
      if (attempt < 3 && remoteSnap && remoteSnap._type === "confection-classes-version") {
        const localResJson = JSON.stringify(snap.resultByLevel?.[activeLevel] || null);
        const remoteResJson = JSON.stringify(remoteSnap.resultByLevel?.[activeLevel] || null);
        if (remoteSnap.behaviour?.[activeLevel]) {
          state.behaviour[activeLevel] = remoteSnap.behaviour[activeLevel];
          snap.behaviour[activeLevel] = remoteSnap.behaviour[activeLevel];
        }
        if (remoteSnap.studentMeta?.[activeLevel]) {
          state.studentMeta[activeLevel] = remoteSnap.studentMeta[activeLevel];
          snap.studentMeta[activeLevel] = remoteSnap.studentMeta[activeLevel];
        }
        if (remoteSnap.relations?.[activeLevel]) {
          state.relations[activeLevel] = remoteSnap.relations[activeLevel];
          snap.relations[activeLevel] = remoteSnap.relations[activeLevel];
        }
        if (localResJson === remoteResJson || (await uiConfirm("Une modification plus récente a été enregistrée sur ce niveau.\n\nConfirmer : conserver votre répartition (en fusionnant les derniers comportements et relations du serveur).\nAnnuler : recharger la version du serveur."))) {
          levelSaveInFlight[activeLevel] = false;
          return syncLevelToServer(attempt + 1, snap, activeLevel, false);
        }
        restoreLevelState(activeLevel, remoteSnap);
        if (state.level === activeLevel) loadLevel(activeLevel);
        levelSaveDirty[activeLevel] = false;
        updateSaveIndicator("saved", "Version serveur rechargée");
        return;
      }
      updateSaveIndicator("error", "Sauvegarde à relancer");
      toast("Le serveur a changé pendant la sauvegarde. Vos données locales sont conservées : cliquez sur Pousser local -> serveur pour forcer l'envoi.");
      return;
    }
    updateSaveIndicator("error", "Erreur sauvegarde");
    toast(err.message || "Sauvegarde serveur impossible.");
  } finally {
    levelSaveInFlight[activeLevel] = false;
    if (levelSaveQueued[activeLevel]) {
      levelSaveQueued[activeLevel] = false;
      syncLevelToServer(0, null, activeLevel, false);
    }
  }
}

async function syncBehaviourToServer(level, attempt = 0, forcedBehaviour = null, forcedMeta = null) {
  if (!SERVER_SYNC_ENABLED) return;
  if (simulationMode) return;
  if (!ws || ws.readyState !== 1 || !level) return;
  if (!canEditBehaviourLevel(level)) return;
  const behaviourSnapshot = forcedBehaviour || JSON.parse(JSON.stringify(state.behaviour[level] || {}));
  const metaSnapshot = forcedMeta || JSON.parse(JSON.stringify(state.studentMeta[level] || {}));
  try {
    updateSaveIndicator("saving", "Sauvegarde comportement...");
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(level)}/behaviour`, {
      method: "PUT",
      body: {
        behaviour: behaviourSnapshot,
        studentMeta: metaSnapshot,
        baseRevision: currentRevisionByLevel[level] ?? 0,
        source: "client"
      }
    });
    currentRevisionByLevel[level] = payload.revision || currentRevisionByLevel[level] || 0;
    serverLocks = payload.locks || serverLocks;
    updateSaveIndicator("saved", `Comportement sauvegardé ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
    renderHome();
  } catch (err) {
    if (err.status === 409 && err.data && err.data.state) {
      currentRevisionByLevel[level] = err.data.revision || currentRevisionByLevel[level] || 0;
      if (attempt < 3) {
        return syncBehaviourToServer(level, attempt + 1, behaviourSnapshot, metaSnapshot);
      }
      updateSaveIndicator("error", "Comportement à relancer");
      toast("Le serveur a changé pendant la sauvegarde comportement. Vos modifications locales sont conservées.");
      return;
    }
    updateSaveIndicator("error", "Erreur sauvegarde comportement");
    toast(err.message || "Sauvegarde comportement impossible.");
  }
}

function cloneRelations(level) {
  return JSON.parse(JSON.stringify(state.relations[level] || []));
}

function isRelationSavePending(level) {
  return !!(relationSaveTimers[level] || relationSaveInFlight[level] || relationSaveQueued[level]);
}

function syncRelationsToServer(level) {
  if (!SERVER_SYNC_ENABLED) return;
  if (!level) return;
  clearTimeout(relationSaveTimers[level]);
  relationSaveTimers[level] = setTimeout(() => flushRelationsToServer(level), 450);
  updateSaveIndicator("saving", "Relations en attente...");
}

async function flushRelationsToServer(level, attempt = 0) {
  if (!SERVER_SYNC_ENABLED) return;
  if (simulationMode) return;
  if (!ws || ws.readyState !== 1 || !level) return;
  if (!canEditRelationsLevel(level)) return;
  clearTimeout(relationSaveTimers[level]);
  relationSaveTimers[level] = null;
  if (relationSaveInFlight[level]) {
    relationSaveQueued[level] = true;
    return;
  }
  relationSaveInFlight[level] = true;
  const relationsSnapshot = cloneRelations(level);
  try {
    updateSaveIndicator("saving", "Sauvegarde relations...");
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(level)}/relations`, {
      method: "PUT",
      body: {
        relations: relationsSnapshot,
        baseRevision: currentRevisionByLevel[level] ?? 0,
        source: "client"
      }
    });
    currentRevisionByLevel[level] = payload.revision || currentRevisionByLevel[level] || 0;
    serverLocks = payload.locks || serverLocks;
    updateSaveIndicator("saved", `Relations sauvegardées ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
    renderHome();
  } catch (err) {
    if (err.status === 409 && err.data && err.data.state) {
      currentRevisionByLevel[level] = err.data.revision || currentRevisionByLevel[level] || 0;
      if (attempt < 2) {
        relationSaveInFlight[level] = false;
        state.relations[level] = relationsSnapshot;
        return flushRelationsToServer(level, attempt + 1);
      }
    }
    updateSaveIndicator("error", "Erreur sauvegarde relations");
    toast(err.message || "Sauvegarde des relations impossible.");
  } finally {
    relationSaveInFlight[level] = false;
    if (relationSaveQueued[level]) {
      relationSaveQueued[level] = false;
      syncRelationsToServer(level);
    }
  }
}

function syncAllLevelsToServer(forceOverwrite = false) {
  if (!SERVER_SYNC_ENABLED) return;
  if (simulationMode) return;
  if (!ws || ws.readyState !== 1) return;
  if (isBehaviourRole(currentUserRole)) return;
  let levels = Object.keys(state.studentsByLevel);
  if (isLevelRole(currentUserRole)) {
    levels = levels.filter(lvl => lvl === currentUserRole);
  }
  levels.forEach(async lvl => {
    const snap = snapshot(lvl + " - synchronisation globale");
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        updateSaveIndicator("saving", attempt ? "Resynchronisation..." : "Sauvegarde...");
        const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(lvl)}`, {
          method: "PUT",
          body: {
            state: snap,
            baseRevision: currentRevisionByLevel[lvl] ?? 0,
            force: !!forceOverwrite
          }
        });
        currentRevisionByLevel[lvl] = payload.revision || currentRevisionByLevel[lvl] || 0;
        updateSaveIndicator("saved", `Sauvegardé ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
        return;
      } catch (err) {
        if (err.status === 409 && err.data) {
          currentRevisionByLevel[lvl] = err.data.revision || currentRevisionByLevel[lvl] || 0;
          continue;
        }
        updateSaveIndicator("error", "Erreur sauvegarde");
        toast(`Sauvegarde ${lvl} impossible : ${err.message}`);
        return;
      }
    }
    updateSaveIndicator("error", "Sauvegarde à relancer");
    toast(`Le niveau ${lvl} a changé sur le serveur. Vos données locales sont conservées : relancez la sauvegarde serveur.`);
  });
}

function restoreLevelState(lvl, snap) {
  state.studentsByLevel[lvl] = snap.data.studentsByLevel[lvl] || [];
  state.structByLevel[lvl] = snap.data.structByLevel[lvl] || [];
  state.behaviour[lvl] = snap.behaviour[lvl] || {};
  state.studentMeta[lvl] = snap.studentMeta?.[lvl] || {};
  state.relations[lvl] = snap.relations?.[lvl] || [];
  state.customOptions[lvl] = snap.customOptions?.[lvl] || state.customOptions[lvl] || [];
  state.config[lvl] = snap.config[lvl] || {};
  state.locks[lvl] = snap.locks[lvl] || {};
  state.classLocks[lvl] = snap.classLocks[lvl] || [];
  state.resultByLevel[lvl] = snap.resultByLevel[lvl] || null;
}

function updateLockUI() {
  const banner = document.getElementById("readOnlyBanner");
  const lockBtn = document.getElementById("lockLevelBtn");
  const unlockBtn = document.getElementById("unlockLevelBtn");
  const submitBtn = document.getElementById("submitLevelBtn");
  const validateBtn = document.getElementById("validateLevelBtn");
  const reopenBtn = document.getElementById("reopenLevelBtn");
  const workflowStrip = document.getElementById("workflowStrip");
  const commentsPanel = document.getElementById("levelComments");
  if (!state.level) return;
  
  const lock = serverLocks[state.level];
  const isOnline = ws && ws.readyState === 1;
  const workflow = getLevelWorkflow(state.level);
  const workflowLabel = workflowLabelFor(workflow.status);
  workflowStrip.innerHTML = isOnline ? `<span class="status-pill ${escapeHtml(workflow.status)}">${escapeHtml(workflowLabel)}</span><span>${workflow.updatedBy ? `mis à jour par ${escapeHtml(workflow.updatedBy)}` : "niveau en préparation"}</span>` : "";
  submitBtn.style.display = "none";
  validateBtn.style.display = "none";
  reopenBtn.style.display = "none";
  
  if (!isOnline) {
    banner.style.display = "none";
    if (commentsPanel) commentsPanel.style.display = "none";
    setFormReadOnly(false);
    return;
  }
  if (commentsPanel) commentsPanel.style.display = canAccessCurrentLevelComments() ? "block" : "none";
  if (currentUserRole === 'guru') {
    validateBtn.style.display = workflow.status === 'submitted' ? "inline-flex" : "none";
    reopenBtn.style.display = workflow.status !== 'draft' ? "inline-flex" : "none";
  } else if (currentUserRole === state.level && workflow.status === 'draft') {
    submitBtn.style.display = "inline-flex";
  }
  if (isLevelRole(currentUserRole) && workflow.status !== 'draft') {
    banner.style.display = "flex";
    document.getElementById("lockedLevelName").textContent = state.level.replace('e', 'ème');
    document.getElementById("lockOwnerName").textContent = workflow.status === 'validated' ? "Guru (niveau validé)" : "Guru (niveau transmis pour validation)";
    lockBtn.style.display = "none";
    unlockBtn.style.display = "none";
    setFormReadOnly(true);
    return;
  }
  
  // Restriction de rôle : si l'enseignant n'a pas le droit sur ce niveau, c'est lecture seule obligatoire !
  if (currentUserRole === 'reader') {
    banner.style.display = "flex";
    document.getElementById("lockedLevelName").textContent = state.level.replace('e', 'ème');
    document.getElementById("lockOwnerName").textContent = "Lecteur (consultation uniquement)";
    lockBtn.style.display = "none";
    unlockBtn.style.display = "none";
    setFormReadOnly(true);
    return;
  }

  if (isBehaviourRole(currentUserRole)) {
    banner.style.display = "flex";
    document.getElementById("lockedLevelName").textContent = state.level.replace('e', 'ème');
    document.getElementById("lockOwnerName").textContent = "Vie scolaire (répartition en lecture seule)";
    lockBtn.style.display = "none";
    unlockBtn.style.display = "none";
    setFormReadOnly(true);
    return;
  }

  if (isLevelRole(currentUserRole) && state.level !== currentUserRole) {
    banner.style.display = "flex";
    document.getElementById("lockedLevelName").textContent = state.level.replace('e', 'ème');
    document.getElementById("lockOwnerName").textContent = "Administrateur (Lecture seule obligatoire pour votre rôle)";
    lockBtn.style.display = "none";
    unlockBtn.style.display = "none";
    setFormReadOnly(true);
    return;
  }
  
  if (lock) {
    if (lock.isMine) {
      banner.style.display = "none";
      lockBtn.style.display = "none";
      unlockBtn.style.display = "inline-flex";
      setFormReadOnly(false);
    } else {
      banner.style.display = "flex";
      document.getElementById("lockedLevelName").textContent = state.level.replace('e', 'ème');
      document.getElementById("lockOwnerName").textContent = lock.username;
      lockBtn.style.display = "none";
      unlockBtn.style.display = "none";
      setFormReadOnly(true);
    }
  } else {
    banner.style.display = "none";
    lockBtn.style.display = "inline-flex";
    unlockBtn.style.display = "none";
    setFormReadOnly(true);
  }
}

function canAccessCurrentLevelComments() {
  return !!(ws && ws.readyState === 1 && state.level && (currentUserRole === 'guru' || currentUserRole === 'reader' || isBehaviourRole(currentUserRole) || currentUserRole === state.level));
}

function canWriteCurrentLevelComments() {
  return !!(ws && ws.readyState === 1 && state.level && (currentUserRole === 'guru' || currentUserRole === state.level));
}

function getLevelWorkflow(level) {
  return (serverLevelMeta[level] && serverLevelMeta[level].workflow) || { status: 'draft', updatedAt: null, updatedBy: null };
}

function workflowLabelFor(status) {
  return status === 'validated' ? 'Validé' : (status === 'submitted' ? 'À relire' : 'En cours');
}

function workflowProgress(status) {
  return status === 'validated' ? 100 : (status === 'submitted' ? 66 : 33);
}

function isLevelRole(role) {
  return ["6e","5e","4e","3e"].includes(role);
}

function isBehaviourRole(role) {
  return role === "vie-scolaire";
}

function canEditBehaviourLevel(level) {
  if (!level) return false;
  if (ws && ws.readyState === 1 && currentUserRole !== 'guru' && getLevelWorkflow(level).status === 'validated') return false;
  if (isBehaviourRole(currentUserRole)) return true;
  return !state.readOnly;
}

function canEditRelationsLevel(level) {
  if (!level) return false;
  if (ws && ws.readyState === 1 && currentUserRole !== 'guru' && getLevelWorkflow(level).status === 'validated') return false;
  if (isBehaviourRole(currentUserRole)) return true;
  return !state.readOnly;
}

function roleLabelFor(role) {
  if (role === 'guru') return 'Guru';
  if (role === 'reader') return 'Lecteur';
  if (isBehaviourRole(role)) return 'Vie scolaire';
  if (isLevelRole(role)) return `Resp. ${levelDisplay(role)}`;
  return role || 'Local';
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

async function refreshComments(level = state.level) {
  const list = document.getElementById("commentsList");
  if (!list || !level || !canAccessCurrentLevelComments()) return;
  const form = document.querySelector("#levelComments .comment-form");
  if (form) form.style.display = canWriteCurrentLevelComments() ? "grid" : "none";
  list.innerHTML = `<div class="comment-item"><div class="comment-meta">Chargement...</div></div>`;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(level)}/comments`);
    commentsByLevel[level] = payload.comments || [];
    renderComments(level);
  } catch (err) {
    list.innerHTML = `<div class="comment-item"><div class="comment-meta">${escapeHtml(err.message || "Commentaires indisponibles.")}</div></div>`;
  }
}

function renderComments(level = state.level) {
  const list = document.getElementById("commentsList");
  if (!list) return;
  const comments = commentsByLevel[level] || [];
  if (!comments.length) {
    list.innerHTML = `<div class="comment-item"><div class="comment-meta">Aucun commentaire pour ce niveau.</div></div>`;
    return;
  }
  list.innerHTML = comments.slice().reverse().map(comment => {
    const when = comment.createdAt ? new Date(comment.createdAt).toLocaleString('fr-FR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }) : "";
    const role = roleLabelFor(comment.role);
    return `<div class="comment-item">
      <div class="comment-meta">${escapeHtml(comment.username)} · ${escapeHtml(role)} · ${escapeHtml(when)}</div>
      <div>${escapeHtml(comment.text).replace(/\n/g, "<br>")}</div>
    </div>`;
  }).join("");
}

async function sendLevelComment() {
  if (!canWriteCurrentLevelComments()) return;
  const input = document.getElementById("commentText");
  const text = input.value.trim();
  if (!text) return;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(state.level)}/comments`, {
      method: "POST",
      body: { text }
    });
    if (!commentsByLevel[state.level]) commentsByLevel[state.level] = [];
    commentsByLevel[state.level].push(payload.comment);
    input.value = "";
    if (!serverLevelMeta[state.level]) serverLevelMeta[state.level] = {};
    serverLevelMeta[state.level].commentCount = payload.commentCount;
    serverLevelMeta[state.level].latestCommentAt = payload.comment.createdAt;
    renderComments(state.level);
    renderGuruDashboard();
    renderHome();
    renderReviewPanel();
    toast("Commentaire ajouté.");
  } catch (err) {
    (await uiAlert(err.message || "Commentaire impossible."));
  }
}

function updateSaveIndicator(status, message) {
  saveState = { status, message };
  const el = document.getElementById("saveIndicator");
  if (!el) return;
  el.className = `save-indicator ${status}`;
  el.textContent = message;
}

function resetIdleTimer() {
  if (idleLocked || !currentUserRole || window.location.protocol === 'file:') return;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(lockForInactivity, IDLE_LOCK_MS);
}

function lockForInactivity() {
  if (!currentUserRole || idleLocked) return;
  idleLocked = true;
  closeSessionEvents();
  document.getElementById("idleLock").classList.add("active");
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = null;
  apiFetch("/api/logout", { method: "POST" }).catch(() => {});
  ws = null;
  currentUserRole = null;
  currentPasswords = null;
  csrfToken = null;
  serverLocks = {};
  clearAutoLocalSnapshot();
  resetClientSessionState();
  updateSaveIndicator("idle", "Session verrouillée");
}

function unlockToPortal() {
  idleLocked = false;
  document.getElementById("idleLock").classList.remove("active");
  document.getElementById("startupPortal").classList.add("active");
  setPortalLoadingState(false);
  showPortalError("Session verrouillée après inactivité. Reconnectez-vous.");
}

if (HAS_DOM) {
  ["mousemove","keydown","click","scroll","touchstart"].forEach(evt => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });
}

async function updateLevelWorkflow(level, action) {
  if (action === "validate" && !(await confirmGuruValidation(level))) return;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(level)}/workflow`, {
      method: "PUT",
      body: { action }
    });
    if (!serverLevelMeta[level]) serverLevelMeta[level] = {};
    serverLevelMeta[level].workflow = payload.workflow;
    serverLocks = payload.locks || serverLocks;
    updateLockUI();
    renderHome();
    renderGuruDashboard();
    renderReviewPanel();
    const labels = { submit: "Niveau transmis au Guru.", validate: "Niveau validé.", reopen: "Niveau rouvert." };
    toast(labels[action] || "Statut mis à jour.");
    pollServerSession();
  } catch (err) {
    (await uiAlert(err.message || "Mise à jour du statut impossible."));
  }
}

async function confirmGuruValidation(level) {
  if (currentUserRole !== 'guru') return true;
  const items = levelReviewItems(level).filter(item => item.severity !== "ok");
  if (!items.length) return true;
  const lines = items.slice(0, 8).map(item => {
    const mark = item.severity === "bad" ? "BLOQUANT" : "A SURVEILLER";
    return `${mark} - ${item.title} : ${item.detail}`;
  }).join("\n");
  const more = items.length > 8 ? `\n... et ${items.length - 8} autre(s) point(s).` : "";
  return (await uiConfirm(`Des points restent signalés pour ${levelDisplay(level)} :\n\n${lines}${more}\n\nValider quand même ce niveau ?`));
}

function buildSubmitChecklist(level) {
  const students = state.studentsByLevel[level] || [];
  const result = state.resultByLevel[level];
  const assignedIds = new Set();
  (result?.classes || []).forEach(c => (c.ids || []).forEach(id => assignedIds.add(id)));
  const unassigned = result ? Math.max(0, students.length - assignedIds.size) : students.length;
  const bhav = state.behaviour[level] || {};
  const behaviourCount = Object.keys(bhav).length;
  const classes = result?.classes || [];
  const sizes = classes.map(c => (c.ids || []).length);
  const spread = sizes.length ? Math.max(...sizes) - Math.min(...sizes) : 0;
  return [
    { status: students.length ? 'ok' : 'bad', text: `${students.length} élève(s) chargé(s)` },
    { status: result ? 'ok' : 'bad', text: result ? 'Répartition générée' : 'Aucune répartition générée' },
    { status: result && unassigned === 0 ? 'ok' : 'bad', text: unassigned === 0 ? 'Tous les élèves sont affectés' : `${unassigned} élève(s) non affecté(s)` },
    { status: spread <= 1 ? 'ok' : (spread <= 2 ? 'warn' : 'bad'), text: sizes.length ? `Écart d'effectif entre classes : ${spread}` : 'Effectifs non disponibles' },
    { status: behaviourCount ? 'ok' : 'warn', text: behaviourCount ? `${behaviourCount} comportement(s) renseigné(s)` : 'Aucun comportement renseigné' },
  ];
}

async function showSubmitChecklist(level) {
  const items = buildSubmitChecklist(level);
  const lines = items.map(item => {
    const mark = item.status === 'ok' ? 'OK' : (item.status === 'warn' ? 'ATTENTION' : 'A CORRIGER');
    return `${mark} - ${item.text}`;
  }).join("\n");
  const hasBad = items.some(item => item.status === 'bad');
  const prefix = hasBad
    ? "Certains points semblent incomplets :\n\n"
    : "Checklist avant transmission :\n\n";
  return (await uiConfirm(`${prefix}${lines}\n\nTransmettre quand même ce niveau au Guru ?`));
}

function setFormReadOnly(isReadOnly) {
  if (!HAS_DOM) { state.readOnly = isReadOnly; return; }
  const editHint = document.getElementById("editHint");
  if (editHint) editHint.style.display = isReadOnly && ws && ws.readyState === 1 ? "block" : "none";
  document.getElementById("structMode").disabled = isReadOnly;
  const mNb = document.getElementById("mNb"); if (mNb) mNb.disabled = isReadOnly;
  document.querySelectorAll(".mgrid input").forEach(i => i.disabled = isReadOnly);
  document.querySelectorAll("#bindToggles input").forEach(i => i.disabled = isReadOnly);
  const pialSel = document.getElementById("pialClusterMax"); if (pialSel) pialSel.disabled = isReadOnly;
  document.querySelectorAll("#pialTargetToggles input").forEach(i => i.disabled = isReadOnly);
  const customOptInp = document.getElementById("customOptionInput"); if (customOptInp) customOptInp.disabled = isReadOnly;
  const customOptBtn = document.getElementById("addCustomOptionBtn"); if (customOptBtn) customOptBtn.disabled = isReadOnly;
  document.querySelectorAll(".sliders input").forEach(i => i.disabled = isReadOnly);
  document.getElementById("genBtn").disabled = isReadOnly;
  document.getElementById("rerunBtn").disabled = isReadOnly;
  const rebalBtn = document.getElementById("rebalanceUnlockedBtn"); if (rebalBtn) rebalBtn.disabled = isReadOnly;
  document.getElementById("resetBtn").disabled = isReadOnly;
  document.getElementById("unlockBtn").disabled = isReadOnly;
  document.getElementById("manageStudentsBtn").style.display = (isReadOnly && !isBehaviourRole(currentUserRole)) ? "none" : "inline-flex";
  
  state.readOnly = isReadOnly;
  document.querySelectorAll(".lockbtn, .classlock").forEach(btn => {
    btn.style.display = isReadOnly ? "none" : "";
  });
  document.querySelectorAll(".scard").forEach(c => {
    c.setAttribute("draggable", isReadOnly ? "false" : "true");
  });
}

if (HAS_DOM) {
  document.getElementById("lockLevelBtn").onclick = () => {
    if (!(ws && ws.readyState === 1 && state.level)) return;
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(state.level)}/lock`, {
      method: "POST",
      body: { action: "acquire" }
    }).then(payload => {
      serverLocks = payload.locks || {};
      updateLockUI();
      toast(`Vous avez verrouillé le niveau ${state.level}.`);
    }).catch(err => uiAlert(err.message || "Impossible d'acquérir le verrou."));
  };
  document.getElementById("unlockLevelBtn").onclick = () => {
    if (!(ws && ws.readyState === 1 && state.level)) return;
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(state.level)}/lock`, {
      method: "POST",
      body: { action: "release" }
    }).then(payload => {
      serverLocks = payload.locks || {};
      updateLockUI();
      toast(`Contrôle du niveau ${state.level} libéré.`);
    }).catch(err => uiAlert(err.message || "Impossible de libérer le verrou."));
  };
  document.getElementById("submitLevelBtn").onclick = async () => {
    if (!state.level) return;
    if (await showSubmitChecklist(state.level)) {
      updateLevelWorkflow(state.level, "submit");
    }
  };
  document.getElementById("validateLevelBtn").onclick = () => {
    if (!state.level) return;
    updateLevelWorkflow(state.level, "validate");
  };
  document.getElementById("reopenLevelBtn").onclick = () => {
    if (!state.level) return;
    updateLevelWorkflow(state.level, "reopen");
  };
}

/* ---------- utils ---------- */
const norm = s => (s==null?"":(""+s)).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toUpperCase().trim();

function formatBirthDate(value) {
  if (value == null || value === "") return "";
  if (value instanceof Date && !isNaN(value.getTime())) {
    // SheetJS cellDates peut décaler de quelques heures selon le fuseau : midi UTC sécurise le jour civil
    const shifted = new Date(value.getTime() + 12 * 3600 * 1000);
    const dd = String(shifted.getUTCDate()).padStart(2, "0");
    const mm = String(shifted.getUTCMonth() + 1).padStart(2, "0");
    const yyyy = shifted.getUTCFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
  if (typeof value === "number" && Number.isFinite(value) && value > 15000 && value < 70000) {
    const utcMs = Math.round((value - 25569) * 86400 * 1000);
    const d = new Date(utcMs + 12 * 3600 * 1000);
    if (!isNaN(d.getTime())) {
      return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}`;
    }
  }
  const raw = String(value).trim();
  if (!raw) return "";
  if (/^\d{5}$/.test(raw)) {
    const num = Number(raw);
    if (num > 15000 && num < 70000) return formatBirthDate(num);
  }
  const frMatch = raw.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);
  if (frMatch) {
    const dd = frMatch[1].padStart(2, "0");
    const mm = frMatch[2].padStart(2, "0");
    let yyyy = frMatch[3];
    if (yyyy.length === 2) yyyy = (Number(yyyy) > 50 ? "19" : "20") + yyyy;
    return `${dd}/${mm}/${yyyy}`;
  }
  const isoMatch = raw.match(/^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})(?:[T\s].*)?$/);
  if (isoMatch) {
    return `${isoMatch[3].padStart(2, "0")}/${isoMatch[2].padStart(2, "0")}/${isoMatch[1]}`;
  }
  return raw;
}

function normalizeIne(value) {
  if (value == null || value === "") return "";
  return String(value).trim().toUpperCase().replace(/\s+/g, "").slice(0, 20);
}
function normalizeOptionKey(value){return norm(value).replace(/[^A-Z0-9 ]+/g," ").replace(/\s+/g," ").trim();}
function allOptionKeys(level = state?.level){
  const custom = level && state.customOptions[level] ? state.customOptions[level] : [];
  return [...new Set([...ALL_KW, ...custom.map(normalizeOptionKey).filter(Boolean)])];
}
function optionLabel(k){return KW_LABELS[k] || k.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());}
function detectKW(blob){
  const b=norm(blob);
  const res = allOptionKeys().filter(k=>b.includes(k));
  if (res.includes("LATIN") && res.includes("GREC")) {
    return res.filter(k => k !== "GREC");
  }
  return res;
}
function studentOptionBlob(s){
  return norm([s?.lv2,s?.latin,s?.cham,s?.chorale,s?.options].join(" | "));
}
function studentHasOption(s, optionKey){
  const key=normalizeOptionKey(optionKey);
  const blob=studentOptionBlob(s);
  if(blob.includes(key))return true;
  if(key==="CHAM" && optionCellHas(s?.cham,"CHAM"))return true;
  if(key==="LATIN" && optionCellHas(s?.latin,"LATIN"))return true;
  if((key==="ESPAGNOL"||key==="ALLEMAND") && norm(s?.lv2).includes(key))return true;
  return false;
}
function classOffersOption(c, optionKey){
  return Array.isArray(c?.offers) && c.offers.map(normalizeOptionKey).includes(optionKey);
}
function optionCellHas(value, optionKey){
  const v=norm(value);
  if(!v)return false;
  if(v.includes(optionKey))return true;
  if(["X","OUI","YES","1","VRAI"].includes(v))return true;
  if(["NON","NO","0","FAUX"].includes(v))return false;
  return false;
}
function levelFromName(n){const m=(""+n).match(/[3456]/);return m? m[0]+"e":null;}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function variance(arr){if(!arr.length)return 0;const m=arr.reduce((a,b)=>a+b,0)/arr.length;return arr.reduce((a,b)=>a+(b-m)*(b-m),0)/arr.length;}

/* ---------- Theme Switcher ---------- */
if (HAS_DOM) {
  document.getElementById("themeTog").onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (LS) LS.setItem("__cc_theme", next);
  };
  if (LS && LS.getItem("__cc_theme")) {
    document.documentElement.setAttribute("data-theme", LS.getItem("__cc_theme"));
  }
}

/* ---------- import ---------- */
function bindDrop(id, kind){
  const z=document.getElementById(id), input=z.querySelector("input");
  z.onclick=(e)=>{
    if (z.classList.contains("loaded") && !e.target.classList.contains("replace-btn") && e.target.id !== "replaceStudentsBtn" && e.target.id !== "replaceStructureBtn") {
      // Ouvrir l'éditeur en ligne correspondant
      openGlobalOnlineEditor(kind);
    } else {
      input.click();
    }
  };
  z.querySelector(".replace-btn").onclick = (e) => {
    e.stopPropagation();
    input.click();
  };
  ["dragover","dragenter"].forEach(e=>z.addEventListener(e,ev=>{ev.preventDefault();z.classList.add("over");}));
  ["dragleave","drop"].forEach(e=>z.addEventListener(e,ev=>{ev.preventDefault();z.classList.remove("over");}));
  z.addEventListener("drop",ev=>{if(ev.dataTransfer.files[0])readFile(ev.dataTransfer.files[0],kind,z);});
  input.onchange=()=>{if(input.files[0])readFile(input.files[0],kind,z);};
}
function readFile(file,kind,z){
  const r=new FileReader();
  r.onload=async e=>{
    const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array",cellDates:true});
    if(kind==="students") await parseStudents(wb); else parseStructure(wb);
    z.classList.add("loaded"); z.querySelector(".fn").textContent=file.name;
    openConfig();
    const extra = kind === 'students' && state._lastEnrichedImportCount ? ` · ${state._lastEnrichedImportCount} donnée(s) comportement/profil récupérée(s)` : "";
    toast(`${kind === 'students' ? 'Élèves' : 'Structure'} importés avec succès.${extra}`);
    syncAllLevelsToServer();
  };
  r.readAsArrayBuffer(file);
}
function showImportReport(report){
  const host=document.getElementById("importReport");
  if(!host||!report)return;
  const issues=[
    ...(report.ignoredSheets?.length?[{kind:"warn",text:`Feuilles ignorées : ${report.ignoredSheets.join(", ")}`}]:[]),
    ...(report.missingSex? [{kind:"warn",text:`${report.missingSex} élève(s) sans sexe reconnu.`}] : []),
    ...(report.missingOrigin? [{kind:"warn",text:`${report.missingOrigin} élève(s) sans classe d'origine.`}] : []),
    ...(report.missingFirstName? [{kind:"warn",text:`${report.missingFirstName} élève(s) sans prénom.`}] : []),
    ...(report.unknownOptions?.length?[{kind:"warn",text:`Options non reconnues : ${report.unknownOptions.join(", ")}`}]:[]),
    ...(report.noStudents? [{kind:"bad",text:"Aucun élève exploitable trouvé. Vérifiez les noms de feuilles et la colonne Nom."}] : []),
  ];
  host.classList.add("show");
  host.innerHTML=`<h3>Contrôle d'import ${report.type==="structure"?"structure":"élèves"}</h3>
    <div class="import-report-grid">
      <div class="import-chip"><b>${escapeHtml(report.totalStudents ?? report.totalClasses ?? 0)}</b>${report.type==="structure"?"division(s) lue(s)":"élève(s) lu(s)"}</div>
      <div class="import-chip"><b>${escapeHtml(report.levels?.length||0)}</b>niveau(x) détecté(s)</div>
      <div class="import-chip"><b>${escapeHtml(report.detectedOptions?.length||0)}</b>option(s) reconnue(s)</div>
      <div class="import-chip"><b>${escapeHtml(report.enrichedCount||0)}</b>donnée(s) comportement/profil</div>
      ${report.mergedAdded!=null?`<div class="import-chip"><b>${escapeHtml(report.mergedAdded)}</b>élève(s) ajouté(s)</div>`:""}
      ${report.mergedUpdated!=null?`<div class="import-chip"><b>${escapeHtml(report.mergedUpdated)}</b>élève(s) mis à jour</div>`:""}
    </div>
    <div class="import-issues">
      ${issues.length?issues.map(i=>`<div class="import-issue ${escapeHtml(i.kind)}">${escapeHtml(i.text)}</div>`).join(""):`<div class="import-issue">Import cohérent : aucun point bloquant détecté.</div>`}
      ${report.detectedOptions?.length?`<div class="import-issue">Options reconnues : ${escapeHtml(report.detectedOptions.join(", "))}</div>`:""}
    </div>`;
}
function optionCandidatesFromStudent(s){
  return [s.lv2,s.latin,s.cham,s.chorale,s.options].filter(Boolean).join(" | ").split(/[,;\/|]+/).map(normalizeOptionKey).filter(Boolean);
}
function findMatchingHeaderKey(keys, names, predicate) {
  const targets = names.map(nm => norm(nm)).filter(Boolean);
  for (const t of targets) {
    const exact = keys.find(k => norm(k) === t && predicate(k));
    if (exact != null) return exact;
  }
  for (const t of targets) {
    const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wordRe = new RegExp(`(^|[^A-Z0-9])${escaped}([^A-Z0-9]|$)`);
    const byWord = keys.find(k => wordRe.test(norm(k)) && predicate(k));
    if (byWord != null) return byWord;
  }
  for (const t of targets) {
    if (t.length < 4) continue;
    const bySub = keys.find(k => norm(k).includes(t) && predicate(k));
    if (bySub != null) return bySub;
  }
  return null;
}
function col(row,...names){
  const k = findMatchingHeaderKey(Object.keys(row), names, key => row[key] != null && ("" + row[key]).trim() !== "");
  return k != null ? ("" + row[k]).trim() : "";
}
function rawCol(row,...names){
  const k = findMatchingHeaderKey(Object.keys(row), names, key => row[key] != null && (row[key] instanceof Date || ("" + row[key]).trim() !== ""));
  return k != null ? row[k] : "";
}
function parseImportedAcademic(value){
  const v=norm(value);
  if(!v)return "";
  if(["BON","TRES BON","EXCELLENT","A+","SOLIDE","MAITRISE"].some(x=>v===x||v.includes(x)))return "bon";
  if(["FAIBLE","FRAGILE SCOLAIRE","EN DIFFICULTE","DIFFICULTE","INSUFFISANT","E"].some(x=>v===x||v.includes(x)))return "faible";
  if(["MOYEN","CORRECT","CONVENABLE","SATISFAISANT","C"].some(x=>v===x||v.includes(x)))return "moyen";
  return "";
}
function parseImportedBehaviour(value){
  const v=norm(value);
  if(!v)return 0;
  if(["2","PERTURBATEUR","DIFFICILE","ROUGE","TRES DIFFICILE"].some(x=>v.includes(x)))return 2;
  if(["1","SURVEILLER","A SURVEILLER","VIGILANCE","ORANGE","JAUNE","FRAGILE COMPORTEMENT"].some(x=>v.includes(x)))return 1;
  return 0;
}
function parseImportedProfile(value){
  const v=norm(value);
  if(!v)return "";
  if(v.includes("AUTONOME"))return "autonome";
  if(v.includes("FRAGILE"))return "fragile";
  if(v.includes("MOTEUR"))return "moteur";
  if(v.includes("CADRE")||v.includes("ENCADR")||v.includes("BESOIN"))return "cadre";
  return "";
}
function parseImportedBool(value){
  const v=norm(value);
  return ["OUI","YES","TRUE","VRAI","1","X","SENSIBLE","PRIORITAIRE","PRIORITE"].some(x=>v===x||v.includes(x));
}

function studentMergeKey(s) {
  const ine = normalizeIne(s?.ine);
  if (ine) return `INE:${ine}`;
  const dob = formatBirthDate(s?.dob);
  if (dob) return `${norm(s?.nom)}|${norm(s?.prenom)}|DOB:${dob}`;
  return `${norm(s?.nom)}|${norm(s?.prenom)}|${norm(s?.origine)}`;
}

function findMatchingStudentIndex(list, incoming) {
  const incIne = normalizeIne(incoming?.ine);
  if (incIne) {
    const byIne = list.findIndex(x => normalizeIne(x?.ine) === incIne);
    if (byIne >= 0) return byIne;
  }
  const incNom = norm(incoming?.nom);
  const incPrenom = norm(incoming?.prenom);
  const incDob = formatBirthDate(incoming?.dob);
  const hasConflictingCivilId = x => {
    const xIne = normalizeIne(x?.ine);
    if (incIne && xIne && xIne !== incIne) return true;
    const xDob = formatBirthDate(x?.dob);
    if (incDob && xDob && xDob !== incDob) return true;
    return false;
  };
  if (incDob) {
    const byDob = list.findIndex(x => !hasConflictingCivilId(x) && norm(x?.nom) === incNom && norm(x?.prenom) === incPrenom && formatBirthDate(x?.dob) === incDob);
    if (byDob >= 0) return byDob;
  }
  const incOrig = norm(incoming?.origine);
  return list.findIndex(x => !hasConflictingCivilId(x) && norm(x?.nom) === incNom && norm(x?.prenom) === incPrenom && norm(x?.origine) === incOrig);
}

function resolveInlineRelationPairs(list, pendingRelations, existingRelations = []) {
  const out = [...existingRelations];
  const unresolved = [];
  const hasRel = (ka, kb, type) => out.some(r => r.type === type && ((r.a === ka && r.b === kb) || (r.a === kb && r.b === ka)));
  pendingRelations.forEach(({ student, type, rawTargets }) => {
    const parts = String(rawTargets || "").split(/[;,/|]+/).map(x => x.trim()).filter(Boolean);
    parts.forEach(targetName => {
      const target = matchStudent(targetName, list);
      if (!target || target === student) {
        if (!target) unresolved.push(`${student.nom} ${student.prenom || ""} -> ${targetName}`);
        return;
      }
      const ka = skey(student), kb = skey(target);
      if (!hasRel(ka, kb, type)) {
        out.push(type === "separate" ? { a: ka, b: kb, type, since: currentSchoolYear() } : { a: ka, b: kb, type });
      }
    });
  });
  return { relations: out, unresolved };
}

function readStudentsWorkbook(wb, { forceLevel = null, defaultOriginFromSheet = false } = {}) {
  const imported = { studentsByLevel: {}, behaviour: {}, studentMeta: {}, relations: {} };
  let enrichedCount=0;
  const report={type:"students", totalStudents:0, levels:[], ignoredSheets:[], missingSex:0, missingOrigin:0, missingFirstName:0, detectedOptions:[], unknownOptions:[], enrichedCount:0, relationsCount:0, unresolvedRelations:[], noStudents:false};
  const detectedOptions=new Set(), unknownOptions=new Set();
  const pendingRelationsByLevel = {};
  wb.SheetNames.forEach(sh=>{
    const shNorm = norm(sh);
    if (["MODE D'EMPLOI","MODE D EMPLOI","A LIRE","LEGENDE","NOTICE"].some(x => shNorm.includes(x))) return;
    const lvl=forceLevel || levelFromName(sh); if(!lvl){report.ignoredSheets.push(sh);return;}
    const rows=XLSX.utils.sheet_to_json(wb.Sheets[sh],{defval:""});
    const list=imported.studentsByLevel[lvl] || [];
    const sheetOriginFallback = defaultOriginFromSheet ? sh.replace(/^(futurs?\s*6e\s*[-–:]?\s*|6e\s*[-–:]?\s*)/i, "").trim() : "";
    rows.forEach(r=>{
      const nom=col(r,"Nom"); if(!nom||norm(nom)==="NOM"||norm(nom).startsWith("EXEMPLE"))return;
      const sx=col(r,"Sexe","Genre");
      const lv2=col(r,"LV2","Bilangue"), latin=col(r,"LATIN"), rawCham=col(r,"CHAM"), chorale=col(r,"CHORALE"), options=col(r,"OPTION");
      const dob=formatBirthDate(rawCol(r,"Né(e) le","Ne(e) le","Date de naissance","Naissance","Né le","Ne le"));
      const ine=normalizeIne(col(r,"INE","Identifiant national","SIECLE"));
      const origine=col(r,"École d'origine","Ecole d'origine","École","Ecole","Classe","Origine") || sheetOriginFallback;
      const student={nom: nom.trim().toUpperCase(), prenom:col(r,"Prénom","Prenom"),
        dob, ine,
        sexe: norm(sx).startsWith("F")?"F":(norm(sx).startsWith("M")||norm(sx).startsWith("G")?"M":""),
        origine, acc:col(r,"accompagnement","Projet","Dispositif"),
        lv2, latin, cham:optionCellHas(rawCham,"CHAM")||norm(options).includes("CHAM")||norm(chorale).includes("CHAM")?"CHAM":rawCham,
        chorale, options};
      list.push(student);
      report.totalStudents++;
      if(!student.prenom)report.missingFirstName++;
      if(!student.sexe)report.missingSex++;
      if(!student.origine)report.missingOrigin++;
      detectKW([student.lv2,student.latin,student.cham,student.chorale,student.options].join(" ")).forEach(o=>detectedOptions.add(optionLabel(o)));
      optionCandidatesFromStudent(student).forEach(candidate=>{
        const known=allOptionKeys(lvl).some(k=>candidate.includes(k)||k.includes(candidate));
        if(!known && candidate.length>2 && !["AUCUNE","NON","NEANT"].includes(candidate))unknownOptions.add(candidate);
      });
      const behaviour=parseImportedBehaviour(col(r,"Comportement","Comport","Attitude","Vie scolaire"));
      const profile=parseImportedProfile(col(r,"Profil pédagogique","Profil pedagogique","Profil","Pédagogique","Pedagogique"));
      const academic=parseImportedAcademic(col(r,"Niveau scolaire","Niveau global","Acquis scolaires","Scolaire"));
      const priority=parseImportedBool(col(r,"Sensible","Prioritaire","Priorité","Priorite","Attention particulière","Attention particuliere"));
      const note=col(r,"Observation liaison","Note interne","Note","Commentaire interne","Commentaire","Remarque");
      if(behaviour||profile||academic||priority||note){
        enrichedCount++;
        const key=skey(student);
        if(behaviour)(imported.behaviour[lvl]=imported.behaviour[lvl]||{})[key]=behaviour;
        (imported.studentMeta[lvl]=imported.studentMeta[lvl]||{})[key]={profile,priority,note,academic};
      }
      const sepRaw=col(r,"À séparer","A separer","Séparer de","Separer de","Mésentente","Mesentente");
      const togRaw=col(r,"À regrouper","A regrouper","Regrouper avec","Binôme","Binome");
      if(sepRaw)(pendingRelationsByLevel[lvl]=pendingRelationsByLevel[lvl]||[]).push({student,type:"separate",rawTargets:sepRaw});
      if(togRaw)(pendingRelationsByLevel[lvl]=pendingRelationsByLevel[lvl]||[]).push({student,type:"together",rawTargets:togRaw});
    });
    if(list.length){
      imported.studentsByLevel[lvl]=list;
      if(!report.levels.includes(lvl))report.levels.push(lvl);
    }
  });
  Object.entries(pendingRelationsByLevel).forEach(([lvl, pending]) => {
    const list = imported.studentsByLevel[lvl] || [];
    const resolved = resolveInlineRelationPairs(list, pending, []);
    if (resolved.relations.length) {
      imported.relations[lvl] = resolved.relations;
      report.relationsCount += resolved.relations.length;
    }
    if (resolved.unresolved.length) report.unresolvedRelations.push(...resolved.unresolved);
  });
  report.enrichedCount=enrichedCount;
  report.detectedOptions=[...detectedOptions].sort();
  report.unknownOptions=[...unknownOptions].sort().slice(0,20);
  report.noStudents=report.totalStudents===0;
  return { imported, report };
}

function replaceStudentsImport(imported) {
  state.studentsByLevel=imported.studentsByLevel;
  state.config={};
  state.resultByLevel={};
  state.behaviour=imported.behaviour || {};
  state.studentMeta=imported.studentMeta || {};
  state.relations=imported.relations || {};
  state.customOptions={};
  state.locks={};
  state.classLocks={};
  state.level=null;
  state.result=null;
}

function mergeLevelStudents(level, incoming) {
  const existing = state.studentsByLevel[level] || [];
  const merged = existing.map(s => ({...s}));
  let added = 0, updated = 0;
  incoming.forEach(student => {
    const idx = findMatchingStudentIndex(merged, student);
    if (idx >= 0) {
      const prev = merged[idx];
      merged[idx] = {
        ...prev,
        ...student,
        dob: student.dob || prev.dob || "",
        ine: student.ine || prev.ine || "",
        origine: student.origine || prev.origine || "",
        acc: student.acc || prev.acc || ""
      };
      updated++;
    } else {
      merged.push(student);
      added++;
    }
  });
  state.studentsByLevel[level] = merged;
  if (!state.config[level]) state.config[level] = {};
  if (state.resultByLevel[level]) delete state.resultByLevel[level];
  if (state.level === level) state.result = null;
  return { added, updated };
}

function mergeStudentsImport(imported, report) {
  let added = 0, updated = 0;
  Object.entries(imported.studentsByLevel || {}).forEach(([level, incoming]) => {
    const result = mergeLevelStudents(level, incoming);
    added += result.added;
    updated += result.updated;
    Object.assign(state.behaviour[level]=state.behaviour[level]||{}, imported.behaviour[level] || {});
    const metaBucket = state.studentMeta[level]=state.studentMeta[level]||{};
    Object.entries(imported.studentMeta?.[level] || {}).forEach(([k, v]) => {
      metaBucket[k] = Object.assign({}, metaBucket[k] || {}, Object.fromEntries(Object.entries(v).filter(([, val]) => val !== "" && val != null)));
    });
    if (Array.isArray(imported.relations?.[level])) {
      const rels = relationsOf(level);
      imported.relations[level].forEach(r => {
        if (!rels.some(ex => ex.type === r.type && ((ex.a === r.a && ex.b === r.b) || (ex.a === r.b && ex.b === r.a)))) {
          rels.push(r);
        }
      });
    }
  });
  state.result = state.level ? state.resultByLevel[state.level] || null : null;
  report.mergedAdded = added;
  report.mergedUpdated = updated;
}

async function parseStudents(wb){
  const { imported, report } = readStudentsWorkbook(wb);
  const hasExisting = Object.values(state.studentsByLevel || {}).some(list => Array.isArray(list) && list.length);
  const shouldMerge = hasExisting && (await uiConfirm("Des élèves existent déjà dans l'application.\n\nOK : ajouter/fusionner le nouveau fichier avec les élèves existants.\nAnnuler : remplacer toute la liste d'élèves."));
  if (shouldMerge) mergeStudentsImport(imported, report);
  else replaceStudentsImport(imported);
  state._lastEnrichedImportCount = report.enrichedCount;
  showImportReport(report);
}
function parseStructure(wb){
  state.structByLevel={}; state.config={}; state.resultByLevel={}; state.result=null;
  const report={type:"structure", totalClasses:0, levels:[], ignoredSheets:[], detectedOptions:[], enrichedCount:0};
  const detectedOptions=new Set();
  wb.SheetNames.forEach(sh=>{
    const lvl=levelFromName(sh); if(!lvl){report.ignoredSheets.push(sh);return;}
    const blob=XLSX.utils.sheet_to_csv(wb.Sheets[sh]);
    const offers=detectKW(blob);
    offers.forEach(o=>detectedOptions.add(optionLabel(o)));
    (state.structByLevel[lvl]=state.structByLevel[lvl]||[]).push({nom:sh, offers});
    report.totalClasses++;
    if(!report.levels.includes(lvl))report.levels.push(lvl);
  });
  report.detectedOptions=[...detectedOptions].sort();
  showImportReport(report);
}
function loadDemo(){
  state.studentsByLevel={}; state.structByLevel={}; state.config={}; state.resultByLevel={}; state.behaviour={}; state.studentMeta={}; state.relations={}; state.customOptions={}; state.locks={}; state.classLocks={}; state.level=null; state.result=null;
  for(const lvl in DEMO.students) state.studentsByLevel[lvl]=DEMO.students[lvl].map(s=>({...s}));
  for(const lvl in DEMO.structures) state.structByLevel[lvl]=DEMO.structures[lvl].map(c=>({...c}));
  document.getElementById("dropStudents").classList.add("loaded");
  document.getElementById("dropStudents").querySelector(".fn").textContent="démonstration (jeu fictif)";
  document.getElementById("dropStructure").classList.add("loaded");
  document.getElementById("dropStructure").querySelector(".fn").textContent="démonstration (Structure.xlsx)";
  openConfig();
  syncAllLevelsToServer();
}

function downloadStudentsTemplate(){
  const wb=XLSX.utils.book_new();
  const headers=[
    "Nom","Prénom","Nom Prénom","Né(e) le","INE","Sexe","Classe",
    "Projet d'accompagnement","LV2","Options","Chorale","CHAM","Latin",
    "Niveau scolaire","Comportement","Profil pédagogique","Sensible"
  ];
  const example={
    "Nom":"DUPONT",
    "Prénom":"Camille",
    "Nom Prénom":"DUPONT Camille",
    "Né(e) le":"12/05/2014",
    "INE":"123456789AB",
    "Sexe":"F",
    "Classe":"CM2A",
    "Projet d'accompagnement":"PAP",
    "LV2":"ESPAGNOL",
    "Options":"",
    "Chorale":"",
    "CHAM":"",
    "Latin":"",
    "Niveau scolaire":"Moyen",
    "Comportement":"à surveiller",
    "Profil pédagogique":"fragile",
    "Sensible":"oui"
  };
  activeLevels().map(l=>`Futurs ${l}`).forEach((sheetName,idx)=>{
    const rows=[headers];
    rows.push(idx===0 ? headers.map(h=>example[h]||"") : headers.map(()=>""));
    const ws=XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.sheet_add_aoa(ws, [
      ["Légende des colonnes pédagogiques"],
      ["Projet d'accompagnement", "PAP | PPRE | PAI | ULIS | AESH (séparés par virgule)"],
      ["Niveau scolaire", "Bon | Moyen | Faible"],
      ["Comportement", "neutre | à surveiller | perturbateur"],
      ["Profil pédagogique", "autonome | fragile | moteur | besoin de cadre"],
      ["Sensible", "oui ou x si l'élève est à suivre particulièrement"]
    ], { origin: "S1" });
    ws["!cols"]=[
      ...headers.map(h=>({wch:Math.max(13,h.length+2)})),
      {wch:3},
      {wch:24},
      {wch:54}
    ];
    XLSX.utils.book_append_sheet(wb,ws,sheetName);
  });
  XLSX.writeFile(wb,`${exportPrefix()}modele_eleves_confection_classes.xlsx`);
  toast("Modèle élèves téléchargé.");
}

function downloadStructureTemplate(){
  const wb=XLSX.utils.book_new();
  const headers=["Division","Options proposées"];
  const optionsHint=(currentEstablishment?.commonOptions?.length ? currentEstablishment.commonOptions : ["ESPAGNOL","ALLEMAND","LATIN","CHAM","CHORALE"]).join(", ");
  activeLevels().map(l=>[l,4]).forEach(([lvl,n])=>{
    const rows=[headers];
    for(let i=0;i<n;i++){
      rows.push([`${lvl[0]}${String.fromCharCode(65+i)}`, i===0?optionsHint:""]);
    }
    const ws=XLSX.utils.aoa_to_sheet(rows);
    ws["!cols"]=[{wch:14},{wch:52}];
    XLSX.utils.book_append_sheet(wb,ws,`Structure ${lvl}`);
  });
  XLSX.writeFile(wb,`${exportPrefix()}modele_structure_confection_classes.xlsx`);
  toast("Modèle structure téléchargé.");
}

/* ---------- Editeurs en Ligne Globaux (Spreadsheets) ---------- */

// 1. ÉDITEUR GLOBAL ÉLÈVES
const globalStudentsEditorOverlay = HAS_DOM ? document.getElementById("globalStudentsEditorOverlay") : null;
const editorLevelFilter = HAS_DOM ? document.getElementById("editorLevelFilter") : null;

function openGlobalOnlineEditor(kind) {
  if (!HAS_DOM) return;
  if (kind === "students") {
    const levels = Object.keys(state.studentsByLevel);
    if (!levels.length) {
      toast("Aucune donnée d'élèves chargée.");
      return;
    }
    editorLevelFilter.innerHTML = levels.map(l => `<option value="${escapeHtml(l)}">${escapeHtml(l.replace('e', 'ème'))}</option>`).join("");
    if (state.level && levels.includes(state.level)) {
      editorLevelFilter.value = state.level;
    }
    
    renderGlobalStudentsTable();
    globalStudentsEditorOverlay.classList.add("active");
  } else if (kind === "structure") {
    const levels = Object.keys(state.structByLevel);
    const editorStructLevelFilter = document.getElementById("editorStructLevelFilter");
    editorStructLevelFilter.innerHTML = levels.map(l => `<option value="${escapeHtml(l)}">${escapeHtml(l.replace('e', 'ème'))}</option>`).join("");
    if (state.level && levels.includes(state.level)) {
      editorStructLevelFilter.value = state.level;
    }
    renderGlobalStructureTable();
    document.getElementById("globalStructureEditorOverlay").classList.add("active");
  }
}

function renderGlobalStudentsTable() {
  if (!HAS_DOM) return;
  const lvl = editorLevelFilter.value;
  const list = state.studentsByLevel[lvl] || [];
  const body = document.getElementById("globalStudentsEditorBody");
  
  if (list.length === 0) {
    body.innerHTML = `<tr><td colspan="13" style="text-align:center; padding: 20px" class="empty-hint">Niveau vide. Utilisez "Ajouter une ligne" pour commencer.</td></tr>`;
    return;
  }
  
  body.innerHTML = list.map((s, idx) => {
    const ed = !state.readOnly;
    return `<tr data-row-idx="${escapeHtml(idx)}">
      <td style="text-align:center"><button type="button" class="btn sm danger" data-del-student-row="${escapeHtml(idx)}" ${state.readOnly?'disabled':''}>🗑</button></td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="nom" style="font-weight:700">${escapeHtml(s.nom)}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="prenom">${escapeHtml(s.prenom)}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="dob">${escapeHtml(s.dob || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="ine" style="font-family:monospace;font-size:12px">${escapeHtml(s.ine || '')}</td>
      <td>
        <select data-edit-idx="${escapeHtml(idx)}" data-edit-key="sexe" ${state.readOnly?'disabled':''}>
          <option value="F" ${s.sexe==='F'?'selected':''}>F</option>
          <option value="M" ${s.sexe==='M'?'selected':''}>M</option>
        </select>
      </td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="origine">${escapeHtml(s.origine || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="acc">${escapeHtml(s.acc || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="lv2">${escapeHtml(s.lv2 || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="latin">${escapeHtml(s.latin || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="cham">${escapeHtml(s.cham || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="chorale">${escapeHtml(s.chorale || '')}</td>
      <td contenteditable="${ed}" data-edit-idx="${escapeHtml(idx)}" data-edit-key="options">${escapeHtml(s.options || '')}</td>
    </tr>`;
  }).join("");
}

function updateCell(lvl, idx, key, value) {
  if (state.readOnly) return;
  const list = state.studentsByLevel[lvl];
  if (!list || !list[idx]) return;
  
  const oldKey = skey(list[idx]);
  let cleanVal = String(value == null ? "" : value).trim();
  
  if (key === 'nom') cleanVal = cleanVal.toUpperCase();
  if (key === 'dob') cleanVal = formatBirthDate(cleanVal);
  if (key === 'ine') cleanVal = normalizeIne(cleanVal);
  
  list[idx][key] = cleanVal;
  const newKey = skey(list[idx]);
  if (oldKey && newKey && oldKey !== newKey) {
    if (state.behaviour[lvl] && oldKey in state.behaviour[lvl]) {
      if (!(newKey in state.behaviour[lvl])) state.behaviour[lvl][newKey] = state.behaviour[lvl][oldKey];
      delete state.behaviour[lvl][oldKey];
    }
    if (state.studentMeta[lvl] && oldKey in state.studentMeta[lvl]) {
      if (!(newKey in state.studentMeta[lvl])) state.studentMeta[lvl][newKey] = state.studentMeta[lvl][oldKey];
      delete state.studentMeta[lvl][oldKey];
    }
    if (state.locks[lvl] && oldKey in state.locks[lvl]) {
      if (!(newKey in state.locks[lvl])) state.locks[lvl][newKey] = state.locks[lvl][oldKey];
      delete state.locks[lvl][oldKey];
    }
    if (Array.isArray(state.relations[lvl])) {
      state.relations[lvl].forEach(rel => {
        if (rel.a === oldKey) rel.a = newKey;
        if (rel.b === oldKey) rel.b = newKey;
      });
    }
  }
  
  if (key === 'options') {
    const raw = norm(cleanVal);
    list[idx].lv2 = raw.includes("ESPAGNOL") ? "ESPAGNOL" : (raw.includes("ALLEMAND") ? "ALLEMAND" : "");
    list[idx].latin = raw.includes("LATIN") ? "LATIN" : "";
    list[idx].cham = raw.includes("CHAM") ? "CHAM" : "";
    list[idx].chorale = raw.includes("CHORALE") || raw.includes("CHANT") ? "CHORALE" : "";
  }

  if (state.level === lvl && state.result) {
    state.classes = classesFromConfig(lvl);
    setEffectiveBinding(lvl, state.classes);
    state.students = hydrate(lvl, state.binding, state.classes);
  }
  
  autosave();
}

function editorDeleteStudentRow(lvl, idx) {
  if (state.readOnly) return;
  state.studentsByLevel[lvl].splice(idx, 1);
  
  if (state.level === lvl && state.result) {
    state.result.forEach(c => {
      const k = c.ids.indexOf(idx);
      if (k >= 0) c.ids.splice(k, 1);
      c.ids = c.ids.map(id => id > idx ? id - 1 : id);
    });
    state.classes = classesFromConfig(lvl);
    setEffectiveBinding(lvl, state.classes);
    state.students = hydrate(lvl, state.binding, state.classes);
  }
  
  renderGlobalStudentsTable();
  autosave();
}

function closeGlobalStudentsEditor() {
  if (!HAS_DOM) return;
  globalStudentsEditorOverlay.classList.remove("active");
  if (state.level) {
    loadLevel(state.level);
  }
  syncLevelToServer();
}

// 2. ÉDITEUR GLOBAL STRUCTURE
const editorStructLevelFilter = HAS_DOM ? document.getElementById("editorStructLevelFilter") : null;

function renderGlobalStructureTable() {
  if (!HAS_DOM) return;
  const lvl = editorStructLevelFilter.value;
  const list = state.structByLevel[lvl] || [];
  const body = document.getElementById("globalStructureEditorBody");
  
  if (list.length === 0) {
    body.innerHTML = `<tr><td colspan="3" style="text-align:center; padding: 20px" class="empty-hint">Structure vide. Cliquez sur "Ajouter une division".</td></tr>`;
    return;
  }
  
  body.innerHTML = list.map((c, idx) => {
    const optsStr = c.offers.join(", ");
    const ed = !state.readOnly;
    return `<tr>
      <td style="text-align:center"><button type="button" class="btn sm danger" data-del-struct-row="${escapeHtml(idx)}" ${state.readOnly?'disabled':''}>🗑</button></td>
      <td contenteditable="${ed}" data-struct-idx="${escapeHtml(idx)}" data-struct-key="nom" style="font-weight:700">${escapeHtml(c.nom)}</td>
      <td contenteditable="${ed}" data-struct-idx="${escapeHtml(idx)}" data-struct-key="offers">${escapeHtml(optsStr)}</td>
    </tr>`;
  }).join("");
}

function updateStructCell(lvl, idx, key, value) {
  if (state.readOnly) return;
  const list = state.structByLevel[lvl];
  if (!list || !list[idx]) return;
  
  if (key === 'nom') {
    list[idx].nom = String(value || "").trim().toUpperCase();
  } else if (key === 'offers') {
    list[idx].offers = detectKW(value);
  }
  
  autosave();
}

function editorDeleteStructRow(lvl, idx) {
  if (state.readOnly) return;
  state.structByLevel[lvl].splice(idx, 1);
  renderGlobalStructureTable();
  autosave();
}

function closeGlobalStructureEditor() {
  if (!HAS_DOM) return;
  document.getElementById("globalStructureEditorOverlay").classList.remove("active");
  if (state.level) {
    loadLevel(state.level);
  }
  syncLevelToServer();
}

if (HAS_DOM) {
  editorLevelFilter.onchange = () => renderGlobalStudentsTable();
  const studentsBody = document.getElementById("globalStudentsEditorBody");
  studentsBody.addEventListener("click", e => {
    const delBtn = e.target.closest("[data-del-student-row]");
    if (delBtn) editorDeleteStudentRow(editorLevelFilter.value, +delBtn.dataset.delStudentRow);
  });
  studentsBody.addEventListener("focusout", e => {
    const cell = e.target.closest("td[data-edit-key]");
    if (cell) updateCell(editorLevelFilter.value, +cell.dataset.editIdx, cell.dataset.editKey, cell.textContent);
  });
  studentsBody.addEventListener("change", e => {
    const sel = e.target.closest("select[data-edit-key]");
    if (sel) updateCell(editorLevelFilter.value, +sel.dataset.editIdx, sel.dataset.editKey, sel.value);
  });
  studentsBody.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.closest("td[data-edit-key]")) {
      e.preventDefault();
      e.target.blur();
    }
  });

  document.getElementById("editorAddRowBtn").onclick = () => {
    if (state.readOnly) return;
    const lvl = editorLevelFilter.value;
    if (!state.studentsByLevel[lvl]) state.studentsByLevel[lvl] = [];
    state.studentsByLevel[lvl].push({
      nom: "NOUVEAU", prenom: "Élève", dob: "", ine: "", sexe: "F", origine: "", acc: "", lv2: "", latin: "", cham: "", chorale: "", options: ""
    });
    if (state.level === lvl && state.result && state.result.length > 0) {
      const newIdx = state.studentsByLevel[lvl].length - 1;
      state.result[0].ids.push(newIdx);
      state.classes = classesFromConfig(lvl);
      setEffectiveBinding(lvl, state.classes);
      state.students = hydrate(lvl, state.binding, state.classes);
    }
    renderGlobalStudentsTable();
    autosave();
  };

  document.getElementById("editorClearBtn").onclick = async () => {
    if (state.readOnly) return;
    const lvl = editorLevelFilter.value;
    if ((await uiConfirm(`Vider entièrement la liste des élèves du niveau ${lvl.replace('e', 'ème')} ?`))) {
      state.studentsByLevel[lvl] = [];
      if (state.level === lvl) {
        state.result = null;
        document.getElementById("results").classList.add("hidden");
      }
      renderGlobalStudentsTable();
      autosave();
    }
  };
  document.getElementById("closeGlobalStudentsEditorBtn").onclick = closeGlobalStudentsEditor;
  document.getElementById("closeGlobalStudentsEditorBtn2").onclick = closeGlobalStudentsEditor;

  editorStructLevelFilter.onchange = () => renderGlobalStructureTable();
  const structBody = document.getElementById("globalStructureEditorBody");
  structBody.addEventListener("click", e => {
    const delBtn = e.target.closest("[data-del-struct-row]");
    if (delBtn) editorDeleteStructRow(editorStructLevelFilter.value, +delBtn.dataset.delStructRow);
  });
  structBody.addEventListener("focusout", e => {
    const cell = e.target.closest("td[data-struct-key]");
    if (cell) updateStructCell(editorStructLevelFilter.value, +cell.dataset.structIdx, cell.dataset.structKey, cell.textContent);
  });
  structBody.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.closest("td[data-struct-key]")) {
      e.preventDefault();
      e.target.blur();
    }
  });
  document.getElementById("editorStructAddBtn").onclick = () => {
    if (state.readOnly) return;
    const lvl = editorStructLevelFilter.value;
    if (!state.structByLevel[lvl]) state.structByLevel[lvl] = [];
    const nextChar = String.fromCharCode(65 + state.structByLevel[lvl].length);
    state.structByLevel[lvl].push({ nom: `${lvl[0]}${nextChar}`, offers: [] });
    renderGlobalStructureTable();
    autosave();
  };
  document.getElementById("closeGlobalStructureEditorBtn").onclick = closeGlobalStructureEditor;
  document.getElementById("closeGlobalStructureEditorBtn2").onclick = closeGlobalStructureEditor;
}

/* ---------- configuration ---------- */
function defaultConfig(lvl){
  const optionKeys=allOptionKeys(lvl);
  const hasStruct=state.structByLevel[lvl]&&state.structByLevel[lvl].length;
  const students=state.studentsByLevel[lvl]||[];
  const present=new Set(); students.forEach(s=>detectKW([s.lv2,s.latin,s.cham,s.chorale,s.options].join(" ")).forEach(k=>present.add(k)));
  const offeredUnion=new Set();(hasStruct?state.structByLevel[lvl]:[]).forEach(c=>c.offers.forEach(o=>offeredUnion.add(o)));
  const kws=optionKeys.filter(k=>offeredUnion.has(k)||present.has(k));
  const n=hasStruct?state.structByLevel[lvl].length:4;
  const manualOffers={}; for(let i=0;i<8;i++)manualOffers[i]=[...optionKeys]; // tout proposé par défaut
  const capacities={};
  return {structMode:hasStruct?"auto":"manual", mNb:n, manualOffers,
    capacities,
    pialClusterMax: 2,
    pialTargets: [],
    binding:kws.filter(k=>k!=="ESPAGNOL" && k!=="CHANT CHORAL COLLECT" && k!=="FORMATION VOCALE"),
    weights:{eff:8,sex:7,acc:6,brass:5,behav:6,relation:8,academic:5},
    academicThresholds:{bon:14,moyen:10}};
}
function autoForcedOptionBindings(lvl, cfg){
  const students=state.studentsByLevel[lvl]||[];
  const hasChamStudent=students.some(s=>studentHasOption(s,"CHAM"));
  if(!hasChamStudent)return [];
  let offers=[];
  if(cfg.structMode==="auto" && state.structByLevel[lvl] && state.structByLevel[lvl].length){
    offers=state.structByLevel[lvl].map(c=>Array.isArray(c.offers)?c.offers:[]);
  }else{
    const n=Math.max(1,Math.min(8,parseInt(cfg.mNb||4)));
    offers=Array.from({length:n},(_,i)=>Array.isArray(cfg.manualOffers?.[i])?cfg.manualOffers[i]:[]);
  }
  const chamClasses=offers.filter(off=>off.map(normalizeOptionKey).includes("CHAM")).length;
  return chamClasses<offers.length ? ["CHAM"] : [];
}
function effectiveBindingForLevel(lvl, cfg, classes){
  const binding=new Set(Array.isArray(cfg?.binding)?cfg.binding:[]);
  const students=state.studentsByLevel[lvl]||[];
  const hasChamStudent=students.some(s=>studentHasOption(s,"CHAM"));
  if(hasChamStudent){
    const chamClasses=(classes||[]).filter(c=>classOffersOption(c,"CHAM")).length;
    if(chamClasses < (classes||[]).length) binding.add("CHAM");
  }
  return binding;
}
function setEffectiveBinding(lvl, classes=classesFromConfig(lvl)){
  const cfg=getConfig(lvl);
  state.binding=effectiveBindingForLevel(lvl, cfg, classes);
  cfg.binding=[...state.binding];
  return state.binding;
}
function normalizeConfig(lvl, cfg){
  const base = defaultConfig(lvl);
  cfg = Object.assign({}, base, cfg || {});
  cfg.weights = Object.assign({}, base.weights, cfg.weights || {});
  cfg.academicThresholds = Object.assign({}, base.academicThresholds, cfg.academicThresholds || {});
  cfg.binding = Array.isArray(cfg.binding) ? cfg.binding : base.binding;
  const forced = autoForcedOptionBindings(lvl, cfg);
  cfg.binding = [...new Set([...(cfg.binding || []), ...forced])];
  cfg.manualOffers = cfg.manualOffers && typeof cfg.manualOffers === "object" ? cfg.manualOffers : {};
  cfg.capacities = cfg.capacities && typeof cfg.capacities === "object" ? cfg.capacities : {};
  const parsedPial = parseInt(cfg.pialClusterMax, 10);
  cfg.pialClusterMax = Number.isInteger(parsedPial) ? Math.max(0, Math.min(3, parsedPial)) : base.pialClusterMax;
  cfg.pialTargets = Array.isArray(cfg.pialTargets) ? cfg.pialTargets.map(x => String(x || "").trim()).filter(Boolean) : [];
  cfg.mNb = Math.max(1, Math.min(8, parseInt(cfg.mNb || base.mNb || 4)));
  for(let i=0;i<8;i++){
    if(!Array.isArray(cfg.manualOffers[i])) cfg.manualOffers[i] = [...allOptionKeys(lvl)];
  }
  cfg.structMode = cfg.structMode === "auto" ? "auto" : "manual";
  return cfg;
}
function getConfig(lvl){
  state.config[lvl] = normalizeConfig(lvl, state.config[lvl]);
  return state.config[lvl];
}
function classesFromConfig(lvl){
  const cfg=getConfig(lvl);
  if(cfg.structMode==="auto" && state.structByLevel[lvl] && state.structByLevel[lvl].length)
    return state.structByLevel[lvl].map(c=>({nom:c.nom, offers:[...c.offers], capacity:Number(cfg.capacities?.[c.nom]||0)}));
  const letter=lvl[0], out=[];
  for(let i=0;i<Math.max(1,cfg.mNb);i++){
    const off=cfg.manualOffers[i]||[...allOptionKeys(lvl)];
    const nom=letter+String.fromCharCode(65+i);
    out.push({nom, offers:[...off], capacity:Number(cfg.capacities?.[nom]||0)});
  }
  return out;
}
function currentClasses(){return classesFromConfig(state.level);}

function normalizeResultClassNames(lvl, result) {
  if (!lvl || !result || !Array.isArray(result.classes)) return result;
  const names = result.classes.map(c => String(c?.nom || ""));
  const unique = new Set(names);
  const expectedPrefix = String(lvl)[0];
  const hasWrongLevelNames = names.some(name => name && !name.startsWith(expectedPrefix));
  const hasDuplicateNames = unique.size !== names.length;
  if (!hasWrongLevelNames && !hasDuplicateNames) return result;

  const targetClasses = classesFromConfig(lvl);
  result.classes = result.classes.map((c, i) => {
    const target = targetClasses[i];
    const fallbackName = expectedPrefix + String.fromCharCode(65 + i);
    return {
      ...c,
      nom: target?.nom || fallbackName,
      offers: target?.offers ? [...target.offers] : [...(c.offers || [])]
    };
  });
  return result;
}

function openConfig(){
  const levels=Object.keys(state.studentsByLevel);
  if(!levels.length)return;
  document.getElementById("step2").classList.remove("hidden");
  
  // Restriction de niveau pour les enseignants
  let displayedLevels = levels;
  if (isLevelRole(currentUserRole)) {
    displayedLevels = levels.filter(l => l === currentUserRole);
    if (displayedLevels.length === 0) {
      toast("Vous n'avez aucun élève chargé pour votre niveau.");
    }
  }
  
  const sel=document.getElementById("levelSel");
  sel.innerHTML=displayedLevels.map(l=>`<option value="${escapeHtml(l)}">${escapeHtml(l.replace('e','ème'))} — ${state.studentsByLevel[l].length} élèves</option>`).join("");
  
  if (isLevelRole(currentUserRole)) {
    state.level = currentUserRole;
  } else {
    if(!state.level||!levels.includes(state.level))state.level=levels[0];
  }
  
  sel.value=state.level;
  sel.onchange=()=>loadLevel(sel.value);
  document.getElementById("structMode").onchange=()=>{getConfig(state.level).structMode=document.getElementById("structMode").value;rebuildConfigUI();persistFromDOM();autosave();syncLevelToServer();};
  loadLevel(state.level);
  setupBhavLevels();
  document.getElementById("step2").scrollIntoView({behavior:"smooth",block:"start"});
}

function loadLevel(lvl){
  state.level=lvl;
  document.getElementById("levelSel").value=lvl;
  rebuildConfigUI();
  updateLockUI();
  
  historyStack.clear();
  
  const r=state.resultByLevel[lvl];
  if(r){
    normalizeResultClassNames(lvl, r);
    state.classes=r.classes.map(c=>({nom:c.nom,offers:[...c.offers]}));
    setEffectiveBinding(lvl, state.classes);
    const studs=hydrate(lvl, state.binding, state.classes);
    r.classes.forEach((c,ci)=>c.ids.forEach(id=>{if(studs[id])studs[id].cls=ci;}));
    state.students=studs;
    state.result=r.classes.map(c=>({nom:c.nom,offers:[...c.offers],ids:c.ids.slice()}));
    render(false);
  } else {
    state.result=null; document.getElementById("results").classList.add("hidden");
  }
  renderHome();
  if (canAccessCurrentLevelComments()) refreshComments(lvl);
}
function persistFromDOM(){
  if (!HAS_DOM || !state.level) return;
  const lvl=state.level, cfg=getConfig(lvl);
  cfg.structMode=document.getElementById("structMode").value;
  const mn=document.getElementById("mNb"); if(mn)cfg.mNb=Math.max(1,Math.min(8,parseInt(mn.value||4)));
  cfg.manualOffers = cfg.manualOffers && typeof cfg.manualOffers === "object" ? cfg.manualOffers : {};
  if(cfg.structMode==="manual"){
    for(let i=0;i<cfg.mNb;i++){const off=[];allOptionKeys(lvl).forEach(k=>{const cb=document.getElementById(`m_${i}_${k}`);if(cb&&cb.checked)off.push(k);});cfg.manualOffers[i]=off;}
  }
  cfg.capacities = cfg.capacities && typeof cfg.capacities === "object" ? cfg.capacities : {};
  classesFromConfig(lvl).forEach(c=>{
    const cap=document.getElementById(`cap_${c.nom}`);
    if(cap){
      const n=parseInt(cap.value||0);
      if(n>0) cfg.capacities[c.nom]=n;
      else delete cfg.capacities[c.nom];
    }
  });
  cfg.binding=[...document.querySelectorAll("#bindToggles input:checked")].map(c=>c.value);
  const pialSel = document.getElementById("pialClusterMax");
  if (pialSel) cfg.pialClusterMax = Math.max(0, Math.min(3, parseInt(pialSel.value || "0", 10) || 0));
  const pialTargetBox = document.getElementById("pialTargetToggles");
  if (pialTargetBox && pialTargetBox.querySelectorAll("input").length) {
    cfg.pialTargets = [...pialTargetBox.querySelectorAll("input:checked")].map(c => c.value);
  }
  cfg.weights={eff:+document.getElementById("wEff").value,sex:+document.getElementById("wSex").value,acc:+document.getElementById("wAcc").value,brass:+document.getElementById("wBrass").value,behav:+document.getElementById("wBehav").value,relation:+document.getElementById("wRelation").value,academic:+document.getElementById("wAcademic").value};
  cfg.academicThresholds={
    bon:+(document.getElementById("thBon")?.value || cfg.academicThresholds?.bon || 14),
    moyen:+(document.getElementById("thMoyen")?.value || cfg.academicThresholds?.moyen || 10)
  };
}
function rebuildConfigUI(){
  const lvl=state.level, cfg=getConfig(lvl);
  const hasStruct=state.structByLevel[lvl]&&state.structByLevel[lvl].length;
  const modeSel=document.getElementById("structMode");
  modeSel.options[0].disabled=!hasStruct;
  if(!hasStruct)cfg.structMode="manual";
  modeSel.value=cfg.structMode;
  
  const box=document.getElementById("manualBox");
  if(cfg.structMode==="manual"){
    box.style.display="block";
    let h=`<div style="margin-top:10px;display:flex;align-items:center;gap:10px"><label style="text-transform:none;font-size:13px;margin:0">Nombre de classes</label><input type="number" id="mNb" min="1" max="8" value="${escapeHtml(cfg.mNb)}" style="width:70px"></div>`;
    const optionKeys=allOptionKeys(lvl);
    h+=`<table class="mgrid" style="margin-top:10px"><tr><th>Classe</th><th>Max</th>`+optionKeys.map(k=>`<th>${escapeHtml(optionLabel(k))}</th>`).join("")+`</tr>`;
    const letter=lvl[0];
    for(let i=0;i<cfg.mNb;i++){
      const off=cfg.manualOffers[i]||[...optionKeys];
      const nom=letter+String.fromCharCode(65+i);
      h+=`<tr><td>${escapeHtml(nom)}</td><td><input type="number" min="0" max="40" id="cap_${escapeHtml(nom)}" value="${escapeHtml(cfg.capacities?.[nom]||"")}" style="width:60px"></td>`+optionKeys.map(k=>`<td><input type="checkbox" id="m_${escapeHtml(i)}_${escapeHtml(k)}" ${off.includes(k)?'checked':''}></td>`).join("")+`</tr>`;
    }
    h+=`</table><div style="font-size:11.5px;color:var(--ink-soft);margin-top:6px;font-style:italic">Décochez une option pour qu'une classe ne la propose pas. Ces choix sont mémorisés pour ce niveau.</div>`;
    box.innerHTML=h;
    const mNbInput = document.getElementById("mNb");
    const updateManualCount = () => {
      persistFromDOM();
      cfg.mNb = Math.max(1, Math.min(8, parseInt(mNbInput.value || 4)));
      mNbInput.value = cfg.mNb;
      rebuildConfigUI();
      updateSrcInfo();
      autosave();
      syncLevelToServer();
    };
    mNbInput.onchange = updateManualCount;
    mNbInput.oninput = () => {
      const n = parseInt(mNbInput.value || cfg.mNb || 4);
      if(n >= 1 && n <= 8) {
        cfg.mNb = n;
        updateSrcInfo();
      }
    };
    box.querySelectorAll(".mgrid input").forEach(cb=>cb.onchange=()=>{persistFromDOM();updateSrcInfo();autosave();syncLevelToServer();});
  } else {
    box.style.display="block";
    const rows=classesFromConfig(lvl).map(c=>`<tr><td>${escapeHtml(c.nom)}</td><td><input type="number" min="0" max="40" id="cap_${escapeHtml(c.nom)}" value="${escapeHtml(cfg.capacities?.[c.nom]||"")}" style="width:70px"></td><td>${c.offers.map(o=>optionLabel(o)).join(", ")||"tronc commun"}</td></tr>`).join("");
    box.innerHTML=`<table class="mgrid" style="margin-top:10px"><tr><th>Classe</th><th>Max</th><th>Options</th></tr>${rows}</table><div style="font-size:11.5px;color:var(--ink-soft);margin-top:6px;font-style:italic">Laissez vide pour ne pas fixer de capacité maximale.</div>`;
    box.querySelectorAll("input[id^='cap_']").forEach(inp=>inp.onchange=()=>{persistFromDOM();autosave();syncLevelToServer();});
  }

  const classes=classesFromConfig(lvl);
  const students=state.studentsByLevel[lvl]||[];
  const offeredUnion=new Set();classes.forEach(c=>c.offers.forEach(o=>offeredUnion.add(o)));
  const present=new Set();students.forEach(s=>detectKW(studentOptionBlob(s)).forEach(k=>present.add(k)));
  const cont=document.getElementById("bindToggles");
  const kws=allOptionKeys(lvl).filter(k=>offeredUnion.has(k)||present.has(k));
  if(!kws.length){cont.innerHTML=`<span style="color:var(--ink-soft);font-size:13px;font-style:italic">Aucune option contraignante détectée à ce niveau — équilibrage seul.</span>`;}
  else cont.innerHTML=kws.map(k=>{const on=cfg.binding.includes(k);return `<label class="tog ${on?'on':''}"><input type="checkbox" value="${escapeHtml(k)}" ${on?'checked':''}>${escapeHtml(optionLabel(k))}</label>`;}).join("");
  cont.querySelectorAll(".tog input").forEach(cb=>cb.onchange=e=>{
    e.target.closest(".tog").classList.toggle("on",e.target.checked);
    persistFromDOM();
    setEffectiveBinding(lvl, classesFromConfig(lvl));
    if(state.students) {
      state.students.forEach(s => {
        s.req = reqKW(s, state.binding);
      });
    }
    if(state.result) render(false);
    autosave();
    syncLevelToServer();
  });
  
  const pialSel = document.getElementById("pialClusterMax");
  const pialToggles = document.getElementById("pialTargetToggles");
  if (pialSel && pialToggles) {
    pialSel.value = String(cfg.pialClusterMax ?? 2);
    const validClassNames = new Set(classes.map(c => c.nom));
    cfg.pialTargets = (cfg.pialTargets || []).filter(nm => validClassNames.has(nm));
    const renderPialToggles = () => {
      const kMax = parseInt(pialSel.value || "0", 10) || 0;
      if (kMax <= 0) {
        pialToggles.style.display = "none";
        pialToggles.innerHTML = "";
        return;
      }
      pialToggles.style.display = "flex";
      const clusterCount = students.filter(isClusterAcc).length;
      pialToggles.innerHTML = `<span style="font-size:12px;color:var(--ink-soft);align-self:center;margin-right:4px">Divisions d'inclusion souhaitées (${clusterCount} élève(s) ULIS/AESH) :</span>` +
        classes.map(c => {
          const on = cfg.pialTargets.includes(c.nom);
          return `<label class="tog ${on ? 'on' : ''}"><input type="checkbox" value="${escapeHtml(c.nom)}" ${on ? 'checked' : ''} ${state.readOnly ? 'disabled' : ''}>${escapeHtml(c.nom)}</label>`;
        }).join("");
      pialToggles.querySelectorAll("input").forEach(cb => {
        cb.onchange = e => {
          e.target.closest(".tog").classList.toggle("on", e.target.checked);
          persistFromDOM();
          if (state.result) render(false);
          autosave();
          syncLevelToServer();
        };
      });
    };
    renderPialToggles();
    pialSel.onchange = () => {
      cfg.pialClusterMax = Math.max(0, Math.min(3, parseInt(pialSel.value || "0", 10) || 0));
      renderPialToggles();
      persistFromDOM();
      if (state.result) render(false);
      autosave();
      syncLevelToServer();
    };
  }

  const w=cfg.weights;["eff","sex","acc","brass","behav","relation","academic"].forEach(k=>{document.getElementById("w"+k[0].toUpperCase()+k.slice(1)).value=w[k] !== undefined ? w[k] : (k === "academic" ? 5 : 6);});
  const thBon=document.getElementById("thBon");
  const thMoyen=document.getElementById("thMoyen");
  if(thBon)thBon.value=cfg.academicThresholds?.bon ?? 14;
  if(thMoyen)thMoyen.value=cfg.academicThresholds?.moyen ?? 10;
  refreshSliderVals();
  updateSrcInfo();
  document.getElementById("genInfo").textContent="";
  if(state.level)persistFromDOM();
}

function addCustomOption(){
  if(!state.level || state.readOnly)return;
  const input=document.getElementById("customOptionInput");
  const key=normalizeOptionKey(input.value);
  if(!key){toast("Saisissez un nom d'option.");return;}
  state.customOptions[state.level]=state.customOptions[state.level]||[];
  if(!state.customOptions[state.level].includes(key)&&!ALL_KW.includes(key))state.customOptions[state.level].push(key);
  const cfg=getConfig(state.level);
  for(let i=0;i<8;i++){
    cfg.manualOffers[i]=Array.isArray(cfg.manualOffers[i])?cfg.manualOffers[i]:[];
    if(!cfg.manualOffers[i].includes(key))cfg.manualOffers[i].push(key);
  }
  input.value="";
  rebuildConfigUI();
  autosave();
  syncLevelToServer();
  toast(`Option ajoutée : ${optionLabel(key)}`);
}
function updateSrcInfo(){
  if (!HAS_DOM) return;
  const lvl=state.level, classes=classesFromConfig(lvl), studs=state.studentsByLevel[lvl]||[];
  document.getElementById("srcInfo").innerHTML=`Classes cibles : <b>${classes.map(c=>c.nom).join(", ")}</b> &nbsp;·&nbsp; cible ≈ <b>${Math.round(studs.length/classes.length)}</b> élèves/classe`;
}
function refreshSliderVals(){
  if (!HAS_DOM) return;
  ["wEff","wSex","wAcc","wBrass","wBehav","wRelation","wAcademic"].forEach(id=>{const el=document.getElementById(id);if(el)el.parentElement.querySelector(".val").textContent=el.value;});
}
if (HAS_DOM) {
  ["wEff","wSex","wAcc","wBrass","wBehav","wRelation","wAcademic"].forEach(id=>{const el=document.getElementById(id);el.addEventListener("input",refreshSliderVals);el.addEventListener("change",()=>{if(state.level){persistFromDOM();autosave();syncLevelToServer();}});});
}

/* ---------- algorithme ---------- */
function reqKW(s, binding){
  return [...binding].filter(k=>studentHasOption(s,k));
}
function accTokens(s){return ACC_TOKENS.filter(t=>norm(s?.acc).includes(t));}
function hasAcc(s){return !!(s&&s.acc&&String(s.acc).trim()!=="");}
function isClusterAcc(s){return CLUSTER_ACC_TOKENS.some(t=>norm(s?.acc).includes(t));}
function isDispersionAcc(s){return hasAcc(s) && !isClusterAcc(s);}

function hydrate(lvl, binding, classes){
  const list = state.studentsByLevel[lvl] || [];
  const students=list.map((s,i)=>{
    const meta=metaOf(lvl,s);
    const clusterAcc=isClusterAcc(s);
    const dispAcc=isDispersionAcc(s);
    return {...s,idx:i,req:reqKW(s,binding),accF:hasAcc(s),clusterAcc,dispAcc,bhav:bhavOf(lvl,s),priority:!!meta.priority,pedProfile:meta.profile||"",sensitiveNote:meta.note||"",academic:meta.academic||""};
  });
  students.forEach(s=>{
    s.compat=classes.map((c,ci)=>s.req.every(k=>classOffersOption(c,k))?ci:-1).filter(x=>x>=0);
    s.noCompatibleClass=s.req.length>0&&!s.compat.length;
    if(!s.compat.length&&!s.req.length)s.compat=classes.map((_,i)=>i);
  });
  return students;
}

function compute(){
  const lvl=state.level||(HAS_DOM?document.getElementById("levelSel")?.value:null);
  if(!lvl)return;
  state.level=lvl;
  if(HAS_DOM)persistFromDOM();
  const cfg=getConfig(lvl);
  state.classes=classesFromConfig(lvl);
  state.binding=effectiveBindingForLevel(lvl, cfg, state.classes);
  cfg.binding=[...state.binding];
  state.weights={...cfg.weights};
  const classes=state.classes;
  const students=hydrate(lvl, state.binding, classes);
  const C=classes.length, N=students.length;
  if (!N) { toast("Aucun élève à répartir. Veuillez en ajouter."); return; }
  const incompatible=students.filter(s=>s.noCompatibleClass);
  if(incompatible.length){
    const detail=incompatible.slice(0,8).map(s=>`${s.nom} ${s.prenom||""} (${s.req.join(", ")})`).join("\n");
    uiAlert(`Impossible de générer : ${incompatible.length} élève(s) portent une option cochée comme contrainte forte, mais aucune classe cible ne propose cette option.\n\n${detail}${incompatible.length>8?"\n...":""}\n\nPour corriger : dans la structure ou en saisie manuelle, cochez CHAM sur la classe qui doit accueillir les élèves CHAM, ou décochez CHAM dans les contraintes fortes.`);
    return;
  }
  
  const w=state.weights, rng=mulberry32(state.seed);
  const pialMax = Math.max(0, Math.min(3, Number(cfg.pialClusterMax ?? 0)));
  const pialPreferredIdx = (cfg.pialTargets || []).map(nm => classes.findIndex(c => c.nom === nm)).filter(i => i >= 0);
  const pialFactor = Math.max(1, (w.acc ?? 6) / 4);
  const totalClusterStudents = students.filter(s => s.clusterAcc).length;

  const cl=classes.map(()=>({ids:[],nF:0,nM:0,nAcc:0,nDispAcc:0,nClusterAcc:0,nBhav:0,nPriority:0,profiles:{},orig:{},academic:{bon:0,moyen:0,faible:0}}));
  const globalF=students.filter(s=>s.sexe==="F").length, fRatio=N? globalF/N:.5;
  const target=N/C;

  const place=(s,ci)=>{const c=cl[ci];c.ids.push(s.idx);if(s.sexe==="F")c.nF++;else if(s.sexe==="M")c.nM++;if(s.accF)c.nAcc++;if(s.clusterAcc)c.nClusterAcc++;else if(s.dispAcc)c.nDispAcc++;c.nBhav+=s.bhav;if(s.priority)c.nPriority++;if(s.pedProfile)c.profiles[s.pedProfile]=(c.profiles[s.pedProfile]||0)+1;if(s.academic)c.academic[s.academic]=(c.academic[s.academic]||0)+1;c.orig[s.origine]=(c.orig[s.origine]||0)+1;s.cls=ci;};
  const unplace=(s,ci)=>{const c=cl[ci];c.ids.splice(c.ids.indexOf(s.idx),1);if(s.sexe==="F")c.nF--;else if(s.sexe==="M")c.nM--;if(s.accF)c.nAcc--;if(s.clusterAcc)c.nClusterAcc--;else if(s.dispAcc)c.nDispAcc--;c.nBhav-=s.bhav;if(s.priority)c.nPriority--;if(s.pedProfile)c.profiles[s.pedProfile]--;if(s.academic)c.academic[s.academic]--;c.orig[s.origine]--;};
  const costAdd=(s,ci)=>{
    const c=cl[ci], cap=classCapacity(lvl, classes[ci].nom, Infinity);
    let cost=w.eff*c.ids.length + w.sex*(s.sexe==="F"?c.nF:c.nM) + w.brass*(c.orig[s.origine]||0) + w.behav*c.nBhav*s.bhav;
    if (s.dispAcc) {
      cost += w.acc * c.nDispAcc * 1.4;
    } else if (s.clusterAcc) {
      if (pialMax <= 0) {
        cost += w.acc * c.nAcc;
      } else {
        if (pialPreferredIdx.length > 0 && !pialPreferredIdx.includes(ci)) cost += 2400 * pialFactor;
        const activeClusterCis = cl.map((x, idx) => x.nClusterAcc > 0 ? idx : -1).filter(idx => idx >= 0);
        if (c.nClusterAcc === 0 && activeClusterCis.length >= pialMax) cost += 2800 * pialFactor;
        const idealPerPial = Math.max(1, Math.ceil(totalClusterStudents / Math.max(1, pialPreferredIdx.length ? Math.min(pialMax, pialPreferredIdx.length) : pialMax)));
        cost += c.nClusterAcc >= idealPerPial ? (c.nClusterAcc - idealPerPial + 1) * 45 * pialFactor : c.nClusterAcc * 6;
      }
    }
    if(c.ids.length>=cap)cost+=1000+(c.ids.length-cap+1)*250;
    if(s.priority)cost+=w.acc*c.nPriority*2;
    if(s.pedProfile)cost+=(c.profiles[s.pedProfile]||0)*6;
    if(s.academic)cost+=(w.academic??5)*(c.academic[s.academic]||0)*2;
    cost+=relationPenaltyForPlacement(lvl, students, s, ci);
    return cost;
  };

  const forced={};
  students.forEach(s=>{
    const ln=lockOf(lvl,s);
    if(ln){const ci=classes.findIndex(c=>c.nom===ln); if(ci>=0)forced[s.idx]=ci;}
  });
  students.forEach(s=>{ if(forced[s.idx]!=null){s.locked=true; place(s,forced[s.idx]);} });

	  const lockedCi=(state.classLocks[lvl]||[]).map(nm=>classes.findIndex(c=>c.nom===nm)).filter(i=>i>=0);
	  if(lockedCi.length) students.forEach(s=>{
	    if(forced[s.idx]!=null)return;
	    const filtered=s.compat.filter(ci=>!lockedCi.includes(ci));
	    if(filtered.length)s.compat=filtered;
	  });

	  const placeTogetherGroups=()=>{
	    if(!relationWeightFactor(lvl))return;
	    const idx=relationIndexFor(lvl, students);
	    const unplaced=students.filter(s=>!s.locked&&s.cls==null&&idx.together.has(skey(s)));
	    const seen=new Set();
	    const components=[];
	    unplaced.forEach(start=>{
	      const startKey=skey(start);
	      if(seen.has(startKey))return;
	      const stack=[start], comp=[];
	      seen.add(startKey);
	      while(stack.length){
	        const s=stack.pop();
	        comp.push(s);
	        (idx.together.get(skey(s))||new Set()).forEach(pk=>{
	          const p=students.find(x=>skey(x)===pk);
	          const pKey=p?skey(p):"";
	          if(p&&!p.locked&&p.cls==null&&!seen.has(pKey)){
	            seen.add(pKey);
	            stack.push(p);
	          }
	        });
	      }
	      if(comp.length>1)components.push(comp);
	    });
	    components.sort((a,b)=>b.length-a.length);
	    components.forEach(comp=>{
	      if(comp.some(s=>s.cls!=null))return;
	      const chunks=comp.length<=6 ? [comp] : [];
	      if(comp.length>6){
	        const waiting=[...comp];
	        while(waiting.length){
	          const a=waiting.shift();
	          const partnerIdx=waiting.findIndex(b=>(idx.together.get(skey(a))||new Set()).has(skey(b)));
	          if(partnerIdx>=0)chunks.push([a,waiting.splice(partnerIdx,1)[0]]);
	          else chunks.push([a]);
	        }
	      }
	      chunks.forEach(group=>{
	        if(group.length<2||group.some(s=>s.cls!=null))return;
	        const candidates=classes.map((_,ci)=>ci).filter(ci=>
	          group.every(s=>s.compat.includes(ci)) &&
	          cl[ci].ids.length + group.length <= classCapacity(lvl, classes[ci].nom, Infinity)
	        );
	        if(!candidates.length)return;
	        let best=candidates[0], bestCost=Infinity;
	        candidates.forEach(ci=>{
	          const c=group.reduce((sum,s)=>sum+costAdd(s,ci),0);
	          if(c<bestCost){bestCost=c;best=ci;}
	        });
	        group.forEach(s=>place(s,best));
	      });
	    });
	  };
	  placeTogetherGroups();

	  const pool=students.filter(s=>!s.locked&&s.cls==null).map(s=>s.idx);
  const order=pool.sort((a,b)=>{
    const d=students[a].compat.length-students[b].compat.length; if(d)return d;
    if (pialMax > 0) {
      const ca=(students[a].clusterAcc?0:1)-(students[b].clusterAcc?0:1);
      if(ca)return ca;
    }
    const bb=students[b].bhav-students[a].bhav; if(bb)return bb;
    const aa=(students[a].accF?0:1)-(students[b].accF?0:1); if(aa)return aa;
    return rng()-.5;
  });
  for(const i of order){const s=students[i];let best=s.compat[0],bc=Infinity;for(const ci of s.compat){const k=costAdd(s,ci)+rng()*.001;if(k<bc){bc=k;best=ci;}}place(s,best);}

  const gscore=()=>{
    let sc=0; const counts=cl.map(c=>c.ids.length);
    sc+=w.eff*variance(counts);
    cl.forEach(c=>{const n=c.ids.length||1;sc+=w.sex*Math.pow(c.nF/n-fRatio,2)*n;});
    sc+=w.acc*variance(cl.map(c=>c.nDispAcc))*1.3;
    if (pialMax <= 0) {
      sc += w.acc * variance(cl.map(c => c.nClusterAcc));
    } else if (totalClusterStudents > 0) {
      const activeCluster = cl.map((c, ci) => ({ count: c.nClusterAcc, ci })).filter(x => x.count > 0);
      if (activeCluster.length > pialMax) sc += (activeCluster.length - pialMax) * 3500 * pialFactor;
      if (pialPreferredIdx.length > 0) {
        activeCluster.forEach(x => { if (!pialPreferredIdx.includes(x.ci)) sc += x.count * 2200 * pialFactor; });
      }
      if (activeCluster.length > 1) sc += w.acc * variance(activeCluster.map(x => x.count)) * 1.4;
    }
    sc+=w.behav*variance(cl.map(c=>c.nBhav))*1.2;
    sc+=variance(cl.map(c=>c.nPriority))*12;
    const profiles=[...new Set(students.map(s=>s.pedProfile).filter(Boolean))];
    profiles.forEach(p=>sc+=variance(cl.map(c=>c.profiles[p]||0))*7);
    const academics=['bon','moyen','faible'];
    academics.forEach(ac=>sc+=variance(cl.map(c=>c.academic[ac]||0))*(w.academic??5));
    classes.forEach((c,ci)=>{const cap=classCapacity(lvl,c.nom,Infinity); if(cl[ci].ids.length>cap)sc+=(cl[ci].ids.length-cap)*400;});
	    sc+=relationScorePenalty(lvl, students);
	    let osp=0;cl.forEach(c=>{for(const k in c.orig)if(c.orig[k]>0)osp+=c.orig[k]*c.orig[k];});
	    sc+=w.brass*osp*.12;
	    return sc;
	  };

	  const relationIssues=()=>{
	    const idx=relationIndexFor(lvl, students);
	    const issues=[];
	    idx.relations.forEach(rel=>{
	      if(rel.type==="separate"&&rel.a.cls!=null&&rel.b.cls!=null&&rel.a.cls===rel.b.cls)issues.push({type:"separate",a:rel.a,b:rel.b});
	    });
	    students.forEach(s=>{
	      if(s.cls==null)return;
	      const partners=[...(idx.together.get(skey(s))||[])].map(k=>students.find(x=>skey(x)===k)).filter(p=>p&&p.cls!=null);
	      if(partners.length&&!partners.some(p=>p.cls===s.cls))issues.push({type:"lonely",s,partners});
	    });
	    return issues;
	  };
	  const classHasRoom=ci=>cl[ci].ids.length<classCapacity(lvl, classes[ci].nom, Infinity);
	  const canMoveTo=(s,ci)=>s && !s.locked && ci!==s.cls && s.compat.includes(ci) && classHasRoom(ci);
	  const moveAndScore=(s,to)=>{
	    const from=s.cls;
	    unplace(s,from);place(s,to);
	    const sc=gscore();
	    if(sc<cur){cur=sc;return true;}
	    unplace(s,to);place(s,from);
	    return false;
	  };
	  const swapAndScore=(s,to)=>{
	    if(!s || s.locked || !s.compat.includes(to) || to===s.cls)return false;
	    const from=s.cls;
	    const occupants=cl[to].ids.map(id=>students[id]).filter(t=>t && !t.locked && t.compat.includes(from));
	    occupants.sort((a,b)=>relationPenaltyForPlacement(lvl,students,a,from)-relationPenaltyForPlacement(lvl,students,b,from));
	    for(const t of occupants){
	      unplace(s,from);unplace(t,to);place(s,to);place(t,from);
	      const sc=gscore();
	      if(sc<cur){cur=sc;return true;}
	      unplace(t,from);unplace(s,to);place(t,to);place(s,from);
	    }
	    return false;
	  };
	  const trySendTo=(s,to)=>canMoveTo(s,to) ? moveAndScore(s,to) : swapAndScore(s,to);
	  const repairRelations=()=>{
	    if(!relationWeightFactor(lvl))return;
	    for(let pass=0;pass<80;pass++){
	      const issues=relationIssues();
	      if(!issues.length)return;
	      let fixed=false;
	      for(const issue of issues){
	        if(issue.type==="lonely"){
	          const targets=issue.partners.map(p=>p.cls).filter(ci=>ci!=null&&issue.s.compat.includes(ci));
	          for(const ci of targets){if(trySendTo(issue.s,ci)){fixed=true;break;}}
	          if(!fixed){
	            const partnerTargets=[...new Set(issue.s.compat)].sort((x,y)=>costAdd(issue.s,x)-costAdd(issue.s,y));
	            for(const p of issue.partners.filter(p=>!p.locked)){
	              for(const ci of partnerTargets){if(p.compat.includes(ci)&&trySendTo(p,ci)&&trySendTo(issue.s,ci)){fixed=true;break;}}
	              if(fixed)break;
	            }
	          }
	        }else if(issue.type==="separate"){
	          const {a,b}=issue;
	          const targetsA=a.compat.filter(ci=>ci!==a.cls).sort((x,y)=>costAdd(a,x)-costAdd(a,y));
	          for(const ci of targetsA){if(trySendTo(a,ci)){fixed=true;break;}}
	          if(!fixed){
	            const targetsB=b.compat.filter(ci=>ci!==b.cls).sort((x,y)=>costAdd(b,x)-costAdd(b,y));
	            for(const ci of targetsB){if(trySendTo(b,ci)){fixed=true;break;}}
	          }
	        }
	        if(fixed)break;
	      }
	      if(!fixed)return;
	    }
	  };
	  
	  let cur=gscore();
	  const M=order.length;
	  const iters=Math.min(20000, 80*N);
	  if(M>1) for(let it=0;it<iters;it++){
    const s=students[order[(rng()*M)|0]];
    if(s.compat.length<2)continue;
    const from=s.cls, to=s.compat[(rng()*s.compat.length)|0];
    if(to===from)continue;
    if (rng() < 0.42 && cl[to].ids.length > 0) {
      const tId = cl[to].ids[(rng()*cl[to].ids.length)|0];
      const t = students[tId];
      if (t && !t.locked && t.compat.includes(from)) {
        unplace(s,from); unplace(t,to); place(s,to); place(t,from);
        const sc = gscore();
        if (sc <= cur) cur = sc;
        else { unplace(t,from); unplace(s,to); place(t,to); place(s,from); }
        continue;
      }
    }
    unplace(s,from);place(s,to);
	    const sc=gscore();
	    if(sc<=cur)cur=sc; else {unplace(s,to);place(s,from);}
	  }
	  repairRelations();
	  
	  state.students=students;
  state.result=cl.map((c,ci)=>({...classes[ci], ids:c.ids.slice()}));
	  state.resultByLevel[lvl]={level:lvl, classes:state.result.map(c=>({nom:c.nom,offers:[...c.offers],ids:c.ids.slice()}))};
	  
	  historyStack.clear();
	  if (HAS_DOM) {
	    render();
	    const relSummary=relationOutcomeSummary(lvl, students);
	    const genInfo=document.getElementById("genInfo");
	    if(genInfo){
	      const totalRelations=relationsOf(lvl).length;
	      const chamStudents=students.filter(s=>studentHasOption(s,"CHAM"));
	      const chamClasses=[...new Set(chamStudents.map(s=>classes[s.cls]?.nom).filter(Boolean))];
	      const clusterStudents=students.filter(s=>s.clusterAcc);
	      const clusterClasses=[...new Set(clusterStudents.map(s=>classes[s.cls]?.nom).filter(Boolean))];
	      const parts=[];
	      if(chamStudents.length)parts.push(`CHAM : ${chamStudents.length} élève(s) placé(s) en ${chamClasses.join(", ") || "classe inconnue"}.`);
	      if(clusterStudents.length && pialMax > 0)parts.push(`PIAL (ULIS/AESH) : ${clusterStudents.length} élève(s) regroupé(s) sur ${clusterClasses.join(", ") || "—"}.`);
	      if(totalRelations)parts.push(`Relations : ${relSummary.separateBad.length} séparation(s) non respectée(s), ${relSummary.togetherLonely.length} élève(s) sans partenaire demandé.`);
	      genInfo.textContent=parts.join(" ");
	    }
	    syncLevelToServer();
	  }
	}

/* ---------- rendu ---------- */
function studentById(i){return state.students[i];}
function compatible(s,classObj){return s.req.every(k=>classOffersOption(classObj,k));}

function classQuality(level, classObj, ci, result = state.result, students = state.students) {
  const ids = classObj.ids || [];
  const studs = ids.map(id => students[id]).filter(Boolean);
  const total = Math.max(1, studs.length);
  const allN = Math.max(1, students.length);
  const numClasses = Math.max(1, result?.length || 1);
  const target = result?.length ? allN / result.length : total;
  const f = studs.filter(s=>studentSex(s)==="F").length;
  const m = studs.filter(s=>studentSex(s)==="M").length;
  const acc = studs.filter(s=>s.accF || hasAcc(s)).length;
  const dispAcc = studs.filter(s=>isDispersionAcc(s)).length;
  const clusterAcc = studs.filter(s=>isClusterAcc(s)).length;
  const b1 = studs.filter(s=>(bhavOf(level,s)||s.bhav||0)===1).length;
  const b2 = studs.filter(s=>(bhavOf(level,s)||s.bhav||0)===2).length;
  const priority = studs.filter(s=>metaOf(level,s).priority).length;
  const cap = classCapacity(level, classObj.nom, Infinity);
  const cfg = getConfig(level);
  const pialMax = Math.max(0, Math.min(3, Number(cfg.pialClusterMax ?? 0)));
  const pialTargets = Array.isArray(cfg.pialTargets) ? cfg.pialTargets : [];
  let penalty = 0;
  penalty += Math.abs(total - target) * 6;
  penalty += Math.abs(f - m) * 2;
  if (pialMax > 0) {
    const allDisp = students.filter(s => isDispersionAcc(s)).length;
    penalty += Math.max(0, dispAcc - Math.ceil(allDisp / numClasses) - 1) * 6;
    if (clusterAcc > 0 && pialTargets.length > 0 && !pialTargets.includes(classObj.nom)) {
      penalty += clusterAcc * 8;
    }
    const classesWithCluster = (result || []).filter(c => (c.ids || []).some(id => students[id] && isClusterAcc(students[id]))).length;
    if (clusterAcc > 0 && classesWithCluster > pialMax) {
      penalty += (classesWithCluster - pialMax) * 6;
    }
  } else {
    penalty += Math.max(0, acc - Math.ceil(students.filter(s=>s.accF||hasAcc(s)).length / numClasses) - 1) * 6;
  }
  penalty += b1 * 3 + b2 * 9;
  penalty += priority * 5;
  if (total > cap) penalty += (total - cap) * 18;
  const profileCounts = {};
  studs.forEach(s=>{const p=metaOf(level,s).profile;if(p)profileCounts[p]=(profileCounts[p]||0)+1;});
  Object.values(profileCounts).forEach(n=>{if(n>2) penalty += (n-2)*4;});
  
  const allBons = students.filter(s => metaOf(level, s).academic === "bon").length;
  const allMoyens = students.filter(s => metaOf(level, s).academic === "moyen").length;
  const allFaibles = students.filter(s => metaOf(level, s).academic === "faible").length;
  
  const classBons = studs.filter(s => metaOf(level, s).academic === "bon").length;
  const classMoyens = studs.filter(s => metaOf(level, s).academic === "moyen").length;
  const classFaibles = studs.filter(s => metaOf(level, s).academic === "faible").length;
  
  const targetBons = allBons / numClasses;
  const targetMoyens = allMoyens / numClasses;
  const targetFaibles = allFaibles / numClasses;
  
  const wAcademic = Number(cfg?.weights?.academic ?? 5);
  penalty += Math.abs(classBons - targetBons) * (wAcademic * 0.8);
  penalty += Math.abs(classMoyens - targetMoyens) * (wAcademic * 0.8);
  penalty += Math.abs(classFaibles - targetFaibles) * (wAcademic * 0.8);

  const relFactor=relationWeightFactor(level);
  const relIdx=relationIndexFor(level, students);
  relIdx.relations.forEach(rel=>{
    const inA=ids.includes(rel.a.idx), inB=ids.includes(rel.b.idx);
    if(rel.type==="separate" && inA && inB) penalty += 45*relFactor;
  });
  studs.forEach(s=>{
    const partners=[...(relIdx.together.get(skey(s))||[])].map(k=>students.find(x=>skey(x)===k)).filter(Boolean);
    if(partners.length&&!partners.some(p=>ids.includes(p.idx))) penalty += 30*relFactor;
  });
  return { score: Math.max(0, Math.round(100 - penalty)), rawPenalty: penalty, total, f, m, acc, dispAcc, clusterAcc, b1, b2, priority, cap: Number.isFinite(cap)?cap:null, bons: classBons, moyens: classMoyens, faibles: classFaibles };
}

function overallQuality(result = state.result, students = state.students, level = state.level) {
  if(!result||!students)return {score:0, exactScore:0, rows:[]};
  const rows=result.map((c,ci)=>({ className:c.nom, ...classQuality(level,c,ci,result,students) }));
  const avg=rows.length?Math.round(rows.reduce((a,r)=>a+r.score,0)/rows.length):0;
  const exactAvg=rows.length?(rows.reduce((a,r)=>a+Math.max(0,100-r.rawPenalty),0)/rows.length):0;
  return {score:avg, exactScore:exactAvg, rows};
}

function renderQualityPanel(){
  const host=document.getElementById("qualityPanel");
  if(!host||!state.result){if(host)host.innerHTML="";return;}
  const q=overallQuality();
  host.innerHTML=`
    <div class="quality-panel">
      <div class="quality-card">
        <h3>Qualité globale</h3>
        <div class="quality-score" style="color:${q.score>=80?'var(--ok)':(q.score>=60?'var(--gold)':'var(--bad)')}">${escapeHtml(q.score)}%</div>
        <div style="font-size:12.5px;color:var(--ink-soft);margin-top:6px">Effectifs, parité, accompagnements, comportements, relations, capacités et profils.</div>
      </div>
      <div class="quality-card">
        <h3>Score par classe</h3>
        <div class="quality-list">
          ${q.rows.map(r => {
            const tooltip = `Détail du score pour ${r.className} :\n` +
              `- Effectif : ${r.total} élèves${r.cap ? ` (Capacité : ${r.cap})` : ""}\n` +
              `- Parité : ${r.f} F / ${r.m} G\n` +
              `- Accompagnements : ${r.acc}\n` +
              `- Profils sensibles : ${r.priority}\n` +
              `- Comportement : ${r.b1} à surveiller, ${r.b2} perturbateur(s)\n` +
              `- Niveau scolaire : ${r.bons} bon(s), ${r.moyens} moyen(s), ${r.faibles} faible(s)`;
            return `<div class="quality-row has-tooltip">
              <b>${escapeHtml(r.className)}</b>
              <span class="progress-track"><span class="progress-fill ${r.score>=80?'validated':(r.score>=60?'submitted':'draft')}" style="width:${escapeHtml(r.score)}%"></span></span>
              <span>${escapeHtml(r.score)}%</span>
              <span class="tooltip-text">${escapeHtml(tooltip)}</span>
            </div>`;
          }).join("")}
        </div>
    </div>
  </div>`;
}

function currentClassIndexOf(id, result=state.result){return result.findIndex(c=>(c.ids||[]).includes(id));}
function recordManualMove(level, student, from, to) {
  if (!student || from === to) return;
  state.moveHistory = Array.isArray(state.moveHistory) ? state.moveHistory : [];
  state.moveHistory.push({
    at: new Date().toISOString(),
    level,
    studentKey: skey(student),
    studentName: `${student.nom || ""} ${student.prenom || ""}`.trim(),
    from,
    to,
    by: currentUsername || "local"
  });
  state.moveHistory = state.moveHistory.slice(-200);
}
function moveInResult(result, id, toCi){
  const from=currentClassIndexOf(id,result);
  if(from<0||from===toCi)return false;
  result[from].ids=result[from].ids.filter(x=>x!==id);
  result[toCi].ids.push(id);
  return true;
}

function swapInResult(result, idA, idB) {
  const ciA = currentClassIndexOf(idA, result);
  const ciB = currentClassIndexOf(idB, result);
  if (ciA < 0 || ciB < 0 || ciA === ciB) return false;
  result[ciA].ids = result[ciA].ids.map(id => id === idA ? idB : id);
  result[ciB].ids = result[ciB].ids.map(id => id === idB ? idA : id);
  return true;
}

function hasSeparateConflictInClass(relIdx, classIds, studentKey, students) {
  const forbidden = relIdx.separate.get(studentKey);
  if (!forbidden || !forbidden.size) return false;
  return classIds.some(id => {
    const other = students[id];
    return other && forbidden.has(skey(other));
  });
}

function describeSwapReasons(level, baseQ, nextQ, ciA, ciB, sA, sB) {
  const reasons = [];
  const bRowA = baseQ.rows[ciA], bRowB = baseQ.rows[ciB];
  const nRowA = nextQ.rows[ciA], nRowB = nextQ.rows[ciB];
  if (bRowA && bRowB && nRowA && nRowB) {
    const parityBefore = Math.abs(bRowA.f - bRowA.m) + Math.abs(bRowB.f - bRowB.m);
    const parityAfter = Math.abs(nRowA.f - nRowA.m) + Math.abs(nRowB.f - nRowB.m);
    if (parityAfter < parityBefore) reasons.push("améliore la parité F/G");

    const behavBefore = Math.abs((bRowA.b1 + bRowA.b2 * 2) - (bRowB.b1 + bRowB.b2 * 2));
    const behavAfter = Math.abs((nRowA.b1 + nRowA.b2 * 2) - (nRowB.b1 + nRowB.b2 * 2));
    if (behavAfter < behavBefore) reasons.push("rééquilibre le comportement");

    const acadBefore = Math.abs(bRowA.bons - bRowB.bons) + Math.abs(bRowA.faibles - bRowB.faibles);
    const acadAfter = Math.abs(nRowA.bons - nRowB.bons) + Math.abs(nRowA.faibles - nRowB.faibles);
    if (acadAfter < acadBefore) reasons.push("rééquilibre le niveau scolaire");

    if (isClusterAcc(sA) !== isClusterAcc(sB)) {
      const clBefore = (bRowA.clusterAcc > 0 ? 1 : 0) + (bRowB.clusterAcc > 0 ? 1 : 0);
      const clAfter = (nRowA.clusterAcc > 0 ? 1 : 0) + (nRowB.clusterAcc > 0 ? 1 : 0);
      if (clAfter < clBefore) reasons.push("concentre le suivi ULIS/AESH");
    }
  }
  if (!reasons.length) {
    reasons.push(nextQ.exactScore > baseQ.exactScore + 0.05 ? "améliore l'équilibre global" : "échange neutre compatible");
  }
  return reasons;
}

function findBestSwapsForStudent(studentIdx, limit = 4) {
  if (!state.result || !state.students || !state.level) return { locked: false, swaps: [] };
  const sA = studentById(+studentIdx);
  if (!sA) return { locked: false, swaps: [] };
  const ciA = currentClassIndexOf(sA.idx);
  if (ciA < 0) return { locked: false, swaps: [] };
  const classA = state.result[ciA];
  if (lockOf(state.level, sA) || isClassLocked(state.level, classA.nom)) {
    return { locked: true, swaps: [] };
  }

  const baseQ = overallQuality(state.result, state.students, state.level);
  const relIdx = relationIndexFor(state.level, state.students);
  const keyA = skey(sA);
  const candidates = [];

  state.result.forEach((classB, ciB) => {
    if (ciB === ciA || isClassLocked(state.level, classB.nom)) return;
    if (!compatible(sA, classB)) return;
    classB.ids.forEach(idB => {
      const sB = studentById(idB);
      if (!sB || lockOf(state.level, sB)) return;
      if (!compatible(sB, classA)) return;

      const remainingB = classB.ids.filter(id => id !== sB.idx);
      const remainingA = classA.ids.filter(id => id !== sA.idx);
      if (hasSeparateConflictInClass(relIdx, remainingB, keyA, state.students)) return;
      if (hasSeparateConflictInClass(relIdx, remainingA, skey(sB), state.students)) return;

      const cloned = state.result.map(c => ({ ...c, ids: c.ids.slice() }));
      swapInResult(cloned, sA.idx, sB.idx);
      const nextQ = overallQuality(cloned, state.students, state.level);
      const gain = nextQ.score - baseQ.score;
      const exactGain = Math.round((nextQ.exactScore - baseQ.exactScore) * 100) / 100;
      const reasons = describeSwapReasons(state.level, baseQ, nextQ, ciA, ciB, sA, sB);

      candidates.push({
        idA: sA.idx,
        idB: sB.idx,
        studentB: sB,
        fromClass: classA.nom,
        toClass: classB.nom,
        fromCi: ciA,
        toCi: ciB,
        gain,
        exactGain,
        reasons
      });
    });
  });

  candidates.sort((a, b) => (b.exactGain - a.exactGain) || (b.gain - a.gain) || a.studentB.nom.localeCompare(b.studentB.nom, "fr"));
  return { locked: false, swaps: candidates.slice(0, limit) };
}

function executeStudentSwap(idA, idB) {
  if (state.readOnly || !state.result || !state.level) return false;
  const sA = studentById(+idA);
  const sB = studentById(+idB);
  if (!sA || !sB) return false;
  const ciA = currentClassIndexOf(sA.idx);
  const ciB = currentClassIndexOf(sB.idx);
  if (ciA < 0 || ciB < 0 || ciA === ciB) return false;
  const fromName = state.result[ciA].nom;
  const toName = state.result[ciB].nom;

  historyStack.pushState(`Échange ${sA.nom} ⇄ ${sB.nom}`);
  swapInResult(state.result, sA.idx, sB.idx);
  sA.cls = ciB;
  sB.cls = ciA;
  recordManualMove(state.level, sA, fromName, toName);
  recordManualMove(state.level, sB, toName, fromName);
  state.resultByLevel[state.level] = {
    level: state.level,
    classes: state.result.map(c => ({ nom: c.nom, offers: [...c.offers], ids: c.ids.slice() }))
  };
  if (HAS_DOM) {
    render(false);
    syncLevelToServer();
  }
  return true;
}

function findSuggestions(limit=6){
  if(!state.result||!state.students)return [];
  const baseQ=overallQuality(state.result, state.students, state.level);
  const base=baseQ.score;
  const suggestions=[];
  state.students.forEach(s=>{
    if(lockOf(state.level,s))return;
    const from=currentClassIndexOf(s.idx);
    if(from<0 || isClassLocked(state.level, state.result[from].nom))return;
    state.result.forEach((to,ti)=>{
      if(ti===from || isClassLocked(state.level,to.nom))return;
      if(!compatible(s,to))return;
      const cap = classCapacity(state.level, to.nom, Infinity);
      if (to.ids.length >= cap) return;
      const cloned=state.result.map(c=>({...c,ids:c.ids.slice()}));
      moveInResult(cloned,s.idx,ti);
      const nextQ=overallQuality(cloned, state.students, state.level);
      const gain=nextQ.score-base;
      const exactGain=Math.round((nextQ.exactScore-baseQ.exactScore)*100)/100;
      if(gain>0 || exactGain>=0.8){
        suggestions.push({
          type:"move",
          id:s.idx,
          from,
          to:ti,
          gain:Math.max(gain, Math.round(exactGain)),
          exactGain,
          label:`${s.nom} ${s.prenom||""} : ${state.result[from].nom} → ${to.nom}`
        });
      }
    });
  });

  const seenSwapPairs = new Set();
  state.students.forEach(s => {
    const res = findBestSwapsForStudent(s.idx, 2);
    res.swaps.forEach(sw => {
      if (sw.gain <= 0 && sw.exactGain < 0.75) return;
      const pairKey = sw.idA < sw.idB ? `${sw.idA}:${sw.idB}` : `${sw.idB}:${sw.idA}`;
      if (seenSwapPairs.has(pairKey)) return;
      seenSwapPairs.add(pairKey);
      suggestions.push({
        type: "swap",
        idA: sw.idA,
        idB: sw.idB,
        gain: Math.max(sw.gain, Math.max(1, Math.round(sw.exactGain))),
        exactGain: sw.exactGain,
        label: `⇄ ${s.nom} ${s.prenom || ""} (${sw.fromClass}) ⇄ ${sw.studentB.nom} ${sw.studentB.prenom || ""} (${sw.toClass}) — ${sw.reasons.join(", ")}`
      });
    });
  });

  return suggestions.sort((a,b)=>(b.exactGain-a.exactGain)||(b.gain-a.gain)).slice(0,limit);
}

function renderSuggestions(){
  const host=document.getElementById("suggestionPanel");
  if(!host||!state.result)return;
  const suggestions=findSuggestions(6);
  if(!suggestions.length){host.innerHTML=`<div class="suggestion-row"><span>Aucune correction simple ou échange 1 contre 1 n'améliore davantage le score global.</span></div>`;return;}
  host.innerHTML=`<div class="suggestion-list">${suggestions.map((s,i)=>`<div class="suggestion-row">
    <span><b>+${escapeHtml(s.gain)} pt</b> · ${escapeHtml(s.label)}</span>
    <button class="btn accent sm" data-apply-suggestion="${escapeHtml(i)}" ${state.readOnly?'disabled':''}>Appliquer</button>
  </div>`).join("")}</div>`;
  host.querySelectorAll("[data-apply-suggestion]").forEach(btn=>btn.onclick=()=>{
    if (state.readOnly) return;
    const s=suggestions[+btn.dataset.applySuggestion];
    if (s.type === "swap") {
      executeStudentSwap(s.idA, s.idB);
      renderSuggestions();
      toast("Échange 1 contre 1 appliqué.");
      return;
    }
    const st = studentById(s.id);
    const fromName = state.result[s.from]?.nom || "";
    const toName = state.result[s.to]?.nom || "";
    historyStack.pushState("Suggestion de correction");
    moveInResult(state.result,s.id,s.to);
    if (st) { st.cls = s.to; recordManualMove(state.level, st, fromName, toName); }
    state.resultByLevel[state.level]={level:state.level,classes:state.result.map(c=>({nom:c.nom,offers:[...c.offers],ids:c.ids.slice()}))};
    render(false); renderSuggestions(); syncLevelToServer(); toast("Suggestion appliquée.");
  });
}

function applyCardDensity() {
  const cols = document.getElementById("columns");
  if (cols) cols.className = `columns ${cardDensity}`;
  document.querySelectorAll("#densityToggle button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.density === cardDensity);
  });
}

function studentDetailRows(s) {
  const bhav = ["Neutre", "À surveiller", "Perturbateur"][bhavOf(state.level, s)] || "Neutre";
  const meta = metaOf(state.level, s);
  const academic = meta.academic === "bon" ? "Bon" : (meta.academic === "moyen" ? "Moyen" : (meta.academic === "faible" ? "Faible" : "—"));
  return [
    ["Classe", state.result?.find(c => (c.ids || []).includes(s.idx))?.nom || "Non affecté"],
    ["Né(e) le", s.dob || "—"],
    ["INE", s.ine || "—"],
    ["Sexe", s.sexe || "—"],
    ["Origine", s.origine || "—"],
    ["Accompagnement", s.acc || "—"],
    ["LV2", s.lv2 || "—"],
    ["Latin", s.latin || "—"],
    ["CHAM", s.cham || "—"],
    ["Chorale", s.chorale || "—"],
    ["Options", s.options || "—"],
    ["Comportement", bhav],
    ["Niveau scolaire", academic],
    ["Compétences", meta.competenceScore != null ? `${Number(meta.competenceScore).toFixed(2)}/3 (${competenceSummary(meta.competenceCounts)})` : "—"],
    ["Profil pédagogique", meta.profile || "—"],
    ["Prioritaire/sensible", meta.priority ? "Oui" : "Non"],
    ["Note interne", meta.note || "—"],
    ["Contraintes", (s.req || []).map(k => optionLabel(k)).join(", ") || "—"],
  ];
}

function renderStudentSwapSection(s) {
  const box = document.getElementById("studentSwapSection");
  if (!box) return;
  if (!state.result) {
    box.innerHTML = "";
    return;
  }
  const { locked, swaps } = findBestSwapsForStudent(s.idx, 4);
  if (locked) {
    box.innerHTML = `<h4>⇄ Assistant d'échange 1 contre 1</h4><p style="font-size:12.5px;color:var(--ink-soft)">Cet élève (ou sa division) est actuellement verrouillé : déverrouillez-le pour proposer des permutations.</p>`;
    return;
  }
  if (!swaps.length) {
    box.innerHTML = `<h4>⇄ Assistant d'échange 1 contre 1</h4><p style="font-size:12.5px;color:var(--ink-soft)">Aucun échange compatible trouvé (options contraignantes, verrous ou séparations).</p>`;
    return;
  }
  box.innerHTML = `<h4>⇄ Assistant d'échange 1 contre 1 (effectifs constants)</h4>` + swaps.map(sw => {
    const b = sw.studentB;
    const bMeta = metaOf(state.level, b);
    const bAcad = bMeta.academic ? ` · Scol. ${bMeta.academic}` : "";
    const bOpts = detectKW([b.lv2, b.latin, b.cham, b.options].join(" ")).map(optionLabel).join(", ");
    const deltaText = sw.exactGain > 0.05 ? `+${sw.exactGain.toFixed(1)} pt` : (sw.exactGain < -0.05 ? `${sw.exactGain.toFixed(1)} pt` : "neutre");
    const deltaClass = sw.exactGain > 0.05 ? "pos" : "neu";
    return `<div class="swap-row">
      <div class="swap-meta">
        <div><b>${escapeHtml(b.nom)} ${escapeHtml(b.prenom || "")}</b> (${escapeHtml(b.sexe || "—")}) — en <b>${escapeHtml(sw.toClass)}</b> <span class="swap-delta ${deltaClass}">${escapeHtml(deltaText)}</span></div>
        <small>${escapeHtml(sw.reasons.join(" · "))}${escapeHtml(bAcad)}${b.acc ? ` · ${escapeHtml(b.acc)}` : ""}${bOpts ? ` · ${escapeHtml(bOpts)}` : ""}</small>
      </div>
      <button type="button" class="btn accent sm" data-swap-target="${escapeHtml(b.idx)}" ${state.readOnly ? "disabled" : ""}>⇄ Échanger</button>
    </div>`;
  }).join("");
  box.querySelectorAll("[data-swap-target]").forEach(btn => {
    btn.onclick = () => {
      if (state.readOnly) return;
      const targetId = +btn.dataset.swapTarget;
      const targetStudent = studentById(targetId);
      if (executeStudentSwap(s.idx, targetId)) {
        closeStudentDetail();
        toast(`Échange effectué : ${s.nom} ⇄ ${targetStudent ? targetStudent.nom : ""}`);
      }
    };
  });
}

function stringToHex(str) {
  const encoder = new TextEncoder();
  const arr = encoder.encode(str);
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

function openStudentDetail(id) {
  const s = studentById(+id);
  if (!s) return;
  document.getElementById("studentDetailTitle").textContent = `${s.nom} ${s.prenom || ""}`;
  document.getElementById("studentDetailBody").innerHTML = studentDetailRows(s)
    .map(([k,v]) => `<div class="k">${escapeHtml(k)}</div><div class="v">${escapeHtml(v)}</div>`)
    .join("");
  renderStudentSwapSection(s);
  document.getElementById("studentDetailOverlay").classList.add("active");

  const histContainerId = "studentDetailHistory";
  let histContainer = document.getElementById(histContainerId);
  if (!histContainer) {
    histContainer = document.createElement("div");
    histContainer.id = histContainerId;
    histContainer.style.gridColumn = "1 / -1";
    histContainer.style.marginTop = "16px";
    histContainer.style.borderTop = "1px solid var(--line)";
    histContainer.style.paddingTop = "12px";
    document.getElementById("studentDetailBody").appendChild(histContainer);
  }
  histContainer.innerHTML = `<h4 style="margin-bottom:8px">📜 Historique des mouvements</h4><p style="color:var(--ink-soft); font-size:12px;">Chargement...</p>`;

  if (!ws || ws.readyState !== 1) {
    histContainer.innerHTML = `<h4 style="margin-bottom:8px">📜 Historique des mouvements</h4><p style="color:var(--ink-soft); font-size:12px;">Historique disponible uniquement en mode collaboratif.</p>`;
    return;
  }

  const key = skey(s);
  const hex = stringToHex(key);

  apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${state.level}/student/${hex}/history`)
    .then(res => {
      if (!res.history || !res.history.length) {
        histContainer.innerHTML = `<h4 style="margin-bottom:8px">📜 Historique des mouvements</h4><p style="color:var(--ink-soft); font-size:12px;">Aucun historique pour cet élève.</p>`;
        return;
      }
      const listHtml = res.history.map(h => {
        const dateStr = new Date(h.updatedAt).toLocaleString('fr-FR');
        return `<div style="font-size:12.5px; margin-bottom:6px; display:flex; justify-content:space-between; border-bottom:1px dashed var(--line); padding-bottom:4px;">
          <span><b>Rev ${escapeHtml(h.revision)}</b> (${escapeHtml(dateStr)}) par ${escapeHtml(h.updatedBy || 'Inconnu')} :</span>
          <span style="font-weight:600; color:var(--accent)">${escapeHtml(h.classe)}</span>
        </div>`;
      }).join("");
      histContainer.innerHTML = `<h4 style="margin-bottom:8px">📜 Historique des mouvements</h4>` + listHtml;
    })
    .catch(err => {
      histContainer.innerHTML = `<h4 style="margin-bottom:8px">📜 Historique des mouvements</h4><p style="color:var(--bad); font-size:12px;">Erreur de chargement : ${escapeHtml(err.message)}</p>`;
    });
}

function closeStudentDetail() {
  document.getElementById("studentDetailOverlay").classList.remove("active");
}

function renderBalanceBoard(level = state.level) {
  const result = state.resultByLevel[level] || (level === state.level ? { classes: state.result || [] } : null);
  const students = state.studentsByLevel[level] || state.students || [];
  if (!result?.classes?.length || !students.length) return "";
  return `<div class="balance-board">
    ${result.classes.map(c => {
      const studs = (c.ids || []).map(id => students[id]).filter(Boolean);
      const total = Math.max(1, studs.length);
      const f = studs.filter(s => studentSex(s) === "F").length;
      const m = studs.filter(s => studentSex(s) === "M").length;
      const b = studs.filter(s => bhavOf(level, s) > 0 || s.bhav > 0).length;
      return `<div class="balance-row">
        <b>${escapeHtml(c.nom)}</b>
        <div class="balance-track" title="${escapeHtml(f)} fille(s), ${escapeHtml(m)} garçon(s), ${escapeHtml(b)} profil(s) signalé(s)">
          <span class="balance-seg f" style="width:${Math.round(f / total * 100)}%"></span>
          <span class="balance-seg m" style="width:${Math.round(m / total * 100)}%"></span>
          <span class="balance-seg behav" style="width:${Math.round(b / total * 100)}%"></span>
        </div>
        <span>${studs.length} élèves</span>
      </div>`;
    }).join("")}
  </div>`;
}

function renderOriginColumns(cols, searchQuery) {
  const futureByStudent = new Map();
  state.result.forEach((c, ci) => {
    const hue = `var(${CLASS_HUES[ci % CLASS_HUES.length]})`;
    (c.ids || []).forEach(id => futureByStudent.set(id, { nom: c.nom, ci, classObj: c, hue }));
  });

  const groups = new Map();
  state.students.forEach(s => {
    const orig = (s.origine || "").trim() || "Sans origine";
    if (!groups.has(orig)) groups.set(orig, []);
    groups.get(orig).push(s);
  });

  const origNames = [...groups.keys()].sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));
  const colCount = origNames.length || 1;
  cols.style.gridTemplateColumns = colCount <= 4
    ? `repeat(${colCount}, minmax(0,1fr))`
    : `repeat(auto-fit,minmax(240px,1fr))`;

  let flags = 0;
  cols.innerHTML = origNames.map((origName, oi) => {
    const hue = `var(${CLASS_HUES[oi % CLASS_HUES.length]})`;
    const studs = groups.get(origName).slice().sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    const tot = studs.length || 1;
    const f = studs.filter(s => s.sexe === "F").length;
    const m = studs.filter(s => s.sexe === "M").length;
    const acc = studs.filter(s => s.accF).length;

    const destCounts = {};
    studs.forEach(s => {
      const dest = futureByStudent.get(s.idx)?.nom || "Non affecté";
      destCounts[dest] = (destCounts[dest] || 0) + 1;
    });
    const destEntries = Object.entries(destCounts).sort((a, b) => a[0].localeCompare(b[0], "fr", { numeric: true }));
    const checkIsolation = studs.length >= 3;
    const isolatedClasses = new Set(checkIsolation ? destEntries.filter(([d, n]) => n === 1 && d !== "Non affecté").map(([d]) => d) : []);

    const destPillsHtml = destEntries.map(([d, n]) => {
      const iso = isolatedClasses.has(d);
      return `<span class="ob" style="${iso ? "border-color:#d97706;background:#fef3c7;color:#92400e;font-weight:700" : ""}" title="${iso ? `Élève isolé seul de ${origName} vers ${d}` : `Contingent envoyé en ${d}`}">→ ${escapeHtml(d)} : ${escapeHtml(n)}${iso ? " ⚠" : ""}</span>`;
    }).join("");

    const cards = studs.map(s => {
      const meta = metaOf(state.level, s);
      const destInfo = futureByStudent.get(s.idx);
      const destNom = destInfo ? destInfo.nom : "Non affecté";
      if (searchQuery) {
        const matches = [s.nom, s.prenom, s.origine, destNom, s.lv2, s.latin, s.cham, s.chorale, s.options, meta.profile, meta.note]
          .map(str => String(str || "").trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
          .some(val => val.includes(searchQuery));
        if (!matches) return "";
      }
      const bad = destInfo ? !compatible(s, destInfo.classObj) : false;
      if (bad) flags++;
      const isIsolated = isolatedClasses.has(destNom);
      const opt = detectKW([s.lv2, s.latin, s.cham, s.chorale, s.options].join(" ")).map(o => optionLabel(o));
      const accs = accTokens(s);
      const bVal = bhavOf(state.level, s) || s.bhav || 0;
      const bdot = bVal > 0 ? `<span class="bflag" title="${bVal === 2 ? "Perturbateur" : "À surveiller"}" style="background:${bVal === 2 ? "var(--bad)" : "var(--warn)"}"></span>` : "";
      const bClass = bVal === 1 ? "bhav-warn" : (bVal === 2 ? "bhav-danger" : "");
      const academicClass = ["bon", "moyen", "faible"].includes(meta.academic) ? `academic-${meta.academic}` : "";
      const academicLabel = meta.academic === "bon" ? "Bon" : (meta.academic === "moyen" ? "Moyen" : (meta.academic === "faible" ? "Faible" : ""));
      const detail = [`→ ${destNom}`, s.acc, [s.lv2, s.latin, s.cham, s.chorale].filter(Boolean).join(" · ")].filter(Boolean).join(" · ");

      return `<div class="scard ${bad ? "flag" : ""} ${escapeHtml(bClass)} ${escapeHtml(academicClass)}" draggable="false" data-id="${escapeHtml(s.idx)}" style="--sx:${s.sexe === "F" ? "var(--f)" : "var(--m)"}">
        ${bdot}
        <div class="nm" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-right:4px">
          <span>${escapeHtml(s.nom)} <span class="pr">${escapeHtml(s.prenom)}</span></span>
          <span class="dest-badge ${isIsolated ? "isolated-warn" : ""}" title="${isIsolated ? `Seul élève de ${origName} envoyé en ${destNom} — cliquer pour échanger` : `Affecté en ${destNom}`}">→ ${escapeHtml(destNom)}${isIsolated ? " (isolé)" : ""}</span>
        </div>
        <div class="detail-line">${escapeHtml(detail)}</div>
        <div class="tags">
          ${academicLabel ? `<span class="tg ${escapeHtml(academicClass)}">${escapeHtml(academicLabel)}</span>` : ""}
          ${opt.map(o => `<span class="tg opt">${escapeHtml(o)}</span>`).join("")}
          ${accs.map(a => `<span class="tg ${CLUSTER_ACC_TOKENS.includes(a) ? "pial" : "acc"}">${escapeHtml(a)}</span>`).join("")}
          ${meta.profile ? `<span class="tg org">${escapeHtml(meta.profile)}</span>` : ""}
          ${meta.priority ? `<span class="tg flag">sensible</span>` : ""}
          ${bad ? `<span class="tg flag">option ✗</span>` : ""}
        </div></div>`;
    }).join("") || `<div class="empty-hint">aucun élève affiché</div>`;

    return `<div class="col origin-col" style="--ch:${escapeHtml(hue)}">
      <div class="col-head">
        <div class="cn"><b>Origine : ${escapeHtml(origName)}</b>
          <span class="eff">${studs.length} <span>élèves</span></span>
        </div>
        <div class="offers">${destPillsHtml}</div>
      </div>
      <div class="minibars">
        <div class="mbar"><span class="lbl">F / G</span><span class="track"><i style="width:${f / tot * 100}%;background:var(--f)"></i><i style="width:${m / tot * 100}%;background:var(--m)"></i></span><span class="num">${escapeHtml(f)}/${escapeHtml(m)}</span></div>
        <div class="mbar"><span class="lbl">Accomp.</span><span class="track"><i style="width:${acc / tot * 100}%;background:var(--accent)"></i></span><span class="num">${escapeHtml(acc)}</span></div>
        <div class="mbar"><span class="lbl">Destinations</span><span style="font-size:10.5px;color:${isolatedClasses.size ? "#b45309" : "var(--ink-soft)"};font-weight:700">${destEntries.length} div.${isolatedClasses.size ? ` · ${isolatedClasses.size} isolé(s)` : ""}</span><span></span></div>
      </div>
      <div class="drop-area">${cards}</div>
    </div>`;
  }).join("");
  return flags;
}

function render(scroll=true){
  if (!HAS_DOM) return;
  const res=document.getElementById("results");
  if (!state.result) { res.classList.add("hidden"); return; }
  res.classList.remove("hidden");
  document.getElementById("resTitle").textContent=`Répartition proposée — ${state.level.replace('e','ème')}${resultViewMode === "origin" ? " (suivi par classe d'origine)" : ""}`;
  document.querySelectorAll("#viewModeToggle button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.viewMode === resultViewMode);
  });
  
  const searchInput = document.getElementById("globalStudentSearch");
  const searchQuery = searchInput ? String(searchInput.value || "").trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') : "";
  
  const N=state.students.length, C=state.result.length;
  const target=N/C;
  
  const nF=state.students.filter(s=>s.sexe==="F").length, nM=state.students.filter(s=>s.sexe==="M").length;
  const nAcc=state.students.filter(s=>s.accF).length;
  const nCluster=state.students.filter(s=>isClusterAcc(s)).length;
  const clusterDivs = state.result.filter(c => c.ids.some(id => { const st = studentById(id); return st && isClusterAcc(st); })).map(c => c.nom);
  const effs=state.result.map(c=>c.ids.length);
  const ecart=Math.max(...effs)-Math.min(...effs);
  const nLock=state.result.reduce((a,c)=>a+c.ids.filter(id=>{
    const s = studentById(id);
    return s && lockOf(state.level,s)===c.nom;
  }).length,0);
  document.getElementById("unlockBtn").style.display=nLock?"":"none";
  
  const gs=document.getElementById("globalStats");
  const statItems = [
    [`Élèves`, N, ``],
    [`Classes`, C, ``],
    [`Cible / classe`, Math.round(target), `écart actuel ${ecart}`],
    [`Filles / Garçons`, `${nF} / ${nM}`, `${Math.round(nF/N*100)} % F`],
    [`Accompagnements`, nAcc, nCluster ? `dont ${nCluster} ULIS/AESH (${clusterDivs.join(", ") || "—"})` : `≈ ${Math.round(nAcc/C*10)/10} / classe`],
  ];
  if (nLock) statItems.push([`Verrouillés`, nLock, `🔒 maintenus`]);
  gs.innerHTML = statItems.map(([k,v,s])=>`<div class="gstat"><div class="k">${escapeHtml(k)}</div><div class="v">${escapeHtml(v)} ${s?`<small>${escapeHtml(s)}</small>`:""}</div></div>`).join("");
  document.getElementById("balanceBoardInline")?.remove();
  const balanceHtml = renderBalanceBoard(state.level);
  if (balanceHtml) gs.insertAdjacentHTML("afterend", `<div id="balanceBoardInline">${balanceHtml}</div>`);

  const cols=document.getElementById("columns");
  applyCardDensity();
  let flags=0;

  if (resultViewMode === "origin") {
    flags = renderOriginColumns(cols, searchQuery);
  } else {
    cols.style.gridTemplateColumns=`repeat(${Math.min(C,4)===C?C:4}, minmax(0,1fr))`;
    if(C>4) cols.style.gridTemplateColumns=`repeat(auto-fit,minmax(240px,1fr))`;

    cols.innerHTML=state.result.map((c,ci)=>{
      const hue=`var(${CLASS_HUES[ci%CLASS_HUES.length]})`;
      const studs=c.ids.map(studentById).filter(Boolean).sort((a,b)=>a.nom.localeCompare(b.nom,'fr'));
      const f=studs.filter(s=>s.sexe==="F").length, m=studs.filter(s=>s.sexe==="M").length;
      const acc=studs.filter(s=>s.accF).length;
      const pialCount=studs.filter(s=>isClusterAcc(s)).length;
      const tot=studs.length||1;
      
      const orig={};studs.forEach(s=>{if(s.origine)orig[s.origine]=(orig[s.origine]||0)+1;});
      const origStr=Object.keys(orig).sort().map(o=>`${o}:${orig[o]}`).join("  ");
      const offersHtml=c.offers.filter(o=>o!=="ESPAGNOL").map(o=>`<span class="ob">${escapeHtml(optionLabel(o))}</span>`).join("")||`<span class="ob">tronc commun</span>`;
      const cards=studs.map(s=>{
        const meta = metaOf(state.level, s);
        if (searchQuery) {
          const matches = [s.nom, s.prenom, s.origine, s.dob, s.ine, s.lv2, s.latin, s.cham, s.chorale, s.options, meta.profile, meta.note]
            .map(str => String(str || '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
            .some(val => val.includes(searchQuery));
          if (!matches) return "";
        }
        const bad=!compatible(s,c); if(bad)flags++;
        const opt=detectKW([s.lv2,s.latin,s.cham,s.chorale,s.options].join(" ")).map(o=>optionLabel(o));
        const accs=accTokens(s);
        const locked = lockOf(state.level,s)===c.nom;
        
        const lockDisplay = state.readOnly ? "none" : "";
        const lockBtn = `<button class="lockbtn ${locked?'on':''}" data-id="${escapeHtml(s.idx)}" title="${escapeHtml(locked?'Verrouillé dans '+c.nom+' — cliquer pour libérer':'Verrouiller dans '+c.nom)}" style="display:${escapeHtml(lockDisplay)}">${locked?'🔒':'🔓'}</button>`;
        const bVal = bhavOf(state.level, s) || s.bhav || 0;
        const bdot = bVal>0 ? `<span class="bflag" title="${bVal === 2 ? 'Perturbateur' : 'À surveiller'}" style="background:${bVal===2?'var(--bad)':'var(--warn)'}"></span>` : "";
        const bClass = bVal === 1 ? 'bhav-warn' : (bVal === 2 ? 'bhav-danger' : '');
        const academicClass = ["bon","moyen","faible"].includes(meta.academic) ? `academic-${meta.academic}` : "";
        const academicLabel = meta.academic === "bon" ? "Bon" : (meta.academic === "moyen" ? "Moyen" : (meta.academic === "faible" ? "Faible" : ""));
        const detail = [s.origine, s.acc, [s.lv2, s.latin, s.cham, s.chorale].filter(Boolean).join(" · ")].filter(Boolean).join(" · ");
        
        return `<div class="scard ${bad?'flag':''} ${locked?'locked':''} ${escapeHtml(bClass)} ${escapeHtml(academicClass)}" draggable="${state.readOnly ? 'false' : 'true'}" data-id="${escapeHtml(s.idx)}" data-from="${escapeHtml(ci)}" style="--sx:${s.sexe==='F'?'var(--f)':'var(--m)'}">
          ${bdot}${lockBtn}
          <div class="nm">${escapeHtml(s.nom)} <span class="pr">${escapeHtml(s.prenom)}</span></div>
          <div class="detail-line">${escapeHtml(detail || "Aucun détail renseigné")}</div>
          <div class="tags">
            ${academicLabel?`<span class="tg ${escapeHtml(academicClass)}">${escapeHtml(academicLabel)}</span>`:""}
            ${s.origine?`<span class="tg org">${escapeHtml(s.origine)}</span>`:""}
            ${opt.map(o=>`<span class="tg opt">${escapeHtml(o)}</span>`).join("")}
            ${accs.map(a=>`<span class="tg ${CLUSTER_ACC_TOKENS.includes(a)?'pial':'acc'}">${escapeHtml(a)}</span>`).join("")}
            ${meta.profile?`<span class="tg org">${escapeHtml(meta.profile)}</span>`:""}
            ${meta.priority?`<span class="tg flag">sensible</span>`:""}
            ${bad?`<span class="tg flag">option ✗</span>`:""}
          </div></div>`;
      }).join("")||`<div class="empty-hint">déposez des élèves ici</div>`;
      
      const bhavValue = s => bhavOf(state.level, s) || s.bhav || 0;
      const b1=studs.filter(s=>bhavValue(s)===1).length;
      const b2=studs.filter(s=>bhavValue(s)===2).length;
      const academicValue = s => metaOf(state.level, s).academic || "";
      const acadBon=studs.filter(s=>academicValue(s)==="bon").length;
      const acadMoyen=studs.filter(s=>academicValue(s)==="moyen").length;
      const acadFaible=studs.filter(s=>academicValue(s)==="faible").length;
      const clocked=isClassLocked(state.level,c.nom);
      const lockDisplay = state.readOnly ? "none" : "";
      
      return `<div class="col ${clocked?'classlocked':''}" data-ci="${escapeHtml(ci)}" style="--ch:${escapeHtml(hue)}">
        <div class="col-head">
          <div class="cn"><b>${escapeHtml(c.nom)}</b>
            <span style="display:flex;align-items:center;gap:8px">
              <button class="classlock ${clocked?'on':''}" data-ci="${escapeHtml(ci)}" title="${clocked?'Classe verrouillée — cliquer pour libérer la division':'Verrouiller toute la division (figer sa composition)'}" style="display:${escapeHtml(lockDisplay)}">${clocked?'🔒 verrouillée':'🔓 verrouiller'}</button>
              <span class="eff">${studs.length} <span style="color:${effs[ci]>target+0.5?'var(--warn)':(effs[ci]<target-0.5?'var(--c0)':'var(--ok)')}">élèves</span></span>
            </span>
          </div>
          <div class="offers">${offersHtml}</div>
        </div>
        <div class="minibars">
          <div class="mbar"><span class="lbl">F / G</span><span class="track"><i style="width:${f/tot*100}%;background:var(--f)"></i><i style="width:${m/tot*100}%;background:var(--m)"></i></span><span class="num">${escapeHtml(f)}/${escapeHtml(m)}</span></div>
          <div class="mbar" title="${escapeHtml(acc)} accompagnement(s)${pialCount ? ` dont ${escapeHtml(pialCount)} ULIS/AESH` : ''}"><span class="lbl">Accomp.</span><span class="track"><i style="width:${(acc-pialCount)/tot*100}%;background:var(--accent)"></i><i style="width:${pialCount/tot*100}%;background:#4338ca"></i></span><span class="num">${escapeHtml(acc)}${pialCount?` (${escapeHtml(pialCount)}P)`:""}</span></div>
          <div class="mbar" title="${escapeHtml(b1)} élève(s) à surveiller, ${escapeHtml(b2)} perturbateur(s)">
            <span class="lbl">Comport.</span>
            <span class="track">
              <i style="width:${b1/tot*100}%;background:var(--gold)"></i>
              <i style="width:${b2/tot*100}%;background:var(--bad)"></i>
            </span>
            <span class="num">${escapeHtml(b1)}/${escapeHtml(b2)}</span>
          </div>
          <div class="mbar" title="${escapeHtml(acadBon)} bon(s), ${escapeHtml(acadMoyen)} moyen(s), ${escapeHtml(acadFaible)} faible(s)">
            <span class="lbl">Scol.</span>
            <span class="track">
              <i style="width:${acadBon/tot*100}%;background:var(--ok)"></i>
              <i style="width:${acadMoyen/tot*100}%;background:#facc15"></i>
              <i style="width:${acadFaible/tot*100}%;background:#f97316"></i>
            </span>
            <span class="num">${escapeHtml(acadBon)}/${escapeHtml(acadMoyen)}/${escapeHtml(acadFaible)}</span>
          </div>
          ${origStr?`<div class="mbar"><span class="lbl">Origine</span><span style="font-size:10.5px;color:var(--ink-soft); font-weight:700">${escapeHtml(origStr)}</span><span></span></div>`:""}
        </div>
        <div class="drop-area">${cards}</div>
      </div>`;
    }).join("");
  }
  applyCardDensity();

  bindDnD();
  renderOptionsChart();
  
  const wb=document.getElementById("warnbox");
  if(flags>0){wb.classList.add("show");wb.innerHTML=`⚠︎ <b>${escapeHtml(flags)}</b> élève(s) placé(s) dans une classe qui ne propose pas leur option (déplacement manuel). Vérifiez les cartes signalées en rouge.`;}
  else wb.classList.remove("show");
  
  if(scroll)res.scrollIntoView({behavior:"smooth",block:"start"});
	  if(state.level&&state.result) {
	    state.resultByLevel[state.level]={
	      level:state.level,
	      classes:state.result.map(c=>({nom:c.nom,offers:[...c.offers],ids:c.ids.slice()}))
	    };
	  }
  renderQualityPanel();
  autosave();
}

function analyzeEdtBarrettes(level = state.level, resultArg = null, studentsArg = null) {
  const rawRes = resultArg || (level === state.level && state.result ? state.result : state.resultByLevel[level]);
  const classes = Array.isArray(rawRes) ? rawRes : (rawRes?.classes || []);
  const students = studentsArg || (level === state.level && state.students ? state.students : (state.studentsByLevel[level] || []));
  if (!classes.length || !students.length) {
    return { items: [], summary: { pureCount: 0, barretteCount: 0, warnCount: 0, badCount: 0 } };
  }

  const cfg = getConfig(level || "5e");
  const bindingSet = effectiveBindingForLevel(level || "5e", cfg, classes);
  const optionsDetected = new Set();
  students.forEach(s => {
    detectKW([s.lv2, s.latin, s.cham, s.options].join(" "), level).forEach(o => optionsDetected.add(o));
  });

  const items = [];
  let pureCount = 0, barretteCount = 0, warnCount = 0, badCount = 0;

  [...optionsDetected].forEach(opt => {
    if (opt === "CHANT CHORAL COLLECT") return; // Chorale inter-niveaux hors barrettes de division
    const byClass = [];
    let total = 0;
    let unofferedPlaced = 0;

    classes.forEach(c => {
      const count = (c.ids || []).filter(id => {
        const s = students[id];
        return s && detectKW([s.lv2, s.latin, s.cham, s.options].join(" ")).includes(opt);
      }).length;
      if (count > 0) {
        const offered = classOffersOption(c, opt);
        if (!offered && bindingSet.has(opt)) unofferedPlaced += count;
        byClass.push({ className: c.nom, count, offered });
        total += count;
      }
    });
    if (!total) return;

    const minGroups = Math.max(1, Math.ceil(total / EDT_GROUP_MAX));
    const classesTouched = byClass.length;
    const maxInSingleClass = Math.max(...byClass.map(x => x.count));
    const microSlices = total >= 8 ? byClass.filter(x => x.count > 0 && x.count <= 3) : [];
    const breakdown = byClass.map(x => `${x.className}:${x.count}`).join(", ");

    let severity = "ok";
    let mode = classesTouched === 1 ? "pure" : "barrette";
    let message = "";

    if (classesTouched === 1) pureCount++;
    else barretteCount++;

    if (unofferedPlaced > 0) {
      severity = "bad";
      badCount++;
      message = `${unofferedPlaced} élève(s) placé(s) hors division porteuse (${breakdown}).`;
    } else if (classesTouched === 1 && maxInSingleClass > EDT_GROUP_MAX) {
      severity = "warn";
      warnCount++;
      message = `Effectif élevé dans une seule classe (${total} él. > seuil ${EDT_GROUP_MAX}, ${minGroups} groupes requis en ${byClass[0].className}).`;
    } else if (total <= EDT_GROUP_MAX && classesTouched > 2) {
      severity = "warn";
      warnCount++;
      message = `Barrette large : 1 seul groupe suffit (${total} él. ≤ ${EDT_GROUP_MAX}), mais ${classesTouched} divisions doivent être alignées dans EDT (${breakdown}).`;
    } else if (classesTouched > minGroups + 1 && opt !== "ESPAGNOL") {
      severity = "warn";
      warnCount++;
      message = `Barrette étendue : ${minGroups} groupe(s) suffisent (${total} él.), mais ${classesTouched} divisions sont touchées (${breakdown}).`;
    } else if (microSlices.length > 0 && opt !== "ESPAGNOL") {
      severity = "warn";
      warnCount++;
      message = `Micro-contingent en barrette (${microSlices.map(m => `${m.className}:${m.count}`).join(", ")}) sur ${total} él. (${breakdown}).`;
    } else if (classesTouched === 1) {
      message = `Classe pure (${byClass[0].className}, ${total} él.) — aucune barrette EDT requise.`;
    } else {
      message = `Barrette EDT sur ${classesTouched} divisions (${breakdown}) pour ${minGroups} groupe(s) (${total} él.).`;
    }

    items.push({
      option: opt,
      label: optionLabel(opt),
      total,
      minGroups,
      classesTouched,
      byClass,
      breakdown,
      mode,
      severity,
      message
    });
  });

  return { items, summary: { pureCount, barretteCount, warnCount, badCount } };
}

function renderOptionsChart() {
  const grid = document.getElementById("optionsChartGrid");
  const edtBox = document.getElementById("edtDiagnosticsBox");
  if (!state.result || !state.students) return;
  
  const optionsDetected = new Set();
  state.students.forEach(s => {
    const sOpts = detectKW([s.lv2, s.latin, s.cham, s.options].join(" "));
    sOpts.forEach(o => optionsDetected.add(o));
  });
  
  if (optionsDetected.size === 0) {
    document.getElementById("optionsAnalysisPanel").style.display = "none";
    if (edtBox) edtBox.innerHTML = "";
    return;
  }
  document.getElementById("optionsAnalysisPanel").style.display = "block";

  if (edtBox) {
    const diag = analyzeEdtBarrettes(state.level, state.result, state.students);
    edtBox.innerHTML = diag.items.map(it => {
      const icon = it.severity === "bad" ? "⛔" : (it.severity === "warn" ? "⚠" : "✓");
      return `<div class="edt-chip ${escapeHtml(it.severity)}">
        <span>${icon}</span>
        <span><b>${escapeHtml(it.label)}</b> : ${escapeHtml(it.message)}</span>
      </div>`;
    }).join("");
  }
  
  let html = "";
  
  optionsDetected.forEach(opt => {
    const studentsWithOpt = state.students.filter(s => {
      return detectKW([s.lv2, s.latin, s.cham, s.options].join(" ")).includes(opt);
    });
    
    html += `<div class="chart-card">
      <h4><span>${escapeHtml(optionLabel(opt))}</span> <span class="total">${studentsWithOpt.length} élève(s)</span></h4>`;
      
    state.result.forEach((c) => {
      const countInClass = c.ids.filter(id => {
        const s = studentById(id);
        return s && detectKW([s.lv2, s.latin, s.cham, s.options].join(" ")).includes(opt);
      }).length;
      
      const pct = studentsWithOpt.length ? (countInClass / studentsWithOpt.length) * 100 : 0;
      const offersThis = c.offers.includes(opt);
      
      const checkIcon = `<svg style="width:12px;height:12px;color:var(--ok);display:inline-block;vertical-align:middle;margin-left:4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      const crossIcon = `<svg style="width:12px;height:12px;color:var(--bad);display:inline-block;vertical-align:middle;margin-left:4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
      
      const tooltipText = `Option ${optionLabel(opt)} pour la classe ${c.nom} :\n` +
        `- ${countInClass} élève(s) avec cette option dans la classe\n` +
        `- Représente ${Math.round(pct)}% des élèves avec cette option (${studentsWithOpt.length} au total)\n` +
        `- Option ${offersThis ? 'proposée (compatible)' : 'non proposée (incompatible)'}`;
      
      html += `<div class="bar-row has-tooltip">
        <div class="info">
          <span>${escapeHtml(c.nom)} ${offersThis ? checkIcon : crossIcon}</span>
          <span><b>${escapeHtml(countInClass)}</b> (${Math.round(pct)}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${escapeHtml(pct)}%; background: ${offersThis ? 'var(--ok)' : 'var(--bad)'}"></div>
        </div>
        <span class="tooltip-text">${escapeHtml(tooltipText)}</span>
      </div>`;
    });
    
    html += `</div>`;
  });
  
  grid.innerHTML = html;
}

function bindDnD(){
  let dragId=null;
  document.querySelectorAll(".lockbtn").forEach(btn=>{
    btn.addEventListener("mousedown",e=>e.stopPropagation());
    btn.addEventListener("dragstart",e=>{e.preventDefault();e.stopPropagation();});
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      if (state.readOnly) return;
      const id=+btn.dataset.id, s=studentById(id);
      let nom=null; state.result.forEach(c=>{if(c.ids.includes(id))nom=c.nom;});
      
      historyStack.pushState(`Verrouillage de ${s.nom}`);
      
      if(lockOf(state.level,s)===nom){
        clearLock(state.level,s);
        const arr=state.classLocks[state.level]||[]; const k=arr.indexOf(nom); if(k>=0)arr.splice(k,1);
      } else setLock(state.level,s,nom);
      
      render(false);
      syncLevelToServer();
    });
  });
  
  document.querySelectorAll(".classlock").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      if (state.readOnly) return;
      const ci=+btn.dataset.ci, c=state.result[ci];
      
      historyStack.pushState(`Verrouillage classe ${c.nom}`);
      toggleClassLock(state.level, c.nom, c.ids.slice());
      toast(isClassLocked(state.level,c.nom)?`${c.nom} verrouillée`:`${c.nom} déverrouillée`);
      render(false);
      syncLevelToServer();
    });
  });
  
  document.querySelectorAll(".scard").forEach(card=>{
    card.addEventListener("click",e=>{
      if (e.target.closest(".lockbtn")) return;
      openStudentDetail(card.dataset.id);
    });
    card.addEventListener("dragstart",e=>{
      if (state.readOnly) { e.preventDefault(); return; }
      dragId=+card.dataset.id;
      card.classList.add("dragging");
      e.dataTransfer.effectAllowed="move";
    });
    card.addEventListener("dragend",()=>card.classList.remove("dragging"));
  });
  
  document.querySelectorAll(".col[data-ci]").forEach(colEl=>{
    colEl.addEventListener("dragover",e=>{e.preventDefault();colEl.classList.add("over");});
    colEl.addEventListener("dragleave",()=>colEl.classList.remove("over"));
    colEl.addEventListener("drop",e=>{
      e.preventDefault();colEl.classList.remove("over");
      if(dragId==null || state.readOnly)return;
      const to=+colEl.dataset.ci;
      
      const s = studentById(dragId);
      const from = currentClassIndexOf(dragId);
      const fromName = from >= 0 ? state.result[from].nom : "Non affecté";
      const toName = state.result[to].nom;
      if (from === to) { dragId = null; return; }
      historyStack.pushState(`Déplacement de ${s.nom}`);
      
      state.result.forEach(c=>{const k=c.ids.indexOf(dragId);if(k>=0)c.ids.splice(k,1);});
      state.result[to].ids.push(dragId);
      recordManualMove(state.level, s, fromName, toName);
      
      if(lockOf(state.level,s)) setLock(state.level,s,state.result[to].nom);
      dragId=null;
      render(false);
      syncLevelToServer();
    });
  });
}

if (HAS_DOM) {
  document.getElementById("undoBtn").onclick = () => historyStack.undo();
  document.getElementById("redoBtn").onclick = () => historyStack.redo();
  document.querySelectorAll("#densityToggle button").forEach(btn => btn.onclick = () => {
    cardDensity = btn.dataset.density || "normal";
    if (LS) LS.setItem("__cc_card_density", cardDensity);
    applyCardDensity();
  });
  document.querySelectorAll("#viewModeToggle button").forEach(btn => btn.onclick = () => {
    resultViewMode = btn.dataset.viewMode === "origin" ? "origin" : "future";
    render(false);
  });
  document.getElementById("closeStudentDetailBtn").onclick = closeStudentDetail;
  document.getElementById("closeStudentDetailBtn2").onclick = closeStudentDetail;

  window.addEventListener("keydown", e => {
    if (state.readOnly) return;
    const target = e.target;
    if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
      e.preventDefault();
      historyStack.undo();
    } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))) {
      e.preventDefault();
      historyStack.redo();
    }
  });
}

function safeSpreadsheetValue(val) {
  if (val == null || typeof val === "number" || typeof val === "boolean") return val;
  const str = String(val);
  return /^[=+\-@]/.test(str.trimStart()) ? `'${str}` : str;
}

function sanitizeSheetRows(rows) {
  return rows.map(row => {
    const out = {};
    for (const [k, v] of Object.entries(row)) out[k] = safeSpreadsheetValue(v);
    return out;
  });
}

/* ---------- export ---------- */
function exportXlsx(){
  const bLab=["","À surveiller","Perturbateur"];
  const order=["6e","5e","4e","3e"];
  const levels=Object.keys(state.resultByLevel)
    .filter(l=>state.resultByLevel[l]&&state.resultByLevel[l].classes&&state.resultByLevel[l].classes.length)
    .sort((a,b)=>(order.indexOf(a)+99*(order.indexOf(a)<0))-(order.indexOf(b)+99*(order.indexOf(b)<0)));
  if(!levels.length){toast("Aucune répartition générée à exporter");return;}
  const wb=XLSX.utils.book_new();
  const synAll=[];
  levels.forEach(lvl=>{
    const res=state.resultByLevel[lvl], slist=state.studentsByLevel[lvl]||[];
    const rows=[];
    res.classes.forEach(c=>{
      c.ids.map(id=>slist[id]).filter(Boolean).sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).forEach(s=>{
        rows.push({"Classe affectée":c.nom, "Nom":s.nom, "Prénom":s.prenom, "Né(e) le":s.dob||"", "INE":s.ine||"", "Sexe":s.sexe,
          "Classe d'origine":s.origine, "Comportement":bLab[bhavOf(lvl,s)||0], "Accompagnement":s.acc,
          "LV2":s.lv2, "Latin":s.latin, "CHAM":s.cham, "Chorale":s.chorale, "Options":s.options});
      });
    });
    const ws=XLSX.utils.json_to_sheet(sanitizeSheetRows(rows));
    ws["!cols"]=[{wch:13},{wch:22},{wch:16},{wch:12},{wch:14},{wch:6},{wch:16},{wch:14},{wch:30},{wch:14},{wch:16},{wch:8},{wch:18},{wch:24}];
    XLSX.utils.book_append_sheet(wb,ws,("Affectation "+lvl.replace('e','ème')).slice(0,31));
    
    res.classes.forEach(c=>{
      const studs=c.ids.map(id=>slist[id]).filter(Boolean);
      const orig={};studs.forEach(s=>{if(s.origine)orig[s.origine]=(orig[s.origine]||0)+1;});
      synAll.push({"Niveau":lvl.replace('e','ème'),"Classe":c.nom,"Effectif":studs.length,
        "Filles":studs.filter(s=>s.sexe==="F").length,"Garçons":studs.filter(s=>s.sexe==="M").length,
        "Accompagnements":studs.filter(s=>s.acc&&s.acc.trim()).length,
        "Comportement (pts)":studs.reduce((a,s)=>a+(bhavOf(lvl,s)||0),0),
        "Options portées":c.offers.filter(o=>o!=="ESPAGNOL").map(o=>optionLabel(o)).join(", "),
        "Origines":Object.keys(orig).sort().map(o=>`${o}:${orig[o]}`).join(" ")});
    });
  });
  const ws2=XLSX.utils.json_to_sheet(synAll);
  ws2["!cols"]=[{wch:8},{wch:10},{wch:9},{wch:8},{wch:9},{wch:16},{wch:18},{wch:30},{wch:24}];
  XLSX.utils.book_append_sheet(wb,ws2,"Synthèse");
  const tag=levels.length>1?"tous_niveaux":levels[0];
  XLSX.writeFile(wb,`${exportPrefix()}Classes_${tag}_${new Date().toISOString().slice(0,10)}.xlsx`);
}

function exportFinalDirection(){
  if (currentUserRole !== 'guru') {
    toast("Export final réservé au Guru.");
    return;
  }
  const wb = XLSX.utils.book_new();
  const levels = sortedKnownLevels();
  const reviewItems = allReviewItems().filter(i => i.severity !== 'ok');
  const exportedAt = new Date();

  const synth = levels.map(level => {
    if (serverLevelMeta[level]?.state && !state.studentsByLevel[level]) restoreLevelState(level, serverLevelMeta[level].state);
    const meta = serverLevelMeta[level] || {};
    const wf = getLevelWorkflow(level);
    const students = state.studentsByLevel[level] || [];
    const result = state.resultByLevel[level] || meta.state?.resultByLevel?.[level] || null;
    const classes = result?.classes || [];
    const sizes = classes.map(c => (c.ids || []).length);
    const alerts = reviewItems.filter(i => i.level === level);
    return {
      "Niveau": levelDisplay(level),
      "Statut": workflowLabelFor(wf.status || 'draft'),
      "Élèves": students.length,
      "Classes": classes.length,
      "Effectif min": sizes.length ? Math.min(...sizes) : "",
      "Effectif max": sizes.length ? Math.max(...sizes) : "",
      "Écart": sizes.length ? Math.max(...sizes) - Math.min(...sizes) : "",
      "Alertes bloquantes": alerts.filter(i => i.severity === 'bad').length,
      "Points à surveiller": alerts.filter(i => i.severity === 'warn').length,
      "Commentaires": meta.commentCount || 0,
      "Dernière sauvegarde": meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('fr-FR') : "",
      "Dernière modification par": meta.updatedBy || ""
    };
  });
  synth.unshift({
    "Niveau": "Session",
    "Statut": currentSessionCode || "local",
    "Élèves": "",
    "Classes": "",
    "Effectif min": "",
    "Effectif max": "",
    "Écart": "",
    "Alertes bloquantes": reviewItems.filter(i => i.severity === 'bad').length,
    "Points à surveiller": reviewItems.filter(i => i.severity === 'warn').length,
    "Commentaires": "",
    "Dernière sauvegarde": exportedAt.toLocaleString('fr-FR'),
    "Dernière modification par": "Export direction"
  });
  const wsSynth = XLSX.utils.json_to_sheet(synth);
  wsSynth["!cols"] = [{wch:12},{wch:16},{wch:10},{wch:10},{wch:12},{wch:12},{wch:8},{wch:18},{wch:18},{wch:12},{wch:22},{wch:24}];
  XLSX.utils.book_append_sheet(wb, wsSynth, "Synthèse");

  const reviewRows = reviewItems.map(item => ({
    "Niveau": levelDisplay(item.level),
    "Gravité": item.severity === 'bad' ? 'Bloquant' : 'À surveiller',
    "Point": item.title,
    "Détail": item.detail
  }));
  const wsReview = XLSX.utils.json_to_sheet(reviewRows.length ? reviewRows : [{ "Niveau": "", "Gravité": "OK", "Point": "Aucune anomalie majeure", "Détail": "" }]);
  wsReview["!cols"] = [{wch:10},{wch:14},{wch:34},{wch:80}];
  XLSX.utils.book_append_sheet(wb, wsReview, "Revue");

  levels.forEach(level => {
    const students = state.studentsByLevel[level] || [];
    const result = state.resultByLevel[level] || serverLevelMeta[level]?.state?.resultByLevel?.[level] || null;
    if (!students.length) return;
    const classById = {};
    (result?.classes || []).forEach(c => (c.ids || []).forEach(id => classById[id] = c.nom));
    const rows = students.map((s, idx) => ({
      "Classe": classById[idx] || "Non affecté",
      "Nom": s.nom || "",
      "Prénom": s.prenom || "",
      "Né(e) le": s.dob || "",
      "INE": s.ine || "",
      "Sexe": s.sexe || "",
      "Origine": s.origine || "",
      "Accompagnement": s.acc || "",
      "Options": [s.lv2, s.latin, s.cham, s.chorale, s.options].filter(Boolean).join(" | "),
      "Comportement": ["Neutre", "À surveiller", "Perturbateur"][bhavOf(level, s)] || "Neutre"
    })).sort((a,b) => (a.Classe || "").localeCompare(b.Classe || "", 'fr') || a.Nom.localeCompare(b.Nom, 'fr'));
    const ws = XLSX.utils.json_to_sheet(sanitizeSheetRows(rows));
    ws["!cols"] = [{wch:14},{wch:22},{wch:18},{wch:12},{wch:14},{wch:8},{wch:18},{wch:18},{wch:45},{wch:16}];
    XLSX.utils.book_append_sheet(wb, ws, levelDisplay(level).slice(0,31));
  });

  XLSX.writeFile(wb, `${exportPrefix()}Export_final_direction_${currentSessionCode || 'classes'}_${new Date().toISOString().slice(0,10)}.xlsx`);
  toast("Export final direction généré.");
}

function exportClassSheets(){
  const levels = sortedKnownLevels();
  const wb = XLSX.utils.book_new();
  let sheetCount = 0;
  levels.forEach(level => {
    if (serverLevelMeta[level]?.state && !state.studentsByLevel[level]) restoreLevelState(level, serverLevelMeta[level].state);
    const students = state.studentsByLevel[level] || [];
    const result = state.resultByLevel[level] || serverLevelMeta[level]?.state?.resultByLevel?.[level] || null;
    if (!students.length || !result?.classes?.length) return;
    result.classes.forEach(c => {
      const rows = (c.ids || []).map(id => students[id]).filter(Boolean).sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).map(s => {
        const meta = metaOf(level, s);
        return {
          "Nom": s.nom || "",
          "Prénom": s.prenom || "",
          "Né(e) le": s.dob || "",
          "INE": s.ine || "",
          "Sexe": s.sexe || "",
          "Origine": s.origine || "",
          "Accompagnement": s.acc || "",
          "Options": [s.lv2, s.latin, s.cham, s.chorale, s.options].filter(Boolean).join(" | "),
          "Comportement": ["Neutre", "À surveiller", "Perturbateur"][bhavOf(level, s)] || "Neutre",
          "Profil": meta.profile || "",
          "Sensible": meta.priority ? "oui" : "",
          "Note interne": meta.note || ""
        };
      });
      const ws = XLSX.utils.json_to_sheet(rows.length ? sanitizeSheetRows(rows) : [{ "Nom": "Aucun élève" }]);
      ws["!cols"] = [{wch:24},{wch:18},{wch:12},{wch:14},{wch:8},{wch:14},{wch:28},{wch:38},{wch:16},{wch:16},{wch:10},{wch:36}];
      XLSX.utils.book_append_sheet(wb, ws, `${level} ${c.nom}`.slice(0,31));
      sheetCount++;
    });
  });
  if (!sheetCount) { toast("Aucune classe répartie à exporter."); return; }
  XLSX.writeFile(wb, `${exportPrefix()}Fiches_par_classe_${currentSessionCode || 'college'}_${new Date().toISOString().slice(0,10)}.xlsx`);
  toast("Fiches par classe générées.");
}

async function createFinalArchive(){
  const label = `POINT DE NON-RETOUR - ${new Date().toLocaleDateString('fr-FR')} ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`;
  if (!(await uiConfirm(`Créer une archive finale serveur « ${label} » ?\n\nElle servira de repère avant validation ou présentation finale.`))) return;
  if (ws && ws.readyState === 1 && currentSessionCode) {
    const snap = snapshot(label);
    try {
      await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/server-versions`, {
        method: "POST",
        body: { name: label, snapshot: snap }
      });
      toast("Point de non-retour enregistré sur le serveur.");
      renderServerVersions();
      refreshAuditLog();
    } catch (err) {
      (await uiAlert(err.message || "Archive finale serveur impossible."));
    }
  } else {
    const arr = loadVersions();
    const snap = snapshot(label); snap.id = Date.now() + ""; snap.finalArchive = true;
    arr.unshift(snap); saveVersions(arr); renderVersions();
    toast("Point de non-retour enregistré localement.");
  }
}

function toggleMeetingMode(force) {
  const on = typeof force === "boolean" ? force : !document.body.classList.contains("meeting-mode");
  document.body.classList.toggle("meeting-mode", on);
  if (on) {
    switchTab("supervision");
    renderGuruDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast("Mode réunion activé : affichage épuré pour projection.");
  } else {
    toast("Mode réunion désactivé.");
  }
}

/* ---------- accueil ---------- */
function levelDisplay(level) {
  return level ? level.replace('e','ème') : '—';
}

function sortedKnownLevels() {
  return [...new Set(["6e","5e","4e","3e", ...Object.keys(serverLevelMeta), ...Object.keys(state.studentsByLevel)])];
}

function signalForLevel(level) {
  const review = levelReviewItems(level);
  const bad = review.filter(i => i.severity === "bad").length;
  const warn = review.filter(i => i.severity === "warn").length;
  if (bad) return { signal: "risk", text: `${bad} bloquant(s)`, bad, warn };
  if (warn) return { signal: "watch", text: `${warn} alerte(s)`, bad, warn };
  return { signal: "good", text: "feu vert", bad, warn };
}

function openLevelFromHome(level) {
  if (!level) return;
  if (serverLevelMeta[level]?.state) restoreLevelState(level, serverLevelMeta[level].state);
  switchTab("repartition");
  openConfig();
  if (state.studentsByLevel[level]) loadLevel(level);
}

function renderHome(){
  const title = document.getElementById("homeTitle");
  const summary = document.getElementById("homeSummary");
  const actions = document.getElementById("homeActions");
  const levelsHost = document.getElementById("homeLevels");
  if (!title || !summary || !actions || !levelsHost) return;

  const connected = !!currentUserRole;
  const roleLabel = !connected ? "Mode local" : roleLabelFor(currentUserRole);
  const level = isLevelRole(currentUserRole) ? currentUserRole : (state.level || Object.keys(state.studentsByLevel)[0]);
  const workflow = level ? getLevelWorkflow(level) : { status: 'draft' };
  const meta = level ? (serverLevelMeta[level] || {}) : {};
  const updatedAt = meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('fr-FR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }) : "aucune sauvegarde serveur";
  const students = level && state.studentsByLevel[level] ? state.studentsByLevel[level].length : 0;
  const watchCount = collectWatchStudents().length;
  const badCount = allReviewItems().filter(i => i.severity === "bad").length;
  const warnCount = allReviewItems().filter(i => i.severity === "warn").length;

  title.textContent = connected ? `Session ${currentSessionCode}` : "Session locale";
  summary.innerHTML = `
    <div>Connecté comme <b>${escapeHtml(roleLabel)}</b></div>
    ${isLevelRole(currentUserRole) ? `<div>Niveau attribué : <b>${escapeHtml(levelDisplay(currentUserRole))}</b></div>` : ""}
    ${currentUserRole === 'reader' ? `<div>Accès : <b>consultation uniquement</b></div>` : ""}
    <div>Statut courant : <span class="status-pill ${escapeHtml(workflow.status || 'draft')}">${escapeHtml(workflowLabelFor(workflow.status || 'draft'))}</span></div>
    <div>Dernière sauvegarde : <b>${escapeHtml(updatedAt)}</b></div>
    <div>État local : <b>${escapeHtml(students)}</b> élève(s) chargé(s)</div>
    <div>Sauvegarde : <b>${escapeHtml(saveState.message)}</b></div>
    <div>Points de vigilance : <b>${escapeHtml(watchCount)}</b> élève(s) à surveiller · <b>${escapeHtml(badCount)}</b> bloquant(s) · <b>${escapeHtml(warnCount)}</b> alerte(s)</div>
  `;

  const primaryLevel = isLevelRole(currentUserRole) ? currentUserRole : level;
  actions.innerHTML = `
    ${primaryLevel ? `<button class="btn accent" id="homeOpenLevelBtn">Ouvrir ${escapeHtml(levelDisplay(primaryLevel))}</button>` : ""}
    ${currentUserRole === 'guru' ? `<button class="btn ghost" id="homeSupervisionBtn">Supervision</button>` : ""}
    ${currentUserRole === 'guru' ? `<button class="btn ghost" id="homeMeetingBtn">Mode réunion</button>` : ""}
    ${currentUserRole === 'guru' ? `<button class="btn ghost" id="homeExportClassesBtn">Fiches par classe</button>` : ""}
    <button class="btn ghost" id="homeVersionsBtn">Versions</button>
    <a class="btn ghost" id="homeGuideBtn" href="docs/modes_emploi_enseignants/mode_emploi_complet.html" target="_blank" rel="noopener">Mode d'emploi général</a>
  `;
  const openBtn = document.getElementById("homeOpenLevelBtn");
  if (openBtn) openBtn.onclick = () => openLevelFromHome(primaryLevel);
  const supBtn = document.getElementById("homeSupervisionBtn");
  if (supBtn) supBtn.onclick = () => switchTab("supervision");
  const meetBtn = document.getElementById("homeMeetingBtn");
  if (meetBtn) meetBtn.onclick = () => toggleMeetingMode(true);
  const exportClassesBtn = document.getElementById("homeExportClassesBtn");
  if (exportClassesBtn) exportClassesBtn.onclick = exportClassSheets;
  document.getElementById("homeVersionsBtn").onclick = () => switchTab("versions");

  const knownLevels = sortedKnownLevels();
  levelsHost.innerHTML = knownLevels.map(lvl => {
    const wf = getLevelWorkflow(lvl);
    const m = serverLevelMeta[lvl] || {};
    const n = state.studentsByLevel[lvl]?.length || m.state?.data?.studentsByLevel?.[lvl]?.length || 0;
    const when = m.updatedAt ? new Date(m.updatedAt).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' }) : "—";
    const comments = m.commentCount || 0;
    const signal = signalForLevel(lvl);
    const pct = workflowProgress(wf.status || 'draft');
    return `<div class="home-level-row">
      <span class="home-level-main">
        <span><span class="signal-dot ${escapeHtml(signal.signal)}"></span><b>${escapeHtml(levelDisplay(lvl))}</b> · ${escapeHtml(n)} élève(s) · ${escapeHtml(when)} · ${escapeHtml(comments)} com. · ${escapeHtml(signal.text)}</span>
        <span class="progress-track"><span class="progress-fill ${escapeHtml(wf.status || 'draft')}" style="width:${escapeHtml(pct)}%"></span></span>
      </span>
      <span class="status-pill ${escapeHtml(wf.status || 'draft')}">${escapeHtml(workflowLabelFor(wf.status || 'draft'))}</span>
    </div>`;
  }).join("") || `<div class="pane-empty" style="padding:20px">Aucun niveau chargé.</div>`;
}

/* ---------- supervision Guru ---------- */
function renderGuruDashboard(){
  const host = document.getElementById("guruDashboard");
  const alert = document.getElementById("securityAlert");
  const auditPanel = document.getElementById("auditPanel");
  const reviewPanel = document.getElementById("reviewPanel");
  const notePanel = document.getElementById("guruNotePanel");
  if (!host) return;
  if (currentUserRole !== 'guru') {
    host.innerHTML = `<div class="pane-empty" style="grid-column:1/-1">La supervision est réservée au Guru.</div>`;
    if (alert) alert.style.display = "none";
    if (auditPanel) auditPanel.style.display = "none";
    if (reviewPanel) reviewPanel.style.display = "none";
    if (notePanel) notePanel.style.display = "none";
    return;
  }
  if (alert) {
    const defaults = securityFlags && securityFlags.defaultPasswordsActive;
    alert.style.display = defaults ? "block" : "none";
    const closedRoles = ((securityFlags && securityFlags.defaultRoles) || []).map(r => escapeHtml(r === "reader" ? "lecture" : r)).join(", ");
    alert.innerHTML = defaults ? `Profils fermés car encore sur un ancien code par défaut : <b>${closedRoles}</b>. Donnez-leur un code dans l'onglet Versions pour les ouvrir.` : "";
  }
  if (auditPanel) auditPanel.style.display = "block";
  if (reviewPanel) reviewPanel.style.display = "block";
  if (notePanel) notePanel.style.display = "block";
  const standard = activeLevels();
  const levels = [...new Set([...standard, ...Object.keys(serverLevelMeta), ...Object.keys(state.studentsByLevel)])];
  const usersByRole = {};
  currentActiveUsers.forEach(user => {
    if (!usersByRole[user.role]) usersByRole[user.role] = [];
    usersByRole[user.role].push(user.username);
  });
  host.innerHTML = levels.map(level => {
    const meta = serverLevelMeta[level] || {};
    const workflow = meta.workflow || { status: "draft" };
    const lock = serverLocks[level];
    const students = state.studentsByLevel[level] ? state.studentsByLevel[level].length : (meta.state?.data?.studentsByLevel?.[level]?.length || 0);
    const updatedAt = meta.updatedAt ? new Date(meta.updatedAt).toLocaleString('fr-FR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }) : "jamais";
    const updatedBy = meta.updatedBy || "—";
    const resultReady = !!(state.resultByLevel[level] || meta.state?.resultByLevel?.[level]);
    const lockText = lock ? `verrouillé par ${escapeHtml(lock.username)}` : "libre";
    const userText = (usersByRole[level] || []).join(", ") || "aucun connecté";
    const status = workflow.status || "draft";
    const comments = meta.commentCount || 0;
    const signalInfo = signalForLevel(level);
    const signal = signalInfo.signal;
    const signalText = signalInfo.text;
    const note = (meta.guruNote || "").trim();
    return `<div class="guru-card ${escapeHtml(signal)}" data-level="${escapeHtml(level)}">
      <div class="guru-card-head">
        <h3>${escapeHtml(level.replace('e','ème'))}</h3>
        <span class="status-pill ${escapeHtml(status)}">${escapeHtml(workflowLabelFor(status))}</span>
      </div>
      <div class="guru-meta">
        <div class="guru-signal"><span class="signal-dot ${escapeHtml(signal)}"></span>${escapeHtml(signalText)}</div>
        <div><b>${escapeHtml(students)}</b> élèves · ${resultReady ? "répartition présente" : "pas de répartition"}</div>
        <div>Dernière sauvegarde : <b>${escapeHtml(updatedAt)}</b> par ${escapeHtml(updatedBy)}</div>
        <div>Contrôle : <b>${lockText}</b></div>
        <div>Connecté : <b>${escapeHtml(userText)}</b></div>
        <div>Commentaires : <b>${escapeHtml(comments)}</b></div>
        <div>Note Guru : <b>${note ? "renseignée" : "vide"}</b></div>
      </div>
      <div class="guru-actions">
        <button class="btn ghost sm" data-act="open" data-level="${escapeHtml(level)}">Ouvrir</button>
        ${status === "submitted" ? `<button class="btn accent sm" data-act="validate" data-level="${escapeHtml(level)}">Valider</button>` : ""}
        ${status !== "draft" ? `<button class="btn ghost sm" data-act="reopen" data-level="${escapeHtml(level)}">Rouvrir</button>` : ""}
      </div>
    </div>`;
  }).join("");
  host.querySelectorAll("button").forEach(btn => btn.onclick = () => {
    const level = btn.dataset.level;
    const action = btn.dataset.act;
    if (action === "open") {
      if (state.studentsByLevel[level] || serverLevelMeta[level]?.state) {
        if (serverLevelMeta[level]?.state) restoreLevelState(level, serverLevelMeta[level].state);
        switchTab("repartition");
        openConfig();
        loadLevel(level);
      } else {
        toast(`Aucune donnée chargée pour ${level.replace('e','ème')}.`);
      }
    } else {
      updateLevelWorkflow(level, action);
    }
  });
  renderGuruNotePanel();
  renderReviewPanel();
  renderSupervisionInsights();
}

function renderGuruNotePanel() {
  const levelSel = document.getElementById("guruNoteLevel");
  const text = document.getElementById("guruNoteText");
  if (!levelSel || !text || currentUserRole !== 'guru') return;
  if (document.activeElement === text) return;
  const levels = sortedKnownLevels();
  const previous = levelSel.value || state.level || levels[0] || "6e";
  levelSel.innerHTML = levels.map(level => `<option value="${escapeHtml(level)}">${escapeHtml(levelDisplay(level))}</option>`).join("");
  levelSel.value = levels.includes(previous) ? previous : (levels[0] || "6e");
  text.value = serverLevelMeta[levelSel.value]?.guruNote || "";
}

async function saveGuruNote() {
  if (currentUserRole !== 'guru' || !currentSessionCode) return;
  const level = document.getElementById("guruNoteLevel").value;
  const note = document.getElementById("guruNoteText").value;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(level)}/guru-note`, {
      method: "PUT",
      body: { note }
    });
    if (!serverLevelMeta[level]) serverLevelMeta[level] = {};
    serverLevelMeta[level].guruNote = payload.guruNote || "";
    renderGuruDashboard();
    refreshAuditLog();
    toast("Note Guru enregistrée.");
  } catch (err) {
    (await uiAlert(err.message || "Note impossible à enregistrer."));
  }
}

function studentSex(student) {
  const sx = norm(student?.sexe || student?.sex || student?.genre || "");
  if (sx.startsWith("F")) return "F";
  if (sx.startsWith("M") || sx.startsWith("G")) return "M";
  return "";
}

function levelReviewItems(level) {
  if (serverLevelMeta[level]?.state && !state.studentsByLevel[level]) {
    restoreLevelState(level, serverLevelMeta[level].state);
  }
  const meta = serverLevelMeta[level] || {};
  const workflow = getLevelWorkflow(level);
  const students = state.studentsByLevel[level] || [];
  const result = state.resultByLevel[level] || meta.state?.resultByLevel?.[level] || null;
  const comments = meta.commentCount || 0;
  const items = [];
  const add = (severity, title, detail) => items.push({ level, severity, title, detail });

  if (!students.length) {
    add("bad", "Aucun élève chargé", "Le niveau ne contient pas encore de liste exploitable.");
    return items;
  }
  if (!result || !result.classes || !result.classes.length) {
    add(workflow.status === "submitted" || workflow.status === "validated" ? "bad" : "warn", "Aucune répartition générée", `${students.length} élève(s) chargé(s), mais aucune classe affectée.`);
    return items;
  }

  const assigned = new Set();
  result.classes.forEach(c => (c.ids || []).forEach(id => assigned.add(id)));
  const unassigned = Math.max(0, students.length - assigned.size);
  if (unassigned) add("bad", "Élèves non affectés", `${unassigned} élève(s) ne figurent dans aucune classe.`);

  const sizes = result.classes.map(c => (c.ids || []).length);
  const spread = sizes.length ? Math.max(...sizes) - Math.min(...sizes) : 0;
  if (spread > 2) add("bad", "Effectifs très déséquilibrés", `Écart de ${spread} élèves entre la plus petite et la plus grande classe.`);
  else if (spread > 1) add("warn", "Effectifs à surveiller", `Écart de ${spread} élèves entre classes.`);

  result.classes.forEach(c => {
    let f = 0, m = 0, unknown = 0, b1 = 0, b2 = 0;
    const cap = classCapacity(level, c.nom, Infinity);
    if ((c.ids || []).length > cap) add("bad", `Capacité dépassée en ${c.nom}`, `${(c.ids || []).length} élève(s) pour une capacité de ${cap}.`);
    (c.ids || []).forEach(id => {
      const s = students[id];
      const sx = studentSex(s);
      if (sx === "F") f++; else if (sx === "M") m++; else unknown++;
      const b = bhavOf(level, s);
      if (b === 1) b1++;
      if (b === 2) b2++;
    });
    if (Math.abs(f - m) >= 5 && f + m >= 10) {
      add("warn", `Parité à vérifier en ${c.nom}`, `${f} fille(s), ${m} garçon(s)${unknown ? `, ${unknown} non renseigné(s)` : ""}.`);
    }
    if (b2 >= 3) add("bad", `Comportements concentrés en ${c.nom}`, `${b2} élève(s) perturbateur(s) dans la même classe.`);
    else if (b1 + b2 >= 5) add("warn", `Profils à surveiller en ${c.nom}`, `${b1 + b2} élève(s) signalé(s) dans la même classe.`);
  });

	  const reviewStudents = students.map((s, idx) => ({...s, idx, cls:null}));
	  result.classes.forEach((c, ci) => (c.ids || []).forEach(id => { if(reviewStudents[id]) reviewStudents[id].cls = ci; }));
	  const relSummary = relationOutcomeSummary(level, reviewStudents);
	  relSummary.separateBad.forEach(rel => {
	    add("bad", "Contrainte à séparer non respectée", `${rel.a.nom} ${rel.a.prenom || ""} et ${rel.b.nom} ${rel.b.prenom || ""} sont en ${result.classes[rel.a.cls]?.nom || "la même classe"}.`);
	  });
	  relSummary.togetherLonely.forEach(row => {
	    const wanted = row.partners.map(p => `${p.nom} ${p.prenom || ""}`.trim()).join(", ");
	    add("warn", "Contrainte à regrouper non respectée", `${row.student.nom} ${row.student.prenom || ""} n'a aucun partenaire demandé dans sa classe (${wanted}).`);
	  });

  const cfg = getConfig(level);
  const pialMax = Math.max(0, Math.min(3, Number(cfg.pialClusterMax ?? 0)));
  if (pialMax > 0) {
    const pialByClass = result.classes
      .map(c => ({ nom: c.nom, count: (c.ids || []).filter(id => students[id] && isClusterAcc(students[id])).length }))
      .filter(x => x.count > 0);
    if (pialByClass.length > pialMax) {
      add("warn", "Regroupement PIAL (ULIS / AESH) dépassé", `${pialByClass.length} divisions portent des suivis ULIS/AESH (${pialByClass.map(x => `${x.nom}:${x.count}`).join(", ")}) pour un plafond fixé à ${pialMax}.`);
    }
    const targets = Array.isArray(cfg.pialTargets) ? cfg.pialTargets : [];
    if (targets.length > 0) {
      const outside = pialByClass.filter(x => !targets.includes(x.nom));
      if (outside.length) {
        add("warn", "Suivi PIAL hors division cible", `Élève(s) ULIS/AESH placé(s) en ${outside.map(x => `${x.nom}:${x.count}`).join(", ")} (cibles : ${targets.join(", ")}).`);
      }
    }
  }

  const edtDiag = analyzeEdtBarrettes(level, result, students);
  edtDiag.items.forEach(it => {
    if (it.severity === "bad" || it.severity === "warn") {
      add(it.severity, `EDT — ${it.label}`, it.message);
    }
  });

  if (!comments && workflow.status === "submitted") {
    add("warn", "Niveau transmis sans commentaire", "Ajoutez une remarque de validation ou de correction si nécessaire.");
  }
  if (!items.length) add("ok", "Aucune anomalie majeure", "Les contrôles automatiques ne remontent pas de point bloquant.");
  return items;
}

function allReviewItems() {
  return sortedKnownLevels().flatMap(level => levelReviewItems(level));
}

function studentClassName(level, idx) {
  const result = state.resultByLevel[level] || serverLevelMeta[level]?.state?.resultByLevel?.[level] || null;
  const cls = (result?.classes || []).find(c => (c.ids || []).includes(idx));
  return cls?.nom || "Non affecté";
}

function collectWatchStudents() {
  const rows = [];
  sortedKnownLevels().forEach(level => {
    if (serverLevelMeta[level]?.state && !state.studentsByLevel[level]) restoreLevelState(level, serverLevelMeta[level].state);
    (state.studentsByLevel[level] || []).forEach((s, idx) => {
      const meta = metaOf(level, s);
      const b = bhavOf(level, s);
      const reasons = [];
      if (b === 1) reasons.push("à surveiller");
      if (b === 2) reasons.push("perturbateur");
      if (meta.profile) reasons.push(meta.profile === "cadre" ? "besoin de cadre" : meta.profile);
      if (meta.priority) reasons.push("sensible");
      if (meta.note) reasons.push("note interne");
      if (reasons.length) rows.push({ level, student: s, className: studentClassName(level, idx), reasons, note: meta.note || "" });
    });
  });
  return rows.sort((a,b) => a.level.localeCompare(b.level) || a.className.localeCompare(b.className, 'fr') || a.student.nom.localeCompare(b.student.nom, 'fr'));
}

function renderWatchStudentsPanel() {
  const host = document.getElementById("watchStudentsPanel");
  if (!host) return;
  const rows = collectWatchStudents();
  if (!rows.length) {
    host.innerHTML = `<div class="insight-row">Aucun élève sensible, profil fragile/cadre ou comportement signalé.</div>`;
    return;
  }
  host.innerHTML = `<table class="watch-table">
    <thead><tr><th>Niveau</th><th>Classe</th><th>Élève</th><th>Point</th></tr></thead>
    <tbody>${rows.slice(0, 40).map(r => `<tr>
      <td>${escapeHtml(levelDisplay(r.level))}</td>
      <td>${escapeHtml(r.className)}</td>
      <td><b>${escapeHtml(r.student.nom)} ${escapeHtml(r.student.prenom || "")}</b>${r.note ? `<br><span style="color:var(--ink-soft)">${escapeHtml(r.note)}</span>` : ""}</td>
      <td>${r.reasons.map(escapeHtml).join(", ")}</td>
    </tr>`).join("")}</tbody>
  </table>${rows.length > 40 ? `<div class="insight-row">+ ${rows.length - 40} autre(s) élève(s) dans les exports.</div>` : ""}`;
}

function renderValidationAssistant() {
  const host = document.getElementById("validationAssistantList");
  if (!host) return;
  const levels = sortedKnownLevels();
  const items = [];
  levels.forEach(level => {
    const review = levelReviewItems(level);
    const bad = review.filter(i => i.severity === "bad");
    const warn = review.filter(i => i.severity === "warn");
    const wf = getLevelWorkflow(level);
    const ready = !bad.length && wf.status !== "draft";
    items.push({
      severity: bad.length ? "bad" : (warn.length || wf.status === "draft" ? "warn" : "ok"),
      html: `<b>${escapeHtml(levelDisplay(level))}</b> : ${escapeHtml(ready ? "prêt pour validation" : (bad[0]?.title || warn[0]?.title || "à transmettre au Guru"))}<br><span>${escapeHtml(bad[0]?.detail || warn[0]?.detail || workflowLabelFor(wf.status))}</span>`
    });
  });
  host.innerHTML = items.length ? items.map(i => `<div class="insight-row ${escapeHtml(i.severity)}">${i.html}</div>`).join("") : `<div class="insight-row">Aucun niveau chargé.</div>`;
}

function renderMoveHistoryPanel() {
  const host = document.getElementById("moveHistoryPanel");
  if (!host) return;
  const rows = (state.moveHistory || []).slice(-12).reverse();
  host.innerHTML = rows.length ? rows.map(m => {
    const when = m.at ? new Date(m.at).toLocaleString('fr-FR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }) : "";
    return `<div class="insight-row"><b>${escapeHtml(m.studentName)}</b> · ${escapeHtml(levelDisplay(m.level))}<br><span>${escapeHtml(m.from)} → ${escapeHtml(m.to)} · ${escapeHtml(m.by || "local")} · ${escapeHtml(when)}</span></div>`;
  }).join("") : `<div class="insight-row">Aucun déplacement manuel enregistré depuis l'ouverture ou la restauration de cette version.</div>`;
}

function renderRgpdPanel() {
  const host = document.getElementById("rgpdPanel");
  if (!host) return;
  const totalStudents = Object.values(state.studentsByLevel).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  const localVersions = loadVersions().length;
  const defaults = securityFlags?.defaultPasswordsActive;
  const encrypted = securityFlags?.encryptedStorage;
  const rows = [
    { severity: totalStudents ? "warn" : "ok", text: `<b>${escapeHtml(totalStudents)}</b> élève(s) actuellement chargé(s) dans la session.` },
    { severity: defaults ? "warn" : "ok", text: defaults ? "Certains profils sont fermés : ils n'ont pas encore de code personnalisé." : "Tous les profils ont un code personnalisé." },
    { severity: encrypted ? "ok" : "warn", text: encrypted ? "Stockage serveur chiffré par SESSION_ENCRYPTION_KEY." : "Chiffrement serveur non confirmé : vérifier SESSION_ENCRYPTION_KEY." },
    { severity: "warn", text: `<b>${escapeHtml(localVersions)}</b> version(s) locale(s) dans ce navigateur. Exporter ou purger si nécessaire.` },
    { severity: "ok", text: `Session serveur limitée à ${securityFlags?.sessionTtlHours || 8} h d'inactivité environ.` },
  ];
  host.innerHTML = rows.map(r => `<div class="insight-row ${escapeHtml(r.severity)}">${r.text}</div>`).join("");
}

function renderSupervisionInsights() {
  const section = document.getElementById("supervisionInsights");
  if (!section) return;
  section.style.display = currentUserRole === 'guru' ? "grid" : "none";
  if (currentUserRole !== 'guru') return;
  renderValidationAssistant();
  renderWatchStudentsPanel();
  renderMoveHistoryPanel();
  renderRgpdPanel();
}

function renderReviewPanel() {
  const summary = document.getElementById("reviewSummary");
  const list = document.getElementById("reviewList");
  if (!summary || !list || currentUserRole !== 'guru') return;
  const items = allReviewItems();
  const bad = items.filter(i => i.severity === "bad").length;
  const warn = items.filter(i => i.severity === "warn").length;
  const ok = items.filter(i => i.severity === "ok").length;
  const validated = sortedKnownLevels().filter(level => getLevelWorkflow(level).status === "validated").length;
  summary.innerHTML = `
    <div class="review-chip"><b>${escapeHtml(bad)}</b> bloquant(s)</div>
    <div class="review-chip"><b>${escapeHtml(warn)}</b> point(s) à surveiller</div>
    <div class="review-chip"><b>${escapeHtml(ok)}</b> niveau(x) sans alerte majeure</div>
    <div class="review-chip"><b>${escapeHtml(validated)}/${sortedKnownLevels().length}</b> validé(s)</div>
  `;
  const sorted = items.sort((a,b) => ({bad:0,warn:1,ok:2}[a.severity] - {bad:0,warn:1,ok:2}[b.severity]));
  list.innerHTML = sorted.map(item => `
    <div class="review-row ${escapeHtml(item.severity)}">
      <div class="review-title"><span>${escapeHtml(levelDisplay(item.level))} · ${escapeHtml(item.title)}</span><button class="btn ghost sm" data-review-level="${escapeHtml(item.level)}">Ouvrir</button></div>
      <div class="review-detail">${escapeHtml(item.detail)}</div>
    </div>
  `).join("");
  list.querySelectorAll("[data-review-level]").forEach(btn => btn.onclick = () => openLevelFromHome(btn.dataset.reviewLevel));
  renderSupervisionInsights();
}

async function refreshAuditLog(){
  const list = document.getElementById("auditList");
  if (!list || currentUserRole !== 'guru' || !currentSessionCode) return;
  list.innerHTML = `<p style="color:var(--ink-soft); font-size:12.5px;">Chargement...</p>`;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/audit`);
    const entries = (payload.entries || [])
      .map(line => {
        try { return line.trim() ? JSON.parse(line) : null; } catch(_) { return null; }
      })
      .filter(Boolean);
      
    if (!entries.length) {
      list.innerHTML = `<p style="color:var(--ink-soft); font-size:12.5px; padding:12px; text-align:center;">Aucune activité enregistrée pour cette session aujourd'hui.</p>`;
      return;
    }

    const rows = entries.map(e => {
      const date = new Date(e.ts).toLocaleTimeString('fr-FR');
      let actionDisplay = e.action;
      let badgeColor = "var(--line)";
      if (e.action === "AUTH_SUCCESS") { actionDisplay = "Connexion réussie"; badgeColor = "var(--good-light)"; }
      else if (e.action === "AUTH_FAILURE") { actionDisplay = "Échec connexion"; badgeColor = "var(--bad-light)"; }
      else if (e.action === "UPDATE_LEVEL") { actionDisplay = "Sauvegarde niveau"; badgeColor = "var(--accent-light)"; }
      else if (e.action === "ACQUIRE_LOCK") { actionDisplay = "Verrouillage"; badgeColor = "var(--gold-light)"; }
      else if (e.action === "RELEASE_LOCK") { actionDisplay = "Déverrouillage"; badgeColor = "var(--line)"; }
      else if (e.action === "WORKFLOW_LEVEL") { actionDisplay = "Statut change"; badgeColor = "var(--good-light)"; }

      return `<tr style="border-bottom:1px solid var(--line); font-size:12.5px;">
        <td style="padding:8px; color:var(--ink-soft);">${escapeHtml(date)}</td>
        <td style="padding:8px; font-weight:600;">${escapeHtml(e.user || 'Système')} <span style="font-weight:normal; color:var(--ink-soft)">(${escapeHtml(e.role || 'sys')})</span></td>
        <td style="padding:8px;"><span style="background:${escapeHtml(badgeColor)}; padding:2px 6px; border-radius:4px; font-size:11px; font-weight:600;">${escapeHtml(actionDisplay)}</span></td>
        <td style="padding:8px; font-family:monospace; color:var(--ink-soft); font-size:11.5px;">${escapeHtml(e.details || '')}</td>
        <td style="padding:8px; color:var(--ink-soft); font-size:11px;">${escapeHtml(e.ip || '')}</td>
      </tr>`;
    }).join("");

    list.innerHTML = `<table style="width:100%; border-collapse:collapse; text-align:left;">
      <thead>
        <tr style="border-bottom:2px solid var(--line); font-weight:600; font-size:13px;">
          <th style="padding:8px;">Heure</th>
          <th style="padding:8px;">Utilisateur</th>
          <th style="padding:8px;">Action</th>
          <th style="padding:8px;">Détails</th>
          <th style="padding:8px;">IP</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>`;
  } catch (err) {
    list.innerHTML = `<p style="color:var(--bad); font-size:12.5px; padding:12px; text-align:center;">Erreur : ${escapeHtml(err.message || "Journal indisponible.")}</p>`;
  }
}

async function exportAuditLog(){
  if (currentUserRole !== 'guru' || !currentSessionCode) return;
  try {
    const res = await fetch(apiUrl(`/api/session/${encodeURIComponent(currentSessionCode)}/audit/export`), {
      credentials: "include"
    });
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch(e) {}
      throw new Error((data && data.error) || `Erreur HTTP ${res.status}`);
    }
    const text = await res.text();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `journal_audit_${currentSessionCode}_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
    refreshAuditLog();
    toast("Journal d'audit téléchargé.");
  } catch (err) {
    (await uiAlert(err.message || "Export du journal impossible."));
  }
}

async function exportServerBackup(){
  if (currentUserRole !== 'guru' || !currentSessionCode) return;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/export`);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${exportPrefix()}sauvegarde_serveur_${currentSessionCode}_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Export serveur téléchargé.");
    refreshAuditLog();
  } catch (err) {
    (await uiAlert(err.message || "Export serveur impossible."));
  }
}

async function disconnectOtherUsers(){
  if (currentUserRole !== 'guru' || !currentSessionCode) return;
  if (!(await uiConfirm("Déconnecter tous les autres utilisateurs de cette session et libérer leurs verrous ?"))) return;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/disconnect-others`, { method: "POST" });
    currentActiveUsers = payload.users || currentActiveUsers;
    serverLocks = payload.locks || {};
    updateActiveUsers(currentActiveUsers);
    updateLockUI();
    renderGuruDashboard();
    refreshAuditLog();
    toast(`${payload.disconnected || 0} utilisateur(s) déconnecté(s).`);
  } catch (err) {
    if (err.status === 404) {
      (await uiAlert("Route serveur introuvable pour « Déconnecter les autres ». Rechargez la page puis reconnectez-vous ; si le problème persiste, redémarrez l'application Node pour charger le dernier server.js."));
    } else {
      (await uiAlert(err.message || "Déconnexion impossible."));
    }
  }
}

/* ---------- onglets ---------- */
function switchTab(name){
  if (!HAS_DOM) return;
  document.querySelectorAll("nav.tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
  document.querySelectorAll(".tabpane").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));
  if(name==="accueil")renderHome();
  if(name==="supervision"){renderGuruDashboard(); refreshAuditLog();}
  if(name==="comportement")renderBhav();
  if(name==="scolaire")renderScolaire();
  if(name==="versions")renderVersions();
}
if (HAS_DOM) {
  document.querySelectorAll("nav.tabs button").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  const navCollapseToggle = document.getElementById("navCollapseToggle");
  if (navCollapseToggle) navCollapseToggle.onclick = () => document.body.classList.toggle("nav-collapsed");
  document.getElementById("exportServerBtn").onclick = exportServerBackup;
  document.getElementById("exportFinalBtn").onclick = exportFinalDirection;
  document.getElementById("exportClassSheetsBtn").onclick = exportClassSheets;
  document.getElementById("finalArchiveBtn").onclick = createFinalArchive;
  document.getElementById("meetingModeBtn").onclick = () => toggleMeetingMode(true);
  document.getElementById("exitMeetingModeBtn").onclick = () => toggleMeetingMode(false);
  document.getElementById("disconnectOthersBtn").onclick = disconnectOtherUsers;
  document.getElementById("refreshCommentsBtn").onclick = () => refreshComments(state.level);
  document.getElementById("sendCommentBtn").onclick = sendLevelComment;
  document.getElementById("refreshReviewBtn").onclick = renderReviewPanel;
  document.getElementById("exportAuditBtn").onclick = exportAuditLog;
  document.getElementById("saveGuruNoteBtn").onclick = saveGuruNote;
  document.getElementById("guruNoteLevel").onchange = () => {
    const level = document.getElementById("guruNoteLevel").value;
    document.getElementById("guruNoteText").value = serverLevelMeta[level]?.guruNote || "";
  };
}

/* ---------- comportement ---------- */
function setupBhavLevels(){
  const levels=Object.keys(state.studentsByLevel);
  const sel=document.getElementById("bhavLevel");
  const cur=sel.value;
  
  // Restriction pour les enseignants
  let displayedLevels = levels;
  if (isLevelRole(currentUserRole)) {
    displayedLevels = levels.filter(l => l === currentUserRole);
  }
  
  sel.innerHTML=displayedLevels.map(l=>`<option value="${escapeHtml(l)}">${escapeHtml(l.replace('e','ème'))}</option>`).join("");
  if(displayedLevels.includes(cur))sel.value=cur; else sel.value=document.getElementById("levelSel").value||displayedLevels[0];
  sel.onchange=renderBhav;
  document.getElementById("bhavFilter").oninput=renderBhav;
}
function renderBhav(){
  const levels=Object.keys(state.studentsByLevel);
  document.getElementById("bhavEmpty").style.display=levels.length?"none":"block";
  document.getElementById("bhavMain").style.display=levels.length?"block":"none";
  if(!levels.length)return;
  const lvl=document.getElementById("bhavLevel").value||levels[0];
  const filt=norm(document.getElementById("bhavFilter").value);
  const list=state.studentsByLevel[lvl] || [];
  let n1=0,n2=0,nSensitive=0,nProfile=0;list.forEach(s=>{const v=bhavOf(lvl,s);if(v===1)n1++;else if(v===2)n2++;const m=metaOf(lvl,s);if(m.priority)nSensitive++;if(m.profile)nProfile++;});
  document.getElementById("bhavCounts").innerHTML=`${list.length} élèves · <b>${escapeHtml(n1)}</b> à surveiller · <b>${escapeHtml(n2)}</b> perturbateur(s) · <b>${escapeHtml(nSensitive)}</b> sensible(s) · <b>${escapeHtml(nProfile)}</b> profilé(s)`;
  renderBhavRelationsSummary(lvl);
  const body=document.getElementById("bhavBody");
  const rows=list.map((s,i)=>({s,i})).filter(({s})=>!filt||norm(s.nom+" "+s.prenom).includes(filt))
    .sort((a,b)=>a.s.nom.localeCompare(b.s.nom,'fr'));
  
  body.innerHTML=rows.map(({s,i})=>{
    const v=bhavOf(lvl,s);
    const meta=metaOf(lvl,s);
    const canEditB = canEditBehaviourLevel(lvl);
    const disableB = canEditB ? '' : 'disabled';
    const rClass = v === 1 ? 'bhav-row-warn' : (v === 2 ? 'bhav-row-danger' : '');
    return `<tr class="${escapeHtml(rClass)}"><td class="nm">${escapeHtml(s.nom)} <small>${escapeHtml(s.prenom)}</small></td><td style="color:var(--ink-soft)">${escapeHtml(s.origine||"—")}</td>
      <td><span class="seg" data-i="${escapeHtml(i)}">
        <button data-v="0" class="${v===0?'on0':''}" ${escapeHtml(disableB)}>Neutre</button>
        <button data-v="1" class="${v===1?'on1':''}" ${escapeHtml(disableB)}>À surveiller</button>
        <button data-v="2" class="${v===2?'on2':''}" ${escapeHtml(disableB)}>Perturbateur</button>
      </span></td>
      <td><select class="bhav-profile" data-i="${escapeHtml(i)}" ${escapeHtml(disableB)}>
        <option value="">—</option>
        <option value="autonome" ${meta.profile==="autonome"?"selected":""}>Autonome</option>
        <option value="fragile" ${meta.profile==="fragile"?"selected":""}>Fragile</option>
        <option value="moteur" ${meta.profile==="moteur"?"selected":""}>Moteur</option>
        <option value="cadre" ${meta.profile==="cadre"?"selected":""}>Besoin de cadre</option>
      </select></td>
      <td><label class="tog ${meta.priority?'on':''}" style="margin:0"><input type="checkbox" class="bhav-sensitive" data-i="${escapeHtml(i)}" ${meta.priority?"checked":""} ${escapeHtml(disableB)}> Oui</label></td></tr>`;
  }).join("")||`<tr><td colspan="5" style="text-align:center;color:var(--ink-soft);padding:20px">Aucun élève ne correspond.</td></tr>`;
  
  body.querySelectorAll(".seg button").forEach(btn=>btn.onclick=()=>{
    if (!canEditBehaviourLevel(lvl)) return;
    const i=+btn.parentElement.dataset.i, v=+btn.dataset.v;
    setBhav(lvl, state.studentsByLevel[lvl][i], v);
    autosave(); renderBhav();
    if(state.result) render(false);
    syncBehaviourToServer(lvl);
  });
  body.querySelectorAll(".bhav-profile").forEach(sel=>sel.onchange=()=>{
    if (!canEditBehaviourLevel(lvl)) return;
    const s=state.studentsByLevel[lvl][+sel.dataset.i];
    setMeta(lvl,s,{profile:sel.value});
    autosave(); renderBhav();
    if(state.result) { state.classes=state.classes||classesFromConfig(lvl); setEffectiveBinding(lvl,state.classes); state.students=hydrate(lvl,state.binding,state.classes); render(false); }
    syncBehaviourToServer(lvl);
  });
  body.querySelectorAll(".bhav-sensitive").forEach(cb=>cb.onchange=()=>{
    if (!canEditBehaviourLevel(lvl)) return;
    const s=state.studentsByLevel[lvl][+cb.dataset.i];
    setMeta(lvl,s,{priority:cb.checked});
    autosave(); renderBhav();
    if(state.result) { state.classes=state.classes||classesFromConfig(lvl); setEffectiveBinding(lvl,state.classes); state.students=hydrate(lvl,state.binding,state.classes); render(false); }
    syncBehaviourToServer(lvl);
  });
}

function relationStudentLabel(level, key) {
  const list = state.studentsByLevel[level] || [];
  const s = relationStudentResolver(list)(key);
  return s ? `${s.nom} ${s.prenom || ""}`.trim() : "Élève supprimé";
}

// === Registre des mésententes : report des paires « à séparer » d'une année sur l'autre ===
// Année scolaire en cours au calendrier (septembre à août) : c'est l'année où la mésentente est constatée.
function currentSchoolYear() {
  const now = new Date();
  const start = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
  return `${start}-${start + 1}`;
}

function exportMesententesRegister() {
  const rows = [];
  for (const level of Object.keys(state.studentsByLevel).sort()) {
    const resolve = relationStudentResolver(state.studentsByLevel[level] || []);
    for (const r of relationsOf(level)) {
      if (r.type !== "separate") continue;
      const a = resolve(r.a), b = resolve(r.b);
      if (!a || !b) continue;
      rows.push([a.nom || "", a.prenom || "", level, b.nom || "", b.prenom || "", level, r.since || currentSchoolYear()]);
    }
  }
  if (!rows.length) { uiAlert("Aucune paire d'élèves « à séparer » n'est enregistrée pour l'instant."); return; }
  const wb = XLSX.utils.book_new();
  const header = ["Élève 1 — Nom", "Élève 1 — Prénom", "Élève 1 — Niveau", "Élève 2 — Nom", "Élève 2 — Prénom", "Élève 2 — Niveau", "Signalé en"];
  const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
  ws["!cols"] = [{wch:18},{wch:16},{wch:10},{wch:18},{wch:16},{wch:10},{wch:12}];
  XLSX.utils.book_append_sheet(wb, ws, "Mésententes");
  const info = XLSX.utils.aoa_to_sheet([
    ["Registre des mésententes entre élèves"],
    [`Exporté le ${new Date().toLocaleDateString("fr-FR")} — année ${currentSchoolYear()}`],
    [""],
    ["Document confidentiel : il concerne des mineurs. À conserver par la direction ou la vie scolaire, hors des dossiers partagés."],
    ["Usage : l'an prochain, onglet Comportement, « Reprendre un registre ». Les élèves sont retrouvés par nom et prénom dans leur nouveau niveau."],
    ["Supprimez les lignes qui ne sont plus d'actualité avant de reprendre le registre."],
  ]);
  info["!cols"] = [{wch:110}];
  XLSX.utils.book_append_sheet(wb, info, "À lire");
  XLSX.writeFile(wb, `${exportPrefix()}registre_mesententes_${currentSchoolYear()}.xlsx`);
  toast(`${rows.length} paire(s) exportée(s).`);
}

// Lit un registre et ajoute les paires dont les deux élèves sont dans un même niveau de la session.
function importMesententesRegister(rows) {
  const looseIndex = {};
  for (const level of Object.keys(state.studentsByLevel)) {
    for (const s of state.studentsByLevel[level] || []) {
      const k = relationLooseKeyForStudent(s);
      (looseIndex[k] = looseIndex[k] || []).push({ level, s });
    }
  }
  const find = (nom, prenom) => {
    const hits = looseIndex[`${norm(nom)}|${norm(prenom)}`] || [];
    return hits.length === 1 ? hits[0] : (hits.length > 1 ? "ambigu" : null);
  };
  const report = { added: 0, already: 0, differentLevels: 0, notFound: [], ambiguous: [], refused: 0 };
  const touched = new Set();
  for (const row of rows) {
    const vals = Object.values(row).map(v => String(v ?? "").trim());
    const [nomA, prenomA, , nomB, prenomB, , since] = vals;
    if (!nomA || !nomB) continue;
    const a = find(nomA, prenomA), b = find(nomB, prenomB);
    if (a === "ambigu" || b === "ambigu") { report.ambiguous.push(`${nomA} ${prenomA} / ${nomB} ${prenomB}`); continue; }
    if (!a || !b) {
      if (!a) report.notFound.push(`${nomA} ${prenomA}`.trim());
      if (!b) report.notFound.push(`${nomB} ${prenomB}`.trim());
      continue;
    }
    if (a.level !== b.level) { report.differentLevels += 1; continue; }
    if (!canEditRelationsLevel(a.level) || (isLevelRole(currentUserRole) && currentUserRole !== a.level)) { report.refused += 1; continue; }
    const rels = relationsOf(a.level);
    const ka = skey(a.s), kb = skey(b.s);
    const resolve = relationStudentResolver(state.studentsByLevel[a.level] || []);
    const exists = rels.some(r => r.type === "separate" && [resolve(r.a), resolve(r.b)].includes(a.s) && [resolve(r.a), resolve(r.b)].includes(b.s));
    if (exists) { report.already += 1; continue; }
    rels.push({ a: ka, b: kb, type: "separate", since: since || "année précédente" });
    report.added += 1;
    touched.add(a.level);
  }
  touched.forEach(level => syncRelationsToServer(level));
  if (touched.size) autosave();
  renderBhavRelationsSummary(document.getElementById("bhavLevel")?.value || state.level);
  if (state.result) render(false);
  const uniq = arr => [...new Set(arr)];
  const lines = [
    `${report.added} paire(s) reprise(s).`,
    report.already ? `${report.already} déjà présente(s).` : "",
    report.differentLevels ? `${report.differentLevels} paire(s) ignorée(s) : les deux élèves ne sont plus dans le même niveau.` : "",
    report.refused ? `${report.refused} paire(s) dans un niveau que votre profil ne peut pas modifier.` : "",
    report.notFound.length ? `Élèves introuvables (partis, ou nom différent) : ${uniq(report.notFound).slice(0, 15).join(", ")}${uniq(report.notFound).length > 15 ? "…" : ""}` : "",
    report.ambiguous.length ? `Homonymes à traiter à la main : ${report.ambiguous.slice(0, 10).join(" ; ")}` : "",
  ].filter(Boolean);
  uiAlert("Reprise du registre des mésententes\n\n" + lines.join("\n"));
  return report;
}

function renderBhavRelationsSummary(level) {
  const host = document.getElementById("bhavRelationsSummary");
  if (!host) return;
  const rels = relationsOf(level);
  const separate = rels.filter(r => r.type === "separate").length;
  const together = rels.filter(r => r.type === "together").length;
  const listHtml = rels.length
    ? rels.map(r => `<div class="relation-chip">
        <span><b>${escapeHtml(relationStudentLabel(level, r.a))}</b> ${r.type==="separate"?"à séparer de":"à regrouper avec"} <b>${escapeHtml(relationStudentLabel(level, r.b))}</b>${r.since && r.since !== currentSchoolYear() ? ` <small class="relation-since">signalé en ${escapeHtml(r.since)}</small>` : ""}</span>
      </div>`).join("")
    : `<div class="bhav-relations-empty">Aucune contrainte relationnelle renseignée pour ce niveau.</div>`;
  host.innerHTML = `<div class="bhav-relations-head">
    <div class="bhav-relations-title">Contraintes relationnelles du niveau</div>
    <div class="bhav-relations-counts">
      <span class="relation-count-pill">${escapeHtml(separate)} à séparer</span>
      <span class="relation-count-pill">${escapeHtml(together)} à regrouper</span>
    </div>
  </div>
  <div class="bhav-relations-list">${listHtml}</div>`;
}

/* ---------- Niveau Scolaire ---------- */
function renderScolaire() {
  const levels = Object.keys(state.studentsByLevel);
  const emptyEl = document.getElementById("scolaireEmpty");
  const mainEl = document.getElementById("scolaireMain");
  if (emptyEl) emptyEl.style.display = levels.length ? "none" : "block";
  if (mainEl) mainEl.style.display = levels.length ? "block" : "none";
  if (!levels.length) return;

  const select = document.getElementById("scolaireLevel");
  if (select) {
    const wanted = levels.join("|");
    if (select.dataset.levels !== wanted) {
      select.innerHTML = levels.map(lvl => `<option value="${escapeHtml(lvl)}">${escapeHtml(levelDisplay(lvl))}</option>`).join("");
      select.dataset.levels = wanted;
    }
    if (!select.value || !levels.includes(select.value)) {
      select.value = state.level && levels.includes(state.level) ? state.level : levels[0];
    }
  }
  const lvl = (select && select.value) || state.level || levels[0];

  const filterInput = document.getElementById("scolaireFilter");
  const filt = filterInput ? norm(filterInput.value) : "";
  const list = state.studentsByLevel[lvl] || [];

  let nBon = 0, nMoyen = 0, nFaible = 0, nUndef = 0;
  list.forEach(s => {
    const meta = metaOf(lvl, s);
    if (meta.academic === "bon") nBon++;
    else if (meta.academic === "moyen") nMoyen++;
    else if (meta.academic === "faible") nFaible++;
    else nUndef++;
  });

  const countsEl = document.getElementById("scolaireCounts");
  if (countsEl) {
    countsEl.innerHTML = `${list.length} élève(s) · <span style="color:var(--ok)"><b>${escapeHtml(nBon)}</b> Bon(s)</span> · <span style="color:var(--gold)"><b>${escapeHtml(nMoyen)}</b> Moyen(s)</span> · <span style="color:var(--bad)"><b>${escapeHtml(nFaible)}</b> Faible(s)</span>${nUndef ? ` · <b>${escapeHtml(nUndef)}</b> Non défini(s)` : ""}`;
  }

  const body = document.getElementById("scolaireBody");
  if (!body) return;

  const rows = list.map((s, idx) => ({ s, idx }))
    .filter(({ s }) => !filt || norm(s.nom + " " + s.prenom).includes(filt))
    .sort((a, b) => a.s.nom.localeCompare(b.s.nom, 'fr'));

  const canEdit = !state.readOnly;
  const disableAttr = canEdit ? "" : "disabled";

  body.innerHTML = rows.map(({ s, idx }) => {
    const meta = metaOf(lvl, s);
    const avgGen = meta.competenceScore != null ? `${Number(meta.competenceScore).toFixed(2)}/3` : (meta.moyenneGen != null ? Number(meta.moyenneGen).toFixed(2) : "—");
    const avgHyper = meta.competenceCounts ? competenceSummary(meta.competenceCounts) : (meta.hyperMoyenne != null ? Number(meta.hyperMoyenne).toFixed(2) : "—");
    const academicClass = ["bon","moyen","faible"].includes(meta.academic) ? `academic-${meta.academic}` : "";

    return `<tr>
      <td class="nm">${escapeHtml(s.nom)} <small>${escapeHtml(s.prenom)}</small></td>
      <td style="color:var(--ink-soft)">${escapeHtml(s.origine || "—")}</td>
      <td style="font-weight:600; font-family:monospace;">${escapeHtml(avgGen)}</td>
      <td style="font-weight:600; font-family:monospace;">${escapeHtml(avgHyper)}</td>
      <td class="academic-cell ${escapeHtml(academicClass)}">
        <select class="scolaire-academic-select ${escapeHtml(academicClass)}" data-idx="${escapeHtml(idx)}" ${escapeHtml(disableAttr)} style="padding:4px 8px; border-radius:6px; border:1px solid var(--line); font-size:12.5px; width:100%; font-weight:600; background:var(--paper); color:var(--ink);">
          <option value="" ${meta.academic === "" ? "selected" : ""}>Non défini</option>
          <option value="bon" ${meta.academic === "bon" ? "selected" : ""} style="color:var(--ok)">Bon</option>
          <option value="moyen" ${meta.academic === "moyen" ? "selected" : ""} style="color:var(--gold)">Moyen</option>
          <option value="faible" ${meta.academic === "faible" ? "selected" : ""} style="color:var(--bad)">Faible</option>
        </select>
      </td>
    </tr>`;
  }).join("") || `<tr><td colspan="5" style="text-align:center; color:var(--ink-soft); padding:20px;">Aucun élève ne correspond.</td></tr>`;

  // Bind manual change events
  body.querySelectorAll(".scolaire-academic-select").forEach(sel => {
    sel.onchange = () => {
      if (state.readOnly) return;
      const studentIdx = +sel.dataset.idx;
      const student = state.studentsByLevel[lvl][studentIdx];
      setMeta(lvl, student, { academic: sel.value });
      autosave();
      renderScolaire();
      if (lvl === state.level && state.result) {
        state.classes = state.classes || classesFromConfig(lvl);
        setEffectiveBinding(lvl, state.classes);
        state.students = hydrate(lvl, state.binding, state.classes);
        render(false);
      }
      syncBehaviourToServer(lvl);
    };
  });
}

function recalculateAcademicLevels(lvl) {
  const list = state.studentsByLevel[lvl] || [];
  const cfg = getConfig(lvl);
  const thBon = parseFloat(document.getElementById("thBon")?.value || cfg.academicThresholds?.bon || 14);
  const thMoyen = parseFloat(document.getElementById("thMoyen")?.value || cfg.academicThresholds?.moyen || 10);
  cfg.academicThresholds = { bon: thBon, moyen: thMoyen };

  list.forEach(s => {
    const meta = metaOf(lvl, s);
    if (meta.competenceScore != null) {
      if (meta.competenceScore >= 2) {
        meta.academic = "bon";
      } else if (meta.competenceScore >= 1.25) {
        meta.academic = "moyen";
      } else {
        meta.academic = "faible";
      }
      return;
    }
    const score = meta.hyperMoyenne != null ? meta.hyperMoyenne : meta.moyenneGen;
    if (score != null) {
      if (score >= thBon) {
        meta.academic = "bon";
      } else if (score >= thMoyen) {
        meta.academic = "moyen";
      } else {
        meta.academic = "faible";
      }
    }
  });

  autosave();
  renderScolaire();
  if (lvl === state.level && state.result) {
    state.classes = state.classes || classesFromConfig(lvl);
    setEffectiveBinding(lvl, state.classes);
    state.students = hydrate(lvl, state.binding, state.classes);
    render(false);
  }
  syncBehaviourToServer(lvl);
}

function cleanNameToken(value) {
  return norm(value).replace(/[^A-Z]/g, "");
}

function splitNameTokens(value) {
  return norm(value).split(/[\s\-']+/).map(cleanNameToken).filter(Boolean);
}

function parseAverageValue(value) {
  if (value == null || value === "") return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const text = String(value).replace(",", ".").replace(/[^0-9.\-]/g, "");
  if (!text) return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}

function parseCompetenceValue(value) {
  const v = norm(value).replace(/\s+/g, "");
  if (v === "A+") return { code: "ap", score: 3 };
  if (v === "A") return { code: "a", score: 2 };
  if (v === "C") return { code: "c", score: 1 };
  if (v === "E") return { code: "e", score: 0 };
  return null;
}

function academicFromCompetenceScore(score) {
  if (score >= 2) return "bon";
  if (score >= 1.25) return "moyen";
  return "faible";
}

function competenceSummary(counts) {
  if (!counts) return "";
  return `A+ ${counts.ap || 0} · A ${counts.a || 0} · C ${counts.c || 0} · E ${counts.e || 0}`;
}

function studentNameVariants(s) {
  const nom = cleanNameToken(s.nom);
  const prenom = cleanNameToken(s.prenom);
  const fullA = nom + prenom;
  const fullB = prenom + nom;
  return { nom, prenom, fullA, fullB, tokens: [...splitNameTokens(s.nom), ...splitNameTokens(s.prenom)] };
}

function matchStudent(excelName, studentsList) {
  if (!excelName || typeof excelName === "number") return null;
  const raw = String(excelName).trim();
  const rawTokens = splitNameTokens(raw);
  if (rawTokens.length < 2) return null;
  const joined = rawTokens.join("");

  const candidates = studentsList.map(s => ({ s, v: studentNameVariants(s) }));

  for (const { s, v } of candidates) {
    if (joined === v.fullA || joined === v.fullB) return s;
  }

  for (const { s, v } of candidates) {
    if (rawTokens.includes(v.nom) && rawTokens.includes(v.prenom)) return s;
  }

  for (const { s, v } of candidates) {
    const everyStudentTokenFound = v.tokens.length && v.tokens.every(t => rawTokens.includes(t));
    const everyRawTokenFound = rawTokens.every(t => v.tokens.includes(t));
    if (everyStudentTokenFound || everyRawTokenFound) return s;
  }

  return null;
}

function findScolaireHeader(matrix) {
  for (let r = 0; r < Math.min(matrix.length, 20); r++) {
    const row = matrix[r] || [];
    const normalized = row.map(norm);
    const hasName = normalized.some(v => v.includes("ELEVE") || v === "NOM" || v.includes("NOM PRENOM"));
    const hasAverage = normalized.some(v => v.includes("MOYENNE"));
    const hasCompetence = normalized.some(v => /^D[1-5](\.[1-9])?$/.test(v));
    if (hasName && (hasAverage || hasCompetence)) return r;
  }
  return 0;
}

function findScolaireColumn(headers, predicates, fallback = -1) {
  const idx = headers.findIndex(h => predicates.some(fn => fn(norm(h))));
  return idx >= 0 ? idx : fallback;
}

function targetLevelFromSourceClassName(value) {
  const source = levelFromName(value);
  const next = { "6e": "5e", "5e": "4e", "4e": "3e" };
  return next[source] || source || null;
}

function extractScolaireRows(wb, preferredLevel = null) {
  const shName = wb.SheetNames.find(n => preferredLevel && levelFromName(n) === preferredLevel) || wb.SheetNames[0];
  const matrix = XLSX.utils.sheet_to_json(wb.Sheets[shName], { header: 1, defval: "", raw: false });

  if (!matrix.length) {
    return { error: "Le fichier excel semble vide.", rows: [] };
  }

  const headerRow = findScolaireHeader(matrix);
  const headers = matrix[headerRow] || [];
  const secondaryHeaders = matrix[headerRow + 1] || [];
  const nameCol = findScolaireColumn(headers, [
    h => h.includes("ELEVE"),
    h => h === "NOM",
    h => h.includes("NOM PRENOM")
  ], 0);
  const classCol = findScolaireColumn(headers, [
    h => h === "CLASSE",
    h => h === "DIVISION"
  ]);
  const avgGenCol = findScolaireColumn(headers, [
    h => h === "MOYENNE GENERALE",
    h => h.includes("MOYENNE GENERALE"),
    h => h === "MOYENNE"
  ]);
  const avgHyperCol = findScolaireColumn(headers, [
    h => h === "HYPER MOYENNE",
    h => h === "HYPERMOYENNE",
    h => h.includes("HYPER")
  ]);
  const competenceCols = headers
    .map((h, i) => ({ h: norm(h || secondaryHeaders[i]), i }))
    .filter(({ h }) => /^D[1-5](\.[1-9])?$/.test(h))
    .map(({ i }) => i);
  const isCompetenceFormat = competenceCols.length >= 3;

  if (nameCol < 0 || (!isCompetenceFormat && avgGenCol < 0 && avgHyperCol < 0)) {
    return { error: "Colonnes d'évaluation non reconnues : nom élève, moyenne ou compétences introuvables.", rows: [] };
  }

  const rows = [];
  const inferredLevels = {};
  matrix.slice(headerRow + 1).forEach(r => {
    const rawName = r[nameCol];
    if (!rawName || typeof rawName === "number") return;
    const normalizedName = norm(rawName);
    if (normalizedName === "NOM" || normalizedName.includes("MOYENNE") || normalizedName.includes("ELEVE")) return;
    const rawClass = classCol >= 0 ? String(r[classCol] || "").trim() : "";
    const inferredLevel = targetLevelFromSourceClassName(rawClass);
    if (inferredLevel) inferredLevels[inferredLevel] = (inferredLevels[inferredLevel] || 0) + 1;

    if (isCompetenceFormat) {
      const counts = { ap: 0, a: 0, c: 0, e: 0 };
      let total = 0, n = 0;
      competenceCols.forEach(col => {
        const parsed = parseCompetenceValue(r[col]);
        if (!parsed) return;
        counts[parsed.code]++;
        total += parsed.score;
        n++;
      });
      if (!n) return;
      const competenceScore = total / n;
      rows.push({
        rawName: String(rawName).trim(),
        rawClass,
        competenceScore,
        competenceCounts: counts,
        academic: academicFromCompetenceScore(competenceScore),
        source: "competence"
      });
      return;
    }

    const rawAvg = avgGenCol >= 0 ? r[avgGenCol] : null;
    const rawHyper = avgHyperCol >= 0 ? r[avgHyperCol] : null;
    const moyenneGen = parseAverageValue(rawAvg);
    const hyperMoyenne = parseAverageValue(rawHyper);
    if (moyenneGen == null && hyperMoyenne == null) return;
    rows.push({ rawName: String(rawName).trim(), rawClass, moyenneGen, hyperMoyenne, source: "average" });
  });

  const inferredLevel = Object.entries(inferredLevels).sort((a,b) => b[1] - a[1])[0]?.[0] || null;
  return { rows, sheetName: shName, headerRow, nameCol, classCol, avgGenCol, avgHyperCol, competenceCols, inferredLevel, source: isCompetenceFormat ? "competence" : "average" };
}

function scoreScolaireLevel(rows, lvl) {
  const studentsList = state.studentsByLevel[lvl] || [];
  if (!studentsList.length) return { level: lvl, matched: 0, total: rows.length };
  let matched = 0;
  rows.forEach(row => { if (matchStudent(row.rawName, studentsList)) matched++; });
  return { level: lvl, matched, total: rows.length };
}

function chooseScolaireLevel(rows, selectedLevel, inferredLevel = null) {
  const levels = Object.keys(state.studentsByLevel);
  if (!levels.length) return null;
  if (inferredLevel && levels.includes(inferredLevel)) return inferredLevel;
  const scores = levels.map(lvl => scoreScolaireLevel(rows, lvl)).sort((a,b) => b.matched - a.matched);
  const selectedScore = selectedLevel ? scores.find(s => s.level === selectedLevel) : null;
  const best = scores[0];
  if (!selectedScore) return best.level;
  if (best && best.level !== selectedLevel && best.matched > Math.max(0, selectedScore.matched)) return best.level;
  return selectedLevel;
}

function parseScolaireExcel(wb) {
  const select = document.getElementById("scolaireLevel");
  const selectedLevel = select ? select.value : state.level;
  const extracted = extractScolaireRows(wb, selectedLevel);
  if (extracted.error) {
    toast(extracted.error);
    return;
  }
  if (!extracted.rows.length) {
    toast("Aucune ligne élève exploitable n'a été trouvée dans le fichier.");
    return;
  }

  const lvl = chooseScolaireLevel(extracted.rows, selectedLevel, extracted.inferredLevel);
  if (!lvl) {
    toast("Importez d'abord la liste des élèves.");
    return;
  }
  if (select) select.value = lvl;

  const studentsList = state.studentsByLevel[lvl] || [];
  if (!studentsList.length) {
    toast("Importez d'abord la liste des élèves.");
    return;
  }

  const unmatched = [];
  let matchedCount = 0;

  extracted.rows.forEach(row => {
    const matched = matchStudent(row.rawName, studentsList);
    if (matched) {
      const meta = metaOf(lvl, matched);
      if (row.source === "competence") {
        meta.competenceScore = row.competenceScore;
        meta.competenceCounts = row.competenceCounts;
        meta.academic = row.academic;
        meta.academicSource = "competence";
        meta.moyenneGen = null;
        meta.hyperMoyenne = null;
      } else {
        if (row.moyenneGen != null) meta.moyenneGen = row.moyenneGen;
        if (row.hyperMoyenne != null) meta.hyperMoyenne = row.hyperMoyenne;
        meta.competenceScore = null;
        meta.competenceCounts = null;
        meta.academicSource = "average";
      }
      matchedCount++;
    } else {
      unmatched.push(row.rawName);
    }
  });

  recalculateAcademicLevels(lvl);
  if (unmatched.length) console.warn("Élèves Pronote non associés", unmatched);
  const missed = unmatched.length ? ` · ${unmatched.length} non associé(s)` : "";
  const sourceLabel = extracted.source === "competence" ? "compétences" : "moyennes";
  toast(`Import ${sourceLabel} ${levelDisplay(lvl)} : ${matchedCount}/${extracted.rows.length} élève(s) associés${missed}.`);
}

/* ---------- versions ---------- */
function snapshot(name){
  if(state.level)try{persistFromDOM();}catch(e){}
  return {_type:"confection-classes-version", v:3, name:name||"", savedAt:new Date().toISOString(),
    data:{studentsByLevel:state.studentsByLevel, structByLevel:state.structByLevel},
    behaviour:state.behaviour,
    studentMeta:state.studentMeta,
    relations:state.relations,
    customOptions:state.customOptions,
    config:state.config,
    locks:state.locks,
    classLocks:state.classLocks,
    moveHistory:state.moveHistory,
    level:state.level,
    resultByLevel:state.resultByLevel
  };
}
function restore(snap){
  if(!snap||snap._type!=="confection-classes-version"){toast("Fichier de version non reconnu");return;}
  state.studentsByLevel=snap.data.studentsByLevel||{};
  state.structByLevel=snap.data.structByLevel||{};
  state.behaviour=snap.behaviour||{};
  state.studentMeta=snap.studentMeta||{};
  state.relations=snap.relations||{};
  state.customOptions=snap.customOptions||{};
  state.config=snap.config||{};
  state.locks=snap.locks||{};
  state.classLocks=snap.classLocks||{};
  state.moveHistory=Array.isArray(snap.moveHistory)?snap.moveHistory:[];
  state.resultByLevel=snap.resultByLevel||{};
  
  // compat anciens fichiers (v2) : ui + result uniques
	  if(!snap.config && snap.ui){
	    const lv=snap.ui.level; state.config[lv]=Object.assign(defaultConfig(lv),{
	      structMode:snap.ui.structMode, mNb:+snap.ui.mNb||4, binding:snap.ui.binding||[],
	      weights:snap.ui.weights||defaultConfig(lv).weights});
	    if(snap.result)state.resultByLevel[snap.result.level]=snap.result;
	  }
  
  ["dropStudents","dropStructure"].forEach(id=>document.getElementById(id).classList.add("loaded"));
  document.getElementById("dropStudents").querySelector(".fn").textContent="version restaurée";
  document.getElementById("dropStructure").querySelector(".fn").textContent=Object.keys(state.structByLevel).length?"version restaurée":"—";
  state.level=snap.level&&state.studentsByLevel[snap.level]?snap.level:Object.keys(state.studentsByLevel)[0];
  
  openConfig();
  setupBhavLevels();
  switchTab("repartition");
  toast("Version restaurée");
}
function loadVersions(){if(!LS)return [];try{return JSON.parse(LS.getItem(LS_KEY)||"[]");}catch(e){return [];}}
function saveVersions(arr){if(!LS)return;try{LS.setItem(LS_KEY,JSON.stringify(arr));}catch(e){toast("Espace navigateur saturé — exportez en .json");}}
function clearAutoLocalSnapshot(){
  if(!LS)return;
  try{
    const kept=loadVersions().filter(x=>!x._auto);
    if(kept.length)LS.setItem(LS_KEY,JSON.stringify(kept));
    else LS.removeItem(LS_KEY);
  }catch(e){}
}
function autosave(){
  if(!LS||!Object.keys(state.studentsByLevel).length)return;
  if(ws && ws.readyState === 1)return;
  const arr=loadVersions();
  const auto=arr.find(x=>x._auto);
  const snap=snapshot("(auto) dernier état"); snap._auto=true; snap.id="auto";
  if(auto)Object.assign(auto,snap); else arr.unshift(snap);
  saveVersions(arr);
}

function versionLabel(v, i) {
  const d = v.savedAt ? new Date(v.savedAt) : null;
  const date = d && !isNaN(d) ? `${d.toLocaleDateString('fr-FR')} ${d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}` : "date inconnue";
  return `${v._auto ? "(auto) " : ""}${v.name || "sans nom"} · ${date}`;
}

function updateCompareSelectors() {
  const a = document.getElementById("compareA");
  const b = document.getElementById("compareB");
  if (!a || !b) return;
  const versions = loadVersions();
  const opts = versions.map((v,i)=>`<option value="${escapeHtml(i)}">${escapeHtml(versionLabel(v,i))}</option>`).join("");
  a.innerHTML = opts;
  b.innerHTML = opts;
  if (versions.length > 1) b.value = "1";
  document.getElementById("comparePanel").style.display = versions.length >= 2 ? "block" : "none";
}

function studentKey(s) {
  return s?.origine ? skey(s) : norm(`${s?.nom || ""}|${s?.prenom || ""}`);
}

function classMapForVersion(v, level) {
  const students = v.data?.studentsByLevel?.[level] || [];
  const result = v.resultByLevel?.[level] || null;
  const map = {};
  students.forEach((s, idx) => {
    map[studentKey(s)] = { student: s, className: "Non affecté" };
  });
  (result?.classes || []).forEach(c => (c.ids || []).forEach(id => {
    const s = students[id];
    if (s) map[studentKey(s)] = { student: s, className: c.nom };
  }));
  return map;
}

function compareVersions(vA, vB) {
  const levels = [...new Set([
    ...Object.keys(vA.data?.studentsByLevel || {}),
    ...Object.keys(vB.data?.studentsByLevel || {})
  ])];
  const rows = [];
  levels.forEach(level => {
    const aStudents = vA.data?.studentsByLevel?.[level] || [];
    const bStudents = vB.data?.studentsByLevel?.[level] || [];
    const aMap = classMapForVersion(vA, level);
    const bMap = classMapForVersion(vB, level);
    const keys = new Set([...Object.keys(aMap), ...Object.keys(bMap)]);
    let moved = 0, added = 0, removed = 0, nowAssigned = 0, nowUnassigned = 0;
    keys.forEach(key => {
      const a = aMap[key], b = bMap[key];
      if (!a && b) added++;
      else if (a && !b) removed++;
      else if (a.className !== b.className) {
        moved++;
        if (a.className === "Non affecté") nowAssigned++;
        if (b.className === "Non affecté") nowUnassigned++;
      }
    });
    rows.push({
      level,
      aCount: aStudents.length,
      bCount: bStudents.length,
      moved,
      added,
      removed,
      nowAssigned,
      nowUnassigned,
    });
  });
  return rows;
}

function renderVersionComparison() {
  const versions = loadVersions();
  const aIdx = +document.getElementById("compareA").value;
  const bIdx = +document.getElementById("compareB").value;
  const out = document.getElementById("compareResult");
  if (!versions[aIdx] || !versions[bIdx]) {
    out.innerHTML = `<div class="diff-row">Sélectionnez deux versions.</div>`;
    return;
  }
  if (aIdx === bIdx) {
    out.innerHTML = `<div class="diff-row warn">Choisissez deux versions différentes.</div>`;
    return;
  }
  const rows = compareVersions(versions[aIdx], versions[bIdx]);
  const totalMoved = rows.reduce((a,r)=>a+r.moved,0);
  const totalAdded = rows.reduce((a,r)=>a+r.added,0);
  const totalRemoved = rows.reduce((a,r)=>a+r.removed,0);
  out.innerHTML = `
    <div class="diff-row"><b>Synthèse</b> · ${escapeHtml(totalMoved)} déplacement(s), ${escapeHtml(totalAdded)} ajout(s), ${escapeHtml(totalRemoved)} suppression(s)</div>
    ${rows.map(r => `<div class="diff-row ${r.nowUnassigned ? 'bad' : (r.moved || r.added || r.removed ? 'warn' : '')}">
      <b>${escapeHtml(levelDisplay(r.level))}</b> · élèves ${escapeHtml(r.aCount)} → ${escapeHtml(r.bCount)} · déplacements ${escapeHtml(r.moved)} · ajoutés ${escapeHtml(r.added)} · supprimés ${escapeHtml(r.removed)}
      ${r.nowAssigned ? ` · ${r.nowAssigned} nouvellement affecté(s)` : ""}
      ${r.nowUnassigned ? ` · ${r.nowUnassigned} devenu(s) non affecté(s)` : ""}
    </div>`).join("")}
  `;
}

function renderVersions(){
  const notice=document.getElementById("vNotice"), listEl=document.getElementById("vList");
  if(!LS){notice.innerHTML=`<div class="notice">La sauvegarde dans le navigateur n'est pas disponible dans cet aperçu. <b>Téléchargez le fichier puis ouvrez-le sur votre poste</b> pour conserver vos versions d'une session à l'autre. L'<b>export / import .json</b> ci-dessus fonctionne partout et reste la méthode recommandée pour archiver durablement une version.</div>`;}
  else notice.innerHTML=`<div class="notice">Les versions locales restent dans ce navigateur. Pour archiver le travail collectif ou retrouver une version depuis un autre poste, utilisez <b>Sauvegarder sur serveur</b>. L'export .json reste utile pour une archive hors ligne.</div>`;
  const arr=loadVersions();
  updateCompareSelectors();
  if(!arr.length){
    listEl.innerHTML=`<div class="pane-empty" style="padding:30px">Aucune version enregistrée pour l'instant.</div>`;
    renderServerVersions();
    return;
  }
  listEl.innerHTML=arr.map((v,i)=>{
    const d=new Date(v.savedAt), nb=v.data?Object.values(v.data.studentsByLevel||{}).reduce((a,l)=>a+l.length,0):0;
    const hasRes=v.result?` · répartition ${v.result.level} enregistrée`:"";
    return `<div class="vrow"><div class="vinfo">
        <div class="vname">${v._auto?"⏱ ":""}${escapeHtml(v.name||"(sans nom)")}</div>
        <div class="vmeta">${escapeHtml(d.toLocaleDateString('fr-FR'))} ${escapeHtml(d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}))} · ${escapeHtml(nb)} élèves${escapeHtml(hasRes)}</div>
      </div>
      <div class="vacts">
        <button class="btn ghost sm" data-act="load" data-i="${escapeHtml(i)}">Charger</button>
        <button class="btn ghost sm" data-act="exp" data-i="${escapeHtml(i)}">⬇ .json</button>
        ${v._auto?"":`<button class="btn ghost sm" data-act="ren" data-i="${escapeHtml(i)}">Renommer</button>`}
        <button class="btn ghost sm" data-act="del" data-i="${escapeHtml(i)}" style="color:var(--bad)">Suppr.</button>
      </div></div>`;
  }).join("");
  listEl.querySelectorAll("button").forEach(b=>b.onclick=async ()=>{
    const arr=loadVersions(), i=+b.dataset.i, v=arr[i];
    if(b.dataset.act==="load")restore(v);
    else if(b.dataset.act==="exp")downloadJSON(v);
    else if(b.dataset.act==="del"){if((await uiConfirm(`Supprimer la version « ${v.name||'sans nom'} » ?`))){arr.splice(i,1);saveVersions(arr);renderVersions();}}
    else if(b.dataset.act==="ren"){const nn=(await uiPrompt("Nouveau nom :",v.name));if(nn!=null){v.name=nn;saveVersions(arr);renderVersions();}}
  });
  
  if (ws && ws.readyState === 1 && state.level) {
    const sHistList = document.getElementById("serverHistoryList");
    sHistList.innerHTML = `<div class="vrow">
      <div class="vinfo">
        <div class="vname">Restaurer la dernière sauvegarde serveur</div>
        <div class="vmeta">Permet de revenir en arrière d'un état en cas d'erreur.</div>
      </div>
      <div class="vacts">
        <button class="btn gold sm" id="restoreServerBtn">↩ Restaurer</button>
      </div>
    </div>`;
    
    document.getElementById("restoreServerBtn").onclick = async () => {
      if ((await uiConfirm("Voulez-vous restaurer l'état précédent du serveur pour ce niveau ?"))) {
        apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/level/${encodeURIComponent(state.level)}/restore`, {
          method: "POST"
        }).then(payload => {
          currentRevisionByLevel[state.level] = payload.revision || currentRevisionByLevel[state.level] || 0;
          if (payload.state) restoreLevelState(state.level, payload.state);
          loadLevel(state.level);
          renderVersions();
          toast("Version serveur restaurée.");
        }).catch(err => uiAlert(err.message || "Restauration impossible."));
      }
    };
  }
  renderServerVersions();
}

async function saveVersionToServer() {
  if (!ws || ws.readyState !== 1 || !currentSessionCode) {
    toast("Connectez-vous au serveur pour sauvegarder côté serveur.");
    return;
  }
  if(!Object.keys(state.studentsByLevel).length){toast("Importez d'abord des élèves");return;}
  const name = document.getElementById("vName").value.trim() || `Sauvegarde serveur du ${new Date().toLocaleDateString('fr-FR')}`;
  const snap = snapshot(name);
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/server-versions`, {
      method: "POST",
      body: { name, snapshot: snap }
    });
    document.getElementById("vName").value = "";
    toast(`Sauvegarde serveur créée : ${payload.version.name}`);
    renderServerVersions();
    refreshAuditLog();
  } catch (err) {
    (await uiAlert(err.message || "Sauvegarde serveur impossible."));
  }
}

async function renderServerVersions() {
  const section = document.getElementById("serverVersionsSection");
  const host = document.getElementById("serverVersionsList");
  if (!section || !host) return;
  if (!ws || ws.readyState !== 1 || !currentSessionCode) {
    section.style.display = "none";
    return;
  }
  section.style.display = "block";
  host.innerHTML = `<div class="vrow"><div class="vinfo"><div class="vname">Chargement...</div></div></div>`;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/server-versions`);
    const versions = payload.versions || [];
    if (!versions.length) {
      host.innerHTML = `<div class="pane-empty" style="padding:24px">Aucune sauvegarde serveur nommée pour l'instant.</div>`;
      return;
    }
    host.innerHTML = versions.map(v => {
      const d = v.savedAt ? new Date(v.savedAt) : null;
      const when = d && !isNaN(d) ? `${d.toLocaleDateString('fr-FR')} ${d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}` : "";
      const roleLabel = roleLabelFor(v.role);
      return `<div class="vrow ${v.automatic ? 'server-version-auto' : ''}">
        <div class="vinfo">
          <div class="vname">${escapeHtml(v.name || "Sauvegarde serveur")}</div>
          <div class="vmeta">${escapeHtml(when)} · ${escapeHtml(v.username || "—")} (${escapeHtml(roleLabel)}) · ${escapeHtml(v.studentCount || 0)} élèves${v.level ? ` · ${levelDisplay(v.level)}` : ""}</div>
        </div>
        <div class="vacts">
          ${currentUserRole === 'guru' ? `<button class="btn gold sm" data-restore-server-version="${escapeHtml(v.id)}">Restaurer</button>` : ""}
          <button class="btn ghost sm" data-server-version="${escapeHtml(v.id)}">⬇ .json</button>
        </div>
      </div>`;
    }).join("");
    host.querySelectorAll("[data-server-version]").forEach(btn => btn.onclick = () => downloadServerVersion(btn.dataset.serverVersion));
    host.querySelectorAll("[data-restore-server-version]").forEach(btn => btn.onclick = () => restoreNamedServerVersion(btn.dataset.restoreServerVersion));
  } catch (err) {
    host.innerHTML = `<div class="vrow"><div class="vinfo"><div class="vname">Sauvegardes serveur indisponibles</div><div class="vmeta">${escapeHtml(err.message || "")}</div></div></div>`;
  }
}

async function downloadServerVersion(id) {
  try {
    const snap = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/server-versions/${encodeURIComponent(id)}`);
    downloadJSON(snap);
  } catch (err) {
    (await uiAlert(err.message || "Téléchargement impossible."));
  }
}

async function restoreNamedServerVersion(id) {
  if (currentUserRole !== 'guru') return;
  if (!(await uiConfirm("Restaurer cette sauvegarde serveur ? Les niveaux concernés repasseront en brouillon et l'état actuel sera conservé dans l'historique de restauration."))) return;
  try {
    const payload = await apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/server-versions/${encodeURIComponent(id)}/restore`, {
      method: "POST"
    });
    serverLevelMeta = payload.levels || serverLevelMeta;
    serverLocks = payload.locks || {};
    Object.entries(serverLevelMeta).forEach(([level, meta]) => {
      currentRevisionByLevel[level] = meta.revision || currentRevisionByLevel[level] || 0;
      if (meta.state) restoreLevelState(level, meta.state);
    });
    if (state.level && serverLevelMeta[state.level]?.state) {
      restoreLevelState(state.level, serverLevelMeta[state.level].state);
      loadLevel(state.level);
    }
    updateLockUI();
    renderHome();
    renderGuruDashboard();
    renderVersions();
    refreshAuditLog();
    toast(`Sauvegarde restaurée (${(payload.restored || []).join(", ")}).`);
  } catch (err) {
    (await uiAlert(err.message || "Restauration impossible."));
  }
}
function downloadJSON(snap){
  const blob=new Blob([JSON.stringify(snap,null,1)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=`version_${(snap.name||"classes").replace(/[^\w\-]+/g,"_")}_${(snap.savedAt||"").slice(0,10)}.json`;
  a.click();URL.revokeObjectURL(a.href);
}

/* ---------- Gestion manuelle des élèves (Modales) ---------- */
const studOverlay = HAS_DOM ? document.getElementById("studentsModalOverlay") : null;
const openStudsBtn = HAS_DOM ? document.getElementById("manageStudentsBtn") : null;

function closeStudentModal() {
  if (studOverlay) studOverlay.classList.remove("active");
}

function updateStudentModalPermissions() {
  if (!HAS_DOM) return;
  const relationOnly = isBehaviourRole(currentUserRole);
  const form = document.querySelector("#studentsModalOverlay .student-form-grid");
  if (form) form.style.display = relationOnly ? "none" : "grid";
  const title = document.querySelector("#studentsModalOverlay .modal-header h3");
  if (title) {
    title.innerHTML = relationOnly
      ? `Contraintes relationnelles (<span id="studentModalLevelTitle">${escapeHtml(state.level ? state.level.replace('e', 'ème') : '')}</span>)`
      : `Gérer la liste des élèves (<span id="studentModalLevelTitle">${escapeHtml(state.level ? state.level.replace('e', 'ème') : '')}</span>)`;
  }
}

function renderStudentManagerList() {
  if (!HAS_DOM) return;
  const container = document.getElementById("studentListContainer");
  const list = state.studentsByLevel[state.level] || [];
  const relA = document.getElementById("relA");
  const relB = document.getElementById("relB");
  const canEditBehaviour = canEditBehaviourLevel(state.level);
  const canEditRelations = canEditRelationsLevel(state.level);
  
  document.getElementById("studentModalCount").textContent = list.length;
  const opts = list.map((s,i)=>`<option value="${escapeHtml(i)}">${escapeHtml(s.nom)} ${escapeHtml(s.prenom||"")}${s.dob ? ` (${escapeHtml(s.dob)})` : ""}</option>`).join("");
  if(relA) relA.innerHTML = opts;
  if(relB) relB.innerHTML = opts;
  renderRelationsList();
  
  if (list.length === 0) {
    container.innerHTML = `<div class="empty-hint" style="padding: 20px">Aucun élève enregistré. Utilisez le formulaire ci-dessus pour en créer un.</div>`;
    return;
  }
  
  const sorted = [...list].sort((a,b) => a.nom.localeCompare(b.nom, 'fr'));
  
  container.innerHTML = sorted.map((s) => {
    const origIdx = list.indexOf(s);
    const optLabel = [s.lv2, s.latin, s.cham, s.chorale, s.options].filter(Boolean).join(", ") || "aucune option";
    const accLabel = s.acc ? `Accompagnement: ${s.acc}` : "aucun accompagnement";
    const civilParts = [s.dob ? `Né(e) le ${s.dob}` : "", s.ine ? `INE ${s.ine}` : ""].filter(Boolean).join(" · ");
    const meta = metaOf(state.level, s);
    
    return `<div class="student-item-row">
      <div class="info">
        <div class="name">${escapeHtml(s.nom)} ${escapeHtml(s.prenom)} <span style="color:${s.sexe==='F'?'var(--f)':'var(--m)'}">(${escapeHtml(s.sexe)})</span>${civilParts ? ` <small style="font-weight:400;color:var(--ink-soft)">· ${escapeHtml(civilParts)}</small>` : ""}</div>
        <div class="meta">Origine: <b>${escapeHtml(s.origine || '—')}</b> · Options: ${escapeHtml(optLabel)} · Dispositifs: ${escapeHtml(accLabel)}</div>
        <div class="student-meta-grid">
          <select data-meta-idx="${escapeHtml(origIdx)}" data-meta-key="profile" ${canEditBehaviour ? "" : "disabled"}>
            <option value="">Profil pédagogique</option>
            <option value="autonome" ${meta.profile==="autonome"?"selected":""}>Autonome</option>
            <option value="fragile" ${meta.profile==="fragile"?"selected":""}>Fragile</option>
            <option value="moteur" ${meta.profile==="moteur"?"selected":""}>Moteur</option>
            <option value="cadre" ${meta.profile==="cadre"?"selected":""}>Besoin de cadre</option>
          </select>
          <label class="tog ${meta.priority?'on':''}" style="margin:0"><input type="checkbox" data-meta-idx="${escapeHtml(origIdx)}" data-meta-key="priority" ${meta.priority?"checked":""} ${canEditBehaviour ? "" : "disabled"}> Sensible</label>
          <input type="text" data-meta-idx="${escapeHtml(origIdx)}" data-meta-key="note" value="${escapeHtml(meta.note||"")}" placeholder="Note courte interne" ${canEditBehaviour ? "" : "disabled"}>
        </div>
      </div>
      <div style="${isBehaviourRole(currentUserRole) ? "display:none" : ""}">
        <button type="button" class="btn sm danger" data-delete-student="${escapeHtml(origIdx)}" title="Supprimer cet élève">🗑</button>
      </div>
    </div>`;
  }).join("");
  container.querySelectorAll("[data-delete-student]").forEach(btn => {
    btn.onclick = () => deleteStudent(+btn.dataset.deleteStudent);
  });
  container.querySelectorAll("[data-meta-idx]").forEach(el=>{
    el.onchange=()=>{
      if (!canEditBehaviourLevel(state.level)) return;
      const s=list[+el.dataset.metaIdx];
      const key=el.dataset.metaKey;
      const value=key==="priority" ? el.checked : el.value;
      setMeta(state.level,s,{[key]:value});
      if(el.closest(".tog")) el.closest(".tog").classList.toggle("on", !!value);
      autosave();
      syncBehaviourToServer(state.level);
      if(state.result){state.classes=state.classes||classesFromConfig(state.level);setEffectiveBinding(state.level,state.classes);state.students=hydrate(state.level,state.binding,state.classes);render(false);}
    };
  });
  ["relA","relB","relType","addRelationBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = !canEditRelations;
  });
}

function renderRelationsList(){
  const host=HAS_DOM?document.getElementById("relationList"):null;
  if(!host||!state.level)return;
  const rels=relationsOf(state.level);
  if(!rels.length){host.innerHTML=`<div style="color:var(--ink-soft)">Aucune contrainte relationnelle.</div>`;return;}
  host.innerHTML=rels.map((r,i)=>`<div class="relation-chip">
    <span><b>${escapeHtml(relationStudentLabel(state.level,r.a))}</b> ${r.type==="separate"?"à séparer de":"à regrouper avec"} <b>${escapeHtml(relationStudentLabel(state.level,r.b))}</b></span>
    ${canEditRelationsLevel(state.level) ? `<button class="btn ghost sm" data-del-rel="${escapeHtml(i)}">Suppr.</button>` : ""}
  </div>`).join("");
  host.querySelectorAll("[data-del-rel]").forEach(btn=>btn.onclick=()=>{
    if (!canEditRelationsLevel(state.level)) return;
    relationsOf(state.level).splice(+btn.dataset.delRel,1);
    renderRelationsList(); renderBhavRelationsSummary(state.level); autosave(); syncRelationsToServer(state.level); if(state.result)render(false);
  });
}

async function deleteStudent(idx) {
  if (!state.level || state.readOnly) return;
  const list = state.studentsByLevel[state.level] || [];
  if (!list[idx]) return;
  if (!HAS_DOM || (await uiConfirm(`Supprimer l'élève ${list[idx].nom} ${list[idx].prenom} ?`))) {
    const removedKey=skey(list[idx]);
    list.splice(idx, 1);
    if(state.studentMeta[state.level]) delete state.studentMeta[state.level][removedKey];
    state.relations[state.level]=relationsOf(state.level).filter(r=>r.a!==removedKey&&r.b!==removedKey);
    
    if (state.result) {
      state.result.forEach(c => {
        const k = c.ids.indexOf(idx);
        if (k >= 0) c.ids.splice(k, 1);
        c.ids = c.ids.map(id => id > idx ? id - 1 : id);
      });
      state.classes = classesFromConfig(state.level);
      setEffectiveBinding(state.level, state.classes);
      state.students = hydrate(state.level, state.binding, state.classes);
    }
    
    if (HAS_DOM) {
      renderStudentManagerList();
      updateSrcInfo();
      if (state.result) render(false);
      autosave();
      syncLevelToServer();
      toast(`Élève supprimé.`);
    }
  }
}

/* ---------- Kit Liaison Écoles -> 6e ---------- */
const DEFAULT_LIAISON_SCHOOLS = [
  "École de Gençay",
  "École de Saint-Maurice-la-Clouère",
  "École de Magné",
  "École de Brion",
  "École de Champagné-Saint-Hilaire"
];

function parseLiaisonSchoolsList(raw) {
  const list = String(raw || "").split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  return list.length ? list : [...DEFAULT_LIAISON_SCHOOLS];
}

function buildLiaisonWorkbook(schools = DEFAULT_LIAISON_SCHOOLS, XLSXLib = (typeof XLSX !== "undefined" ? XLSX : null)) {
  if (!XLSXLib) throw new Error("Bibliothèque Excel indisponible.");
  const wb = XLSXLib.utils.book_new();
  const headers = [
    "École d'origine",
    "Nom",
    "Prénom",
    "Né(e) le",
    "INE",
    "Sexe",
    "Niveau scolaire",
    "Projet d'accompagnement",
    "LV2 / Bilangue",
    "CHAM / Options",
    "Comportement",
    "Profil pédagogique",
    "Sensible",
    "À séparer de",
    "À regrouper avec",
    "Observation liaison"
  ];

  const guideRows = [
    ["Kit Liaison CM2 -> 6e — Mode d'emploi pour les écoles du secteur"],
    [`Établissement : ${establishmentLabel(currentEstablishment)}`],
    [""],
    ["1. Remplissez l'onglet correspondant à votre école (1 ligne par élève de CM2 entrant en 6e)."],
    ["2. Valeurs attendues :"],
    ["   - Né(e) le : JJ/MM/AAAA (ex. 14/05/2015)"],
    ["   - Sexe : F ou M"],
    ["   - Niveau scolaire : Bon | Moyen | Faible"],
    ["   - Projet d'accompagnement : PAP, PPRE, PAI, ULIS, AESH (séparés par une virgule si cumul)"],
    ["   - Comportement : Neutre | À surveiller | Perturbateur"],
    ["   - Profil pédagogique : Autonome | Fragile | Moteur | Besoin de cadre"],
    ["   - Sensible : Oui (ou laisser vide)"],
    ["   - À séparer de / À regrouper avec : NOM Prénom d'un camarade (séparer par ; s'il y en a plusieurs)"],
    [""],
    ["3. Enregistrez le fichier et transmettez-le à la direction du collège pour fusion automatique dans le niveau 6e."]
  ];
  const wsGuide = XLSXLib.utils.aoa_to_sheet(guideRows);
  wsGuide["!cols"] = [{ wch: 105 }];
  XLSXLib.utils.book_append_sheet(wb, wsGuide, "Mode d'emploi");

  schools.forEach((school, idx) => {
    const rows = [headers];
    if (idx === 0) {
      rows.push([
        school,
        "EXEMPLE (à effacer)",
        "Camille",
        "14/05/2015",
        "",
        "F",
        "Bon",
        "PAP",
        "",
        "CHAM",
        "Neutre",
        "Autonome",
        "",
        "",
        "",
        "Ligne d'exemple ignorée automatiquement à l'import"
      ]);
    }
    for (let r = 0; r < 30; r++) {
      rows.push([school, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
    }
    const ws = XLSXLib.utils.aoa_to_sheet(rows);
    ws["!cols"] = headers.map(h => ({ wch: Math.max(14, h.length + 3) }));
    const cleanTab = `6e - ${school}`.replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31);
    XLSXLib.utils.book_append_sheet(wb, ws, cleanTab || `6e Ecole ${idx + 1}`);
  });
  return wb;
}

function downloadLiaisonExcelWorkbook() {
  const raw = document.getElementById("liaisonSchoolsInput")?.value || "";
  const schools = parseLiaisonSchoolsList(raw);
  const wb = buildLiaisonWorkbook(schools);
  XLSX.writeFile(wb, `${exportPrefix()}fiche_navette_liaison_ecoles_6e.xlsx`);
  toast("Classeur navette multi-écoles téléchargé.");
}

function buildStandaloneLiaisonHtml(schools = DEFAULT_LIAISON_SCHOOLS) {
  const estTitle = establishmentLabel(currentEstablishment);
  const schoolsJson = JSON.stringify(schools).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Fiche navette Liaison CM2 → 6e — ${escapeHtml(estTitle)}</title>
<style>
  :root { --bg:#f7f5f0; --card:#ffffff; --ink:#1c2430; --soft:#5b6472; --line:#d8d4ca; --accent:#1d4ed8; --bad:#b91c1c; --ok:#15803d; }
  * { box-sizing:border-box; }
  body { margin:0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background:var(--bg); color:var(--ink); padding:20px; }
  .wrap { max-width:1280px; margin:0 auto; }
  header { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:18px 22px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
  h1 { font-size:20px; margin:4px 0; }
  .kicker { font-size:12px; text-transform:uppercase; letter-spacing:.06em; color:var(--accent); font-weight:700; }
  .bar { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px 18px; margin-bottom:14px; display:flex; flex-wrap:wrap; gap:12px; align-items:end; }
  label { display:block; font-size:12px; font-weight:600; color:var(--soft); margin-bottom:4px; }
  input, select { padding:7px 9px; border:1px solid var(--line); border-radius:6px; font-size:13px; color:var(--ink); background:#fff; }
  button { padding:8px 14px; border-radius:7px; border:1px solid var(--line); background:#fff; cursor:pointer; font-weight:600; font-size:13px; }
  button.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  button.danger { color:var(--bad); }
  .table-wrap { background:var(--card); border:1px solid var(--line); border-radius:12px; overflow:auto; }
  table { width:100%; border-collapse:collapse; min-width:1180px; }
  th, td { border-bottom:1px solid var(--line); padding:6px; text-align:left; font-size:12.5px; }
  th { background:#f0ede6; font-weight:700; color:var(--ink); position:sticky; top:0; }
  td input, td select { width:100%; padding:5px 6px; font-size:12.5px; }
  .status { font-size:12.5px; color:var(--ok); font-weight:600; margin-left:auto; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <div class="kicker">${escapeHtml(estTitle)}</div>
      <h1>Fiche navette Liaison CM2 → 6e (formulaire hors-ligne)</h1>
      <div style="font-size:13px;color:var(--soft)">Vos saisies sont mémorisées automatiquement dans ce navigateur. Une fois la liste terminée, cliquez sur « Exporter le retour pour le collège (.json) ».</div>
    </div>
  </header>
  <div class="bar">
    <div>
      <label for="schoolSel">École primaire</label>
      <select id="schoolSel"></select>
    </div>
    <div>
      <label for="customSchool">Ou autre nom d'école</label>
      <input type="text" id="customSchool" placeholder="facultatif">
    </div>
    <button type="button" id="addRowBtn">+ Ajouter un élève</button>
    <button type="button" id="importJsonBtn">Reprendre un fichier (.json)</button>
    <input type="file" id="importJsonInput" accept=".json" hidden>
    <button type="button" class="primary" id="exportJsonBtn">Exporter le retour pour le collège (.json)</button>
    <span class="status" id="statusMsg">Prêt</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th style="width:125px">NOM</th>
          <th style="width:115px">Prénom</th>
          <th style="width:105px">Né(e) le</th>
          <th style="width:105px">INE (facult.)</th>
          <th style="width:66px">Sexe</th>
          <th style="width:95px">Niveau scol.</th>
          <th style="width:120px">Dispositifs</th>
          <th style="width:115px">Options 6e</th>
          <th style="width:110px">Comportement</th>
          <th style="width:115px">Profil</th>
          <th style="width:65px">Sensible</th>
          <th style="width:130px">À séparer de</th>
          <th style="width:130px">À regrouper avec</th>
          <th style="width:150px">Observation</th>
          <th style="width:44px"></th>
        </tr>
      </thead>
      <tbody id="rowsBody"></tbody>
    </table>
  </div>
</div>
<script>
(function(){
  const SCHOOLS = ${schoolsJson};
  const LS_KEY = "liaison_cm2_6e_brouillon_v1";
  const schoolSel = document.getElementById("schoolSel");
  const customSchool = document.getElementById("customSchool");
  const tbody = document.getElementById("rowsBody");
  const statusMsg = document.getElementById("statusMsg");
  SCHOOLS.forEach(s => { const o = document.createElement("option"); o.value = s; o.textContent = s; schoolSel.appendChild(o); });

  let rows = [];
  function activeSchool() { return customSchool.value.trim() || schoolSel.value || "École primaire"; }
  function emptyRow() {
    return { nom:"", prenom:"", dob:"", ine:"", sexe:"F", academic:"moyen", acc:"", options:"", behaviour:"0", profile:"", priority:false, separate:"", together:"", note:"" };
  }
  function saveDraft() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ school: schoolSel.value, customSchool: customSchool.value, rows }));
      statusMsg.textContent = "Brouillon enregistré (" + rows.filter(r => r.nom.trim()).length + " élève(s))";
    } catch (_) {}
  }
  function esc(v) { return String(v || "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
  function render() {
    tbody.innerHTML = rows.map((r, i) => \`<tr data-i="\${i}">
      <td><input data-k="nom" value="\${esc(r.nom)}" placeholder="NOM"></td>
      <td><input data-k="prenom" value="\${esc(r.prenom)}" placeholder="Prénom"></td>
      <td><input data-k="dob" value="\${esc(r.dob)}" placeholder="JJ/MM/AAAA"></td>
      <td><input data-k="ine" value="\${esc(r.ine)}" placeholder="123456789AB"></td>
      <td><select data-k="sexe"><option value="F" \${r.sexe==="F"?"selected":""}>F</option><option value="M" \${r.sexe==="M"?"selected":""}>M</option></select></td>
      <td><select data-k="academic"><option value="" \${!r.academic?"selected":""}>—</option><option value="bon" \${r.academic==="bon"?"selected":""}>Bon</option><option value="moyen" \${r.academic==="moyen"?"selected":""}>Moyen</option><option value="faible" \${r.academic==="faible"?"selected":""}>Faible</option></select></td>
      <td><input data-k="acc" value="\${esc(r.acc)}" placeholder="PAP, ULIS, AESH..."></td>
      <td><input data-k="options" value="\${esc(r.options)}" placeholder="CHAM, Bilangue..."></td>
      <td><select data-k="behaviour"><option value="0" \${r.behaviour==="0"?"selected":""}>Neutre</option><option value="1" \${r.behaviour==="1"?"selected":""}>À surveiller</option><option value="2" \${r.behaviour==="2"?"selected":""}>Perturbateur</option></select></td>
      <td><select data-k="profile"><option value="" \${!r.profile?"selected":""}>—</option><option value="autonome" \${r.profile==="autonome"?"selected":""}>Autonome</option><option value="fragile" \${r.profile==="fragile"?"selected":""}>Fragile</option><option value="moteur" \${r.profile==="moteur"?"selected":""}>Moteur</option><option value="cadre" \${r.profile==="cadre"?"selected":""}>Besoin de cadre</option></select></td>
      <td style="text-align:center"><input type="checkbox" data-k="priority" \${r.priority?"checked":""} style="width:auto"></td>
      <td><input data-k="separate" value="\${esc(r.separate)}" placeholder="NOM Prénom"></td>
      <td><input data-k="together" value="\${esc(r.together)}" placeholder="NOM Prénom"></td>
      <td><input data-k="note" value="\${esc(r.note)}" placeholder="Remarque..."></td>
      <td><button type="button" class="danger" data-del="\${i}" title="Supprimer">✕</button></td>
    </tr>\`).join("");
  }
  tbody.addEventListener("input", e => {
    const tr = e.target.closest("tr[data-i]");
    if (!tr) return;
    const r = rows[+tr.dataset.i];
    const k = e.target.dataset.k;
    if (!r || !k) return;
    r[k] = e.target.type === "checkbox" ? e.target.checked : (k === "nom" ? e.target.value.toUpperCase() : e.target.value);
    saveDraft();
  });
  tbody.addEventListener("click", e => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    rows.splice(+btn.dataset.del, 1);
    if (!rows.length) rows.push(emptyRow());
    render();
    saveDraft();
  });
  schoolSel.onchange = saveDraft;
  customSchool.oninput = saveDraft;
  document.getElementById("addRowBtn").onclick = () => { rows.push(emptyRow()); render(); saveDraft(); };
  document.getElementById("exportJsonBtn").onclick = () => {
    const clean = rows.filter(r => r.nom && r.nom.trim());
    if (!clean.length) { alert("Saisissez au moins un élève avant d'exporter."); return; }
    const school = activeSchool();
    const payload = { _type: "liaison-ecole-6e", version: 1, school, exportedAt: new Date().toISOString(), students: clean };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "retour_liaison_6e_" + school.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "_") + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  document.getElementById("importJsonBtn").onclick = () => document.getElementById("importJsonInput").click();
  document.getElementById("importJsonInput").onchange = e => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data && Array.isArray(data.students)) {
          if (data.school) {
            if (SCHOOLS.includes(data.school)) { schoolSel.value = data.school; customSchool.value = ""; }
            else customSchool.value = data.school;
          }
          rows = data.students.map(s => Object.assign(emptyRow(), s));
          if (!rows.length) rows.push(emptyRow());
          render(); saveDraft();
        }
      } catch (_) { alert("Fichier JSON illisible."); }
    };
    reader.readAsText(f);
  };

  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || "null");
    if (saved && Array.isArray(saved.rows) && saved.rows.length) {
      if (saved.school && SCHOOLS.includes(saved.school)) schoolSel.value = saved.school;
      if (saved.customSchool) customSchool.value = saved.customSchool;
      rows = saved.rows;
    }
  } catch (_) {}
  if (!rows.length) { for (let i = 0; i < 8; i++) rows.push(emptyRow()); }
  render();
})();
</script>
</body>
</html>`;
}

function downloadLiaisonHtmlForm() {
  const raw = document.getElementById("liaisonSchoolsInput")?.value || "";
  const schools = parseLiaisonSchoolsList(raw);
  const html = buildStandaloneLiaisonHtml(schools);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${exportPrefix()}Formulaire_liaison_CM2_6e_hors_ligne.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Formulaire web hors-ligne téléchargé.");
}

function mergeLiaisonPayloads(items = []) {
  const targetLevel = "6e";
  const currentList = (state.studentsByLevel[targetLevel] || []).map(s => ({ ...s }));
  const bhavBucket = state.behaviour[targetLevel] = state.behaviour[targetLevel] || {};
  const metaBucket = state.studentMeta[targetLevel] = state.studentMeta[targetLevel] || {};
  const pendingRelations = [];
  const schools = new Set();
  let added = 0, updated = 0, filesProcessed = 0;

  items.forEach(item => {
    if (!item) return;
    if (item.kind === "json" && item.data && item.data._type === "liaison-ecole-6e" && Array.isArray(item.data.students)) {
      filesProcessed++;
      const school = String(item.data.school || item.name || "École primaire").trim();
      if (school) schools.add(school);
      item.data.students.forEach(raw => {
        const nom = String(raw.nom || "").trim().toUpperCase();
        if (!nom || norm(nom).startsWith("EXEMPLE")) return;
        const optRaw = String(raw.options || "").trim();
        const optUpper = norm(optRaw);
        const student = {
          nom,
          prenom: String(raw.prenom || "").trim(),
          dob: formatBirthDate(raw.dob),
          ine: normalizeIne(raw.ine),
          sexe: norm(raw.sexe).startsWith("M") || norm(raw.sexe).startsWith("G") ? "M" : "F",
          origine: String(raw.origine || school).trim(),
          acc: String(raw.acc || "").trim(),
          lv2: optUpper.includes("ALLEMAND") ? "ALLEMAND" : (optUpper.includes("ESPAGNOL") ? "ESPAGNOL" : (optUpper.includes("BILANGUE") ? "BILANGUE" : "")),
          latin: optUpper.includes("LATIN") ? "LATIN" : "",
          cham: optUpper.includes("CHAM") ? "CHAM" : "",
          chorale: optUpper.includes("CHORALE") || optUpper.includes("CHANT") ? "CHANT CHORAL COLLECT" : "",
          options: optRaw
        };
        const idx = findMatchingStudentIndex(currentList, student);
        let refStudent = student;
        if (idx >= 0) {
          const prev = currentList[idx];
          refStudent = {
            ...prev,
            ...student,
            dob: student.dob || prev.dob || "",
            ine: student.ine || prev.ine || "",
            origine: student.origine || prev.origine || "",
            acc: student.acc || prev.acc || ""
          };
          currentList[idx] = refStudent;
          updated++;
        } else {
          currentList.push(refStudent);
          added++;
        }
        const key = skey(refStudent);
        const bVal = parseImportedBehaviour(raw.behaviour);
        if (bVal) bhavBucket[key] = bVal;
        const academic = parseImportedAcademic(raw.academic);
        const profile = parseImportedProfile(raw.profile) || (["autonome","fragile","moteur","cadre"].includes(raw.profile) ? raw.profile : "");
        const priority = typeof raw.priority === "boolean" ? raw.priority : parseImportedBool(raw.priority);
        const note = String(raw.note || "").trim();
        metaBucket[key] = Object.assign({ priority: false, note: "", profile: "", academic: "" }, metaBucket[key] || {}, {
          ...(academic ? { academic } : {}),
          ...(profile ? { profile } : {}),
          ...(priority ? { priority: true } : {}),
          ...(note ? { note } : {})
        });
        if (raw.separate) pendingRelations.push({ student: refStudent, type: "separate", rawTargets: raw.separate });
        if (raw.together) pendingRelations.push({ student: refStudent, type: "together", rawTargets: raw.together });
      });
    } else if (item.kind === "workbook" && item.wb) {
      filesProcessed++;
      const { imported } = readStudentsWorkbook(item.wb, { forceLevel: targetLevel, defaultOriginFromSheet: true });
      const incoming = imported.studentsByLevel[targetLevel] || [];
      incoming.forEach(student => {
        if (student.origine) schools.add(student.origine);
        const origKey = skey(student);
        const idx = findMatchingStudentIndex(currentList, student);
        let refStudent = student;
        if (idx >= 0) {
          const prev = currentList[idx];
          refStudent = {
            ...prev,
            ...student,
            dob: student.dob || prev.dob || "",
            ine: student.ine || prev.ine || "",
            origine: student.origine || prev.origine || "",
            acc: student.acc || prev.acc || ""
          };
          currentList[idx] = refStudent;
          updated++;
        } else {
          currentList.push(refStudent);
          added++;
        }
        const finalKey = skey(refStudent);
        if (imported.behaviour?.[targetLevel]?.[origKey]) {
          bhavBucket[finalKey] = imported.behaviour[targetLevel][origKey];
        }
        const incMeta = imported.studentMeta?.[targetLevel]?.[origKey];
        if (incMeta) {
          metaBucket[finalKey] = Object.assign({ priority: false, note: "", profile: "", academic: "" }, metaBucket[finalKey] || {},
            Object.fromEntries(Object.entries(incMeta).filter(([, v]) => v !== "" && v != null && v !== false))
          );
          if (incMeta.priority) metaBucket[finalKey].priority = true;
        }
      });
      // Re-extraire les colonnes relationnelles brutes sur l'ensemble consolidé (permet les relations inter-écoles)
      item.wb.SheetNames.forEach(sh => {
        if (["MODE D'EMPLOI","MODE D EMPLOI","A LIRE","LEGENDE","NOTICE"].some(x => norm(sh).includes(x))) return;
        const XLSXLib = item.XLSXLib || (typeof XLSX !== "undefined" ? XLSX : null);
        if (!XLSXLib) return;
        const rows = XLSXLib.utils.sheet_to_json(item.wb.Sheets[sh], { defval: "" });
        rows.forEach(r => {
          const nom = col(r, "Nom");
          if (!nom || norm(nom) === "NOM" || norm(nom).startsWith("EXEMPLE")) return;
          const prenom = col(r, "Prénom", "Prenom");
          const dob = formatBirthDate(rawCol(r, "Né(e) le", "Ne(e) le", "Date de naissance", "Naissance"));
          const ine = normalizeIne(col(r, "INE", "Identifiant national", "SIECLE"));
          const origine = col(r, "École d'origine", "Ecole d'origine", "École", "Ecole", "Classe", "Origine");
          const idx = findMatchingStudentIndex(currentList, { nom, prenom, dob, ine, origine });
          if (idx < 0) return;
          const refStudent = currentList[idx];
          const sepRaw = col(r, "À séparer", "A separer", "Séparer de", "Separer de");
          const togRaw = col(r, "À regrouper", "A regrouper", "Regrouper avec");
          if (sepRaw) pendingRelations.push({ student: refStudent, type: "separate", rawTargets: sepRaw });
          if (togRaw) pendingRelations.push({ student: refStudent, type: "together", rawTargets: togRaw });
        });
      });
    }
  });

  state.studentsByLevel[targetLevel] = currentList;
  if (!state.config[targetLevel]) state.config[targetLevel] = defaultConfig(targetLevel);
  delete state.resultByLevel[targetLevel];
  if (state.level === targetLevel) state.result = null;

  const beforeRelCount = relationsOf(targetLevel).length;
  const resolved = resolveInlineRelationPairs(currentList, pendingRelations, relationsOf(targetLevel));
  state.relations[targetLevel] = resolved.relations;
  const relationsCreated = Math.max(0, resolved.relations.length - beforeRelCount);

  return {
    level: targetLevel,
    filesProcessed,
    total6e: currentList.length,
    added,
    updated,
    relationsCreated,
    unresolvedRelations: resolved.unresolved,
    schools: [...schools]
  };
}

async function handleLiaisonFilesSelected(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  const payloads = [];
  for (const file of files) {
    const lower = file.name.toLowerCase();
    if (lower.endsWith(".json")) {
      const text = await file.text();
      const data = JSON.parse(text);
      payloads.push({ kind: "json", data, name: file.name });
    } else {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(new Uint8Array(buf), { type: "array", cellDates: true });
      payloads.push({ kind: "workbook", wb, name: file.name });
    }
  }
  const rep = mergeLiaisonPayloads(payloads);
  const host = document.getElementById("liaisonMergeReport");
  if (host) {
    host.classList.add("show");
    host.innerHTML = `<h3>Fusion Liaison Écoles → 6e effectuée</h3>
      <div class="import-report-grid">
        <div class="import-chip"><b>${escapeHtml(rep.filesProcessed)}</b>fichier(s) école(s)</div>
        <div class="import-chip"><b>${escapeHtml(rep.added)}</b>élève(s) ajouté(s)</div>
        <div class="import-chip"><b>${escapeHtml(rep.updated)}</b>doublon(s) consolidé(s)</div>
        <div class="import-chip"><b>${escapeHtml(rep.total6e)}</b>futurs 6e au total</div>
        <div class="import-chip"><b>${escapeHtml(rep.relationsCreated)}</b>contrainte(s) relationnelle(s)</div>
      </div>
      <div class="import-issues">
        ${rep.schools.length ? `<div class="import-issue">Écoles fusionnées : ${escapeHtml(rep.schools.join(", "))}</div>` : ""}
        ${rep.unresolvedRelations.length ? `<div class="import-issue warn">Noms non résolus dans les contraintes : ${escapeHtml(rep.unresolvedRelations.slice(0, 10).join(" ; "))}</div>` : `<div class="import-issue">Toutes les contraintes relationnelles ont été associées.</div>`}
      </div>`;
  }
  const dropSt = document.getElementById("dropStudents");
  if (dropSt) {
    dropSt.classList.add("loaded");
    dropSt.querySelector(".fn").textContent = `Liaison 6e (${rep.total6e} élèves)`;
  }
  state.level = "6e";
  openConfig();
  autosave();
  syncAllLevelsToServer();
  toast(`Liaison 6e : ${rep.added} ajouté(s), ${rep.updated} consolidé(s).`);
}

function exportCsv() {
  const lvl = state.level;
  if (!lvl) return;
  const res = state.resultByLevel[lvl] || (lvl === state.level ? { classes: state.result || [] } : null);
  const slist = state.studentsByLevel[lvl] || [];
  if (!res || !res.classes || !res.classes.length) {
    toast("Aucune répartition générée à exporter");
    return;
  }

  let csvContent = "\ufeffClasse;Nom;Prenom;DateNaissance;INE;Sexe;Origine;Accompagnement;LV2;Latin;CHAM;Chorale;Options\n";
  res.classes.forEach(c => {
    c.ids.map(id => slist[id]).filter(Boolean).sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).forEach(s => {
      const line = [
        c.nom, s.nom, s.prenom, s.dob || "", s.ine || "", s.sexe, s.origine, s.acc || "", s.lv2, s.latin, s.cham, s.chorale, s.options
      ].map(val => `"${String(safeSpreadsheetValue(val || '')).replace(/"/g, '""')}"`).join(";");
      csvContent += line + "\n";
    });
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Affectation_${lvl}_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function buildPronoteXml(lvl = state.level) {
  if (!lvl) return "";
  const res = state.resultByLevel[lvl] || (lvl === state.level ? { classes: state.result || [] } : null);
  const slist = state.studentsByLevel[lvl] || [];
  if (!res || !res.classes || !res.classes.length) return "";

  function escapeXml(unsafe) {
    return String(unsafe || '').replace(/[<>&'"]/g, c => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
        default: return c;
      }
    });
  }

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<IMPORT_PRONOTE>\n  <ELEVES>\n';
  res.classes.forEach(c => {
    c.ids.map(id => slist[id]).filter(Boolean).sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).forEach(s => {
      xml += '    <ELEVE>\n';
      xml += `      <NOM>${escapeXml(s.nom)}</NOM>\n`;
      xml += `      <PRENOM>${escapeXml(s.prenom)}</PRENOM>\n`;
      if (s.dob) xml += `      <DATE_NAISS>${escapeXml(s.dob)}</DATE_NAISS>\n`;
      if (s.ine) xml += `      <INE>${escapeXml(s.ine)}</INE>\n`;
      xml += `      <SEXE>${escapeXml(s.sexe)}</SEXE>\n`;
      xml += `      <CLASSE>${escapeXml(c.nom)}</CLASSE>\n`;
      xml += `      <ORIGINE>${escapeXml(s.origine)}</ORIGINE>\n`;
      if (s.acc) xml += `      <ACCOMPAGNEMENT>${escapeXml(s.acc)}</ACCOMPAGNEMENT>\n`;
      if (s.lv2) xml += `      <LV2>${escapeXml(s.lv2)}</LV2>\n`;
      if (s.latin) xml += `      <LATIN>${escapeXml(s.latin)}</LATIN>\n`;
      if (s.cham) xml += `      <CHAM>${escapeXml(s.cham)}</CHAM>\n`;
      if (s.chorale) xml += `      <CHORALE>${escapeXml(s.chorale)}</CHORALE>\n`;
      if (s.options) xml += `      <OPTIONS>${escapeXml(s.options)}</OPTIONS>\n`;
      xml += '    </ELEVE>\n';
    });
  });
  xml += '  </ELEVES>\n</IMPORT_PRONOTE>\n';
  return xml;
}

function exportXml() {
  const xml = buildPronoteXml(state.level);
  if (!xml) {
    toast("Aucune répartition générée à exporter");
    return;
  }
  const blob = new Blob([xml], { type: 'application/xml;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Affectation_${state.level}_${new Date().toISOString().slice(0,10)}.xml`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function togglePasswordVisibility(id, btn) {
  if (!HAS_DOM) return;
  const input = document.getElementById(id);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "🙈";
  } else {
    input.type = "password";
    btn.textContent = "👁️";
  }
}

function showPortalError(msg) {
  if (!HAS_DOM) return;
  const errDiv = document.getElementById("portalError");
  if (msg) {
    errDiv.textContent = msg;
    errDiv.classList.remove("hidden");
  } else {
    errDiv.classList.add("hidden");
  }
}

function setPortalLoadingState(loading) {
  if (!HAS_DOM) return;
  if (loading) {
    document.getElementById("portalForm").classList.add("hidden");
    document.getElementById("portalLoading").classList.remove("hidden");
  } else {
    document.getElementById("portalForm").classList.remove("hidden");
    document.getElementById("portalLoading").classList.add("hidden");
  }
}

function generateShareLinks() {
  if (!HAS_DOM || !currentSessionCode) return;
  const base = window.location.origin + window.location.pathname;
  const container = document.getElementById("shareLinksList");
  const url = `${base}?session=${encodeURIComponent(currentSessionCode)}`;
  container.innerHTML = `
    <div style="background:var(--bg-soft);border:1px solid var(--line);border-radius:6px;padding:10px 12px;margin-bottom:4px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="font-weight:600;font-size:12.5px;">Lien commun (sans mot de passe)</span>
        <input type="text" readonly data-select-share-url value="${escapeHtml(url)}" style="flex:1;font-size:11px;border:none;background:transparent;outline:none;color:var(--ink-soft);">
        <button type="button" class="btn ghost" data-copy-share-url="${escapeHtml(url)}" style="font-size:11px;padding:4px 8px;white-space:nowrap;">📋 Copier</button>
      </div>
      <p style="font-size:11.5px;color:var(--ink-soft);margin:0;">Le mot de passe n'est jamais inclus dans le lien et n'est pas réaffiché après enregistrement.</p>
    </div>`;
  const inp = container.querySelector("[data-select-share-url]");
  if (inp) inp.onclick = () => inp.select();
  const copyBtn = container.querySelector("[data-copy-share-url]");
  if (copyBtn) copyBtn.onclick = () => navigator.clipboard.writeText(url).then(() => toast("Lien copié !"), () => toast("Copie impossible."));
}

if (HAS_DOM) {
  document.querySelectorAll("[data-toggle-pw]").forEach(btn => {
    btn.addEventListener("click", () => togglePasswordVisibility(btn.dataset.togglePw, btn));
  });
  const regenShareBtn = document.getElementById("regenShareLinksBtn");
  if (regenShareBtn) regenShareBtn.onclick = generateShareLinks;

  document.getElementById("vSave").onclick=()=>{
    if(!Object.keys(state.studentsByLevel).length){toast("Importez d'abord des élèves");return;}
    const name=document.getElementById("vName").value.trim()||`Version du ${new Date().toLocaleDateString('fr-FR')}`;
    const arr=loadVersions(); const snap=snapshot(name); snap.id=Date.now()+"";
    arr.unshift(snap); saveVersions(arr);
    document.getElementById("vName").value="";
    renderVersions(); toast(LS?"Version enregistrée dans le navigateur":"Navigateur indisponible — utilisez l'export .json");
    if(!LS)downloadJSON(snap);
  };
  document.getElementById("vSaveServer").onclick=saveVersionToServer;
  document.getElementById("vExport").onclick=()=>{
    if(!Object.keys(state.studentsByLevel).length){toast("Rien à exporter");return;}
    const name=document.getElementById("vName").value.trim()||state.level||"classes";
    downloadJSON(snapshot(name));
  };
  document.getElementById("vImportBtn").onclick=()=>document.getElementById("vImport").click();
  document.getElementById("vImport").onchange=e=>{
    const f=e.target.files[0]; if(!f)return;
    const r=new FileReader(); r.onload=ev=>{try{restore(JSON.parse(ev.target.result));}catch(err){toast("Fichier .json illisible");}}; r.readAsText(f);
    e.target.value="";
  };
  document.getElementById("compareBtn").onclick = renderVersionComparison;

  openStudsBtn.onclick = () => {
    if (!state.level) return;
    document.getElementById("studentModalLevelTitle").textContent = state.level.replace('e', 'ème');
    updateStudentModalPermissions();
    renderStudentManagerList();
    studOverlay.classList.add("active");
  };
  document.getElementById("closeStudentsModalBtn").onclick = closeStudentModal;
  document.getElementById("closeStudentsModalBtn2").onclick = closeStudentModal;

  document.getElementById("addRelationBtn").onclick=()=>{
    if(!state.level||!canEditRelationsLevel(state.level))return;
    const list=state.studentsByLevel[state.level]||[];
    const a=list[+document.getElementById("relA").value];
    const b=list[+document.getElementById("relB").value];
    const type=document.getElementById("relType").value;
    if(!a||!b||a===b){uiAlert("Choisissez deux élèves différents.");return;}
    const rels=relationsOf(state.level);
    const ka=skey(a), kb=skey(b);
    if(rels.some(r=>((r.a===ka&&r.b===kb)||(r.a===kb&&r.b===ka))&&r.type===type)){toast("Contrainte déjà présente.");return;}
    rels.push(type==="separate"?{a:ka,b:kb,type,since:currentSchoolYear()}:{a:ka,b:kb,type});
    renderRelationsList(); renderBhavRelationsSummary(state.level); autosave(); syncRelationsToServer(state.level); if(state.result)render(false);
  };

  document.getElementById("exportMesententesBtn").onclick = exportMesententesRegister;
  document.getElementById("importMesententesBtn").onclick = () => {
    if (!Object.keys(state.studentsByLevel).length) { uiAlert("Importez d'abord la liste des élèves de cette année, puis reprenez le registre."); return; }
    document.getElementById("importMesententesInput").click();
  };
  document.getElementById("importMesententesInput").onchange = (ev) => {
    const file = ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
        const sheet = wb.Sheets["Mésententes"] || wb.Sheets[wb.SheetNames[0]];
        importMesententesRegister(XLSX.utils.sheet_to_json(sheet, { defval: "" }));
      } catch (err) {
        uiAlert("Fichier illisible : utilisez un registre exporté par l'outil.");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  document.getElementById("bhavRelationsBtn").onclick=()=>{
    const lvl = document.getElementById("bhavLevel").value || state.level;
    if (!lvl || !(state.studentsByLevel[lvl] || []).length) {
      toast("Aucun élève disponible pour ce niveau.");
      return;
    }
    state.level = lvl;
    if (state.resultByLevel[lvl]) loadLevel(lvl);
    document.getElementById("studentModalLevelTitle").textContent = lvl.replace('e', 'ème');
    updateStudentModalPermissions();
    renderStudentManagerList();
    studOverlay.classList.add("active");
  };

  document.getElementById("addStudentSubmitBtn").onclick = () => {
    if (!state.level || state.readOnly) return;
    
    const nomInput = document.getElementById("addSName");
    const prenomInput = document.getElementById("addSPrenom");
    const sexeSelect = document.getElementById("addSSexe");
    const origineInput = document.getElementById("addSOrigine");
    const dobInput = document.getElementById("addSDob");
    const ineInput = document.getElementById("addSIne");
    const accInput = document.getElementById("addSAcc");
    const optionsInput = document.getElementById("addSOptions");
    
    const nom = nomInput.value.trim().toUpperCase();
    const prenom = prenomInput.value.trim();
    
    if (!nom || !prenom) {
      uiAlert("Veuillez saisir le nom et le prénom de l'élève.");
      return;
    }
    
    const optionsVal = optionsInput.value.trim();
    const optionsUpper = norm(optionsVal);
    
    const newStudent = {
      nom, prenom,
      dob: formatBirthDate(dobInput ? dobInput.value : ""),
      ine: normalizeIne(ineInput ? ineInput.value : ""),
      sexe: sexeSelect.value, origine: origineInput.value.trim().toUpperCase(),
      acc: accInput.value.trim(),
      lv2: optionsUpper.includes("ESPAGNOL") ? "ESPAGNOL" : (optionsUpper.includes("ALLEMAND") ? "ALLEMAND" : ""),
      latin: optionsUpper.includes("LATIN") ? "LATIN" : "",
      cham: optionsUpper.includes("CHAM") ? "CHAM" : "",
      chorale: optionsUpper.includes("CHORALE") || optionsUpper.includes("CHANT") ? "CHORALE" : "",
      options: optionsVal
    };
    
    if (!state.studentsByLevel[state.level]) {
      state.studentsByLevel[state.level] = [];
    }
    
    state.studentsByLevel[state.level].push(newStudent);
    setMeta(state.level,newStudent,{priority:false,profile:"",note:""});
    
    if (state.result && state.result.length > 0) {
      const newIdx = state.studentsByLevel[state.level].length - 1;
      state.result[0].ids.push(newIdx);
      state.classes = classesFromConfig(state.level);
      setEffectiveBinding(state.level, state.classes);
      state.students = hydrate(state.level, state.binding, state.classes);
    }
    
    nomInput.value = ""; prenomInput.value = ""; origineInput.value = ""; accInput.value = ""; optionsInput.value = "";
    if (dobInput) dobInput.value = "";
    if (ineInput) ineInput.value = "";
    
    renderStudentManagerList();
    updateSrcInfo();
    if (state.result) render(false);
    autosave();
    syncLevelToServer();
    toast(`Élève ${nom} ${prenom} ajouté !`);
  };

  /* ---------- Gestion de la modale Kit Liaison Écoles -> 6e ---------- */
  const liaisonOverlay = document.getElementById("liaisonModalOverlay");
  const openLiaisonBtn = document.getElementById("openLiaisonModalBtn");
  const closeLiaisonModal = () => liaisonOverlay?.classList.remove("active");
  if (openLiaisonBtn && liaisonOverlay) {
    openLiaisonBtn.onclick = () => liaisonOverlay.classList.add("active");
    document.getElementById("closeLiaisonModalBtn").onclick = closeLiaisonModal;
    document.getElementById("closeLiaisonModalBtn2").onclick = closeLiaisonModal;
    document.getElementById("downloadLiaisonExcelBtn").onclick = downloadLiaisonExcelWorkbook;
    document.getElementById("downloadLiaisonHtmlBtn").onclick = downloadLiaisonHtmlForm;
    const lDrop = document.getElementById("liaisonDropzone");
    const lInput = document.getElementById("liaisonFilesInput");
    lDrop.onclick = () => lInput.click();
    ["dragover", "dragenter"].forEach(evName => lDrop.addEventListener(evName, ev => { ev.preventDefault(); lDrop.classList.add("over"); }));
    ["dragleave", "drop"].forEach(evName => lDrop.addEventListener(evName, ev => { ev.preventDefault(); lDrop.classList.remove("over"); }));
    lDrop.addEventListener("drop", ev => {
      if (ev.dataTransfer.files?.length) {
        handleLiaisonFilesSelected(ev.dataTransfer.files).catch(err => uiAlert("Erreur d'import liaison : " + err.message));
      }
    });
    lInput.onchange = () => {
      if (lInput.files?.length) {
        handleLiaisonFilesSelected(lInput.files).catch(err => uiAlert("Erreur d'import liaison : " + err.message));
        lInput.value = "";
      }
    };
  }

  /* ---------- Gestion de la modale de synchro collaboratives ---------- */
  const syncOverlay = document.getElementById("syncModalOverlay");
  document.getElementById("openSyncBtn").onclick = () => {
    if (LS) {
      if (LS.getItem("__cc_sync_user")) document.getElementById("syncUsername").value = LS.getItem("__cc_sync_user");
      if (LS.getItem("__cc_sync_session")) document.getElementById("syncSessionCode").value = LS.getItem("__cc_sync_session");
      if (LS.getItem("__cc_sync_url")) document.getElementById("syncServerUrl").value = LS.getItem("__cc_sync_url");
    }
    if (!document.getElementById("syncServerUrl").value) {
      document.getElementById("syncServerUrl").value = window.location.origin;
    }
    syncOverlay.classList.add("active");
  };

  function closeSyncModal() {
    syncOverlay.classList.remove("active");
  }
  document.getElementById("closeSyncModalBtn").onclick = closeSyncModal;
  document.getElementById("cancelSyncBtn").onclick = closeSyncModal;

  document.getElementById("connectSyncBtn").onclick = () => {
    const url = document.getElementById("syncServerUrl").value.trim();
    const code = document.getElementById("syncSessionCode").value.trim();
    const pass = document.getElementById("syncPassword").value.trim();
    const user = document.getElementById("syncUsername").value.trim();
    
    if (!code || !user || !pass) {
      uiAlert("Veuillez remplir le code de session, le code d'accès et votre nom.");
      return;
    }
    connectCollaborativeServer(url, code, pass, user);
  };

  document.getElementById("leaveSyncBtn").onclick = () => {
    if (ws) ws.close();
  };

  document.getElementById("savePasswordsBtn").onclick = () => {
    if (!ws || ws.readyState !== 1) return;
    const passwords = {
      guru: document.getElementById("pwGuru").value.trim(),
      reader: document.getElementById("pwReader").value.trim(),
      'vie-scolaire': document.getElementById("pwVieScolaire").value.trim(),
      '6e': document.getElementById("pw6e").value.trim(),
      '5e': document.getElementById("pw5e").value.trim(),
      '4e': document.getElementById("pw4e").value.trim(),
      '3e': document.getElementById("pw3e").value.trim()
    };
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/passwords`, {
      method: "PUT",
      body: { passwords }
    }).then(payload => {
      securityFlags = payload.security || { defaultPasswordsActive: false };
      currentPasswords = null;
      ["pwGuru","pwReader","pwVieScolaire","pw6e","pw5e","pw4e","pw3e"].forEach(id => document.getElementById(id).value = "");
      renderGuruDashboard();
      toast("Codes d'accès mis à jour sur le serveur.");
    }).catch(err => uiAlert(err.message || "Mise à jour impossible."));
  };

  document.getElementById("guru2faToggleBtn").onclick = () => {
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/2fa/setup`, {
      method: "POST"
    }).then(res => {
      document.getElementById("guru2faSecret").textContent = res.secret;
      const qr = qrcode(0, "M");
      qr.addData(res.otpauthUrl);
      qr.make();
      document.getElementById("guru2faQr").src = qr.createDataURL(4, 2);
      document.getElementById("guru2faQr").alt = "QR code à scanner avec l'application d'authentification";
      document.getElementById("guru2faSetupArea").classList.remove("hidden");
    }).catch(err => {
      toast("Erreur d'initialisation 2FA : " + err.message);
    });
  };

  document.getElementById("guru2faValidateBtn").onclick = () => {
    const secret = document.getElementById("guru2faSecret").textContent;
    const code = document.getElementById("guru2faValidationCode").value.trim();
    if (!code) {
      uiAlert("Veuillez saisir le code OTP.");
      return;
    }
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/2fa/enable`, {
      method: "POST",
      body: { secret, code }
    }).then(res => {
      toast("Double authentification activee avec succes !");
      document.getElementById("guru2faValidationCode").value = "";
      securityFlags = res.security || securityFlags;
      processSessionPayload({ security: securityFlags });
    }).catch(err => {
      uiAlert("Code incorrect ou erreur d'activation : " + err.message);
    });
  };

  document.getElementById("guru2faDisableBtn").onclick = () => {
    const code = document.getElementById("guru2faDisableCode").value.trim();
    if (!code) {
      uiAlert("Saisissez le code OTP actuel pour desactiver la 2FA.");
      return;
    }
    apiFetch(`/api/session/${encodeURIComponent(currentSessionCode)}/2fa/disable`, {
      method: "POST",
      body: { code }
    }).then(res => {
      toast("Double authentification desactivee.");
      document.getElementById("guru2faDisableCode").value = "";
      securityFlags = res.security || securityFlags;
      processSessionPayload({ security: securityFlags });
    }).catch(err => {
      uiAlert("Code incorrect ou erreur : " + err.message);
    });
  };

  document.getElementById("refreshAuditBtn").onclick = refreshAuditLog;
  document.getElementById("idleReconnectBtn").onclick = unlockToPortal;
  document.getElementById("globalStudentSearch").oninput = () => render(false);

  document.getElementById("closeGlobalStudentsEditorBtn").onclick = () => closeGlobalStudentsEditor();
  document.getElementById("closeGlobalStudentsEditorBtn2").onclick = () => closeGlobalStudentsEditor();

  /* ---------- events ---------- */
  bindDrop("dropStudents","students");
  bindDrop("dropStructure","structure");
  document.getElementById("demoBtn").onclick=loadDemo;
  document.getElementById("templateStudentsBtn").onclick=downloadStudentsTemplate;
  document.getElementById("templateStructureBtn").onclick=downloadStructureTemplate;
  document.getElementById("addCustomOptionBtn").onclick=addCustomOption;
  document.getElementById("customOptionInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addCustomOption();}});
  document.getElementById("genBtn").onclick=()=>{state.seed=1;compute();};
  document.getElementById("rerunBtn").onclick=()=>{state.seed=(state.seed*1103515245+12345)>>>0||1;compute();};
  document.getElementById("rebalanceUnlockedBtn").onclick=()=>{
    if(state.readOnly)return;
    state.seed=(state.seed*1664525+1013904223)>>>0||1;
    compute();
    toast("Rééquilibrage des éléments non verrouillés lancé.");
  };
  document.getElementById("suggestBtn").onclick=()=>renderSuggestions();
  document.getElementById("simulationBtn").onclick=()=>setSimulationMode(!simulationMode);
  document.getElementById("applySimulationBtn").onclick=()=>{
    simulationMode=false; simulationBackup=null; setSimulationMode(false);
    autosave(); syncLevelToServer(); toast("Simulation appliquée et sauvegardée.");
  };
  document.getElementById("cancelSimulationBtn").onclick=()=>{
    restoreCoreState(simulationBackup);
    simulationMode=false; simulationBackup=null; setSimulationMode(false);
    toast("Simulation annulée.");
  };

  document.getElementById("unlockBtn").onclick=()=>{
    if (state.readOnly) return;
    historyStack.pushState("Déverrouillage global");
    if(state.locks[state.level])state.locks[state.level]={};
    if(state.classLocks[state.level])state.classLocks[state.level]=[];
    render(false);
    syncLevelToServer();
    toast("Tout déverrouillé");
  };

  document.getElementById("resetBtn").onclick=async ()=>{
    if(!state.result || state.readOnly)return;
    if(!(await uiConfirm(`Effacer la répartition pour ${state.level.replace('e','ème')} ?`)))return;
    
    historyStack.pushState("Remise à zéro");
    delete state.resultByLevel[state.level]; state.result=null; state.seed=1;
    document.getElementById("results").classList.add("hidden");
    autosave();
    syncLevelToServer();
    toast("Répartition effacée");
  };

  document.getElementById("exportBtn").onclick=exportXlsx;
  document.getElementById("exportCsvBtn").onclick=exportCsv;
  document.getElementById("exportXmlBtn").onclick=exportXml;
  document.getElementById("printBtn").onclick=()=>window.print();
  refreshSliderVals();

  // Liaisons d'événements du portail
  document.getElementById("portalCreateBtn").onclick = createSessionFromPortal;
  document.getElementById("saveEstablishmentBtn").onclick = saveEstablishmentSettings;
  document.getElementById("purgeSessionBtn").onclick = purgeCurrentSession;
  document.querySelectorAll("#estLevels input").forEach(cb => cb.addEventListener("change", () => cb.closest(".tog").classList.toggle("on", cb.checked)));
  document.getElementById("accessCodesOkBtn").onclick = () => {
    if (accessCodesMode === "change") submitAccessCodesChange();
    else closeAccessCodes();
  };
  document.getElementById("accessCodesCopyBtn").onclick = () => {
    if (!accessCodesShown) return;
    navigator.clipboard.writeText(accessCodesText(accessCodesShown)).then(() => toast("Codes copiés."), () => toast("Copie impossible : notez les codes."));
  };
  document.getElementById("accessCodesDownloadBtn").onclick = () => {
    if (!accessCodesShown) return;
    const blob = new Blob([accessCodesText(accessCodesShown) + "\n"], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `codes_${currentSessionCode}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  document.getElementById("portalConnectBtn").onclick = () => {
    showPortalError(null);
    
    const user = document.getElementById("portalUsername").value.trim();
    const session = document.getElementById("portalSessionCode").value.trim();
    const pass = document.getElementById("portalPassword").value.trim();
    
    if (!user || !session || !pass) {
      showPortalError("Veuillez remplir votre nom, le code de session et le code d'accès.");
      return;
    }
    
    setPortalLoadingState(true);
    
    const url = (LS && LS.getItem("__cc_sync_url")) || "";
    const otpInput = document.getElementById("portalOTP");
    const otp = otpInput ? otpInput.value.trim() : "";
    connectCollaborativeServer(url, session, pass, user, otp);
  };

  document.getElementById("portalBypassBtn").onclick = () => {
    document.getElementById("startupPortal").classList.remove("active");
    updateSaveIndicator("idle", SERVER_SYNC_ENABLED ? "Mode local" : "Mode local - serveur désactivé");
    if (ws) ws.close();
  };

  window.onload = () => {
    const isLocalFile = window.location.protocol === 'file:';
    const portalBypassBtn = document.getElementById("portalBypassBtn");

    if (isLocalFile || !SERVER_SYNC_ENABLED) {
      portalBypassBtn.classList.remove("hidden");
    } else {
      portalBypassBtn.classList.add("hidden");
    }

    const urlParams = new URLSearchParams(window.location.search);
    const urlSession = urlParams.get("session");
    const urlUser = urlParams.get("user");

    if (LS) {
      if (LS.getItem("__cc_sync_user")) document.getElementById("portalUsername").value = LS.getItem("__cc_sync_user");
      if (LS.getItem("__cc_sync_session")) document.getElementById("portalSessionCode").value = LS.getItem("__cc_sync_session");
    }

    if (urlSession) document.getElementById("portalSessionCode").value = urlSession;
    if (urlUser) document.getElementById("portalUsername").value = urlUser;

    if (LS) LS.removeItem("__cc_sync_password");

    if (isLocalFile || !SERVER_SYNC_ENABLED) {
      document.getElementById("startupPortal").classList.remove("active");
      updateSaveIndicator("idle", SERVER_SYNC_ENABLED ? "Mode local" : "Mode local - serveur désactivé");
    }

    const scolLevel = document.getElementById("scolaireLevel");
    if (scolLevel) scolLevel.onchange = () => renderScolaire();
    const scolFilter = document.getElementById("scolaireFilter");
    if (scolFilter) scolFilter.oninput = () => renderScolaire();
    const thBon = document.getElementById("thBon");
    if (thBon) thBon.onchange = () => { const lvl=document.getElementById("scolaireLevel")?.value || state.level; if(lvl) recalculateAcademicLevels(lvl); };
    const thMoyen = document.getElementById("thMoyen");
    if (thMoyen) thMoyen.onchange = () => { const lvl=document.getElementById("scolaireLevel")?.value || state.level; if(lvl) recalculateAcademicLevels(lvl); };

    (function() {
      const z = document.getElementById("scolaireDropzone");
      const input = document.getElementById("scolaireImport");
      if (!z || !input) return;
      
      z.onclick = () => input.click();
      
      ["dragover","dragenter"].forEach(e => z.addEventListener(e, ev => { 
        ev.preventDefault(); 
        z.style.borderColor = "var(--accent)"; 
        z.style.background = "var(--line-strong)";
      }));
      ["dragleave","drop"].forEach(e => z.addEventListener(e, ev => { 
        ev.preventDefault(); 
        z.style.borderColor = "var(--line-strong)"; 
        z.style.background = "transparent";
      }));
      
      z.addEventListener("drop", ev => {
        if (ev.dataTransfer.files[0]) readScolaireFile(ev.dataTransfer.files[0]);
      });
      input.onchange = () => {
        if (input.files[0]) readScolaireFile(input.files[0]);
      };

      function readScolaireFile(file) {
        const r = new FileReader();
        r.onload = e => {
          try {
            const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
            parseScolaireExcel(wb);
            z.querySelector(".fn").textContent = file.name;
          } catch (err) {
            uiAlert("Erreur lors de la lecture du fichier : " + err.message);
          }
        };
        r.readAsArrayBuffer(file);
      }
    })();
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    DEMO,
    state,
    historyStack,
    skey,
    norm,
    formatBirthDate,
    normalizeIne,
    isClusterAcc,
    isDispersionAcc,
    accTokens,
    defaultConfig,
    getConfig,
    classesFromConfig,
    hydrate,
    compute,
    classQuality,
    overallQuality,
    analyzeEdtBarrettes,
    findBestSwapsForStudent,
    executeStudentSwap,
    findSuggestions,
    levelReviewItems,
    readStudentsWorkbook,
    mergeLevelStudents,
    mergeLiaisonPayloads,
    buildLiaisonWorkbook,
    buildStandaloneLiaisonHtml,
    buildPronoteXml,
    setBhav,
    bhavOf,
    setMeta,
    metaOf,
    setLock,
    clearLock,
    lockOf,
    relationsOf,
    resetClientSessionState
  };
}
