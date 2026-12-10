const KEY = "dli_demo_v2";
const state = { page: "dashboard", lang: "fr", data: readData() };

const words = {
  fr: {
    dashboard:"Tableau de bord", students:"Élèves", teachers:"Professeurs", programs:"Programmes",
    classes:"Classes", courses:"Cours en ligne", exams:"Examens", attendance:"Présences",
    payments:"Paiements", reports:"Rapports", settings:"Paramètres", school:"ÉTABLISSEMENT",
    learning:"APPRENTISSAGE", management:"GESTION", welcome:"Bienvenue sur votre espace de gestion",
    welcomeText:"Pilotez votre établissement depuis un tableau de bord unique.",
    activeStudents:"Élèves inscrits", teacherCount:"Professeurs", courseCount:"Cours disponibles",
    classCount:"Classes", quick:"Actions rapides", recent:"Derniers élèves ajoutés",
    add:"Ajouter", search:"Rechercher...", name:"Nom complet", email:"Adresse e-mail",
    phone:"Téléphone", level:"Niveau", subject:"Matière", title:"Titre", duration:"Durée",
    description:"Description", schedule:"Horaire", actions:"Actions", save:"Enregistrer",
    cancel:"Annuler", empty:"Aucune donnée pour le moment.", active:"Actif",
    studentList:"Liste des élèves", teacherList:"Liste des professeurs", courseList:"Catalogue des cours",
    studentsDesc:"Gérez les dossiers et les inscriptions des élèves.",
    teachersDesc:"Gérez les profils de votre équipe pédagogique.",
    coursesDesc:"Créez et organisez vos cours, chapitres et leçons.",
    programsDesc:"Structurez vos programmes et niveaux de formation.",
    classesDesc:"Organisez les groupes, salles et horaires.",
    examsDesc:"Préparez les évaluations et suivez les résultats.",
    attendanceDesc:"Enregistrez et consultez les présences.",
    paymentsDesc:"Suivez les frais scolaires et les paiements.",
    reportsDesc:"Consultez les indicateurs de votre établissement.",
    settingsDesc:"Configurez les informations de la plateforme.",
    noModule:"Ce module sera activé dans une prochaine étape.",
    confirmDelete:"Voulez-vous supprimer cet élément ?", saved:"Enregistrement effectué.",
    deleted:"Élément supprimé."
  },
  ht: {
    dashboard:"Tablo bò", students:"Elèv", teachers:"Pwofesè", programs:"Pwogram",
    classes:"Klas", courses:"Kou sou entènèt", exams:"Egzamen", attendance:"Prezans",
    payments:"Peman", reports:"Rapò", settings:"Paramèt", school:"ENSTITISYON",
    learning:"APRANTISAJ", management:"JESYON", welcome:"Byenvini nan espas jesyon ou",
    welcomeText:"Jere enstitisyon ou depi yon sèl tablo bò.",
    activeStudents:"Elèv enskri", teacherCount:"Pwofesè", courseCount:"Kou disponib",
    classCount:"Klas", quick:"Aksyon rapid", recent:"Dènye elèv ki ajoute",
    add:"Ajoute", search:"Chèche...", name:"Non konplè", email:"Imèl",
    phone:"Telefòn", level:"Nivo", subject:"Matyè", title:"Tit", duration:"Dire",
    description:"Deskripsyon", schedule:"Orè", actions:"Aksyon", save:"Anrejistre",
    cancel:"Anile", empty:"Pa gen done pou kounye a.", active:"Aktif",
    studentList:"Lis elèv yo", teacherList:"Lis pwofesè yo", courseList:"Lis kou yo",
    studentsDesc:"Jere dosye ak enskripsyon elèv yo.",
    teachersDesc:"Jere pwofil ekip pwofesè yo.",
    coursesDesc:"Kreye epi òganize kou, chapit ak leson.",
    programsDesc:"Òganize pwogram ak nivo fòmasyon yo.",
    classesDesc:"Òganize gwoup, sal ak orè yo.",
    examsDesc:"Prepare evalyasyon epi swiv rezilta yo.",
    attendanceDesc:"Anrejistre epi konsilte prezans yo.",
    paymentsDesc:"Swiv frè lekòl ak peman yo.",
    reportsDesc:"Konsilte estatistik enstitisyon an.",
    settingsDesc:"Konfigire enfòmasyon platfòm nan.",
    noModule:"N ap aktive modil sa a nan pwochen etap la.",
    confirmDelete:"Èske ou vle efase eleman sa a?", saved:"Anrejistreman fèt.",
    deleted:"Eleman efase."
  },
  en: {
    dashboard:"Dashboard", students:"Students", teachers:"Teachers", programs:"Programs",
    classes:"Classes", courses:"Online courses", exams:"Exams", attendance:"Attendance",
    payments:"Payments", reports:"Reports", settings:"Settings", school:"INSTITUTION",
    learning:"LEARNING", management:"MANAGEMENT", welcome:"Welcome to your management space",
    welcomeText:"Manage your institution from one dashboard.",
    activeStudents:"Enrolled students", teacherCount:"Teachers", courseCount:"Available courses",
    classCount:"Classes", quick:"Quick actions", recent:"Recently added students",
    add:"Add", search:"Search...", name:"Full name", email:"Email",
    phone:"Phone", level:"Level", subject:"Subject", title:"Title", duration:"Duration",
    description:"Description", schedule:"Schedule", actions:"Actions", save:"Save",
    cancel:"Cancel", empty:"No data yet.", active:"Active",
    studentList:"Student list", teacherList:"Teacher list", courseList:"Course catalog",
    studentsDesc:"Manage student records and registrations.",
    teachersDesc:"Manage your teaching team profiles.",
    coursesDesc:"Create and organize courses, modules and lessons.",
    programsDesc:"Organize programs and learning levels.",
    classesDesc:"Organize groups, rooms and schedules.",
    examsDesc:"Prepare assessments and track results.",
    attendanceDesc:"Record and review attendance.",
    paymentsDesc:"Track school fees and payments.",
    reportsDesc:"Review institutional indicators.",
    settingsDesc:"Configure platform information.",
    noModule:"This module will be activated in a later phase.",
    confirmDelete:"Delete this item?", saved:"Record saved.",
    deleted:"Item deleted."
  }
};

