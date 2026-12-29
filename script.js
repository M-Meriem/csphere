/* ============================================================
   CSphere — Logique et rendu
   ============================================================ */

/* ---------- Sécurité : validation des chemins locaux ---------- */
function safeLocal(url) {
  if (typeof url !== "string") return false;
  if (url.includes("..")) return false;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return false;
  if (/^[\\/]/.test(url)) return false;
  return true;
}

function safeHref(url, type) {
  if (type === "local") {
    if (!safeLocal(url)) return "#";
    return encodePath(url);
  }
  if (/^(https?:|mailto:)/i.test(url)) return url;
  return "#";
}

/* ---------- Normalisation (accepte l'ancien format) ---------- */
const FIELDS = [
  { key: "cours",      title: "Cours",      icon: "📘" },
  { key: "ressources", title: "Ressources", icon: "📎" },
  { key: "pratiques",  title: "Pratiques",  icon: "🛠️" },
  { key: "quiz",       title: "Quiz",       icon: "🧠" },
  { key: "annonces",   title: "Annonces",   icon: "📢" }
];
const FILE_KEYS = ["cours", "ressources", "pratiques"];

const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const toNews = n => {
  if (!Array.isArray(n)) return n;
  const o = n.length > 1 ? { date: n[0], text: n[1] } : { text: n[0] };
  if (/date du test/i.test(o.text)) o.type = "test";
  return o;
};

function normalize(d) {
    let mods = (d.modules || []).map(m => typeof m === "string" ? { name: m } : m);
    if (!mods.length) mods = [{ name: "" }];
    for (const s of d.sections || []) if (!mods[0][s.id]) mods[0][s.id] = s.items;
    mods.forEach((m, i) => {
      m.id = `${i}-${slug(m.name)}`;
      FIELDS.forEach(f => {
        m[f.key] = m[f.key] || [];
        if (FILE_KEYS.includes(f.key)) {
          m[f.key] = m[f.key].filter(r => Array.isArray(r) && r.length >= 4 && typeof r[1] === "string");
        }
      });
      m.annonces = m.annonces.map(toNews);
    });
  d.modules = mods;
}
Object.values(DATA).forEach(normalize);

