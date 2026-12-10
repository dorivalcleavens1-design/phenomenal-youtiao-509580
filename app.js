const labels={fr:{dashboard:"Tableau de bord",students:"Élèves",teachers:"Professeurs",programs:"Programmes",classes:"Classes",courses:"Cours en ligne",exams:"Examens",attendance:"Présences",payments:"Paiements",reports:"Rapports",settings:"Paramètres"},ht:{dashboard:"Tablo bò",students:"Elèv",teachers:"Pwofesè",programs:"Pwogram",classes:"Klas",courses:"Kou sou entènèt",exams:"Egzamen",attendance:"Prezans",payments:"Peman",reports:"Rapò",settings:"Paramèt"},en:{dashboard:"Dashboard",students:"Students",teachers:"Teachers",programs:"Programs",classes:"Classes",courses:"Online courses",exams:"Exams",attendance:"Attendance",payments:"Payments",reports:"Reports",settings:"Settings"}};
let currentPage="dashboard",lang="fr";
function t(k){return labels[lang][k]||k}
function render(){document.getElementById("pageTitle").textContent=t(currentPage);document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===currentPage));const el=document.getElementById("pageContent");if(currentPage==="dashboard"){el.innerHTML=`<section class="welcome"><small>DORIVAL LEARNING INSTITUTE</small><h2>${lang==="ht"?"Byenvini nan platfòm edikasyon ou":lang==="en"?"Welcome to your education platform":"Bienvenue sur votre plateforme éducative"}</h2><p>${lang==="ht"?"Jere enstitisyon an epi òganize kou yo.":"Gérez votre établissement et organisez vos formations."}</p></section><section class="stats"><div class="stat-card">Élèves<div class="stat-value">0</div><small>En attente de connexion des modules</small></div><div class="stat-card">Professeurs<div class="stat-value">0</div><small>En attente de connexion des modules</small></div><div class="stat-card">Cours<div class="stat-value">0</div><small>Base Supabase</small></div><div class="stat-card">Classes<div class="stat-value">0</div><small>Gestion scolaire</small></div></section><div class="dashboard-grid"><div class="panel"><h3>Accès rapide</h3><div class="quick-grid">${["students","teachers","courses","classes"].map(k=>`<button class="quick-action" data-page="${k}"><b>${t(k)}</b><small>Ouvrir le module</small></button>`).join("")}</div></div><div class="panel"><h3>État de la connexion</h3><p id="connectionDetail" class="muted">Vérification de la connexion à Supabase...</p><p class="muted">La connexion est en lecture seule pour ce premier test. Nous allons ensuite adapter les formulaires aux colonnes exactes de vos tables.</p></div></div>`;}else{el.innerHTML=`<div class="section-head"><div><h2>${t(currentPage)}</h2><p>Module en cours de configuration</p></div></div><div class="info">Ce module sera connecté à votre base Supabase après vérification de la structure exacte des tables. Aucun dossier réel n'est encore enregistré depuis cette page.</div>`;}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){currentPage=b.dataset.page;render();document.getElementById("sidebar").classList.remove("open");}});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("languageSelect").addEventListener("change",e=>{lang=e.target.value;render();});
render();
testSupabaseConnection().then(result=>{
  const detail=document.getElementById("connectionDetail");
  if(detail){
    detail.textContent=result.ok
      ? "Connexion réussie. L'application communique avec votre projet Supabase."
      : "Diagnostic : "+result.message;
    detail.style.color=result.ok?"#14734c":"#a42b25";
    detail.style.fontWeight="600";
  }
});
