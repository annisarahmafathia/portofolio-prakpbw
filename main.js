/* ============================================================
   PORTFOLIO — main.js
   Handles: Cursor, Navbar scroll, Mobile nav,
            Typewriter, Scroll reveal, Skill bars,
            Contact form, Active nav link
   ============================================================ */

'use strict';

/* ===== CUSTOM CURSOR ===== */
(function initCursor() {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function trackRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(trackRing);
  }
  trackRing();

  // Hover effect on interactive elements
  const interactives = 'a, button, .skill-card, .project-card, .project-featured, .social-item, .marquee-tag, .btn, input, textarea';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ===== NAVBAR SCROLL ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ===== MOBILE NAVIGATION ===== */
(function initMobileNav() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const closeBtn   = document.getElementById('mobile-close');
  if (!hamburger || !mobileNav) return;

  function open()  { mobileNav.classList.add('open');  document.body.style.overflow = 'hidden'; }
  function close() { mobileNav.classList.remove('open'); document.body.style.overflow = ''; }

  hamburger.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  // Close on Escape key
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();


/* ===== TYPEWRITER ===== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Full Stack Engineer',
    'UI/UX Designer',
    'Open Source Contributor'
  ];

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = roles[roleIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        roleIdx   = (roleIdx + 1) % roles.length;
      }
    }

    setTimeout(tick, deleting ? 55 : 95);
  }

  tick();
})();


/* ===== SCROLL REVEAL ===== */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;

      // Stagger children slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
        animateSkillBars(entry.target); // trigger bars inside revealed element
      }, i * 60);

      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));
})();


/* ===== SKILL / PROFICIENCY BARS ===== */
function animateSkillBars(container) {
  const bars = container.querySelectorAll('.prof-fill[data-pct]');
  bars.forEach(bar => {
    bar.style.width = bar.dataset.pct + '%';
  });
}

// Also trigger for bars already in view on load
window.addEventListener('load', () => {
  document.querySelectorAll('.reveal.visible .prof-fill[data-pct]').forEach(bar => {
    bar.style.width = bar.dataset.pct + '%';
  });
});


/* ===== ACTIVE NAV LINK ===== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  const onScroll = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ===== CONTACT FORM ===== */
(function initForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const btn    = document.getElementById('form-btn');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const message = document.getElementById('f-message').value.trim();

    if (!name || !email || !message) {
      alert('Mohon isi semua field yang wajib diisi!');
      return;
    }

    // Simulate sending (replace with real fetch/emailjs/formspree later)
    btn.textContent = 'Mengirim...';
    btn.disabled    = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Kirim Pesan →';
      btn.disabled    = false;

      if (status) {
        status.textContent = '✓ Pesan berhasil dikirim! Saya akan segera membalas.';
        status.classList.add('show-ok');
        setTimeout(() => status.classList.remove('show-ok'), 4000);
      }
    }, 1200);
  });
})();


/* ===== SMOOTH SCROLL (fallback for older browsers) ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


/* ===== SKILLS MARQUEE — duplicate items for seamless loop ===== */
(function initMarquee() {
  const marquee = document.querySelector('.skills-marquee');
  if (!marquee) return;

  // Clone children to create the seamless loop
  const children = Array.from(marquee.children);
  children.forEach(child => {
    const clone = child.cloneNode(true);
    marquee.appendChild(clone);
  });
})();
