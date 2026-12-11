
(function(){
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Language switch (Japanese / English) ---- */
  var TITLES = { ja: "サプコタ プラティク | ポートフォリオ", en: "Pratik Sapkota | Portfolio" };
  var HERO_NAME = {
    ja: 'サプコタ<br><span class="grad">プラティク</span>',
    en: 'Pratik<br><span class="grad">Sapkota</span>'
  };
  var WORDS = {
    ja: [
      "Web Developer を目指しています",
      "Java / JavaScript / SQL",
      "使う人のためのWeb制作",
      "2年間の学びを形にしました"
    ],
    en: [
      "Aspiring Web Developer",
      "Java / JavaScript / SQL",
      "Building websites for the people who use them",
      "Two years of learning, brought to life"
    ]
  };
  var MSG = {
    ja: {
      name: "お名前を入力してください。",
      email: "正しいメールアドレスを入力してください。",
      msg: "メッセージを入力してください。",
      ok: "入力内容はすべて正しく入力されています。ありがとうございます。"
    },
    en: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      msg: "Please enter a message.",
      ok: "Everything is filled in correctly. Thank you."
    }
  };

  /* Default: follow the PC / browser language — English PCs open in English, Japanese PCs in Japanese. */
  var browserLang = (navigator.language || "en").toLowerCase();
  var currentLang = browserLang.indexOf("ja") === 0 ? "ja" : "en";

  var typingEl = document.getElementById("typing");
  var typeTimer = null;
  function startTyping(){
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    var words = WORDS[currentLang];
    if (reduceMotion) { typingEl.textContent = words[0]; return; }
    var wi = 0, ci = 0, deleting = false;
    function type(){
      var w = words[wi];
      typingEl.textContent = w.slice(0, ci);
      if (!deleting) {
        ci++;
        if (ci > w.length) { deleting = true; typeTimer = setTimeout(type, 1400); return; }
      } else {
        ci--;
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      typeTimer = setTimeout(type, deleting ? 36 : 80);
    }
    type();
  }

  var langJaBtn = document.getElementById("langJa");
  var langEnBtn = document.getElementById("langEn");
  function setLang(lang){
    currentLang = lang;
    document.documentElement.lang = lang === "ja" ? "ja" : "en";
    document.title = TITLES[lang];
    var textEls = document.querySelectorAll("[data-ja][data-en]");
    for (var i = 0; i < textEls.length; i++) {
      textEls[i].textContent = textEls[i].getAttribute("data-" + lang);
    }
    var phEls = document.querySelectorAll("[data-ja-ph][data-en-ph]");
    for (var j = 0; j < phEls.length; j++) {
      phEls[j].setAttribute("placeholder", phEls[j].getAttribute("data-" + lang + "-ph"));
    }
    var altEls = document.querySelectorAll("[data-ja-alt][data-en-alt]");
    for (var k = 0; k < altEls.length; k++) {
      altEls[k].setAttribute("alt", altEls[k].getAttribute("data-" + lang + "-alt"));
    }
    var labelEls = document.querySelectorAll("[data-ja-label][data-en-label]");
    for (var m = 0; m < labelEls.length; m++) {
      labelEls[m].setAttribute("aria-label", labelEls[m].getAttribute("data-" + lang + "-label"));
    }
    document.getElementById("heroName").innerHTML = HERO_NAME[lang];
    langJaBtn.classList.toggle("active", lang === "ja");
    langEnBtn.classList.toggle("active", lang === "en");
    langJaBtn.setAttribute("aria-pressed", lang === "ja" ? "true" : "false");
    langEnBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    var result = document.getElementById("result");
    if (result) result.textContent = "";
    startTyping();
  }
  langJaBtn.addEventListener("click", function(){ setLang("ja"); });
  langEnBtn.addEventListener("click", function(){ setLang("en"); });
  setLang(currentLang);

  /* ---- Scroll reveal + skill bars ---- */
  var sections = document.querySelectorAll("section");
  function reveal(sec){
    sec.classList.add("show");
    var bars = sec.querySelectorAll(".bar i");
    for (var i = 0; i < bars.length; i++) bars[i].style.width = bars[i].getAttribute("data-w") + "%";
  }
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px 12% 0px" });
    sections.forEach(function(s){ io.observe(s); });
    /* Safety net: never leave a section hidden (e.g. full-page renders that don't scroll). */
    setTimeout(function(){ sections.forEach(reveal); }, 1200);
  } else {
    sections.forEach(reveal);
  }

  /* ---- Counters ---- */
  var counters = document.querySelectorAll("[data-count]");
  function runCounter(el){
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduceMotion) { el.textContent = target; return; }
    var n = 0, step = Math.max(1, Math.ceil(target / 40));
    var iv = setInterval(function(){
      n += step;
      if (n >= target) { n = target; clearInterval(iv); }
      el.textContent = n;
    }, 35);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(function(c){ cio.observe(c); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---- Scroll progress ---- */
  var progress = document.getElementById("progress");
  window.addEventListener("scroll", function(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* ---- Works filter ---- */
  var filterBtns = document.querySelectorAll(".filter button");
  var works = document.querySelectorAll(".work");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var type = btn.getAttribute("data-filter");
      works.forEach(function(w){
        w.style.display = (type === "all" || w.classList.contains(type)) ? "" : "none";
      });
    });
  });

  /* ---- Modal ---- */
  var modal = document.getElementById("modal");
  var modalTitle = document.getElementById("modalTitle");
  var modalText = document.getElementById("modalText");
  var lastFocus = null;
  function openModal(card){
    lastFocus = card;
    modalTitle.textContent = card.getAttribute("data-title-" + currentLang);
    modalText.textContent = card.getAttribute("data-text-" + currentLang);
    modal.classList.add("open");
    document.getElementById("modalClose").focus();
  }
  function closeModal(){
    modal.classList.remove("open");
    if (lastFocus) lastFocus.focus();
  }
  works.forEach(function(w){ w.addEventListener("click", function(){ openModal(w); }); });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function(e){ if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  /* ---- Form validation (demo: validates input in-page, nothing is sent) ---- */
  document.getElementById("contactForm").addEventListener("submit", function(ev){
    ev.preventDefault();
    var n = document.getElementById("name").value.trim();
    var e = document.getElementById("email").value.trim();
    var m = document.getElementById("msg").value.trim();
    var r = document.getElementById("result");
    var t = MSG[currentLang];
    if (!n) { r.textContent = t.name; r.style.color = "var(--err)"; return; }
    if (!e || e.indexOf("@") === -1 || e.indexOf(".") === -1) { r.textContent = t.email; r.style.color = "var(--err)"; return; }
    if (!m) { r.textContent = t.msg; r.style.color = "var(--err)"; return; }
    r.textContent = t.ok;
    r.style.color = "var(--ok)";
  });
})();
