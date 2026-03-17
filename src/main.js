// main.js — Dinesh Kumar Portfolio — ALL 7 BUGS FIXED
import './styles/global.css';
import './styles/Landing.css';
import './styles/Cursor.css';

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// ─── HTML ─────────────────────────────────────────────────────────────────
document.getElementById('app').innerHTML = `
  <div class="cursor-main" id="cursor"></div>

  <nav id="nav">
    <a href="#" class="nav-brand" id="navBrand">D K</a>
    <a href="mailto:dineshkumar04workspace@gmail.com" class="nav-email">
      dineshkumar04workspace@gmail.com
    </a>
    <div class="nav-links">
      <a href="#about" data-nav>ABOUT</a>
      <a href="#work" data-nav>WORK</a>
      <a href="#contact" data-nav>CONTACT</a>
    </div>
  </nav>

  <div id="sidebar">
    <a href="https://github.com/Danedie04" target="_blank" class="sidebar-icon" aria-label="GitHub">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
    </a>
    <a href="https://linkedin.com/in/dinesh-kumar-429968200/" target="_blank" class="sidebar-icon" aria-label="LinkedIn">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    </a>
    <a href="https://twitter.com" target="_blank" class="sidebar-icon" aria-label="X/Twitter">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    </a>
    <a href="https://instagram.com" target="_blank" class="sidebar-icon" aria-label="Instagram">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.759 6.162-6.162S15.403 5.838 12 5.838zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    </a>
  </div>

  <a href="/resume.pdf" target="_blank" id="resume-btn">
    RESUME
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
    </svg>
  </a>

  <!-- LANDING -->
  <section class="landing-section" id="landing">
    <div class="landing-circle1"></div>
    <div class="landing-circle2"></div>
    <div class="nav-fade"></div>

    <!-- FIX 4: Hero text with explicit show class triggered after loader -->
    <div class="hero-left" id="heroLeft">
      <p class="hello">Hello! I'm</p>
      <h1 class="name">DINESH<br>KUMAR</h1>
    </div>

    <div class="character-model" id="charModel">
      <div class="character-rim"></div>
    </div>

    <div class="hero-right" id="heroRight">
      <p class="a-creative">A Creative</p>
      <div>
        <span class="designer">DEVELOPER</span>
        <span class="developer">DESIGNER</span>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section class="section" id="about">
    <div class="about-content">
      <span class="about-label reveal">ABOUT ME</span>
      <p class="about-text reveal reveal-delay-1">
        I'm a passionate frontend developer &amp; designer from Tamil Nadu, India —
        with a strong background in creating responsive, visually compelling, and
        user-friendly web experiences. Skilled in HTML, CSS, JavaScript, and React,
        with hands-on experience in cloud platforms, UI/UX design, and automation.
        Driven by curiosity, I always try to explore and learn new skills.
      </p>
    </div>
  </section>

  <!-- WHAT I DO -->
  <section class="section" id="what-i-do">
    <div class="what-left">
      <h2 class="what-heading reveal">WHAT<br>I <span class="do">DO</span></h2>
    </div>
    <div class="what-right">
      <div class="service-item reveal">
        <div class="service-corner tl"></div><div class="service-corner tr"></div>
        <div class="service-corner bl"></div><div class="service-corner br"></div>
        <h3 class="service-title">DEVELOP</h3>
        <p class="service-sub">Description</p>
        <p class="service-desc">Started building websites with HTML, CSS and JavaScript — now I craft them with React, Next.js, Python, and a little bit of magic!</p>
        <div class="service-toggle">∨</div>
      </div>
      <div class="service-item reveal reveal-delay-1">
        <div class="service-corner tl"></div><div class="service-corner tr"></div>
        <div class="service-corner bl"></div><div class="service-corner br"></div>
        <h3 class="service-title">DESIGN</h3>
        <p class="service-sub">Description</p>
        <p class="service-desc">I started designing as my hobby, but like all good hobbies, it slowly crept into my career — now it won't leave me alone!</p>
        <div class="service-toggle">∨</div>
      </div>
      <div class="service-item reveal reveal-delay-2">
        <div class="service-corner tl"></div><div class="service-corner tr"></div>
        <div class="service-corner bl"></div><div class="service-corner br"></div>
        <h3 class="service-title">AUTOMATE</h3>
        <p class="service-sub">Description</p>
        <p class="service-desc">From Python scripts to cloud workflows — I build automation tools that eliminate repetitive work and scale operations efficiently.</p>
        <div class="service-toggle">∨</div>
      </div>
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section class="section" id="experience">
    <h2 class="exp-title reveal">My career &amp; <span>experience</span></h2>
    <div class="exp-timeline">
      <div class="exp-item reveal">
        <div class="exp-left">
          <div class="exp-role">Network Engineer</div>
          <div class="exp-company">Techglora Integrated Services</div>
        </div>
        <div class="exp-year-col">
          <div class="exp-year">2024</div>
          <div class="exp-dot"></div>
        </div>
        <div class="exp-right">Achieved 72% improvement in service efficiency coordinating field service support. Developed service logs improving compliance and customer satisfaction by 92%.</div>
      </div>
      <div class="exp-item reveal reveal-delay-1">
        <div class="exp-left">
          <div class="exp-role">Project Manager</div>
          <div class="exp-company">Kaynes Technology Pvt Ltd</div>
        </div>
        <div class="exp-year-col">
          <div class="exp-year">2024</div>
          <div class="exp-dot"></div>
        </div>
        <div class="exp-right">Managed warehouse operations ensuring 99.5% order accuracy. Improved staff productivity by 30% and reduced shipping costs by 15%.</div>
      </div>
      <div class="exp-item reveal reveal-delay-2">
        <div class="exp-left">
          <div class="exp-role">Frontend Developer</div>
          <div class="exp-company">Freelance / Personal Projects</div>
        </div>
        <div class="exp-year-col">
          <div class="exp-year">NOW</div>
          <div class="exp-dot active"></div>
        </div>
        <div class="exp-right">Building interactive 3D web apps, AI-powered tools, and automation scripts. Exploring React, Next.js, Three.js, GSAP, and cloud deployment on GCP.</div>
      </div>
      <div class="exp-item reveal reveal-delay-2">
        <div class="exp-left">
          <div class="exp-role">B.E. Computer Science</div>
          <div class="exp-company">Anna University</div>
        </div>
        <div class="exp-year-col">
          <div class="exp-year">2023</div>
          <div class="exp-dot"></div>
        </div>
        <div class="exp-right">Bachelor of Engineering in Computer Science, GPA 7.6/10. Won multiple awards in debate and public speaking at college tech festivals.</div>
      </div>
    </div>
  </section>

  <!-- WORK -->
  <section class="section" id="work">
    <div class="work-header">
      <h2 class="work-title reveal">My <span>Work</span></h2>
    </div>
    <div class="work-scroll-container">
      <div class="work-track" id="workTrack">
        ${workItem('01','AI Photobooth Web App','AI &amp; Web Development','Next.js, Python, TensorFlow, Google Cloud Platform')}
        ${workItem('02','ClipCalendar Memory App','Web App &amp; UX','React, Node.js, MongoDB, AWS, Tailwind CSS')}
        ${workItem('03','Interactive 3D Portfolio','3D &amp; Creative Dev','Three.js, GSAP, React, Vite, Lenis Smooth Scroll')}
        ${workItem('04','Automation Tools Suite','Python &amp; Automation','Python, Selenium, FastAPI, Docker, Bash Scripting')}
        ${workItem('05','Field Service Improvement','Network &amp; Operations','Network Diagnostics, Workflow Optimization, Support')}
      </div>
    </div>
  </section>

  <!-- TECH STACK -->
  <section class="section" id="tech-stack">
    <div class="tech-title">MY TECH STACK</div>
    <canvas id="tech-canvas"></canvas>
  </section>

  <!-- CONTACT -->
  <section class="section" id="contact">
    <h2 class="contact-title reveal">CONTACT</h2>
    <div class="contact-grid">
      <div>
        <p class="contact-col-label">Email</p>
        <p class="contact-value"><a href="mailto:dineshkumar04workspace@gmail.com">dineshkumar04workspace@gmail.com</a></p>
        <br>
        <p class="contact-col-label">Location</p>
        <p class="contact-value">Tamil Nadu, India</p>
        <br>
        <p class="contact-col-label">Phone</p>
        <p class="contact-value"><a href="tel:+919600052851">+91 9600052851</a></p>
      </div>
      <div>
        <p class="contact-col-label">Social</p>
        <div class="social-list">
          <a href="https://github.com/Danedie04" target="_blank">Github <span class="arrow">↗</span></a>
          <a href="https://linkedin.com/in/dinesh-kumar-429968200/" target="_blank" class="active-link">Linkedin <span class="arrow">↗</span></a>
          <a href="https://twitter.com" target="_blank">Twitter <span class="arrow">↗</span></a>
          <a href="https://instagram.com" target="_blank">Instagram <span class="arrow">↗</span></a>
        </div>
      </div>
      <div>
        <p class="contact-credit">Designed and Developed<br>by <a href="#">Dinesh Kumar</a></p>
        <p class="contact-copy">© 2026</p>
      </div>
    </div>
  </section>
`;

