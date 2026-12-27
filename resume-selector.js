(() => {
  const dialog = document.getElementById('resumePickerDialog');
  const options = document.getElementById('resumeOptions');
  const status = document.getElementById('resumeDialogStatus');
  const closeButton = dialog?.querySelector('[data-resume-dialog-close]');

  const libraryGrid = document.getElementById('resumeLibraryGrid');
  const libraryStatus = document.getElementById('resumeLibraryStatus');
  const searchInput = document.getElementById('resumeSearchInput');
  const filterPills = [...document.querySelectorAll('[data-resume-filter]')];

  const previewModal = document.getElementById('resumePreviewModal');
  const previewTitle = document.getElementById('resumePreviewTitle');
  const previewCategory = document.getElementById('resumePreviewCategory');
  const previewFilename = document.getElementById('resumePreviewFilename');
  const previewFrame = document.getElementById('resumePreviewFrame');
  const previewFrameWrap = document.getElementById('resumePreviewFrameWrap');
  const previewLoading = document.getElementById('resumePreviewLoading');
  const previewFallback = document.getElementById('resumePreviewFallback');
  const previewFallbackLink = document.getElementById('resumePreviewFallbackLink');
  const previewNewTab = document.getElementById('resumePreviewNewTab');
  const previewDownload = document.getElementById('resumePreviewDownload');
  const previewClose = previewModal?.querySelector('[data-resume-preview-close]');
  const zoomOutBtn = document.getElementById('resumeZoomOut');
  const zoomInBtn = document.getElementById('resumeZoomIn');
  const zoomLabel = document.getElementById('resumeZoomLabel');

  let resumes = null;
  let activeFilter = 'All';
  let searchQuery = '';
  let zoomLevel = 100;
  let lastFocusedElement = null;
  let previewReturnFocus = null;

  const ROLE_ICONS = {
    Engineering: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    Frontend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="18" x2="12" y2="21"></line></svg>',
    Backend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"></rect><rect x="2" y="14" width="20" height="7" rx="2"></rect><line x1="6" y1="6.5" x2="6.01" y2="6.5"></line><line x1="6" y1="17.5" x2="6.01" y2="17.5"></line></svg>',
    'Full Stack': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>',
    Product: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20v-4"></path></svg>'
  };

  function getViewUrl(resume) {
    return resume.viewUrl || `/api/resumes/${encodeURIComponent(resume.id)}`;
  }

  function getDownloadUrl(resume) {
    return resume.downloadUrl || `${getViewUrl(resume)}?download=1`;
  }

  function applyZoom() {
    if (!previewFrame || !zoomLabel) return;
    zoomLabel.textContent = `${zoomLevel}%`;
    const scale = zoomLevel / 100;
    previewFrame.style.transform = scale === 1 ? '' : `scale(${scale})`;
    previewFrame.style.transformOrigin = 'top center';
    previewFrame.style.width = scale > 1 ? `${100 / scale}%` : '100%';
    previewFrame.style.height = scale > 1 ? `${100 / scale}%` : '100%';
  }

  function openPreview(resume, triggerEl) {
    if (!previewModal || !previewFrame) {
      window.open(getViewUrl(resume), '_blank', 'noopener,noreferrer');
      return;
    }

    previewReturnFocus = triggerEl || document.activeElement;
    if (dialog?.open) dialog.close();

    const viewUrl = getViewUrl(resume);
    const downloadUrl = getDownloadUrl(resume);
    zoomLevel = 100;
    applyZoom();

    if (previewTitle) previewTitle.textContent = resume.title;
    if (previewCategory) previewCategory.textContent = resume.category || 'PDF';
    if (previewFilename) previewFilename.textContent = resume.filename;
    if (previewNewTab) previewNewTab.href = viewUrl;
    if (previewFallbackLink) previewFallbackLink.href = viewUrl;
    if (previewDownload) {
      previewDownload.href = downloadUrl;
      previewDownload.setAttribute('download', resume.filename);
    }

    if (previewLoading) previewLoading.hidden = false;
    if (previewFallback) previewFallback.hidden = true;
    if (previewFrameWrap) previewFrameWrap.hidden = false;

    previewFrame.onload = () => {
      if (previewLoading) previewLoading.hidden = true;
    };
    previewFrame.onerror = () => {
      if (previewLoading) previewLoading.hidden = true;
      if (previewFallback) previewFallback.hidden = false;
    };
    previewFrame.src = `${viewUrl}#view=FitH`;

    previewModal.showModal();
    previewClose?.focus();
  }

  function renderLibraryCards(items) {
    if (!libraryGrid || !libraryStatus) return;
    libraryGrid.replaceChildren();

    const q = searchQuery.trim().toLowerCase();
    const filtered = items.filter((resume) => {
      const matchesCat = activeFilter === 'All' || resume.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${resume.title} ${resume.role || ''} ${resume.category || ''} ${resume.description || ''} ${resume.filename}`.toLowerCase();
      return haystack.includes(q);
    });

    if (!filtered.length) {
      libraryStatus.textContent = 'No matching resumes found. Try clearing your search or category filter.';
      return;
    }

    libraryStatus.textContent = '';

    filtered.forEach((resume, idx) => {
      const card = document.createElement('article');
      card.className = `resume-lib-card${resume.featured ? ' is-featured' : ''}`;
      card.style.setProperty('--resume-delay', `${idx * 65}ms`);

      const top = document.createElement('div');
      top.className = 'resume-lib-card-top';

      const iconBox = document.createElement('div');
      iconBox.className = 'resume-lib-icon';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = ROLE_ICONS[resume.category] || ROLE_ICONS.Engineering;

      const badges = document.createElement('div');
      badges.className = 'resume-lib-badges';

      if (resume.featured) {
        const featBadge = document.createElement('span');
        featBadge.className = 'resume-badge-featured';
        featBadge.textContent = 'Recommended';
        badges.append(featBadge);
      }

      const catBadge = document.createElement('span');
      catBadge.className = 'resume-badge-cat';
      catBadge.textContent = resume.category || 'Engineering';

      const pdfBadge = document.createElement('span');
      pdfBadge.className = 'resume-badge-pdf';
      pdfBadge.textContent = 'PDF';

      badges.append(catBadge, pdfBadge);
      top.append(iconBox, badges);

      const title = document.createElement('h3');
      title.className = 'resume-lib-card-title';
      title.textContent = resume.title;

      const desc = document.createElement('p');
      desc.className = 'resume-lib-card-desc';
      desc.textContent = resume.description || `Tailored ${resume.title} resume.`;

      const fileMeta = document.createElement('div');
      fileMeta.className = 'resume-lib-filename';
      fileMeta.textContent = resume.filename;

      const actions = document.createElement('div');
      actions.className = 'resume-lib-actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'resume-btn-view';
      viewBtn.textContent = 'View Resume';
      viewBtn.setAttribute('aria-label', `Preview ${resume.title} resume`);
      viewBtn.addEventListener('click', () => openPreview(resume, viewBtn));

      const downloadLink = document.createElement('a');
      downloadLink.className = 'resume-btn-download';
      downloadLink.href = getDownloadUrl(resume);
      downloadLink.setAttribute('download', resume.filename);
      downloadLink.textContent = 'Download PDF';
      downloadLink.setAttribute('aria-label', `Download ${resume.title} PDF`);

      actions.append(viewBtn, downloadLink);
      card.append(top, title, desc, fileMeta, actions);
      libraryGrid.append(card);
    });
  }

  function renderDialogResumes(items) {
    if (!options) return;
    options.replaceChildren();
    items.forEach((resume) => {
      const card = document.createElement('article');
      card.className = 'resume-option';

      const info = document.createElement('div');
      info.className = 'resume-option-info';

      const title = document.createElement('strong');
      title.textContent = resume.title;

      const fileName = document.createElement('span');
      fileName.textContent = `PDF · ${resume.filename}`;
      info.append(title, fileName);

      const actions = document.createElement('div');
      actions.className = 'resume-option-actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.textContent = 'View';
      viewBtn.setAttribute('aria-label', `Preview ${resume.title} resume`);
      viewBtn.addEventListener('click', () => openPreview(resume, viewBtn));

      const downloadLink = document.createElement('a');
      downloadLink.href = getDownloadUrl(resume);
      downloadLink.setAttribute('download', resume.filename);
      downloadLink.textContent = 'Download';
      downloadLink.setAttribute('aria-label', `Download ${resume.title} resume`);

      actions.append(viewBtn, downloadLink);
      card.append(info, actions);
      options.append(card);
    });
  }

  async function loadResumes() {
    if (resumes) {
      if (status) status.textContent = '';
      renderLibraryCards(resumes);
      renderDialogResumes(resumes);
      return;
    }

    if (status) status.textContent = 'Loading available resumes...';
    if (libraryStatus) libraryStatus.textContent = 'Loading resumes...';

    try {
      const response = await fetch('/api/resumes');
      if (!response.ok) throw new Error(`Resume list request failed (${response.status}).`);
      const data = await response.json();
      if (!data.success || !Array.isArray(data.resumes)) {
        throw new Error('The resume list response was invalid.');
      }
      resumes = data.resumes;
    } catch (error) {
      if (Array.isArray(window.PORTFOLIO_RESUMES) && window.PORTFOLIO_RESUMES.length) {
        resumes = window.PORTFOLIO_RESUMES.map((item) => ({
          ...item,
          viewUrl: item.path,
          downloadUrl: item.path
        }));
      } else {
        console.error('Could not load resumes:', error);
        if (status) status.textContent = 'Could not load resumes. Please try again.';
        if (libraryStatus) libraryStatus.textContent = 'Could not load resumes right now.';
        resumes = null;
        return;
      }
    }

    if (status) status.textContent = resumes.length ? '' : 'No resumes are available right now.';
    renderDialogResumes(resumes);
    renderLibraryCards(resumes);
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value || '';
      if (resumes) renderLibraryCards(resumes);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.getAttribute('data-resume-filter') || 'All';
      filterPills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (resumes) renderLibraryCards(resumes);
    });
  });

  zoomOutBtn?.addEventListener('click', () => {
    zoomLevel = Math.max(70, zoomLevel - 15);
    applyZoom();
  });

  zoomInBtn?.addEventListener('click', () => {
    zoomLevel = Math.min(160, zoomLevel + 15);
    applyZoom();
  });

  previewClose?.addEventListener('click', () => previewModal?.close());
  previewModal?.addEventListener('click', (event) => {
    if (event.target === previewModal) previewModal.close();
  });
  previewModal?.addEventListener('close', () => {
    if (previewFrame) previewFrame.src = 'about:blank';
    if (previewReturnFocus?.isConnected) previewReturnFocus.focus();
  });

  if (dialog && closeButton) {
    document.querySelectorAll('[data-resume-picker]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        lastFocusedElement = trigger.closest('#mobileMenu')
          ? document.getElementById('mobileBtn')
          : trigger;
        if (typeof window.closeMobile === 'function') window.closeMobile();
        dialog.showModal();
        closeButton.focus();
        loadResumes();
      });
    });

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
    });
  }

  // Load Resume Library on page ready
  loadResumes();
})();
