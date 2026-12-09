/* =============================================
   Pabawi — Site JS
   ============================================= */

// --- Active nav link ---
(function () {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '') || '/';
    if (path.endsWith(href) || (href !== '/' && href !== '/index.html' && path.includes(href.replace('.html', '')))) {
      a.classList.add('active');
    }
  });
})();

// --- Copy buttons ---
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const pre = btn.closest('.code-block, .docs-code').querySelector('pre');
    const text = pre ? pre.textContent.replace(/^\$\s*/gm, '') : '';
    navigator.clipboard.writeText(text.trim()).then(() => {
      const orig = btn.textContent;
      btn.textContent = 'Copied';
      btn.style.color = 'var(--positive)';
      btn.style.borderColor = 'var(--positive)';
      setTimeout(() => { btn.textContent = orig; btn.style.color = ''; btn.style.borderColor = ''; }, 1800);
    });
  });
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --- Docs sidebar active link on scroll ---
if (document.querySelector('.docs-layout')) {
  const sections = document.querySelectorAll('.docs-section[id]');
  const sideLinks = document.querySelectorAll('.docs-sidebar a[href^="#"]');

  const docObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        sideLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.docs-sidebar a[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.25, rootMargin: '-64px 0px -60% 0px' });

  sections.forEach(s => docObs.observe(s));
}

// --- Hamburger menu (mobile) ---
const hamburger = document.querySelector('.nav-hamburger');
const nav = document.querySelector('.nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
}