/* ---------- Utilitaires ---------- */
const $ = id => document.getElementById(id);
const encodePath = p => p.split("/").map(encodeURIComponent).join("/");
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = s => String(s).replace(/[&<>"']/g, c => ESC[c]);
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const isWeb = url => /^(https?|mailto):/i.test(url);
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const ICONS = { pdf: "📕", pptx: "📙", ppt: "📙", docx: "📘", doc: "📘", xlsx: "📗", png: "🖼️", jpg: "🖼️", jpeg: "🖼️", jfif: "🖼️", html: "🧪", zip: "🗜️" };
const fileIcon = url => isWeb(url) ? "🔗" : (ICONS[url.split(".").pop().toLowerCase()] || "📄");

/* ---------- État ---------- */
const tabs = $("tabs"), moduleTabs = $("module-tabs"), sectionTabs = $("section-tabs"), sectionPanel = $("section-panel");
let currentKey = null, currentMod = null, currentField = null;
const done = new Set(store.get("cs:done", []));
const rid = (k, m, f, url) => `${k}|${m.id}|${f}|${url}`;
const curMod = () => DATA[currentKey].modules.find(m => m.id === currentMod);

function progress(key, mod) {
  const all = FILE_KEYS.flatMap(f => mod[f].map(r => rid(key, mod, f, r[1])));
  const n = all.filter(id => done.has(id)).length;
  return { n, total: all.length, pct: all.length ? Math.round(n * 100 / all.length) : 0 };
}

/* ---------- Thème ---------- */
const root = document.documentElement;
const savedTheme = store.get("cs:theme", null);
if (savedTheme) root.dataset.theme = savedTheme;
$("theme-btn").addEventListener("click", () => {
  const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = cur === "dark" ? "light" : "dark";
  root.dataset.theme = next; store.set("cs:theme", next);
});

/* ---------- Navigation ---------- */
tabs.innerHTML = Object.entries(DATA).map(([key, v]) => `
  <button role="tab" aria-selected="false" data-key="${key}">
    <span class="tab-icon">${v.icon}</span><span>${esc(v.name)}</span>
  </button>`).join("");

tabs.addEventListener("click", e => { const b = e.target.closest("button[data-key]"); if (b) show(b.dataset.key); });
moduleTabs.addEventListener("click", e => { const b = e.target.closest("button[data-mod]"); if (b) showModule(currentKey, b.dataset.mod, currentField); });
sectionTabs.addEventListener("click", e => { const b = e.target.closest("button[data-field]"); if (b) showModule(currentKey, currentMod, b.dataset.field); });

function syncURL() {
  try {
    const u = new URL(location.href);
    u.searchParams.set("s", currentKey); u.searchParams.set("m", currentMod); u.searchParams.set("f", currentField);
    history.replaceState(null, "", u);
  } catch {}
}

function show(key, modId, field) {
  const d = DATA[key];
  if (!d) return;
  currentKey = key;
  for (const b of tabs.children) b.setAttribute("aria-selected", b.dataset.key === key);
  markLocks();
  document.title = `${d.name} — CSphere`;
  $("desc").innerHTML = `<h3 class="card-title">${d.icon} ${esc(d.name)}</h3><p>${esc(d.desc)}</p>`;
  const named = d.modules.filter(m => m.name);
  $("modules-card").hidden = !named.length;
  $("modules").innerHTML = named.map(m => `<li>${m.icon || "📚"} ${esc(m.name)}</li>`).join("");
  $("jobs").innerHTML = d.jobs.map(j => `<li>${esc(j)}</li>`).join("");
  const locked = !!d.enc && !d.unlocked;
  for (const id of ["module-tabs", "module-info", "section-tabs"]) $(id).hidden = locked;
  if (locked) return showLock(key, modId, field);
  showModule(key, modId, field || currentField);
}

/* ---------- Accès par code (AES-GCM) ---------- */
const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
const session = {
  get: k => { try { return sessionStorage.getItem("cs:code:" + k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem("cs:code:" + k, v); } catch {} }
};
function markLocks() {
  for (const b of tabs.children) {
    const d = DATA[b.dataset.key];
    b.dataset.lock = d.enc && !d.unlocked ? "closed" : "open";
  }
}
async function unlock(key, code) {
  const d = DATA[key], e = d.enc;
  code = code.trim().toUpperCase();
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
  const k = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: bytes(e.salt), iterations: 310000, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const clear = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(e.iv) }, k, bytes(e.data));
  Object.assign(d, JSON.parse(new TextDecoder().decode(clear)));
  normalize(d);
  d.unlocked = true;
  session.set(key, code);
}
function showLock(key, modId, field) {
  $("content-title").textContent = `— ${DATA[key].name}`;
  sectionPanel.innerHTML = `
    <form class="lock">
      <h3 class="card-title">🔒 Ressources réservées</h3>
      <p>Saisissez le code de la spécialité ${esc(DATA[key].name)}, donné par votre enseignante.</p>
      <div class="lock-row">
        <input type="password" name="code" aria-label="Code d'accès" autocomplete="off" required>
        <button type="submit">Ouvrir les ressources</button>
      </div>
      <p class="lock-msg" role="alert"></p>
    </form>`;
  const open = async code => {
    await unlock(key, code);
    if (currentKey === key) show(key, modId, field);
  };
  const form = sectionPanel.querySelector("form");
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    const msg = form.querySelector(".lock-msg");
    msg.textContent = "Vérification…";
    try { await open(form.elements.code.value); }
    catch { msg.textContent = "Code incorrect. Vérifiez-le puis réessayez."; }
  });
  const saved = session.get(key);
  if (saved) open(saved).catch(() => {});
}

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
      <span class="tab-icon">${f.icon}</span><span>${f.title}</span><span class="count">${mod[f.key].length}</span>
    </button>`).join("");

  renderInfo(key, mod);
  const f = FIELDS.find(x => x.key === currentField), items = mod[f.key];
  const render = { annonces: renderNews, quiz: renderQuiz }[f.key] || (it => it.map(r => resItem(r, f.key, mod)).join(""));
  sectionPanel.innerHTML = `
    <h3 class="card-title">${f.icon} ${f.title}${mod.name ? ` <span class="muted">· ${esc(mod.name)}</span>` : ""}</h3>
    ${items.length ? render(items, mod) : `<p class="muted">Aucun contenu pour le moment.</p>`}`;
  syncURL();
}

/* ---------- Fiche du module ---------- */
function renderInfo(key, mod) {
  const d = DATA[key], p = progress(key, mod), title = mod.name || d.name;
  const chips = [mod.niveau && `🎯 ${mod.niveau}`, mod.duree && `⏱️ ${mod.duree}`, mod.prerequis && `🔑 Prérequis : ${mod.prerequis}`]
    .filter(Boolean).map(c => `<span class="news-chip">${esc(c)}</span>`).join("");
  const mail = `mailto:${CONTACT}?subject=${encodeURIComponent("CSphere — " + d.name + " › " + title)}&body=${encodeURIComponent("Bonjour Madame,\n\nMa question : ")}`;
  $("module-info").innerHTML = `
    <div class="mod-top">
      <h3 class="card-title">${mod.icon || d.icon} ${esc(title)}</h3>
      <div class="mod-actions">
        <button type="button" data-act="share">🔗 Partager</button>
        <a href="${mail}">✉️ Poser une question</a>
      </div>
    </div>
    ${chips ? `<div class="chips">${chips}</div>` : ""}
    ${mod.objectifs ? `<p class="obj-title">À la fin de ce module, vous serez capable de :</p><ul class="obj">${mod.objectifs.map(o => `<li>${fmt(o)}</li>`).join("")}</ul>` : ""}
    ${p.total ? `<div class="bar" role="progressbar" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p.pct}%"></span></div>
    <p class="muted bar-txt">${p.pct === 100 ? "🎉 " : ""}${p.n}/${p.total} ressources terminées · ${p.pct}%</p>` : ""}`;
}

$("module-info").addEventListener("click", async e => {
  const b = e.target.closest("[data-act=share]");
  if (!b) return;
  const url = location.href;
  try { navigator.share ? await navigator.share({ title: document.title, url }) : await navigator.clipboard.writeText(url); b.textContent = "✔ Lien copié"; }
  catch { b.textContent = "Copiez l'adresse du navigateur"; }
  setTimeout(() => b.textContent = "🔗 Partager", 2000);
});

/* ---------- Fichiers / liens + suivi ---------- */
function resItem([titre, url, desc, type], field, mod) {
  const local = type === "local";
  const id = rid(currentKey, mod, field, url);
  const href = safeHref(url, type);
  const attrs = local
    ? `download="${esc(url.split("/").pop())}"`
    : `target="_blank" rel="noopener noreferrer"`;
  return `
    <div class="res-item ${local ? "local" : "web"}">
      <a href="${href}" ${attrs}>${fileIcon(url)} ${esc(titre)} <span class="ext">${local ? "⬇" : "↗"}</span></a>
      <p><span class="tag-type">${local ? "Fichier local" : "Lien web"}</span>${esc(desc || "")}
        <label class="done-lbl"><input type="checkbox" data-done="${esc(id)}" ${done.has(id) ? "checked" : ""}> Terminé</label></p>
    </div>`;
}

sectionPanel.addEventListener("change", e => {
  const c = e.target.closest("input[data-done]");
  if (!c) return;
  c.checked ? done.add(c.dataset.done) : done.delete(c.dataset.done);
  store.set("cs:done", [...done]);
  renderInfo(currentKey, curMod());
});

/* ---------- Annonces ---------- */
const NEWS_TYPES = {
  info: { icon: "ℹ️", label: "Information" }, important: { icon: "⚠️", label: "Important" },
  urgent: { icon: "🚨", label: "Urgent" }, test: { icon: "📝", label: "Test / Examen" }, event: { icon: "📅", label: "Événement" }
};
function newsItem(n, i) {
  const t = NEWS_TYPES[n.type] ? n.type : "info", { icon, label } = NEWS_TYPES[t];
  const chips = [n.date && `📅 ${esc(n.date)}`, n.time && `⏰ ${esc(n.time)}`, n.place && `📍 ${esc(n.place)}`]
    .filter(Boolean).map(c => `<span class="news-chip">${c}</span>`).join("");
  return `
    <article class="news-card ${t}" style="animation-delay:${i * 60}ms">
      <div class="news-icon" aria-hidden="true">${icon}</div>
      <div class="news-body">
        <div class="news-meta"><span class="news-badge">${label}</span>${n.new ? `<span class="news-new">Nouveau</span>` : ""}${chips}</div>
        ${n.title ? `<h4>${esc(n.title)}</h4>` : ""}
        ${n.text ? `<p>${fmt(n.text)}</p>` : ""}
        ${n.note ? `<p class="news-note">💬 ${fmt(n.note)}</p>` : ""}
        ${n.link ? `<a class="news-link" href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">${esc(n.linkText || "Ouvrir le lien")} ↗</a>` : ""}
      </div>
    </article>`;
}
const renderNews = items => `<div class="news-feed">${items.map(newsItem).join("")}</div>`;

/* ---------- Quiz auto-corrigé ---------- */
const quizKey = () => `cs:quiz:${currentKey}|${currentMod}`;
function renderQuiz(items) {
  const best = store.get(quizKey(), null);
  return `<p class="muted">${best !== null ? `Meilleur score local : ${best}/${items.length} (non certifié)` : "Répondez, la correction est immédiate."}</p>
    ${items.map((q, i) => `
      <div class="quiz-q" data-i="${i}">
        <p><strong>${i + 1}. ${fmt(q.q)}</strong></p>
        ${q.options.map((o, j) => `<button type="button" class="quiz-opt" data-j="${j}">${esc(o)}</button>`).join("")}
        <p class="quiz-exp" hidden></p>
      </div>`).join("")}
    <div class="quiz-score" id="quiz-score" hidden></div>`;
}

sectionPanel.addEventListener("click", e => {
  const retry = e.target.closest("[data-act=retry]");
  if (retry) return showModule(currentKey, currentMod, "quiz");
  const o = e.target.closest(".quiz-opt");
  if (!o) return;
  const box = o.closest(".quiz-q");
  if (box.dataset.ok) return;
  const quiz = curMod().quiz, q = quiz[box.dataset.i], j = +o.dataset.j;
  box.dataset.ok = j === q.answer ? "1" : "0";
  box.querySelectorAll(".quiz-opt").forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add("ok"); });
  if (j !== q.answer) o.classList.add("ko");
  const exp = box.querySelector(".quiz-exp");
  exp.hidden = false; exp.innerHTML = `${j === q.answer ? "✅ Bonne réponse." : "❌ Pas tout à fait."} ${fmt(q.explain || "")}`;
  const boxes = [...sectionPanel.querySelectorAll(".quiz-q")];
  if (boxes.every(b => b.dataset.ok)) {
    const score = boxes.filter(b => b.dataset.ok === "1").length;
    store.set(quizKey(), Math.max(score, store.get(quizKey(), 0)));
    const s = $("quiz-score");
    s.hidden = false;
    s.innerHTML = `<strong>Score : ${score}/${boxes.length}</strong> — ${score === boxes.length ? "🎉 Excellent !" : score >= boxes.length / 2 ? "👍 Bien, revoyez les points manqués." : "📖 Relisez le cours puis réessayez."}
      <button type="button" data-act="retry">↻ Recommencer</button>`;
  }
});

/* ---------- Recherche globale ---------- */
const searchBox = $("search"), results = $("search-results");
function runSearch(raw) {
  const q = norm(raw).trim();
  if (q.length < 2) { results.hidden = true; return; }
  const hits = [];
  for (const [key, d] of Object.entries(DATA)) for (const m of d.modules) for (const f of FIELDS) for (const it of m[f.key]) {
    const text = f.key === "annonces" ? [it.title, it.text, it.note, it.date].join(" ") : f.key === "quiz" ? it.q : `${it[0]} ${it[2] || ""}`;
    if (norm(text).includes(q)) hits.push({ key, m, f, label: f.key === "annonces" ? (it.title || it.text) : f.key === "quiz" ? it.q : it[0], where: `${d.name}${m.name ? " › " + m.name : ""} › ${f.title}` });
  }
  results.hidden = false;
  results.innerHTML = hits.length
    ? hits.slice(0, 12).map(h => `<button type="button" class="hit" data-go="${h.key}|${esc(h.m.id)}|${h.f.key}"><strong>${h.f.icon} ${esc(String(h.label).slice(0, 90))}</strong><small>${esc(h.where)}</small></button>`).join("")
    : `<p class="muted">Aucun résultat pour « ${esc(raw)} ».</p>`;
}
searchBox.addEventListener("input", () => runSearch(searchBox.value));
results.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (!b) return;
  const [k, m, f] = b.dataset.go.split("|");
  show(k, m, f);
  $("contenu").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Démarrage ---------- */
const qs = new URLSearchParams(location.search);
show(DATA[qs.get("s")] ? qs.get("s") : Object.keys(DATA)[0], qs.get("m"), qs.get("f"));

/* ---------- Diagnostic : ?check ---------- */
async function runCheck() {
  const panel = document.createElement("div");
  panel.style.cssText = "position:fixed;inset:10px;z-index:9999;overflow:auto;background:#fff;color:#000;border:3px solid #1f5fbf;border-radius:12px;padding:16px;font:14px/1.5 monospace";
  panel.innerHTML = "<h3>Diagnostic des ressources…</h3>";
  document.body.appendChild(panel);
  const urls = Object.values(DATA).flatMap(d => d.modules).flatMap(m => FILE_KEYS.flatMap(k => m[k].map(r => r[1]))).filter(u => !isWeb(u));
  const res = await Promise.all(urls.map(async url => {
    try { const r = await fetch(encodePath(url), { method: "HEAD", cache: "no-store" }); return { ok: r.ok, info: r.status, url }; }
    catch { return { ok: false, info: "erreur réseau", url }; }
  }));
  const ko = res.filter(r => !r.ok).length;
  panel.querySelector("h3").textContent = ko ? `${ko} fichier(s) introuvable(s) (en rouge)` : "Tous les fichiers sont accessibles ✔";
  res.forEach(({ ok, info, url }) => {
    const l = document.createElement("div"); l.style.color = ok ? "green" : "red";
    l.textContent = `${ok ? "✔" : "✘"} ${info}  ${url}`; panel.appendChild(l);
  });
}
if (location.search.includes("check")) runCheck();