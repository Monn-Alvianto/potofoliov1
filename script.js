// Interactivity: nav toggle, typing effect, skill animation, demo modal, contact handling, theme toggle
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  navToggle?.addEventListener("click", () => nav.classList.toggle("open"));

  // Modal
  const modal = document.getElementById("modal");
  const modalContent = document.querySelector(".modal-content");
  const modalClose = document.querySelector(".modal-close");
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Avatar click -> open profile preview in modal
  const avatar = document.getElementById("avatar");
  avatar?.addEventListener("click", () => {
    modalContent.innerHTML = `<img src="assets/profile-placeholder.svg" alt="Foto Raiha" class="avatar-large"><p style="text-align:center;margin-top:.6rem;">Halo — Raiha</p>`;
    modal.setAttribute("aria-hidden", "false");
  });

  // Project detail buttons
  document
    .querySelectorAll('[data-action="open"]')
    .forEach((btn) =>
      btn.addEventListener("click", () => openProject(btn.dataset.id))
    );

  function openProject(id) {
    modalContent.innerHTML = `<h3>Detail Projek ${id}</h3><p>Deskripsi singkat proyek dan link demo / repo.</p><p><strong>Teknologi:</strong> HTML, CSS, JS</p><p><a href="#" class="btn small" target="_blank">Lihat Demo</a> <a href="#" class="btn small">Repo</a></p>`;
    modal.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
  }

  // Typing effect
  class Typer {
    constructor(el, words = [], speed = 80, pause = 1500) {
      this.el = el;
      this.words = words;
      this.speed = speed;
      this.pause = pause;
      this.idx = 0;
      this.typing = true;
      this.loop();
    }
    async loop() {
      const word = this.words[this.idx % this.words.length];
      await this.type(word);
      await this.wait(this.pause);
      await this.delete();
      this.idx++;
      this.loop();
    }
    type(word) {
      return new Promise((res) => {
        let i = 0;
        const t = setInterval(() => {
          this.el.textContent = word.slice(0, ++i);
          if (i === word.length) {
            clearInterval(t);
            res();
          }
        }, this.speed);
      });
    }
    delete() {
      return new Promise((res) => {
        let i = this.el.textContent.length;
        const t = setInterval(() => {
          this.el.textContent = this.el.textContent.slice(0, --i);
          if (i === 0) {
            clearInterval(t);
            res();
          }
        }, this.speed / 2);
      });
    }
    wait(ms) {
      return new Promise((r) => setTimeout(r, ms));
    }
  }
  document
    .querySelectorAll(".typed")
    .forEach((el) => new Typer(el, el.dataset.words.split(",")));

  // Parallax on hero
  const hero = document.querySelector(".hero");
  hero?.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    document
      .querySelectorAll(".planet")
      .forEach(
        (el) =>
          (el.style.transform = `translate(${x * 8}px, ${
            y * 6
          }px) rotate(-12deg)`)
      );
  });

  // Skills animate on view
  const skillEls = document.querySelectorAll(".bar-fill");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          el.style.width = el.dataset.fill;
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.3 }
  );
  skillEls.forEach((s) => io.observe(s));

  // Demo button -> open modal with mini demo
  const demoBtn = document.getElementById("demoBtn");
  demoBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    openDemo();
  });
  function openDemo() {
    modalContent.innerHTML = `<div class="modal-body demo"><h3>Mini Demo — Orbit</h3><canvas class="demo-canvas" id="demoCanvas"></canvas><p>Tekan dan geser untuk melihat orbit sederhana.</p></div>`;
    modal.setAttribute("aria-hidden", "false");
    startDemoCanvas();
  }

  // Simple canvas orbit demo
  function startDemoCanvas() {
    const canvas = document.getElementById("demoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    function resize() {
      canvas.width = canvas.clientWidth;
      canvas.height = 160;
    }
    resize();
    window.addEventListener("resize", resize);
    let t = 0;
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2,
        cy = canvas.height / 2;
      ctx.fillStyle = "#0b1220";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // planet
      ctx.beginPath();
      ctx.fillStyle = "#6ad1ff";
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      // satellite
      const sx = cx + Math.cos(t / 20) * 50;
      const sy = cy + Math.sin(t / 20) * 28;
      ctx.beginPath();
      ctx.fillStyle = "#ffd89b";
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      t += 1;
      if (modal.getAttribute("aria-hidden") === "false")
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Contact form handling — consolidated below with toast & confetti (removed duplicate)
  // (See enhanced handler later in file.)

  // Quick contact opens form section
  document.getElementById("contactQuick")?.addEventListener("click", () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });

  // Theme toggle
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved === "light") root.classList.add("light");
  themeToggle?.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem(
      "theme",
      root.classList.contains("light") ? "light" : "dark"
    );
  });

  // Contact form handling (simple)
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(contactForm);
    const name = fd.get("name");
    const msgEl = contactForm.querySelector(".form-msg");
    if (!name || !fd.get("email") || !fd.get("message")) {
      msgEl.textContent = "Harap lengkapi semua kolom.";
      return;
    }
    msgEl.textContent = "Mengirim…";
    setTimeout(() => {
      msgEl.textContent = "Terima kasih! Pesan Anda telah terkirim.";
      contactForm.reset();
    }, 900);
  });

  // Close modal with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal.setAttribute("aria-hidden", "true");
    }
  });

  // Quick contact button
  document.getElementById("contactQuick")?.addEventListener("click", () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });

  // CV handlers removed (restored simple download link)

  /* Canvas Starfield */
  (function initStarfield() {
    const canvas = document.getElementById("star-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [],
      shooting = [];
    let width = window.innerWidth,
      height = window.innerHeight;
    let dpr = Math.max(1, window.devicePixelRatio || 1);
    let mouseX = width / 2,
      mouseY = height / 2;
    let isMobile = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    function resize() {
      dpr = Math.max(1, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile =
        width < 700 || "ontouchstart" in window || navigator.maxTouchPoints > 0;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    }
    function initStars() {
      stars = [];
      const density = isMobile ? 22000 : 12000;
      const min = isMobile ? 40 : 80;
      const count = Math.max(min, Math.floor((width * height) / density));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * (isMobile ? 1.1 : 1.6) + 0.1,
          speed:
            Math.random() * (isMobile ? 0.03 : 0.05) +
            (isMobile ? 0.005 : 0.01),
          baseAlpha: Math.random() * 0.5 + 0.25,
          phase: Math.random() * Math.PI * 2,
          twinkle: Math.random() * 0.02 + 0.004,
        });
      }
    }
    function createShootingStar() {
      if (isMobile && Math.random() < 0.5) return;
      shooting.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        vx: (Math.random() * 2 + 4) * (isMobile ? 0.7 : 1),
        vy: (Math.random() * 0.5 - 0.25) * (isMobile ? 0.7 : 1),
        life: 0,
        maxLife: Math.random() * 60 + 40,
      });
    }
    let raf;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      // faint nebula overlay
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "rgba(10,14,20,0.08)");
      g.addColorStop(1, "rgba(7,10,18,0.06)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      // stars
      for (const s of stars) {
        s.y += s.speed * (1 + ((mouseY - height / 2) / height) * 0.3);
        s.phase += s.twinkle;
        if (s.y > height) s.y = -2;
        const alpha = s.baseAlpha * (0.6 + 0.4 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.arc(
          s.x + (mouseX - width / 2) * 0.02,
          s.y + (mouseY - height / 2) * 0.02,
          s.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      // shooting stars
      const shootChance = isMobile ? 0.001 : 0.003;
      const maxShoot = isMobile ? 1 : 3;
      if (Math.random() < shootChance && shooting.length < maxShoot)
        createShootingStar();
      for (let i = shooting.length - 1; i >= 0; i--) {
        const sh = shooting[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;
        ctx.beginPath();
        const len = isMobile ? 12 : 18;
        const opacity = 0.9 * (1 - sh.life / sh.maxLife);
        ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
        ctx.lineWidth = isMobile ? 1.4 : 2;
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * len, sh.y - sh.vy * len);
        ctx.stroke();
        if (sh.life > sh.maxLife || sh.x > width + 50 || sh.y < -50)
          shooting.splice(i, 1);
      }
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        if (enabled) raf = requestAnimationFrame(draw);
      }
    });

    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let enabled = !prefersReduce;
    if (!enabled) {
      // hide canvas when reduced motion is requested
      canvas.classList.add("hidden");
    } else {
      canvas.classList.remove("hidden");
      raf = requestAnimationFrame(draw);
    }
    // initialize state
    resize();
  })();
});
