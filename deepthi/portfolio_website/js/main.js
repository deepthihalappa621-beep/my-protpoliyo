/* ==========================================================================
   DPH — PORTFOLIO INTERACTIONS & DATA
   ========================================================================== */

const PORTFOLIO_DATA = {
  projects: [
    {
      id: "schemesathi",
      title: "SchemeSathi AI",
      category: "AI & Machine Learning",
      badge: "Flask • Multilingual AI",
      summary: "AI-powered government scheme and scholarship discovery chatbot supporting English, Hindi, and Kannada with voice input and document uploads.",
      tech: ["Python", "Flask", "LLM APIs", "Speech-to-Text", "HTML5/CSS3", "Bootstrap 5"],
      features: [
        "Sector, state, and eligibility category filtering",
        "Multilingual conversational UI (English, Hindi, Kannada)",
        "Voice query support and document context upload"
      ],
      github: "https://github.com/",
      demo: "#projects"
    },
    {
      id: "nexa-ai",
      title: "NEXA AI (Nexora)",
      category: "AI & Machine Learning",
      badge: "Multi-Model Assistant",
      summary: "Unified Flask chatbot platform integrating multiple AI model providers with SQLite persistence, authentication, and file analysis.",
      tech: ["Python", "Flask", "SQLite", "REST APIs", "JavaScript"],
      features: [
        "Multi-provider model switching and conversation history",
        "Authenticated user workspaces and document uploads",
        "Clean glassmorphic chat interface with export support"
      ],
      github: "https://github.com/",
      demo: "#projects"
    },
    {
      id: "campusnaukri",
      title: "CampusNaukri Portal",
      category: "Full Stack Development",
      badge: "PHP • MySQL • Render",
      summary: "Student registration and campus recruitment portal engineered with relational MySQL schemas, Bootstrap 5, and cloud deployment.",
      tech: ["PHP", "MySQL", "Bootstrap 5", "jQuery", "XAMPP"],
      features: [
        "Role-based student and recruiter onboarding flows",
        "Searchable job listings and application tracking",
        "Prepared for local XAMPP and cloud Render hosting"
      ],
      github: "https://github.com/",
      demo: "#projects"
    },
    {
      id: "smart-attendance",
      title: "AI Smart Attendance System",
      category: "AI & Machine Learning",
      badge: "OpenCV • Flask • MySQL",
      summary: "Automated classroom attendance system using real-time computer vision face recognition and MySQL reporting dashboards.",
      tech: ["Python", "OpenCV", "Flask", "MySQL", "HTML5"],
      features: [
        "Live camera detection and duplicate-entry prevention",
        "Session-wise attendance logs and CSV export",
        "Faculty review dashboard with instant filtering"
      ],
      github: "https://github.com/",
      demo: "#projects"
    },
    {
      id: "jdg-portal",
      title: "JDG Club — RIT Hassan Portal",
      category: "Web Development",
      badge: "Flask • OAuth • RBAC",
      summary: "Community and event portal built with Flask, SQLite, Google OAuth integration, and CSRF-protected role-based dashboards.",
      tech: ["Python", "Flask", "SQLite", "Google OAuth", "CSS3"],
      features: [
        "Secure authentication and role-based permissions",
        "Club announcements, member directory, and RSVP flows",
        "Responsive dark UI tailored for campus clubs"
      ],
      github: "https://github.com/",
      demo: "#projects"
    },
    {
      id: "neem-patent-case",
      title: "EP 0436257 Case Study & Bio-Data Suite",
      category: "Academic Projects",
      badge: "Research • Web Tech",
      summary: "Academic IP & bio-piracy case study presentation alongside a responsive 3-page Resume & Bio-data web assignment.",
      tech: ["HTML5", "CSS3", "JavaScript", "jQuery", "Research"],
      features: [
        "Structured 12-slide analysis on traditional knowledge & IPR",
        "Multi-page semantic web layout (index, resume, biodata)",
        "Clear visual hierarchy and citation-ready summaries"
      ],
      github: "https://github.com/",
      demo: "#projects"
    }
  ],

  certificates: [
    {
      title: "CODESTORM-2026 Participation",
      issuer: "GDG on Campus • RIT Hassan (CSE)",
      date: "18 November 2026",
      image: "images/cert_codestorm.png",
      pdf: "assets/certificates/gdg_codestorm_2026.pdf",
      credentialId: "CS26171"
    },
    {
      title: "Computational Theory: Automata Theory",
      issuer: "Infosys Springboard",
      date: "15 November 2026",
      image: "images/cert_automata.png",
      pdf: "assets/certificates/infosys_comp_theory_automata.pdf",
      credentialId: "Infosys WingSpan Verified"
    },
    {
      title: "Computational Theory: Turing & Complexity",
      issuer: "Infosys Springboard",
      date: "14 November 2026",
      image: "images/cert_turing.png",
      pdf: "assets/certificates/infosys_comp_theory_turing.pdf",
      credentialId: "Infosys WingSpan Verified"
    },
    {
      title: "HTML5 — The Language",
      issuer: "Infosys Springboard",
      date: "14 November 2026",
      image: "images/cert_html5.png",
      pdf: "assets/certificates/infosys_html5.pdf",
      credentialId: "Infosys WingSpan Verified"
    },
    {
      title: "TECHNOVATE-26 Codothon",
      issuer: "Dept. of CSE, RIT Hassan",
      date: "14 October 2026",
      image: "images/cert_codothon.png",
      pdf: "assets/certificates/technovate_codothon.pdf",
      credentialId: "USN: 4RA24CS028"
    },
    {
      title: "Introduction to Python",
      issuer: "SoloLearn",
      date: "10 October 2026",
      image: "images/cert_sololearn.png",
      pdf: "assets/certificates/sololearn_python.pdf",
      credentialId: "CC-JY4OEIJY"
    },
    {
      title: "Web Development & Designing Internship",
      issuer: "Oasis Infobyte",
      date: "05 September 2026",
      image: "images/cert_oasis.png",
      pdf: "assets/certificates/oasis_infobyte_offer.pdf",
      credentialId: "OIB/R2/IP2701"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // Preloader
  const preloader = document.getElementById("preloader");
  setTimeout(() => preloader && preloader.classList.add("hidden"), 900);

  // Custom Cursor
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (dot && ring && window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    });
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    };
    animateRing();
    document.querySelectorAll("a, button, .glass-card").forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });
  }

  // Particles Canvas
  const canvas = document.getElementById("particles-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const count = Math.min(65, Math.floor(window.innerWidth / 24));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.6,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.6 + 0.2
      });
    }
    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 35, 60, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  // Typing Animation
  const roles = [
    "Computer Science Engineering Student | Full Stack Developer | AI Enthusiast",
    "Building AI Chatbots, Flask Web Apps & Relational Systems",
    "USN: 4RA24CS028 • Rajeev Institute of Technology, Hassan"
  ];
  const roleEl = document.getElementById("typedRole");
  let rIdx = 0, cIdx = 0, deleting = false;
  const typeLoop = () => {
    if (!roleEl) return;
    const current = roles[rIdx];
    roleEl.textContent = current.slice(0, cIdx);
    if (!deleting && cIdx < current.length) {
      cIdx++;
      setTimeout(typeLoop, 42);
    } else if (!deleting && cIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 2200);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(typeLoop, 20);
    } else {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
      setTimeout(typeLoop, 350);
    }
  };
  typeLoop();

  // Render Projects
  const projectsGrid = document.getElementById("projectsGrid");
  const renderProjects = (filter = "All") => {
    if (!projectsGrid) return;
    const list = filter === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(p => p.category === filter);
    projectsGrid.innerHTML = list.map(p => `
      <div class="col-md-6 col-lg-4">
        <div class="glass-card project-card">
          <div>
            <div class="project-thumb">
              <span class="project-category-tag">${p.category}</span>
              <div class="small text-uppercase text-danger fw-semibold">${p.badge}</div>
              <h4 class="h5 fw-bold mb-0 mt-1">${p.title}</h4>
            </div>
            <p class="text-secondary small">${p.summary}</p>
            <div class="mb-3">
              ${p.tech.map(t => `<span class="pill-badge">${t}</span>`).join("")}
            </div>
          </div>
          <div class="d-flex flex-wrap gap-2 pt-2">
            <button class="btn btn-sm btn-cinema-primary" onclick="openProjectModal('${p.id}')">Details</button>
            <a class="btn btn-sm btn-cinema-outline" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
            <a class="btn btn-sm btn-cinema-outline" href="${p.demo}">Live Demo</a>
          </div>
        </div>
      </div>
    `).join("");
  };
  renderProjects();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Render Certificates
  const certGrid = document.getElementById("certificatesGrid");
  if (certGrid) {
    certGrid.innerHTML = PORTFOLIO_DATA.certificates.map((c, i) => `
      <div class="col-md-6 col-lg-4">
        <div class="glass-card h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="cert-img-box">
              <img src="${c.image}" alt="${c.title}" loading="lazy">
            </div>
            <h4 class="h6 fw-bold mb-1">${c.title}</h4>
            <p class="small text-secondary mb-1">${c.issuer}</p>
            <p class="small text-danger mb-3">${c.date}</p>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-cinema-primary w-100" onclick="openCertModal(${i})">View Certificate</button>
            <a class="btn btn-sm btn-cinema-outline" href="${c.pdf}" download>PDF</a>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Scroll Reveal & Skill Bars
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-width]").forEach(bar => {
          bar.style.width = bar.dataset.width;
        });
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Navbar Scroll & Active Section Highlighting
  const navbar = document.querySelector(".navbar-cinema");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link-cinema");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar && navbar.classList.toggle("scrolled", y > 40);
    backToTop && backToTop.classList.toggle("show", y > 450);

    let current = "home";
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  });

  backToTop && backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Contact Form Handler
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form && form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    status.className = "alert alert-success mt-3 mb-0";
    status.textContent = `Thank you, ${name}! Your message has been prepared. Connect directly via email or LinkedIn below.`;
    form.reset();
  });
});

function openProjectModal(id) {
  const p = PORTFOLIO_DATA.projects.find(item => item.id === id);
  if (!p) return;
  document.getElementById("projectModalTitle").textContent = p.title;
  document.getElementById("projectModalBody").innerHTML = `
    <span class="pill-badge mb-3">${p.category}</span>
    <p class="text-secondary">${p.summary}</p>
    <h6 class="text-danger text-uppercase small fw-bold mt-3">Key Features</h6>
    <ul class="text-secondary small ps-3">
      ${p.features.map(f => `<li>${f}</li>`).join("")}
    </ul>
    <h6 class="text-danger text-uppercase small fw-bold mt-3">Technologies Used</h6>
    <div>${p.tech.map(t => `<span class="pill-badge">${t}</span>`).join("")}</div>
  `;
  document.getElementById("projectModalGithub").href = p.github;
  new bootstrap.Modal(document.getElementById("projectModal")).show();
}

function openCertModal(index) {
  const c = PORTFOLIO_DATA.certificates[index];
  if (!c) return;
  document.getElementById("certModalTitle").textContent = c.title;
  document.getElementById("certModalImg").src = c.image;
  document.getElementById("certModalMeta").textContent = `${c.issuer} • Issued ${c.date} • ${c.credentialId}`;
  document.getElementById("certModalPdf").href = c.pdf;
  new bootstrap.Modal(document.getElementById("certModal")).show();
}document.addEventListener('DOMContentLoaded',()=>{const sp=document.getElementById('introSplash');if(sp){enterBtn.onclick=()=>sp.classList.add('hide');setTimeout(()=>sp.classList.add('hide'),3200)}const slides=[{c:'01 / PROFILE',t:'DPH',s:'Rajeev Institute of Technology, Hassan (4RA24CS028)',b:'CSE Student | Full Stack Developer | AI Enthusiast',l:['Snap Vanish, SchemeSathi AI, NEXA AI, CampusNaukri','Python, Flask, Django, PHP, MySQL, Java, HTML/CSS/JS, Bootstrap, Git']},{c:'02 / CERTIFICATES',t:'Verified Credentials',s:'Infosys Springboard | SoloLearn | GDG RIT Hassan | Oasis Infobyte',b:'Click View Certificate on any card to open the full viewer page.',l:['CODESTORM-2026','TECHNOVATE-26','HTML5 & Computational Theory']}];const ov=document.getElementById('presentationOverlay');if(!ov)return;let i=0,play=true,p=0,spd=1,voice=false,tm;const speak=t=>{if(!voice||!speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=spd;speechSynthesis.speak(u)};const show=n=>{i=(n+slides.length)%slides.length;p=0;const s=slides[i];presChapter.textContent=s.c;presTitle.textContent=s.t;presSub.textContent=s.s;presBody.textContent=s.b;presBullets.innerHTML=s.l.map(x=>'<li>'+x+'</li>').join('');presBar.style.width='0%';speak(s.t+'. '+s.b)};const start=()=>{clearInterval(tm);tm=setInterval(()=>{if(!play||ov.classList.contains('d-none'))return;p+=1.3*spd;presBar.style.width=Math.min(100,p)+'%';if(p>=100)show(i+1)},60)};document.querySelectorAll('[data-open-presentation]').forEach(b=>b.onclick=()=>{ov.classList.remove('d-none');play=true;presPlay.textContent='Pause';show(0);start()});presClose.onclick=()=>{ov.classList.add('d-none');play=false;clearInterval(tm);speechSynthesis&&speechSynthesis.cancel()};presPrev.onclick=()=>show(i-1);presNext.onclick=()=>show(i+1);presPlay.onclick=()=>{play=!play;presPlay.textContent=play?'Pause':'Play'};presSpeed.onclick=()=>{spd=spd===1?1.5:spd===1.5?2:1;presSpeed.textContent=spd+'x'};presVoice.onclick=()=>{voice=!voice;presVoice.textContent=voice?'Voice: ON':'Voice: OFF';if(voice)show(i)}});
document.addEventListener('DOMContentLoaded',()=>{const sp=document.getElementById('introSplash');if(sp){const go=()=>sp.classList.add('hide');const eb=document.getElementById('enterBtn');if(eb)eb.onclick=go;setTimeout(go,3400)}if(window.PORTFOLIO_DATA&&Array.isArray(window.PORTFOLIO_DATA.projects)){const extra=[{id:'kodagu-ecotrail',title:'Kodagu EcoTrail Planner',category:'Web Development',badge:'Concept - Non-GitHub',repo:'local-concept/kodagu-ecotrail',github:'https://github.com/',demo:'#projects',updated:'Dec 2026',summary:'Concept web planner for Kodagu trails, weather tips, and homestay checklists.',tech:['HTML5','CSS3','JavaScript','Bootstrap 5'],features:['Offline checklist storage','Route difficulty filters','Mobile-first layout']},{id:'studypulse-vault',title:'StudyPulse Notes Vault',category:'Academic Projects',badge:'Prototype - Non-GitHub',repo:'local-concept/studypulse-vault',github:'https://github.com/',demo:'#projects',updated:'Dec 2026',summary:'Local semester study organizer for syllabus tracking, PDFs, and revision cards.',tech:['Python','SQLite','HTML5','JavaScript'],features:['Semester & subject tags','Fast keyword search','Exportable study sheet']}];extra.forEach(x=>{if(!window.PORTFOLIO_DATA.projects.some(p=>p.id===x.id))window.PORTFOLIO_DATA.projects.push(x)})}});
document.addEventListener('DOMContentLoaded',()=>{const sp=document.getElementById('introSplash');if(sp){const go=()=>sp.classList.add('hide');const eb=document.getElementById('enterBtn');if(eb)eb.onclick=go;setTimeout(go,3400)}if(window.PORTFOLIO_DATA&&Array.isArray(window.PORTFOLIO_DATA.projects)){const extra=[{id:'kodagu-ecotrail',title:'Kodagu EcoTrail Planner',category:'Web Development',badge:'Concept',repo:'local/kodagu-ecotrail',github:'https://github.com/',demo:'#projects',updated:'Dec 2026',summary:'Offline-first Kodagu trail and homestay checklist concept.',tech:['HTML5','CSS3','JS','Bootstrap 5'],features:['Offline checklist','Difficulty filters','Responsive UI']},{id:'studypulse-vault',title:'StudyPulse Notes Vault',category:'Academic Projects',badge:'Prototype',repo:'local/studypulse-vault',github:'https://github.com/',demo:'#projects',updated:'Dec 2026',summary:'Local semester notes and revision card organizer.',tech:['Python','SQLite','HTML5','JS'],features:['Subject tags','Instant search','Export sheet']}];extra.forEach(x=>{if(!window.PORTFOLIO_DATA.projects.some(p=>p.id===x.id))window.PORTFOLIO_DATA.projects.push(x)})}});
document.addEventListener("DOMContentLoaded",function(){var sp=document.getElementById("introSplash");if(!sp)return;setTimeout(function(){sp.classList.add("hide");},2600);setTimeout(function(){sp.remove();},3550);});

document.addEventListener("DOMContentLoaded",function(){var sp=document.getElementById("introSplash");if(!sp)return;setTimeout(function(){sp.classList.add("hide");},2600);setTimeout(function(){sp.remove();},3550);});


