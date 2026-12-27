(() => {
  'use strict';

  const section = document.getElementById('achievements');
  const data = window.arpithaMilestones;
  if (!section || !data) {
    console.error('Achievements & Certifications could not initialize: section or data missing.');
    return;
  }

  const byId = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };

  const icons = {
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/><path d="m10 9-2 2 2 2m4-4 2 2-2 2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/></svg>',
    java: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    python: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-3 0-4 1.2-4 3.5V9h5v1H6.5C4.5 10 3 11.4 3 14s1.4 4 3.5 4H8v-2.2c0-2 1.5-3.3 3.5-3.3h4c1.6 0 2.5-1.1 2.5-2.5V6.5C18 4.2 16 3 12 3Z"/><path d="M12 21c3 0 4-1.2 4-3.5V15h-5v-1h6.5c2 0 3.5-1.4 3.5-4s-1.4-4-3.5-4H16v2.2c0 2-1.5 3.3-3.5 3.3h-4C6.9 11.5 6 12.6 6 14v3.5C6 19.8 8 21 12 21Z"/><circle cx="10.2" cy="6.2" r="0.6" fill="currentColor" stroke="none"/><circle cx="13.8" cy="17.8" r="0.6" fill="currentColor" stroke="none"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="m10 8-2 2 2 2m4-4 2 2-2 2"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3Z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    appWindow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20"/><path d="M6 7h.01M10 7h.01"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>'
  };

  let activeFilter = 'all';

  const renderHeader = () => {
    const badgeText = byId('acBadgeText');
    const titleLead = byId('acTitleLead');
    const titleAccent = byId('acTitleAccent');
    const subtitle = byId('acSubtitle');
    if (badgeText && data.header?.badge) badgeText.textContent = data.header.badge;
    if (titleLead && data.header?.titleLead) titleLead.textContent = data.header.titleLead + ' ';
    if (titleAccent && data.header?.titleAccent) titleAccent.textContent = data.header.titleAccent;
    if (subtitle && data.header?.subtitle) subtitle.textContent = data.header.subtitle;

    const achTitle = byId('acAchievementsHeading');
    const achSub = byId('acAchievementsSubtitle');
    if (achTitle && data.achievementsHeading?.title) achTitle.textContent = data.achievementsHeading.title;
    if (achSub && data.achievementsHeading?.subtitle) achSub.textContent = data.achievementsHeading.subtitle;

    const certTitle = byId('acCertificationsHeading');
    const certSub = byId('acCertificationsSubtitle');
    if (certTitle && data.certificationsHeading?.title) certTitle.textContent = data.certificationsHeading.title;
    if (certSub && data.certificationsHeading?.subtitle) certSub.textContent = data.certificationsHeading.subtitle;
  };

  const renderAchievements = () => {
    const grid = byId('acAchievementsGrid');
    const countPill = byId('acAchievementsCount');
    if (!grid) return;
    grid.replaceChildren();

    data.achievements.forEach(item => {
      const card = el('article', 'ac-achievement-card');
      const top = el('div', 'ac-card-top');
      const iconBox = el('span', `ac-icon-box ac-icon-box--${item.tone || 'primary'}`);
      iconBox.innerHTML = icons[item.icon] || icons.code;
      const num = el('span', 'ac-number', item.number);
      top.append(iconBox, num);

      const title = el('h4', 'ac-card-title', item.title);
      const desc = el('p', 'ac-card-desc', item.description);
      card.append(top, title, desc);
      grid.appendChild(card);
    });

    if (countPill) countPill.textContent = `${data.achievements.length} Highlights`;
  };

  const renderCertifications = filterId => {
    const grid = byId('acCertificationsGrid');
    const status = byId('acFilterStatus');
    if (!grid) return;
    grid.replaceChildren();

    const filtered = filterId === 'all'
      ? data.certifications
      : data.certifications.filter(cert => cert.category === filterId);

    if (!filtered.length) {
      grid.appendChild(el('p', 'ac-empty-state', 'No certifications found in this category.'));
    } else {
      filtered.forEach((cert, idx) => {
        const card = el('article', 'ac-cert-card');
        card.style.animationDelay = `${Math.min(idx * 35, 180)}ms`;

        const top = el('div', 'ac-card-top');
        const iconBox = el('span', `ac-icon-box ac-icon-box--${cert.tone || 'primary'}`);
        iconBox.innerHTML = icons[cert.icon] || icons.appWindow;
        const num = el('span', 'ac-number', cert.number);
        top.append(iconBox, num);

        const title = el('h4', 'ac-card-title', cert.title);
        const issuerRow = el('p', 'ac-cert-issuer-row');
        issuerRow.append('Issued by ', el('strong', '', cert.issuer));

        const footer = el('div', 'ac-cert-footer');
        footer.appendChild(el('span', `ac-domain-badge ac-domain-badge--${cert.tone || 'primary'}`, cert.domain));

        const href = cert.certificateUrl || cert.certificateFile;
        if (href) {
          const link = el('a', 'ac-cert-link');
          link.href = href;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.setAttribute('aria-label', `View certificate for ${cert.title} (opens in a new tab)`);
          link.textContent = 'View Certificate ';
          const wrap = el('span');
          wrap.innerHTML = icons.external;
          link.appendChild(wrap.firstElementChild);
          footer.appendChild(link);
        }

        card.append(top, title, issuerRow, footer);
        grid.appendChild(card);
      });
    }

    if (status) {
      const filterObj = data.certificationFilters.find(f => f.id === filterId);
      const label = filterObj ? filterObj.label : 'All';
      status.textContent = filterId === 'all'
        ? `Showing all ${filtered.length} certifications`
        : `Showing ${filtered.length} ${filtered.length === 1 ? 'certification' : 'certifications'} in ${label}`;
    }
  };

  const renderFilters = () => {
    const bar = byId('acCertFilters');
    if (!bar) return;
    bar.replaceChildren();

    data.certificationFilters.forEach(filter => {
      const btn = el('button', 'ac-filter-btn', filter.label);
      btn.type = 'button';
      btn.dataset.certFilter = filter.id;
      btn.setAttribute('aria-pressed', String(filter.id === activeFilter));
      btn.addEventListener('click', () => {
        if (activeFilter === filter.id) return;
        activeFilter = filter.id;
        bar.querySelectorAll('.ac-filter-btn').forEach(candidate => {
          candidate.setAttribute('aria-pressed', String(candidate.dataset.certFilter === activeFilter));
        });
        renderCertifications(activeFilter);
      });
      bar.appendChild(btn);
    });
  };

  renderHeader();
  renderAchievements();
  renderFilters();
  renderCertifications(activeFilter);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(section.querySelectorAll('.ac-reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(node => node.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.05 });
    reveals.forEach(node => observer.observe(node));
  }
})();
