/* ============================================================
   CSphere — Données, logique et rendu
   ============================================================

   GUIDE DÉVELOPPEUR : GÉRER LES MODULES D'UNE SPÉCIALITÉ
   -------------------------------------------------------
   Chaque spécialité contient  modules: [ ... ].
   Chaque module est un objet que VOUS nommez librement :

     { name: "Réseaux avancés",   // nom du module (onglet)
       icon: "🌍",                // emoji (facultatif)
       cours:      [ ... ],
       ressources: [ ... ],
       pratiques:  [ ... ],
       annonces:   [ ... ] }

   → AJOUTER un module : copiez un bloc { ... } dans modules.
   → RENOMMER / SUPPRIMER / RÉORDONNER : modifiez, supprimez ou déplacez le bloc.
   (Les onglets de modules n'apparaissent que s'il y en a 2 ou plus.)

   cours / ressources / pratiques :
     ["Titre", "chemin ou https://url", "Description", "local" | "web"]
       local = fichier du dossier ressources/ (téléchargé)
       web   = ouvert dans un nouvel onglet

   annonces : objets, tous les champs sont facultatifs sauf text ou title :
     { type: "test",            // info | important | urgent | test | event
       title: "Titre",
       date: "24-11-2026", time: "10h", place: "Salle 3",
       text: "Message (**gras** accepté)",
       note: "Observation complémentaire",
       link: "https://...", linkText: "Texte du lien",
       new: true }              // affiche le badge « Nouveau »

   Ancien format (sections: [...] et modules: ["nom"]) toujours accepté.
   ============================================================ */