function workItem(num, name, type, tools) {
  return `<div class="work-item">
    <div class="work-item-left">
      <div class="work-num">${num}</div>
      <div class="work-name">${name}</div>
      <div class="work-type">${type}</div>
      <div class="work-tools-label">Tools and features</div>
      <div class="work-tools">${tools}</div>
    </div>
    <div class="work-item-right">
      <div class="work-img">
        <div class="work-img-placeholder">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span>Live Demo</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ─── BOOT ─────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initLoader();
});

// ─── CURSOR ──────────────────────────────────────────────────────────────
function initCursor() {
  const cur = document.getElementById('cursor');
  document.addEventListener('mousemove', e => {
    cur.style.top = e.clientY + 'px';
    cur.style.left = e.clientX + 'px';
  });
  document.addEventListener('mouseleave', () => cur.classList.add('cursor-disable'));
  document.addEventListener('mouseenter', () => cur.classList.remove('cursor-disable'));
  // Re-attach hover on any new elements
  const addHover = () => {
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => cur.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cur.classList.remove('cursor-hover'));
    });
  };
  addHover();
  new MutationObserver(addHover).observe(document.body, { childList: true, subtree: true });
}

// ─── LOADER ───────────────────────────────────────────────────────────────
function initLoader() {
  const overlay = document.createElement('div');
  overlay.id = 'loader';
  overlay.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:24px;">
      <div id="ld-name" style="font-family:Inter,sans-serif;font-size:clamp(2rem,6vw,4.5rem);font-weight:800;letter-spacing:-0.02em;display:flex;"></div>
      <div style="width:200px;height:1px;background:rgba(255,255,255,0.08);border-radius:2px;overflow:hidden;">
        <div id="ld-bar" style="height:100%;background:linear-gradient(90deg,#7c3aed,#c481ff);transform:scaleX(0);transform-origin:left;transition:transform 1.8s cubic-bezier(0.19,1,0.22,1);"></div>
      </div>
      <span id="ld-pct" style="font-size:11px;color:rgba(196,129,255,0.6);letter-spacing:0.12em;font-family:Inter,sans-serif;">0%</span>
    </div>`;
  Object.assign(overlay.style, {
    position:'fixed',inset:'0',background:'#0a0a0a',zIndex:'99999',
    display:'flex',alignItems:'center',justifyContent:'center',
    transition:'opacity 0.6s ease, transform 0.9s cubic-bezier(0.76,0,0.24,1)',
  });
  document.body.appendChild(overlay);

  const nameEl = document.getElementById('ld-name');
  const bar = document.getElementById('ld-bar');
  const pct = document.getElementById('ld-pct');

  // Animate name chars
  'Dinesh Kumar'.split('').forEach((c, i) => {
    const s = document.createElement('span');
    s.textContent = c === ' ' ? '\u00a0' : c;
    s.style.cssText = `display:inline-block;opacity:0;transform:translateY(50px);transition:opacity 0.5s ease ${i*0.045}s,transform 0.65s cubic-bezier(0.19,1,0.22,1) ${i*0.045}s;`;
    nameEl.appendChild(s);
  });
  requestAnimationFrame(() => {
    nameEl.querySelectorAll('span').forEach(s => { s.style.opacity='1'; s.style.transform='translateY(0)'; });
  });

  let prog = 0;
  const tick = setInterval(() => {
    prog = Math.min(prog + Math.random() * 14, 100);
    bar.style.transform = `scaleX(${prog/100})`;
    pct.textContent = Math.round(prog) + '%';
    if (prog >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        nameEl.querySelectorAll('span').forEach((s, i) => {
          s.style.transitionDelay = `${i*0.025}s`;
          s.style.opacity = '0'; s.style.transform = 'translateY(-30px)';
        });
        setTimeout(() => {
          overlay.style.opacity = '0';
          overlay.style.transform = 'translateY(-100%)';
          setTimeout(() => { overlay.remove(); initApp(); }, 700);
        }, 500);
      }, 350);
    }
  }, 80);
}

