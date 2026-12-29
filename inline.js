/* ============================================================
   CSphere — Scripts inline déplacés (CSP-friendly, GitHub Pages)
   ============================================================ */

// 0) Anti-framing (compense l'absence de frame-ancestors en meta CSP)
(function () {
  try {
    if (window.top !== window.self) {
      document.documentElement.style.display = "none";
      window.top.location = window.self.location;
    }
  } catch (e) {
    document.documentElement.style.display = "none";
  }
})();

// 0bis) Gestionnaire d'erreur du logo (remplace l'attribut onerror retiré)
(function () {
  var img = document.getElementById("logo-img");
  if (img) {
    img.addEventListener("error", function () {
      this.style.display = "none";
      if (this.parentElement) this.parentElement.textContent = "💻";
    });
  }
})();

// 1) Lecture de la vidéo d'intro
(function () {
  var v = document.getElementById("intro-video");
  var b = document.getElementById("unmute-btn");
  if (!v) return;

  function unmute() {
    v.muted = false;
    v.volume = 1;
    if (v.paused) { v.play().catch(function () {}); }
    b.hidden = true;
    ["pointerdown", "keydown", "touchend"].forEach(function (e) {
      document.removeEventListener(e, unmute);
    });
  }

  v.muted = false;
  var p = v.play();
  if (p && p.catch) {
    p.catch(function () {
      v.muted = true;
      v.play().catch(function () {});
      b.hidden = false;
      ["pointerdown", "keydown", "touchend"].forEach(function (e) {
        document.addEventListener(e, unmute, { once: true });
      });
    });
  }
  b.addEventListener("click", unmute);
})();

// 2) Ouverture de la liste Harfa Digital depuis le menu
(function () {
  var d = document.getElementById("harfa-list");
  var link = document.querySelector('.site-nav a[href="#harfa"]');
  if (d && link) {
    link.addEventListener("click", function () { d.open = true; });
  }
  if (location.hash === "#harfa" && d) d.open = true;
})();