const DATA = {
  ds: {
    name: "Data Science",
    icon: "📊",
    desc: "La Data Science (Science des données) est un domaine interdisciplinaire qui combine les statistiques, les mathématiques, la programmation et l'intelligence artificielle afin d'extraire des connaissances pertinentes à partir de grandes quantités de données. Elle permet de transformer des données brutes en informations exploitables, de découvrir des tendances, d'identifier des relations, de réaliser des prédictions et d'accompagner la prise de décision.",
    modules: [
      "Déploiement et automatisation des modèles d'apprentissage automatique"
    ],
    jobs: ["Data analyst", "Data scientist", "Data engineer"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["Cours", "ressources/ds/m17 cour.pptx", "Support de cours complet", "local"]
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide API / HTTP", "ressources/ds/Guide_API_Maouche_Meriem.pdf", "Explication des API et méthodes HTTP", "local"],
          ["Guide Arab", "ressources/ds/m17_explication_simplifiee.pdf", "Explication en arabe du cours", "local"],
          ["Résumé de cours", "ressources/ds/Déploiement et automatisation des modèles d'apprentissage (1).pdf", "Résumé", "local"],
          ["Cloud_docker", "ressources/ds/cloud_docker_ihm_client.pdf", "Graphe cloud_docker", "local"],
          ["Ressources vidéo", "ressources/ds/Fiche ressources vidéo · Module 17 Maouche Meriem.pdf", "Ressources supplémentaires", "local"],
          ["Load Balancer, Registry d'images, Stockage persistant", "ressources/ds/load_balancer_registry_stockage.pdf", "Ressources supplémentaires", "local"],
          ["ML méthodes", "ressources/ds/ML Maouche Meriem.jfif", "Ressources supplémentaires ML méthodes", "local"],
          ["Parcours data scientist", "ressources/ds/data.jpg", "Parcours data scientist", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["TP Pickle", "ressources/ds/Guide du stagiaire – TP Module 17 déployer un modèle de prédiction du prix des maisons.pdf", "TP", "local"],
          ["Sujet test", "ressources/ds/Evaluation_Module17_Projets_DataScientist.pdf", "Sujet test", "local"],
          ["Laboratoire virtuel", "ressources/ds/labo Mme Maouche.html", "Laboratoire virtuel", "web"]
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          { type: "test", title: "Test du module", date: "24-11-2026", time: "10h", text: "Début des présentations", new: true }
        ]
      }
    ]
  },
  fs: {
    name: "Full Stack Developer",
    icon: "🌐",
    desc: "Le Full Stack Development est une spécialité du développement informatique qui englobe la conception et la réalisation d'applications web, aussi bien du côté client (Front-End) que du côté serveur (Back-End). Un développeur Full Stack maîtrise les différentes couches d'une application : l'interface utilisateur, la logique métier, la gestion des données, les API et le déploiement.",
    modules: [],
    jobs: ["Développeur front-end", "Développeur back-end", "Développeur full stack"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["freeCodeCamp", "https://www.freecodecamp.org/", "Parcours web complets et gratuits.", "web"],
          ["The Odin Project", "https://www.theodinproject.com/", "Cursus full stack avec projets.", "web"]
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["MDN Web Docs", "https://developer.mozilla.org/fr/", "HTML, CSS, JavaScript.", "web"],
          ["React", "https://react.dev/", "Documentation officielle.", "web"],
          ["Node.js", "https://nodejs.org/docs/latest/api/", "API Node.js.", "web"],
          ["Pro Git (français)", "https://git-scm.com/book/fr/v2", "Livre gratuit sur Git.", "web"],
          ["Cheatsheet HTML/CSS (PDF)", "ressources/fs/cheatsheet-html.pdf", "Mémento HTML5 et CSS3.", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["Frontend Mentor", "https://www.frontendmentor.io/", "Défis de développement front-end.", "web"],
          ["TP API REST (PDF)", "ressources/fs/tp-api-rest.pdf", "Énoncé complet du TP Express.", "local"]
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["12 novembre 2026", "Lab : Créer une API REST avec Express"],
          ["05 novembre 2026", "Séminaire : Composants React"],
          ["22 octobre 2026", "Lab : Mise en page responsive"]
        ]
      }
    ]
  },
  cy: {
    name: "Cybersécurité",
    icon: "🔒",
    desc: "La cybersécurité est un domaine de l'informatique consacré à la protection des systèmes informatiques, des réseaux, des applications et des données contre les cyberattaques, les accès non autorisés, les altérations et les différentes formes de menaces numériques. Elle repose sur un ensemble de techniques, de technologies, de méthodes et de bonnes pratiques permettant de garantir la confidentialité, l'intégrité et la disponibilité des informations.",
    modules: [
      {
        name: "Communication professionnelle", icon: "🗣️",
        cours: [
          ["Cours communication FR", "ressources/cy/MC5_Support_de_cours_detaille Maouche Meriem.pdf", "Cours en français", "local"],
          ["Cours communication AR", "ressources/cy/MC5_Support_de_cours_AR Maouche Meriem.pdf", "Cours en arabe", "local"]
        ],
        ressources: [
          ["Résumé de cours communication", "ressources/cy/Schemas_Communication_Professionnelle.pdf", "Résumé de cours communication", "local"],
          ["CV – Karim Benali", "ressources/cy/01_CV_Karim_Benali.docx", "CV technicien SOC junior", "local"],
          ["Lettre de motivation", "ressources/cy/02_Lettre_de_motivation.docx", "Candidature poste technicien SOC junior", "local"],
          ["Pitch de présentation 30s", "ressources/cy/03_Pitch_de_presentation_30s.docx", "Discours de présentation et structure", "local"],
          ["Simulation d'entretien d'embauche", "ressources/cy/04_Simulation_entretien_embauche.docx", "Questions/réponses et conseils entretien", "local"],
          ["Message de remerciement", "ressources/cy/05_Message_de_remerciement.docx", "Modèle de remerciement post-entretien", "local"],
          ["Note de service – Mots de passe", "ressources/cy/06_Note_de_service.docx", "Politique de mots de passe obligatoire", "local"],
          ["Rapport d'incident de sécurité", "ressources/cy/07_Rapport_incident.docx", "Rapport tentative d'intrusion 12/09/2026", "local"],
          ["Compte-rendu de réunion", "ressources/cy/08_Compte_rendu_reunion.docx", "Point hebdomadaire sécurité 15/09/2026", "local"],
          ["Extrait charte informatique", "ressources/cy/09_Extrait_charte_informatique.docx", "Articles 3 et 5 – confidentialité et accès", "local"]
        ],
        pratiques: [],
        annonces: [
          { type: "test", title: "Technique d'expression", date: "18-11-2026", text: "Un thème par groupe : **01 CV**, **02 Lettre de motivation**, **03 Pitch de présentation**" }
        ]
      },
      {
        name: "Fondamentaux de cybersécurité", icon: "🛡️",
        cours: [
          ["Cours cybersécurité", "ressources/cy/Cours_Fondamentaux_Cybersecurite_MC6.pptx", "Cours PowerPoint", "local"]
        ],
        ressources: [
          ["Guide en cybersécurité", "ressources/cy/Fondamentaux_Cybersecurite_M.C.6 Maouche Meriem.pdf", "Guide supplémentaire", "local"]
        ],
        pratiques: [
          ["Travaux_de_groupe_Cybersecurite", "ressources/cy/Travaux_de_groupe_Cybersecurite.pdf", "Sujet de test", "local"]
        ],
        annonces: [
          { type: "test", title: "Test — Fondamentaux de la cybersécurité", date: "18-11-2026", time: "11h", text: "Distribution des thèmes." },
          { type: "important", title: "Envoi des présentations des projets", text: "Bonjour à toutes et à tous, vous devez envoyer par e-mail **la présentation du projet**. Vérifiez que tous les documents sont complets et clairement identifiés.", note: "Un seul envoi par groupe suffit, à condition de mentionner tous les membres ayant contribué.", link: "mailto:maouchemeriem01@gmail.com", linkText: "maouchemeriem01@gmail.com", new: true }
        ]
      }
    ],
    jobs: ["Analyste SOC", "Pentester", "Responsable sécurité (RSSI)"]
  },
  ia: {
    name: "Intelligence artificielle et Télécommunications",
    icon: "🤖",
    desc: "L'association de l'Intelligence Artificielle (IA) et des Télécommunications représente l'un des axes majeurs de l'évolution des technologies numériques. L'intelligence artificielle permet aux systèmes de télécommunications d'analyser de grandes quantités de données, d'automatiser certaines opérations, de prédire les anomalies, d'optimiser les performances des réseaux et d'améliorer l'expérience des utilisateurs. Cette spécialité se situe à l'intersection de plusieurs disciplines : intelligence artificielle, science des données, réseaux informatiques, traitement du signal et systèmes de communication.",
    modules: [
      "Programmation algorithmique et programmation en C"
    ],
    jobs: ["Ingénieur IA", "Ingénieur ML", "Chercheur en IA"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: [
          ["Cours", "ressources/ia/Programmation_Procedurale_Algorithmique_C.pptx", "Cours PowerPoint", "local"],
          ["Architecture problème somme en C", "ressources/ia/architecteur problem somme en c.png", "Architecture du problème somme en C", "web"],
          ["Architecture problème somme en C (détaillée)", "ressources/ia/architecteur problem somme en c detaille.png", "Architecture détaillée du problème somme en C", "web"]
        ]
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide en algorithmique et programmation en C", "ressources/ia/BTS Guide_Programmation_Procedurale_Algorithmique_C Maouche Meriem.pdf", "Guide supplémentaire", "local"],
          ["Ressources", "ressources/ia/Capture d'écran 2026-11-15 141011.png", "Plateformes et logiciels", "local"],
          ["Algolabindex", "ressources/ia/index.html", "Site pour tester des algorithmes", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: [
          ["Série d'exercices Algo et C", "ressources/ia/Série d'exercices Programmation procédurale en langage C.pdf", "Série d'exercices en algorithmique et C", "local"],
          ["Laboratoire virtuel", "ressources/ia/labo Mme Maouche Meriem.html", "Laboratoire virtuel", "web"]
        ]
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["Date du test : 23-11-2026, Heure : 13h, Observations : QCM / Questions libres"]
        ]
      }
    ]
  },
  cm: {
    name: "Cloud Computing",
    icon: "☁️",
    desc: "Le cloud computing (ou informatique en nuage) désigne la fourniture à la demande de ressources informatiques (serveurs, stockage, bases de données, réseaux, logiciels) via Internet, sur un modèle de paiement à l'usage.",
    modules: [],
    jobs: ["Ingénieur cloud", "Chercheur en cloud"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: []
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: []
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: []
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: []
      }
    ]
  },
  en: {
    name: "Encadrement & Accompagnement",
    icon: "🎓",
    desc: "L'encadrement est un espace d'accompagnement, de partage et de transmission des connaissances. Il vise à guider les étudiants dans leurs parcours académiques et leurs projets pratiques, en les aidant à développer leurs compétences techniques, leur esprit d'analyse et leur autonomie. À travers un accompagnement personnalisé, je les encourage à transformer leurs idées en réalisations concrètes et à relever les défis du monde numérique et technologique.",
    modules: [],
    jobs: ["BTS"],
    sections: [
      {
        id: "cours", title: "Cours", icon: "📘", type: "files",
        items: []
      },
      {
        id: "ressources", title: "Ressources", icon: "📎", type: "files",
        items: [
          ["Guide rédaction mémoire BTS", "ressources/en/Guide_Redaction_Memoire_BTS Mme Maouche Meriem.pdf", "Guide rédaction mémoire BTS", "local"],
          ["Guide rédaction mémoire BTS (arabe)", "ressources/en/Guide_Redaction_Memoire_BTS_Arabe.pdf", "Guide rédaction mémoire BTS en arabe", "local"],
          ["Template mémoire BTS", "ressources/en/Template_Memoire_BTS Maouche Meriem.docx", "Modèle de mémoire BTS", "local"],
          ["Guide_Memoire_INSFP_Rahmania", "ressources/en/Guide_Memoire_INSFP_Rahmania.pdf", "Guide mémoire INSFP", "local"]
        ]
      },
      {
        id: "pratiques", title: "Pratiques", icon: "🛠️", type: "files",
        items: []
      },
      {
        id: "annonces", title: "Annonces", icon: "📢", type: "news",
        items: [
          ["Date : 16-11-2026 : Début des encadrements"]
        ]
      }
    ]
  }
};