// ─── APP ──────────────────────────────────────────────────────────────────
let charScene = null;

function initApp() {
  // Show fixed UI
  document.getElementById('nav').classList.add('visible');
  document.getElementById('sidebar').classList.add('visible');
  document.getElementById('resume-btn').classList.add('visible');

  // FIX 4: Show hero text immediately after loader
  document.getElementById('heroLeft').classList.add('show');
  document.getElementById('heroRight').classList.add('show');

  // Lenis smooth scroll
  const lenis = new Lenis({
    duration: 1.4,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);

  // Smooth nav links
  document.querySelectorAll('[data-nav]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const el = document.querySelector(a.getAttribute('href'));
      if (el) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
    });
  });
  document.getElementById('navBrand')?.addEventListener('click', e => {
    e.preventDefault(); lenis.scrollTo(0);
  });

  // Load character
  initCharacter();

  // Scroll reveals
  const obs = new IntersectionObserver(
    es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Scroll-triggered camera modes & animations
  initScrollAnimations();

  // Work horizontal scroll
  initWorkScroll();

  // Tech balls lazy init
  const techObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      import('./lib/techBalls.js').then(({ initTechBalls }) => {
        initTechBalls(document.getElementById('tech-canvas'));
      });
      techObs.disconnect();
    }
  }, { threshold: 0.05 });
  const techEl = document.getElementById('tech-stack');
  if (techEl) techObs.observe(techEl);
}

