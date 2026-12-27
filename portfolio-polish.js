(() => {
  'use strict';

  // 1. Active top-nav link tracking on scroll
  const navLinks = Array.from(document.querySelectorAll('#main-nav .nav-links a[href^="#"]'));
  const sectionMap = navLinks
    .map(link => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (sectionMap.length && 'IntersectionObserver' in window) {
    const setActive = activeLink => {
      navLinks.forEach(l => l.classList.toggle('is-active', l === activeLink));
    };

    const navObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const match = sectionMap.find(item => item.target === visible.target);
      if (match) setActive(match.link);
    }, { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.2, 0.45] });

    sectionMap.forEach(item => navObserver.observe(item.target));
  }

  // 2. Smooth Back-to-Top floating button
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'portfolio-top-btn';
  topBtn.id = 'backToTopBtn';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.title = 'Back to top';
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  document.body.appendChild(topBtn);

  const toggleTopBtn = () => {
    topBtn.classList.toggle('is-visible', window.scrollY > 480);
  };
  window.addEventListener('scroll', toggleTopBtn, { passive: true });
  toggleTopBtn();

  topBtn.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  // 3. Visual copy feedback on #copyEmailBtn
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyBtn.classList.add('is-copied');
      window.setTimeout(() => copyBtn.classList.remove('is-copied'), 1800);
    });
  }
})();