/* ---------- Normalisation (accepte aussi l'ancien format) ---------- */
const FIELDS = [
  { key: "cours",      title: "Cours",      icon: "📘" },
  { key: "ressources", title: "Ressources", icon: "📎" },
  { key: "pratiques",  title: "Pratiques",  icon: "🛠️" },
  { key: "annonces",   title: "Annonces",   icon: "📢" }
];

const slug = s => String(s || "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Ancienne annonce ["texte"] ou ["date","texte"] → objet */
const toNews = n => {
  if (!Array.isArray(n)) return n;
  const o = n.length > 1 ? { date: n[0], text: n[1] } : { text: n[0] };
  if (/date du test/i.test(o.text)) o.type = "test";
  return o;
};

(function normalize() {
  for (const d of Object.values(DATA)) {
    let mods = (d.modules || []).map(m => typeof m === "string" ? { name: m } : m);
    if (!mods.length) mods = [{ name: "" }];
    for (const s of d.sections || []) {
      if (!mods[0][s.id]) mods[0][s.id] = s.items;
    }
    mods.forEach((m, i) => {
      m.id = `${i}-${slug(m.name)}`;
      FIELDS.forEach(f => m[f.key] = m[f.key] || []);
      m.annonces = m.annonces.map(toNews);
    });
    d.modules = mods;
  }
})();

/* ---------- Utilitaires ---------- */
const $ = id => document.getElementById(id);
const encodePath = p => p.split("/").map(encodeURIComponent).join("/");
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = s => String(s).replace(/[&<>"']/g, c => ESC[c]);
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const isWeb = url => /^(https?|mailto):/i.test(url);

/* ---------- Références DOM et état ---------- */
const tabs = $("tabs");
const moduleTabs = $("module-tabs");
const sectionTabs = $("section-tabs");
const sectionPanel = $("section-panel");

let currentKey = null;
let currentMod = null;
let currentField = null;

/* ---------- Onglets des spécialités ---------- */
tabs.innerHTML = Object.entries(DATA).map(([key, v]) => `
  <button role="tab" aria-selected="false" data-key="${key}">
    <span class="tab-icon">${v.icon}</span><span>${esc(v.name)}</span>
  </button>`).join("");

tabs.addEventListener("click", e => {
  const btn = e.target.closest("button[data-key]");
  if (btn) show(btn.dataset.key);
});
moduleTabs.addEventListener("click", e => {
  const btn = e.target.closest("button[data-mod]");
  if (btn) showModule(currentKey, btn.dataset.mod, currentField);
});
sectionTabs.addEventListener("click", e => {
  const btn = e.target.closest("button[data-field]");
  if (btn) showModule(currentKey, currentMod, btn.dataset.field);
});

/* ---------- Spécialité ---------- */
function show(key) {
  const d = DATA[key];
  if (!d) return;
  currentKey = key;
  for (const b of tabs.children) b.setAttribute("aria-selected", b.dataset.key === key);
  document.title = `${d.name} — CSphere`;

  $("desc").innerHTML = `<h3 class="card-title">${d.icon} ${esc(d.name)}</h3><p>${esc(d.desc)}</p>`;

  const named = d.modules.filter(m => m.name);
  $("modules-card").hidden = !named.length;
  $("modules").innerHTML = named.map(m => `<li>${m.icon || "📚"} ${esc(m.name)}</li>`).join("");
  $("jobs").innerHTML = d.jobs.map(j => `<li>${esc(j)}</li>`).join("");

  showModule(key, null, currentField);
}

/* ---------- Module ---------- */
function showModule(key, modId, field) {
  const d = DATA[key];
  const mod = d.modules.find(m => m.id === modId) || d.modules[0];
  currentMod = mod.id;
  currentField = FIELDS.some(f => f.key === field) ? field : FIELDS[0].key;

  moduleTabs.hidden = d.modules.length < 2;
  moduleTabs.innerHTML = d.modules.map(m => `
    <button role="tab" aria-selected="${m === mod}" data-mod="${esc(m.id)}">
      <span class="tab-icon">${m.icon || "📚"}</span><span>${esc(m.name)}</span>
    </button>`).join("");

  $("content-title").textContent = `— ${d.name}${mod.name ? " › " + mod.name : ""}`;

  sectionTabs.innerHTML = FIELDS.map(f => `
    <button role="tab" aria-selected="${f.key === currentField}" data-field="${f.key}">
      <span class="tab-icon">${f.icon}</span><span>${f.title}</span>
      <span class="count">${mod[f.key].length}</span>
    </button>`).join("");

  const f = FIELDS.find(x => x.key === currentField);
  const items = mod[f.key];
  const render = f.key === "annonces" ? renderNews : renderFiles;
  sectionPanel.innerHTML = `
    <h3 class="card-title">${f.icon} ${f.title}${mod.name ? ` <span class="muted">· ${esc(mod.name)}</span>` : ""}</h3>
    ${items.length ? render(items) : `<p class="muted">Aucun contenu pour le moment.</p>`}`;
}

/* ---------- Rendu : fichiers / liens ---------- */
function resItem([titre, url, desc, type]) {
  const local = type === "local";
  const href = isWeb(url) ? url : encodePath(url);
  const attrs = local ? `download="${esc(url.split("/").pop())}"` : `target="_blank" rel="noopener noreferrer"`;
  return `
    <div class="res-item ${local ? "local" : "web"}">
      <a href="${href}" ${attrs}>${esc(titre)} <span class="ext">${local ? "📎" : "↗"}</span></a>
      <p><span class="tag-type">${local ? "Fichier local" : "Lien web"}</span>${esc(desc || "")}</p>
    </div>`;
}
const renderFiles = items => items.map(resItem).join("");

/* ---------- Rendu : annonces stylées ---------- */
const NEWS_TYPES = {
  info:      { icon: "ℹ️", label: "Information" },
  important: { icon: "⚠️", label: "Important" },
  urgent:    { icon: "🚨", label: "Urgent" },
  test:      { icon: "📝", label: "Test / Examen" },
  event:     { icon: "📅", label: "Événement" }
};

function newsItem(n, i) {
  const t = NEWS_TYPES[n.type] ? n.type : "info";
  const { icon, label } = NEWS_TYPES[t];
  const chips = [n.date && `📅 ${esc(n.date)}`, n.time && `⏰ ${esc(n.time)}`, n.place && `📍 ${esc(n.place)}`]
    .filter(Boolean).map(c => `<span class="news-chip">${c}</span>`).join("");
  return `
    <article class="news-card ${t}" style="animation-delay:${i * 60}ms">
      <div class="news-icon" aria-hidden="true">${icon}</div>
      <div class="news-body">
        <div class="news-meta">
          <span class="news-badge">${label}</span>${n.new ? `<span class="news-new">Nouveau</span>` : ""}${chips}
        </div>
        ${n.title ? `<h4>${esc(n.title)}</h4>` : ""}
        ${n.text ? `<p>${fmt(n.text)}</p>` : ""}
        ${n.note ? `<p class="news-note">💬 ${fmt(n.note)}</p>` : ""}
        ${n.link ? `<a class="news-link" href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">${esc(n.linkText || "Ouvrir le lien")} ↗</a>` : ""}
      </div>
    </article>`;
}
const renderNews = items => `<div class="news-feed">${items.map(newsItem).join("")}</div>`;

/* ---------- Démarrage ---------- */
show("ds");

/* ---------- Diagnostic : ouvrir le site avec ?check à la fin de l'adresse ---------- */
async function runCheck() {
  const panel = document.createElement("div");
  panel.style.cssText = "position:fixed;inset:10px;z-index:9999;overflow:auto;background:#fff;color:#000;border:3px solid #1f5fbf;border-radius:12px;padding:16px;font:14px/1.5 monospace";
  panel.innerHTML = "<h3>Diagnostic des ressources…</h3>";
  document.body.appendChild(panel);

  const urls = Object.values(DATA).flatMap(d => d.modules)
    .flatMap(m => ["cours", "ressources", "pratiques"].flatMap(k => m[k].map(r => r[1])))
    .filter(u => !isWeb(u));

  const results = await Promise.all(urls.map(async url => {
    try {
      const r = await fetch(encodePath(url), { method: "HEAD", cache: "no-store" });
      return { ok: r.ok, info: r.status, url };
    } catch { return { ok: false, info: "erreur réseau", url }; }
  }));

  const ko = results.filter(r => !r.ok).length;
  panel.querySelector("h3").textContent = ko ? `${ko} fichier(s) introuvable(s) (en rouge)` : "Tous les fichiers sont accessibles ✔";
  results.forEach(({ ok, info, url }) => {
    const line = document.createElement("div");
    line.style.color = ok ? "green" : "red";
    line.textContent = `${ok ? "✔" : "✘"} ${info}  ${url}`;
    panel.appendChild(line);
  });
}
if (location.search.includes("check")) runCheck();
