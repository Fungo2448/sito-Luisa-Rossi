/* ===================================================
   LUISA ROSSI — WEDDING PLANNER
   Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navigation scroll ──────────────────────────────
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile menu ────────────────────────────────────
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Active nav link ────────────────────────────────
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ── Scroll fade-in animations ──────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── Letter-timeline testimonial carousel ──────────
  const tlQuotes = [
    { t: "Ogni dettaglio era curato alla perfezione. Ci hai accompagnato con una delicatezza e professionalità che non avremmo potuto sognare di meglio. Una vera magia sul Lago di Como.", a: "Chiara & Lorenzo — Lago di Como, 2021" },
    { t: "Hai trasformato il giorno del nostro matrimonio in qualcosa di magico. Ogni emozione catturata con cura infinita. Non avremmo potuto scegliere di meglio.", a: "Sofia & Marco — Palermo, 2022" },
    { t: "La tua energia solare e la tua dedizione ci hanno fatto sentire speciali fin dal primo incontro. Il nostro matrimonio a Palermo è stato esattamente come lo sognavamo, e anche di più.", a: "Giulia & Andrea — Palermo, 2023" },
    { t: "Professionale, creativa e con un cuore enorme. Capisci le emozioni delle persone e sai come trasformarle in ricordi indimenticabili tra le montagne del Trentino.", a: "Elena & Luca — Trentino, 2024" }
  ];

  const tlCards  = document.querySelectorAll('.tl-card');
  const tlYears  = document.querySelectorAll('.tl-year');
  const tlText   = document.getElementById('tlQuoteText');
  const tlAuthor = document.getElementById('tlQuoteAuthor');
  let tlCurrent  = 0;
  let tlTimer;

  function tlPick(i, byUser) {
    tlCurrent = i;
    tlCards.forEach((c, j) => c.classList.toggle('active', i === j));
    tlYears.forEach((y, j) => y.classList.toggle('active', i === j));
    if (tlText) {
      tlText.style.opacity = '0';
      tlText.style.transform = 'translateY(8px)';
      tlAuthor.style.opacity = '0';
      setTimeout(() => {
        tlText.textContent = tlQuotes[i].t;
        tlAuthor.textContent = tlQuotes[i].a;
        tlText.style.opacity = '1';
        tlText.style.transform = 'translateY(0)';
        tlAuthor.style.opacity = '1';
      }, 300);
    }
    if (byUser) { clearInterval(tlTimer); tlTimer = setInterval(tlAdvance, 4500); }
  }

  function tlAdvance() { tlPick((tlCurrent + 1) % tlQuotes.length, false); }

  window.tlPick = (i) => tlPick(i, true);

  if (tlCards.length) {
    tlPick(0, false);
    tlTimer = setInterval(tlAdvance, 4500);
    document.querySelector('.tl-stage')?.addEventListener('mouseenter', () => clearInterval(tlTimer));
    document.querySelector('.tl-stage')?.addEventListener('mouseleave', () => { tlTimer = setInterval(tlAdvance, 4500); });
  }

  // ── Portfolio filter ───────────────────────────────
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      portfolioItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          const show = f === 'all' || item.dataset.location === f;
          item.style.display = show ? 'block' : 'none';
          if (show) {
            requestAnimationFrame(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          }
        }, 250);
      });
    });
  });

  portfolioItems.forEach(item => {
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });

});