function readData() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    return d || {students:[], teachers:[], courses:[], classes:[]};
  } catch (e) {
    return {students:[], teachers:[], courses:[], classes:[]};
  }
}
function saveData() { localStorage.setItem(KEY, JSON.stringify(state.data)); }
function tr(k) { return (words[state.lang] && words[state.lang][k]) || words.fr[k] || k; }
function safe(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}
const configs = {
  students:{data:"students",title:"studentList",desc:"studentsDesc",fields:[["name","text",true],["email","email",false],["phone","tel",false],["level","text",false]],cols:["name","email","phone","level"]},
  teachers:{data:"teachers",title:"teacherList",desc:"teachersDesc",fields:[["name","text",true],["email","email",false],["phone","tel",false],["subject","text",false]],cols:["name","email","phone","subject"]},
  courses:{data:"courses",title:"courseList",desc:"coursesDesc",fields:[["title","text",true],["level","text",false],["duration","text",false],["description","textarea",false]],cols:["title","level","duration","description"]},
  classes:{data:"classes",title:"classes",desc:"classesDesc",fields:[["name","text",true],["level","text",false],["schedule","text",false]],cols:["name","level","schedule"]}
};
const pageKeys = ["dashboard","students","teachers","programs","classes","courses","exams","attendance","payments","reports","settings"];

