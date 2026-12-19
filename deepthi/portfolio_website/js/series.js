window.PORTFOLIO_DATA = {
  projects: [
    { id: "snap-vanish", title: "Snap Vanish", category: "Privacy • Ephemeral Media", year: "2026", theme: "grad-rose", repo: "deepthihalappa621-beep/snap-vanish", github: "https://github.com/deepthihalappa621-beep", summary: "Ephemeral media & view-once sharing app with self-destructing TTL links.", tech: ["Python", "Flask", "JavaScript", "SQLite"], features: ["TTL expiry links", "View-once protection", "Auto cleanup"] },
    { id: "schemesathi-ai", title: "SchemeSathi AI", category: "AI • Multilingual NLP", year: "2026", theme: "grad-cyan", repo: "deepthihalappa621-beep/schemesathi-ai", github: "https://github.com/deepthihalappa621-beep", summary: "Multilingual Flask AI chatbot for government schemes in English, Hindi, and Kannada.", tech: ["Python", "Flask", "Voice Input", "Bootstrap 5"], features: ["Sector & state filtering", "Multilingual chat", "Document upload"] },
    { id: "nexa-ai", title: "NEXA AI", category: "AI • Multi-Model", year: "2026", theme: "grad-purple", repo: "deepthihalappa621-beep/nexa-ai", github: "https://github.com/deepthihalappa621-beep", summary: "Unified AI chatbot integrating OpenAI, Gemini, and Claude APIs with SQLite persistence.", tech: ["Python", "Flask", "SQLite", "REST APIs"], features: ["Multi-model switching", "Auth chat history", "Doc upload"] },
    { id: "campusnaukri", title: "CampusNaukri", category: "Full Stack • Recruitment", year: "2026", theme: "grad-amber", repo: "deepthihalappa621-beep/CampusNaukri", github: "https://github.com/deepthihalappa621-beep", summary: "Student registration and campus job portal built with PHP, MySQL, and Render.", tech: ["PHP", "MySQL", "Bootstrap 5", "jQuery"], features: ["Student & recruiter portals", "Job listings", "Cloud-ready Render"] },
    { id: "ai-smart-attendance", title: "AI Smart Attendance", category: "Computer Vision • AI", year: "2026", theme: "grad-emerald", repo: "deepthihalappa621-beep/ai-smart-attendance", github: "https://github.com/deepthihalappa621-beep", summary: "Real-time face recognition classroom attendance tracker using Python, OpenCV & MySQL.", tech: ["Python", "OpenCV", "Flask", "MySQL"], features: ["Live face detection", "Duplicate prevention", "Attendance logs"] },
    { id: "jdg-club-portal", title: "JDG Club — RIT", category: "Web • OAuth • RBAC", year: "2026", theme: "grad-blue", repo: "deepthihalappa621-beep/jdg-club-rit", github: "https://github.com/deepthihalappa621-beep", summary: "Campus club portal with Google OAuth, CSRF-protected dashboards, and RBAC.", tech: ["Python", "Flask", "SQLite", "OAuth"], features: ["Google OAuth", "Admin panel", "Announcements"] },
    { id: "kodagu-ecotrail", title: "Kodagu EcoTrail", category: "Concept • Travel", year: "2026", theme: "grad-emerald", repo: "local-concept/kodagu-ecotrail", github: "https://github.com/deepthihalappa621-beep", summary: "Offline-first Kodagu trekking & homestay checklist app.", tech: ["HTML5", "CSS3", "JavaScript"], features: ["Offline checklist", "Trail filters", "Mobile-first UI"] },
    { id: "studypulse-vault", title: "StudyPulse Vault", category: "Academic • Prototype", year: "2026", theme: "grad-red", repo: "local-concept/studypulse-vault", github: "https://github.com/deepthihalappa621-beep", summary: "Local semester notes, syllabus tracker, and revision flashcard organizer.", tech: ["Python", "SQLite", "HTML5"], features: ["Subject tagging", "Instant search", "Revision cards"] }
  ],
  certificates: [
    { id: "gdg-codestorm-2026", title: "CODESTORM-2026", issuer: "GDG on Campus • RIT Hassan", date: "18 Nov 2026", credentialId: "CS26171", badge: "HACKATHON", theme: "grad-amber", image: "images/cert_codestorm.png", pdf: "assets/certificates/gdg_codestorm_2026.pdf", notes: "November 2026 Edition participation certificate." },
    { id: "infosys-automata", title: "Computational Theory: Automata", issuer: "Infosys Springboard", date: "15 Nov 2026", credentialId: "WingSpan QR", badge: "THEORY & CS", theme: "grad-cyan", image: "images/cert_automata.png", pdf: "assets/certificates/infosys_comp_theory_automata.pdf", notes: "Language Principles & Finite Automata Theory." },
    { id: "infosys-turing", title: "Turing & Complexity Classes", issuer: "Infosys Springboard", date: "14 Nov 2026", credentialId: "WingSpan QR", badge: "COMPLEXITY", theme: "grad-purple", image: "images/cert_turing.png", pdf: "assets/certificates/infosys_comp_theory_turing.pdf", notes: "Turing Machines, Transducers & Complexity Classes." },
    { id: "infosys-html5", title: "HTML5 — The Language", issuer: "Infosys Springboard", date: "14 Nov 2026", credentialId: "WingSpan QR", badge: "WEB STANDARDS", theme: "grad-emerald", image: "images/cert_html5.png", pdf: "assets/certificates/infosys_html5.pdf", notes: "Semantic HTML5 course completion." },
    { id: "technovate-codothon", title: "TECHNOVATE-26 Codothon", issuer: "Dept. of CSE, RIT Hassan", date: "14 Oct 2026", credentialId: "4RA24CS028", badge: "COMPETITION", theme: "grad-red", image: "images/cert_codothon.png", pdf: "assets/certificates/technovate_codothon.pdf", notes: "Inter-collegiate coding competition." },
    { id: "sololearn-python", title: "Introduction to Python", issuer: "SoloLearn", date: "10 Oct 2026", credentialId: "CC-JY4OEIJY", badge: "PROGRAMMING", theme: "grad-rose", image: "images/cert_sololearn.png", pdf: "assets/certificates/sololearn_python.pdf", notes: "Python fundamentals." },
    { id: "oasis-internship", title: "Web Development Internship", issuer: "Oasis Infobyte", date: "05 Sep 2026", credentialId: "OIB/R2/IP2701", badge: "FELLOWSHIP", theme: "grad-blue", image: "images/cert_oasis.png", pdf: "assets/certificates/oasis_infobyte_offer.pdf", notes: "1-month Web Development & Designing fellowship offer." }
  ]
};