// ─── CHARACTER ────────────────────────────────────────────────────────────
function initCharacter() {
  import('./lib/character.js').then(({ CharacterScene }) => {
    const modelEl = document.getElementById('charModel');
    if (!modelEl) return;
    charScene = new CharacterScene(modelEl);

    // FIX 4: Animate hero text in after character starts loading
    gsap.fromTo('#heroLeft',
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1.1, ease: 'expo.out', delay: 0.1 }
    );
    gsap.fromTo('#heroRight',
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 1.1, ease: 'expo.out', delay: 0.3 }
    );
  });
}

// ─── SCROLL ANIMATIONS ────────────────────────────────────────────────────
function initScrollAnimations() {
  // FIX 6: Section-aware camera modes
  ScrollTrigger.create({
    trigger: '#about',
    start: 'top 65%',
    onEnter: () => charScene?.setCameraMode('about'),
    onLeaveBack: () => charScene?.setCameraMode('hero'),
  });

  ScrollTrigger.create({
    trigger: '#what-i-do',
    start: 'top 65%',
    onEnter: () => charScene?.setCameraMode('whatido'),
    onLeaveBack: () => charScene?.setCameraMode('about'),
  });

  ScrollTrigger.create({
    trigger: '#experience',
    start: 'top 65%',
    onEnter: () => {
      charScene?.setCameraMode('hidden');
      gsap.to('.character-model', { opacity: 0, duration: 0.7, ease: 'expo.in' });
    },
    onLeaveBack: () => {
      charScene?.setCameraMode('whatido');
      gsap.to('.character-model', { opacity: 1, duration: 0.7, ease: 'expo.out' });
    },
  });
}

// ─── WORK HORIZONTAL SCROLL ───────────────────────────────────────────────
function initWorkScroll() {
  const track = document.getElementById('workTrack');
  if (!track) return;

  // Wait for layout to be ready
  requestAnimationFrame(() => {
    const totalW = track.scrollWidth;
    const viewW = window.innerWidth;
    const scrollDist = totalW - viewW;
    if (scrollDist <= 0) return;

    gsap.to(track, {
      x: -scrollDist,
      ease: 'none',
      scrollTrigger: {
        trigger: '#work',
        start: 'top top',
        end: `+=${scrollDist}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
  });
}