function render() {
  document.documentElement.lang = state.lang;
  document.getElementById("pageTitle").textContent = tr(state.page);
  document.getElementById("studentNavCount").textContent = state.data.students.length;
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === state.page));
  document.getElementById("pageContent").innerHTML = state.page === "dashboard" ? dashboard() : pageContent(state.page);
  document.getElementById("languageSelect").value = state.lang;
  document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat(state.lang==="en"?"en-US":"fr-FR",{dateStyle:"medium"}).format(new Date());
}
function dashboard() {
  const s=state.data.students.length, t=state.data.teachers.length, c=state.data.courses.length, cl=state.data.classes.length;
  const recent=state.data.students.slice(-5).reverse();
  return `
  <section class="welcome"><div><div class="eyebrow light">DORIVAL LEARNING INSTITUTE</div><h2>${tr("welcome")}</h2><p>${tr("welcomeText")}</p></div><div class="welcome-symbol">DLI</div></section>
  <section class="stats">
    ${stat(tr("activeStudents"),s,"♙")}${stat(tr("teacherCount"),t,"♧")}${stat(tr("courseCount"),c,"▣")}${stat(tr("classCount"),cl,"▦")}
  </section>
  <section class="dashboard-grid">
    <div class="panel"><h3>${tr("quick")}</h3><div class="quick-grid">
      ${quick("♙","students","students")}${quick("♧","teachers","teachers")}
      ${quick("▣","courses","courses")}${quick("▦","classes","classes")}
    </div></div>
    <div class="panel"><h3>${tr("recent")}</h3>
      ${recent.length ? recent.map(x=>`<div class="recent-row"><strong>${safe(x.name)}</strong><span class="pill">${tr("active")}</span></div>`).join("") : `<div class="empty">${tr("empty")}</div>`}
    </div>
  </section>`;
}
function stat(label,value,icon) {
  return `<div class="stat-card"><div class="stat-label">${label}<span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><small>Dorival Learning Institute</small></div>`;
}
function quick(icon,label,page) {
  return `<button class="quick-action" data-go="${page}"><span>${icon}</span><b>${tr(label)}</b><small>${tr("add")}</small></button>`;
}
function pageContent(page) {
  const cfg=configs[page];
  if(!cfg) return `<div class="section-head"><div><h2>${tr(page)}</h2><p>${tr(page+"Desc")}</p></div></div><div class="panel module-placeholder"><h3>${tr(page)}</h3><p>${tr("noModule")}</p></div>`;
  const rows=state.data[cfg.data];
  const headings=cfg.cols.map(c=>`<th>${tr(c)||c}</th>`).join("");
  const body=rows.length ? rows.map((r,i)=>`<tr data-search="${safe(Object.values(r).join(" ").toLowerCase())}">${cfg.cols.map(c=>`<td>${safe(r[c]||"—")}</td>`).join("")}<td><button class="small-btn" data-edit="${i}">Modifier</button> <button class="small-btn danger" data-delete="${i}">✕</button></td></tr>`).join("") : `<tr><td colspan="${cfg.cols.length+1}" class="empty">${tr("empty")}</td></tr>`;
  return `<div class="section-head"><div><h2>${tr(cfg.title)}</h2><p>${tr(cfg.desc)}</p></div><button class="btn primary" id="addRecord">＋ ${tr("add")}</button></div>
    <input id="tableSearch" class="search" placeholder="${tr("search")}">
    <div class="table-panel"><div class="table-scroll"><table><thead><tr>${headings}<th>${tr("actions")}</th></tr></thead><tbody id="tableBody">${body}</tbody></table></div></div>`;
}
let editing = null;
function openForm(page,index) {
  const cfg=configs[page], current=index===undefined?{}:state.data[cfg.data][index];
  editing={page,index};
  document.getElementById("formTitle").textContent=(index===undefined?tr("add"):"Modifier")+" "+tr(page);
  const fields=document.getElementById("formFields");
  fields.innerHTML="";
  cfg.fields.forEach(([key,type,required])=>{
    const wrap=document.createElement("div"); wrap.className="field";
    const label=document.createElement("label"); label.textContent=tr(key)||key;
    let input=document.createElement(type==="textarea"?"textarea":"input");
    if(type!=="textarea") input.type=type;
    input.name=key; input.value=current[key]||"";
    if(required) input.required=true;
    wrap.append(label,input); fields.append(wrap);
  });
  document.getElementById("recordDialog").showModal();
}
function closeForm(){document.getElementById("recordDialog").close();editing=null;}
function notify(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}

document.addEventListener("click",e=>{
  const nav=e.target.closest("[data-page]");
  if(nav){state.page=nav.dataset.page;render();document.getElementById("sidebar").classList.remove("open");return;}
  const go=e.target.closest("[data-go]");
  if(go){state.page=go.dataset.go;render();openForm(state.page);return;}
  if(e.target.id==="addRecord")openForm(state.page);
  const edit=e.target.closest("[data-edit]");
  if(edit)openForm(state.page,Number(edit.dataset.edit));
  const del=e.target.closest("[data-delete]");
  if(del && confirm(tr("confirmDelete"))){state.data[configs[state.page].data].splice(Number(del.dataset.delete),1);saveData();render();notify(tr("deleted"));}
});
document.getElementById("recordForm").addEventListener("submit",e=>{
  e.preventDefault(); if(!editing)return;
  const cfg=configs[editing.page], record={};
  cfg.fields.forEach(([key])=>{const el=e.target.elements.namedItem(key);record[key]=el?el.value.trim():"";});
  if(editing.index===undefined)state.data[cfg.data].push(record);
  else state.data[cfg.data][editing.index]=record;
  saveData();closeForm();render();notify(tr("saved"));
});
document.getElementById("closeDialog").addEventListener("click",closeForm);
document.getElementById("cancelDialog").addEventListener("click",closeForm);
document.getElementById("languageSelect").addEventListener("change",e=>{state.lang=e.target.value;render();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.addEventListener("input",e=>{
  if(e.target.id==="tableSearch"){const q=e.target.value.toLowerCase();document.querySelectorAll("#tableBody tr[data-search]").forEach(r=>r.hidden=!r.dataset.search.includes(q));}
});
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(console.warn));
}
