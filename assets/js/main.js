
  // ── CURSOR ──
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx+'px'; cursor.style.top = my+'px'; });
  function animRing() { rx += (mx-rx)*0.12; ry += (my-ry)*0.12; cursorRing.style.left = rx+'px'; cursorRing.style.top = ry+'px'; requestAnimationFrame(animRing); }
  animRing();
  document.querySelectorAll('a,button,.skill-card,.project-card,.service-item').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.width='20px'; cursor.style.height='20px'; cursorRing.style.width='60px'; cursorRing.style.height='60px'; cursorRing.style.borderColor='var(--accent3)'; });
    el.addEventListener('mouseleave', () => { cursor.style.width='12px'; cursor.style.height='12px'; cursorRing.style.width='40px'; cursorRing.style.height='40px'; cursorRing.style.borderColor='var(--accent2)'; });
  });

  // ── TYPING ──
  const phrases = ['Shamima', 'Web Designer', 'Front-End Dev', 'Creative Mind'];
  let pi = 0, ci = 0, del = false;
  const tel = document.getElementById('typingEl');
  function type() {
    const word = phrases[pi];
    tel.textContent = del ? word.substring(0, ci--) : word.substring(0, ci++);
    if (!del && ci === word.length + 1) { del = true; setTimeout(type, 1800); return; }
    if (del && ci === 0) { del = false; pi = (pi+1) % phrases.length; }
    setTimeout(type, del ? 60 : 110);
  }
  type();

  // ── NAVBAR SCROLL ──
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  });

  // ── HAMBURGER ──
  function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
  }
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  }));

  // ── YEAR ──
  document.getElementById('year').textContent = new Date().getFullYear();

  // ── REVEAL ON SCROLL ──
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  // ── SKILL BARS ──
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skills-grid').forEach(g => barObs.observe(g));

  // ── COUNT UP ──
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('[data-count]').forEach(el => {
          const target = +el.dataset.count;
          let cur = 0;
          const step = target / 40;
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            el.textContent = Math.floor(cur) + '+';
          }, 40);
        });
        countObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.hero-stats').forEach(el => countObs.observe(el));

  // ── ACTIVE NAV LINK ──
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#'+cur ? 'var(--text)' : '';
    });
  });

  // ── FILTER BTNS ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ── FORM SUBMIT ──
  document.querySelector('.btn-submit').addEventListener('click', function() {
    this.textContent = '✓ Message Sent!';
    this.style.background = 'linear-gradient(135deg,#10b981,#059669)';
    setTimeout(() => {
      this.innerHTML = 'Send Message <i class="bi bi-send-fill" style="margin-left:0.5rem"></i>';
      this.style.background = '';
    }, 3000);
  });
