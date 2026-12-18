document.documentElement.classList.add("gate-locked");
(function(){
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Language switch (Japanese / English) ---- */
  var TITLES = { ja: "サプコタ プラティク | ポートフォリオ", en: "Sapkota Pratik | Portfolio" };
  var HERO_NAME = {
    ja: 'サプコタ<br><span class="grad">プラティク</span>',
    en: 'Sapkota<br><span class="grad">Pratik</span>'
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
  var gateLangJaBtn = document.getElementById("gateLangJa");
  var gateLangEnBtn = document.getElementById("gateLangEn");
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
    gateLangJaBtn.classList.toggle("active", lang === "ja");
    gateLangEnBtn.classList.toggle("active", lang === "en");
    gateLangJaBtn.setAttribute("aria-pressed", lang === "ja" ? "true" : "false");
    gateLangEnBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    var result = document.getElementById("result");
    if (result) result.textContent = "";
    var pcResultEl = document.getElementById("pcResult");
    if (pcResultEl) pcResultEl.textContent = "";
    startTyping();
    updateSpy(); /* nav link widths change with the language: re-place the light */
  }
  langJaBtn.addEventListener("click", function(){ setLang("ja"); });
  langEnBtn.addEventListener("click", function(){ setLang("en"); });
  gateLangJaBtn.addEventListener("click", function(){ setLang("ja"); });
  gateLangEnBtn.addEventListener("click", function(){ setLang("en"); });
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

  /* ---- Scroll-spy light: as you scroll into a section, a glowing light slides
         behind that section's link in the top nav, in that section's colour.
         The top progress bar takes the same colour. ---- */
  var navLightEl = document.getElementById("navLight");
  var spyLinks = document.querySelectorAll(".nav-links a[href^='#']");
  var spySections = [];
  spyLinks.forEach(function(link){
    var sec = document.getElementById(link.getAttribute("href").slice(1));
    if (sec) spySections.push(sec);
  });
  function setActiveSection(id){
    var activeLink = null;
    spyLinks.forEach(function(link){
      var on = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", on);
      if (on) { link.setAttribute("aria-current", "true"); activeLink = link; }
      else link.removeAttribute("aria-current");
    });
    if (!activeLink || !activeLink.offsetWidth) {
      navLightEl.style.opacity = "0";        /* hero / top of page: no light yet */
      progress.style.background = "";        /* back to the default gradient */
      return;
    }
    var color = getComputedStyle(activeLink).getPropertyValue("--c").trim() || "#38bdf8";
    navLightEl.style.setProperty("--c", color);
    navLightEl.style.width = activeLink.offsetWidth + "px";
    navLightEl.style.height = activeLink.offsetHeight + "px";
    navLightEl.style.transform =
      "translate(" + activeLink.offsetLeft + "px," + activeLink.offsetTop + "px)";
    navLightEl.style.opacity = "1";
    progress.style.background = color;
  }
  function updateSpy(){
    if (!navLightEl) return;
    if (document.documentElement.classList.contains("gate-locked")) return;
    var probe = window.scrollY + window.innerHeight * 0.38;
    var id = null;
    spySections.forEach(function(sec){
      if (sec.getBoundingClientRect().top + window.scrollY <= probe) id = sec.id;
    });
    var h = document.documentElement;
    if (window.scrollY + window.innerHeight >= h.scrollHeight - 4 && spySections.length) {
      id = spySections[spySections.length - 1].id;   /* bottom of page = Contact */
    }
    setActiveSection(id);
  }
  var spyTicking = false;
  window.addEventListener("scroll", function(){
    if (spyTicking) return;
    spyTicking = true;
    requestAnimationFrame(function(){ spyTicking = false; updateSpy(); });
  }, { passive: true });
  window.addEventListener("resize", updateSpy);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function(){ updateSpy(); });
  }
  updateSpy();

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
  works.forEach(function(w){
    if (w.hasAttribute("data-external")) return; /* live-app link card: opens the app, no modal */
    w.addEventListener("click", function(){ openModal(w); });
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function(e){ if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });


  /* ---- Pull-cord login card: drag / tap / Enter the cord, card opens, every pull a new color ---- */
  var pcStage = document.getElementById("pcStage");
  var pcHandle = document.getElementById("pcHandle");
  var pcCord = document.getElementById("pcCord");
  var pcCard = document.getElementById("pcCard");
  var pcColors = [
    { name: "Sky Blue", c: "#38bdf8", c2: "#0284c7" },
    { name: "Violet",   c: "#a78bfa", c2: "#7c3aed" },
    { name: "Pink",     c: "#f472b6", c2: "#db2777" },
    { name: "Green",    c: "#4ade80", c2: "#16a34a" },
    { name: "Amber",    c: "#fbbf24", c2: "#d97706" },
    { name: "Teal",     c: "#2dd4bf", c2: "#0d9488" },
    { name: "Coral",    c: "#fb7185", c2: "#e11d48" }
  ];
  var pcIndex = 0, pcCount = 0;
  function pcBase(){ return window.innerWidth <= 760 ? 96 : 104; }
  function pcSnapBack(){
    pcCord.style.transition = reduceMotion ? "none" : "height .5s cubic-bezier(.2,1.6,.3,1)";
    pcCord.style.height = pcBase() + "px";
  }
  function pcSwing(){
    if (reduceMotion) return;
    pcStage.classList.remove("pc-swing");
    void pcStage.offsetWidth;
    pcStage.classList.add("pc-swing");
  }
  function doPull(fromDrag){
    var wasOpen = pcStage.classList.contains("pc-open");
    pcIndex = (pcIndex + 1) % pcColors.length;
    pcCount++;
    var col = pcColors[pcIndex];
    pcStage.style.setProperty("--pc", col.c);
    pcStage.style.setProperty("--pc2", col.c2);
    pcStage.classList.add("pc-open");
    document.getElementById("pcColorName").textContent = col.name;
    document.getElementById("pcCount").textContent = pcCount;
    if (wasOpen) {
      pcCard.classList.remove("pc-pop");
      void pcCard.offsetWidth;
      pcCard.classList.add("pc-pop");
    }
    if (!wasOpen && document.documentElement.classList.contains("gate-locked")) {
      setTimeout(function(){
        pcCard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }, reduceMotion ? 0 : 350);
    }
    if (fromDrag) { pcSnapBack(); pcSwing(); }
    else if (reduceMotion) { pcCord.style.height = pcBase() + "px"; }
    else {
      pcCord.style.transition = "height .13s ease-out";
      pcCord.style.height = (pcBase() + 74) + "px";
      setTimeout(function(){ pcSnapBack(); pcSwing(); }, 140);
    }
  }
  window.addEventListener("resize", function(){ if (pcStartY === null) pcSnapBack(); });
  pcStage.addEventListener("animationend", function(e){
    if (e.target.classList && e.target.classList.contains("pc-cord-wrap")) {
      pcStage.classList.remove("pc-swing");
    }
  });
  var pcStartY = null, pcDy = 0;
  pcHandle.addEventListener("pointerdown", function(e){
    pcStartY = e.clientY;
    pcDy = 0;
    pcCord.style.transition = "none";
    if (pcHandle.setPointerCapture) {
      try { pcHandle.setPointerCapture(e.pointerId); } catch (err) {}
    }
    e.preventDefault();
  });
  pcHandle.addEventListener("pointermove", function(e){
    if (pcStartY === null) return;
    pcDy = Math.max(0, Math.min(120, e.clientY - pcStartY));
    pcCord.style.height = (pcBase() + pcDy) + "px";
  });
  pcHandle.addEventListener("pointerup", function(){
    if (pcStartY === null) return;
    var dy = pcDy;
    pcStartY = null; pcDy = 0;
    if (dy > 50) doPull(true);        /* pulled far enough */
    else if (dy < 8) doPull(false);   /* simple tap */
    else pcSnapBack();                /* not far enough: cord springs back */
  });
  pcHandle.addEventListener("pointercancel", function(){
    pcStartY = null; pcDy = 0; pcSnapBack();
  });
  pcHandle.addEventListener("click", function(e){
    if (e.detail === 0) doPull(false); /* keyboard Enter / Space */
  });
  document.getElementById("pcClose").addEventListener("click", function(){
    pcStage.classList.remove("pc-open");
    pcHandle.focus();
  });
  var pcPass = document.getElementById("pcPass");
  document.getElementById("pcShow").addEventListener("click", function(){
    pcPass.type = pcPass.type === "password" ? "text" : "password";
    pcPass.focus();
  });
  var pcEmail = document.getElementById("pcEmail");
  var pcUnlocking = false;
  function unlockPortfolio(){
    pcEmail.value = "";
    pcPass.value = "";
    pcUnlocking = false;
    document.documentElement.classList.remove("gate-locked");
    window.scrollTo(0, 0);
    requestAnimationFrame(updateSpy); /* nav is visible now: place the light */
    var heroName = document.getElementById("heroName");
    heroName.setAttribute("tabindex", "-1");
    heroName.focus({ preventScroll: true });
  }
  function lockPortfolio(){
    pcEmail.value = "";
    pcPass.value = "";
    document.getElementById("pcResult").textContent = "";
    pcStage.classList.add("pc-open");
    document.documentElement.classList.add("gate-locked");
    document.getElementById("pullcord").scrollTop = 0;
    window.scrollTo(0, 0);
    pcHandle.focus();
  }
  document.getElementById("reopenGate").addEventListener("click", lockPortfolio);
  document.getElementById("pcForm").addEventListener("submit", function(ev){
    ev.preventDefault();
    if (pcUnlocking) return;
    var e = pcEmail.value.trim();
    var r = document.getElementById("pcResult");
    var ja = currentLang === "ja";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      r.textContent = ja ? "正しいメールアドレスを入力してください。" : "Please enter a valid email address.";
      r.style.color = "var(--err)";
      pcEmail.focus();
      return;
    }
    if (pcPass.value.length < 4) {
      r.textContent = ja ? "パスワードは4文字以上で入力してください。" : "Please enter a password of 4 or more characters.";
      r.style.color = "var(--err)";
      pcPass.focus();
      return;
    }
    r.textContent = ja ? "ログイン成功！ポートフォリオへようこそ。"
                       : "Login OK! Welcome to my portfolio.";
    r.style.color = "var(--ok)";
    pcUnlocking = true;
    if (reduceMotion) { unlockPortfolio(); return; }
    setTimeout(unlockPortfolio, 520);
  });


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
