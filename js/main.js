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

  // ── Testimonial carousel ───────────────────────────
  const testimonials = [
    {
      text: "Luisa ha trasformato il giorno del nostro matrimonio in qualcosa di magico. Ogni dettaglio era perfetto, ogni emozione catturata con cura infinita. Non avremmo potuto scegliere di meglio.",
      author: "Sofia & Marco — Lago di Como"
    },
    {
      text: "La sua energia solare e la sua dedizione ci hanno fatto sentire speciali fin dal primo incontro. Il nostro matrimonio a Palermo è stato esattamente come lo sognavamo, e anche di più.",
      author: "Giulia & Andrea — Palermo"
    },
    {
      text: "Professionale, creativa e con un cuore enorme. Luisa capisce le emozioni delle persone e sa come trasformarle in ricordi indimenticabili tra le montagne del Trentino.",
      author: "Elena & Luca — Trentino Alto Adige"
    }
  ];

  let current = 0;
  const textEl   = document.querySelector('.testimonial-text');
  const authorEl = document.querySelector('.testimonial-author');
  const dots     = document.querySelectorAll('.t-dot');

  function showTestimonial(idx) {
    if (!textEl) return;
    textEl.style.opacity = '0';
    authorEl.style.opacity = '0';
    setTimeout(() => {
      textEl.textContent   = testimonials[idx].text;
      authorEl.textContent = testimonials[idx].author;
      textEl.style.opacity = '1';
      authorEl.style.opacity = '1';
    }, 350);
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { current = i; showTestimonial(i); });
  });

  const testimonialInterval = setInterval(() => {
    current = (current + 1) % testimonials.length;
    showTestimonial(current);
  }, 5000);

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