document.addEventListener("DOMContentLoaded", function () {
  var splash = document.getElementById("introSplash");
  var skipBtn = document.getElementById("skipIntroBtn");
  if (splash) {
    var dismiss = function () { splash.classList.add("hide"); };
    if (skipBtn) skipBtn.onclick = dismiss;
    setTimeout(dismiss, 2600);
  }

  var pg = document.getElementById("originalsTrack");
  if (pg) {
    var cards = window.PORTFOLIO_DATA.projects.map(function (p) {
      return '<div class="original-card ' + p.theme + '">' +
        '<span class="original-year">' + p.year + '</span>' +
        '<div><div class="small text-uppercase fw-bold opacity-75 mb-1">' + p.category + '</div>' +
        '<h3 class="h3 fw-bold mb-2">' + p.title + '</h3>' +
        '<p class="small text-light opacity-75 mb-3">' + p.summary + '</p>' +
        '<div>' + p.tech.map(function (t) { return '<span class="tech-pill">' + t + '</span>'; }).join("") + '</div></div>' +
        '<div class="d-flex gap-2 mt-3">' +
        '<button class="btn btn-sm btn-light fw-bold" onclick="openProjectModal(\'' + p.id + '\')">View Project</button>' +
        '<a class="btn btn-sm btn-outline-light" href="' + p.github + '" target="_blank" rel="noopener">GitHub</a></div></div>';
    }).join("");
    pg.innerHTML = cards;
  }

  var cg = document.getElementById("certsTrack");
  if (cg) {
    cg.innerHTML = window.PORTFOLIO_DATA.certificates.map(function (c, i) {
      return '<div class="cert-sheet ' + c.theme + '">' +
        '<div><div class="d-flex justify-content-between align-items-center mb-2">' +
        '<span class="tech-pill mb-0 fw-bold">' + c.badge + '</span><span class="small opacity-75">0' + (i + 1) + '</span></div>' +
        '<h3 class="h5 fw-bold mb-1">' + c.title + '</h3><div class="small opacity-75">' + c.issuer + '</div></div>' +
        '<div class="d-flex justify-content-between align-items-center mt-3">' +
        '<span class="small opacity-75">' + c.date + '</span>' +
        '<a class="btn btn-sm btn-light fw-bold" href="certificate.html?id=' + encodeURIComponent(c.id) + '">View Certificate</a></div></div>';
    }).join("");
  }

  document.querySelectorAll("[data-scroll-target]").forEach(function (btn) {
    btn.onclick = function () {
      var el = document.getElementById(btn.getAttribute("data-scroll-target"));
      if (el) el.scrollBy({ left: Number(btn.getAttribute("data-dir") || 1) * 360, behavior: "smooth" });
    };
  });

  var episodes = [
    { ep: "CHAPTER 01 • PROFILE", title: "DEEPTHI LH", sub: "B.E. CSE (5th Sem) • Rajeev Institute of Technology, Hassan", cards: [{ k: "USN", v: "4RA24CS028" }, { k: "Origin", v: "Kodagu, Karnataka" }, { k: "Born", v: "3rd May 2006" }, { k: "Focus", v: "Full-Stack & AI" }] },
    { ep: "CHAPTER 02 • EDUCATION", title: "ACADEMIC PATH", sub: "From Kodlipet & Periyapatna to RIT Hassan", cards: [{ k: "B.E. CSE", v: "RIT Hassan (2024–2028)" }, { k: "12th (PU)", v: "BGS PU College — 93%" }, { k: "10th (SSLC)", v: "SKS High School — 94.88%" }, { k: "Status", v: "Fresher" }] },
    { ep: "CHAPTER 03 • TECH STACK", title: "FULL-STACK & AI", sub: "Database schema design through cloud deployment", cards: [{ k: "Frontend", v: "HTML5, CSS3, Bootstrap 5, JS" }, { k: "Backend", v: "Python, Flask, Django, PHP, Java" }, { k: "Data", v: "MySQL (3307), SQLite" }, { k: "Tools", v: "OpenCV, Git, Render" }] },
    { ep: "CHAPTER 04 • ORIGINALS", title: "8+ PROJECTS", sub: "Privacy, AI chatbots & campus web apps", cards: [{ k: "Privacy", v: "Snap Vanish" }, { k: "AI", v: "SchemeSathi AI & NEXA AI" }, { k: "Portals", v: "CampusNaukri & JDG Club" }, { k: "Vision", v: "AI Smart Attendance" }] },
    { ep: "CHAPTER 05 • CERTIFIED", title: "7 CREDENTIALS", sub: "Hackathons, fellowships & verified courses", cards: [{ k: "Hackathon", v: "CODESTORM-2026" }, { k: "Competition", v: "TECHNOVATE-26" }, { k: "Fellowship", v: "Oasis Infobyte" }, { k: "Courses", v: "Infosys Springboard & SoloLearn" }] },
    { ep: "CHAPTER 06 • CONNECT", title: "CONTACT ME", sub: "Open to internships & collaborations", cards: [{ k: "Email", v: "deepthihalappa621@gmail.com" }, { k: "GitHub", v: "deepthihalappa621-beep" }, { k: "LinkedIn", v: "deepthi-halappa-a84998334" }, { k: "Instagram", v: "@deepthi_halappa" }] }
  ];
  var player = document.getElementById("episodePlayer");
  var idx = 0, playing = true, prog = 0, timer = null;
  function renderEp(n) {
    idx = (n + episodes.length) % episodes.length; prog = 0;
    var e = episodes[idx];
    document.getElementById("epTag").textContent = e.ep;
    document.getElementById("epTitle").textContent = e.title;
    document.getElementById("epSub").textContent = e.sub;
    document.getElementById("epLines").innerHTML = e.cards.map(function (c) {
      return '<div class="ep-bento-card"><div class="ep-bento-label">' + c.k + '</div><div class="ep-bento-value">' + c.v + '</div></div>';
    }).join("");
    document.querySelectorAll(".ep-seg>i").forEach(function (bar, k) { bar.style.width = k < idx ? "100%" : "0%"; });
  }
  function tick() {
    clearInterval(timer);
    timer = setInterval(function () {
      if (!playing || player.classList.contains("d-none")) return;
      prog += 2.6;
      var bars = document.querySelectorAll(".ep-seg>i");
      if (bars[idx]) bars[idx].style.width = Math.min(100, prog) + "%";
      if (prog >= 100) renderEp(idx + 1);
    }, 60);
  }
  function openEp(s) { player.classList.remove("d-none"); playing = true; document.getElementById("epToggle").textContent = "Pause"; renderEp(s || 0); tick(); }
  function closeEp() { player.classList.add("d-none"); playing = false; clearInterval(timer); }
  document.querySelectorAll("[data-play-ep]").forEach(function (el) { el.onclick = function () { openEp(Number(el.getAttribute("data-play-ep") || 0)); }; });
  document.getElementById("epClose").onclick = closeEp;
  document.getElementById("epToggle").onclick = function () { playing = !playing; this.textContent = playing ? "Pause" : "Play"; };
  document.getElementById("epPrev").onclick = function () { renderEp(idx - 1); };
  document.getElementById("epNext").onclick = function () { renderEp(idx + 1); };
});

function openProjectModal(id) {
  var p = window.PORTFOLIO_DATA.projects.find(function (x) { return x.id === id; });
  if (!p) return;
  document.getElementById("pmTitle").textContent = p.title;
  document.getElementById("pmMeta").textContent = p.year + " • " + p.category + " • " + p.repo;
  document.getElementById("pmBody").innerHTML =
    '<p class="text-secondary">' + p.summary + '</p>' +
    '<ul class="text-secondary small">' + p.features.map(function (f) { return '<li>' + f + '</li>'; }).join("") + '</ul>' +
    '<div class="mt-3">' + p.tech.map(function (t) { return '<span class="tech-pill">' + t + '</span>'; }).join("") + '</div>';
  document.getElementById("pmGithub").href = p.github;
  new bootstrap.Modal(document.getElementById("projectModal")).show();
}
