(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // -------------------------------------------------------------------------
  // Toast Feedback
  // -------------------------------------------------------------------------
  const toastEl = $('#toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // -------------------------------------------------------------------------
  // Obsidian Dark / Alabaster Light Theme Switcher
  // -------------------------------------------------------------------------
  const themeToggleBtn = $('#themeToggle');
  const themeToggleText = $('#themeToggleText');
  const themeColorMeta = $('meta[name="theme-color"]');
  let themeTransTimer = null;

  function getActiveTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function syncThemeToggleUi(theme) {
    const isDark = theme === 'dark';
    const isEn = document.documentElement.lang === 'en';
    if (themeToggleText) {
      themeToggleText.textContent = isDark ? 'Alabaster' : 'Obsidian';
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      const label = isDark
        ? (isEn ? 'Switch to Alabaster Light mode' : 'Aktifkan mode Alabaster Light')
        : (isEn ? 'Switch to Obsidian Dark mode' : 'Aktifkan mode Obsidian Dark');
      themeToggleBtn.setAttribute('aria-label', label);
      themeToggleBtn.setAttribute('title', label);
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#0C0C10' : '#F0EFEA');
    }
  }

  function applyTheme(nextTheme, options = {}) {
    const theme = nextTheme === 'dark' ? 'dark' : 'light';
    const { animate = false, announce = false } = options;

    if (animate && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      document.documentElement.classList.add('theme-transitioning');
      clearTimeout(themeTransTimer);
      themeTransTimer = setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 280);
    }

    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch (_) {}

    syncThemeToggleUi(theme);

    if (announce) {
      const isEn = document.documentElement.lang === 'en';
      showToast(
        theme === 'dark'
          ? (isEn ? 'Obsidian Dark mode enabled' : 'Mode Obsidian Dark aktif')
          : (isEn ? 'Alabaster Light mode enabled' : 'Mode Alabaster Light aktif')
      );
    }
  }

  syncThemeToggleUi(getActiveTheme());
  themeToggleBtn?.addEventListener('click', () => {
    const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, { animate: true, announce: true });
  });

  // -------------------------------------------------------------------------
  // Scroll Progress & Calm Reveal Observer
  // -------------------------------------------------------------------------
  const topbarEl = $('.topbar');
  const scrollProgress = $('#scrollProgress');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafPending = false;

  function updateScroll() {
    rafPending = false;
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (topbarEl) {
      topbarEl.classList.toggle('scrolled', y > 24);
    }
  }

  window.addEventListener('scroll', () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  const revealEls = $$('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -3% 0px', threshold: 0.02 }
    );

    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.98 && rect.bottom > 0) {
        el.classList.add('revealed');
      } else {
        revealObs.observe(el);
      }
    });

    // Smooth Tabular Metric Count-Up (progressive enhancement: never flashes 0)
    const runMetricCount = (numEl) => {
      const target = Number(numEl.dataset.count) || 0;
      const pad = Number(numEl.dataset.pad) || 0;
      const suffix = numEl.dataset.suffix || '';
      const startVal = Math.max(1, Math.floor(target * 0.65));
      const dur = 520;
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(startVal + (target - startVal) * eased);
        numEl.textContent = (pad ? String(val).padStart(pad, '0') : String(val)) + (p >= 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const metricsBar = $('.hero-metrics-bar');
    if (metricsBar) {
      const mObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            $$('.hero-metric-num[data-count]').forEach(runMetricCount);
            mObs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      mObs.observe(metricsBar);
    }
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }

  // -------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const menuToggle = $('#menuToggle');
  const mobileDrawer = $('#mobileDrawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  menuToggle?.addEventListener('click', () => {
    setDrawer(!mobileDrawer.classList.contains('open'));
  });

  $$('#mobileDrawer a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // -------------------------------------------------------------------------
  // Hero Metrics Jump Links
  // -------------------------------------------------------------------------
  $$('.hero-metric-item[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.jump;
      if (target) {
        document.querySelector(target)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // -------------------------------------------------------------------------
  // Interactive 3-Card Flashcards
  // -------------------------------------------------------------------------
  $$('.flashcard [data-flip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.flashcard');
      if (!card) return;
      const flipped = card.classList.toggle('flipped');
      $$('[data-flip]', card).forEach((b) => b.setAttribute('aria-pressed', flipped ? 'true' : 'false'));
    });
  });

  // -------------------------------------------------------------------------
  // Expandable Timeline Milestones
  // -------------------------------------------------------------------------
  const timelineRows = $$('.timeline-row');
  function openTimelineRow(targetIdx) {
    timelineRows.forEach((r, idx) => {
      const shouldOpen = idx === targetIdx;
      r.classList.toggle('open', shouldOpen);
      $('.timeline-trigger', r)?.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    });
  }

  timelineRows.forEach((row) => {
    const trigger = $('.timeline-trigger', row);
    trigger?.addEventListener('click', () => {
      const wasOpen = row.classList.contains('open');
      timelineRows.forEach((r) => {
        r.classList.remove('open');
        $('.timeline-trigger', r)?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        row.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // -------------------------------------------------------------------------
  // Interactive Capability Card Badges, Filter Tags & Evidence Spotlight
  // -------------------------------------------------------------------------
  const capBadges = $$('.cap-badge[data-cap-badge]');
  const capCards = $$('.cap-card[data-cap-card]');
  const capDomainTags = $$('.cap-domain-tag[data-cap-domain]');
  const capToolTags = $$('.cap-tool-tag[data-tool-tag]');
  const capFilterStatus = $('#capFilterStatus');
  const capFilterReset = $('#capFilterReset');
  const capSpotlight = $('#capSpotlight');
  const capSpotlightKicker = $('#capSpotlightKicker');
  const capSpotlightTitle = $('#capSpotlightTitle');
  const capSpotlightDesc = $('#capSpotlightDesc');
  const capSpotlightAction = $('#capSpotlightAction');
  const capSpotlightClose = $('#capSpotlightClose');
  let activeCapBadgeId = null;
  let activeCapFilter = { mode: 'domain', value: 'all' };

  const capBadgeDetails = {
    dispensing: {
      kickerId: '01 · Presisi Klinis & Kepercayaan',
      kickerEn: '01 · Clinical Precision & Trust',
      titleId: 'Ketelitian QA Klinis',
      titleEn: 'Clinical QA Rigor',
      descId: 'Berpengalaman langsung menangani validasi resep dan alur apotek di LakuFarma & Granada—ketelitian nol toleransi kesalahan yang kini diterapkan ke desain web.',
      descEn: 'Trained in real dispensary settings where prescription errors are unacceptable—bringing clinical-grade QA rigor to every web interface and sprint.',
      actionId: 'Lihat Rekam Jejak Klinis →',
      actionEn: 'View Clinical Track Record →',
      target: { type: 'timeline', index: 3 },
    },
    pio: {
      kickerId: '01 · Presisi Klinis & Kepercayaan',
      kickerEn: '01 · Clinical Precision & Trust',
      titleId: 'Kejelasan UX Pasien (PIO)',
      titleEn: 'Patient-Trust UX Clarity',
      descId: 'Mengubah informasi medis kompleks menjadi panduan interaktif yang mudah dipahami pasien maupun pengguna non-teknis.',
      descEn: 'Translating dense clinical and technical workflows into clear, calm interfaces patients and customers trust on first glance.',
      actionId: 'Tinjau Ruang Obat →',
      actionEn: 'Inspect Ruang Obat Case Study →',
      target: { type: 'project', match: 'Ruang Obat' },
    },
    fifo: {
      kickerId: '01 · Presisi Klinis & Kepercayaan',
      kickerEn: '01 · Clinical Precision & Trust',
      titleId: 'Dokumentasi & Kepatuhan Terstruktur',
      titleEn: 'Structured Compliance & Docs',
      descId: 'Pengendalian FIFO/FEFO, pelabelan resmi, dan struktur dokumentasi rapi yang diterjemahkan ke sistem antarmuka kesehatan tepercaya.',
      descEn: 'Systematic FIFO/FEFO controls and compliance readiness translated into credible web architectures for clinics and health startups.',
      actionId: 'Lihat Kredensial Domain →',
      actionEn: 'View Verified Credentials →',
      target: { type: 'section', selector: '#certifications' },
    },
    'ruang-obat': {
      kickerId: '02 · Aplikasi Web Cepat',
      kickerEn: '02 · High-Speed Web Apps',
      titleId: 'Ruang Obat (Kalarma Obat)',
      titleEn: 'Ruang Obat (Kalarma Obat)',
      descId: 'Aplikasi web interaktif dengan pemeriksa 6 titik label resmi, studio kemasan 3D, dan kuis pemahaman cepat.',
      descEn: 'Interactive medication clarity web app featuring a 6-point official label inspector, 3D packaging studio, and rapid quizzes.',
      actionId: 'Buka Studi Kasus Ruang Obat →',
      actionEn: 'Preview Ruang Obat Case Study →',
      target: { type: 'project', match: 'Ruang Obat' },
    },
    'tensi-care': {
      kickerId: '02 · Aplikasi Web Cepat',
      kickerEn: '02 · High-Speed Web Apps',
      titleId: 'TENSI CARE — Platform Kesehatan Digital',
      titleEn: 'TENSI CARE — Digital Health Platform',
      descId: 'Platform edukasi hipertensi modular dengan 6 modul pembelajaran, 6+ kelas terapi, dan pemantau tekanan darah interaktif.',
      descEn: 'Modular hypertension care platform organizing 6 modules, 6+ drug class guides, and interactive blood pressure tracking.',
      actionId: 'Buka Studi Kasus TENSI CARE →',
      actionEn: 'Preview TENSI CARE Case Study →',
      target: { type: 'project', match: 'TENSI CARE' },
    },
    kalarma: {
      kickerId: '02 · Aplikasi Web Cepat',
      kickerEn: '02 · High-Speed Web Apps',
      titleId: 'Kalarma Village — Produk Web Interaktif',
      titleEn: 'Kalarma Village — Interactive Web Product',
      descId: 'Pengalaman web interaktif custom dengan mekanika state XP, pemilihan karakter, dan integrasi audio web.',
      descEn: 'Bespoke browser adventure demonstrating stateful UI engineering, XP progression mechanics, and interactive Web Audio.',
      actionId: 'Buka Studi Kasus Kalarma →',
      actionEn: 'Preview Kalarma Village →',
      target: { type: 'project', match: 'Kalarma Village' },
    },
    canva: {
      kickerId: '03 · Brand Kit & Konten',
      kickerEn: '03 · Brand Kits & Content',
      titleId: 'Sistem Template Canva & Video CapCut',
      titleEn: 'Canva Template Systems & CapCut Reels',
      descId: 'Merancang sistem template visual siap pakai (termasuk 15+ template media sosial di paket Full Brand & Web Kit) dan video pendek berretensi tinggi.',
      descEn: 'Building modular Canva brand template kits (15+ included in our Full Web Kit) and high-retention short-form CapCut edits.',
      actionId: 'Lihat Paket Web Kit ($650) →',
      actionEn: 'See Full Brand & Web Kit ($650) →',
      target: { type: 'section', selector: '#pricing' },
    },
    lakufarma: {
      kickerId: '03 · Brand Kit & Konten',
      kickerEn: '03 · Brand Kits & Content',
      titleId: '99+ Konten Edukasi (@lakufarma)',
      titleEn: '99+ Health Education Posts (@lakufarma)',
      descId: 'Merilis 99+ unggahan edukasi farmasi di @lakufarma serta video pendek @lakufarmaa (5.2K+ suka) dengan traksi organik kuat.',
      descEn: 'Produced 99+ cohesive educational posts for @lakufarma and short-form TikTok assets (@lakufarmaa · 5.2K+ likes).',
      actionId: 'Tinjau Bukti @lakufarma →',
      actionEn: 'Inspect 99+ Posts Proof →',
      target: { type: 'project', match: '99+ Health Education Posts' },
    },
    marketplace: {
      kickerId: '03 · Brand Kit & Konten',
      kickerEn: '03 · Brand Kits & Content',
      titleId: 'Operasional 3 Kanal Toko Daring',
      titleEn: 'Multi-Channel E-Commerce Operations',
      descId: 'Mengelola katalog produk kesehatan, promosi kampanye, dan konversi etalase daring selama 9 bulan di TikTok Shop, Shopee & Tokopedia.',
      descEn: 'Scaled online storefront catalogs, daily promotions, and conversion funnels across three e-commerce channels.',
      actionId: 'Lihat Rekam Jejak E-Commerce →',
      actionEn: 'View E-Commerce Track Record →',
      target: { type: 'timeline', index: 2 },
    },
    winfield: {
      kickerId: '04 · Copy Konversi & Arahan',
      kickerEn: '04 · Conversion Copy & Direction',
      titleId: 'Presentasi Langsung & Copy Konversi',
      titleEn: 'Live Conversion Pitching & Copy Structure',
      descId: 'Pengalaman membawakan presentasi properti secara langsung & menjawab keberatan pembeli secara real-time—kini menjadi fondasi copy landing page tajam.',
      descEn: 'Honed real-time objection handling in live property sales pitches—directly informing sharp above-the-fold landing page copy.',
      actionId: 'Lihat Pengalaman Live Pitch →',
      actionEn: 'View Live Pitch Track Record →',
      target: { type: 'timeline', index: 1 },
    },
    leader: {
      kickerId: '04 · Copy Konversi & Arahan',
      kickerEn: '04 · Conversion Copy & Direction',
      titleId: 'Eksekusi Sprint 48 Jam Langsung',
      titleEn: '48-Hour Sprint Execution & Lead',
      descId: 'Komunikasi langsung dengan founder tanpa manajer akun yang memperlambat—dari ringkasan proyek hingga pratinjau live dalam 48 jam.',
      descEn: 'Direct builder-to-founder communication trained through cohort coordination and fast-tempo hospitality—shipping in 48 hours.',
      actionId: 'Pesan Sprint 48 Jam →',
      actionEn: 'View 48h Sprint Packages →',
      target: { type: 'section', selector: '#pricing' },
    },
    breatodox: {
      kickerId: '04 · Copy Konversi & Arahan',
      kickerEn: '04 · Conversion Copy & Direction',
      titleId: '31 Karya Visual & Narasi (@breatodox_)',
      titleEn: '31 Visual & Narrative Works (@breatodox_)',
      descId: 'Studio kreatif di balik 31 karya narasi dan desain tipografi editorial yang mendorong batas kualitas di setiap rilis.',
      descEn: 'Breatodox Studio’s creative archive of 31 original visual & narrative works pushing typography and storytelling precision.',
      actionId: 'Buka Arsip @breatodox_ →',
      actionEn: 'Inspect @breatodox_ Archive →',
      target: { type: 'project', match: '31 Visual & Narrative Works' },
    },
  };

  function updateCapFilterStatus(state) {
    if (!capFilterStatus || !window.CapFilterLogic) return;
    const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
    capFilterStatus.textContent = window.CapFilterLogic.formatCapFilterStatus(state, lang);
  }

  function applyCapFilter(selection, { syncSpotlight = true } = {}) {
    if (!window.CapFilterLogic) return;
    activeCapFilter = selection && selection.value ? selection : { mode: 'domain', value: 'all' };
    const state = window.CapFilterLogic.resolveCapFilterState(activeCapFilter);

    capDomainTags.forEach((btn) => {
      const domain = btn.dataset.capDomain;
      const isActive = state.isFiltering ? domain === state.activeDomain : domain === 'all';
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    capToolTags.forEach((btn) => {
      const toolId = btn.dataset.toolTag;
      const toolDomain = btn.dataset.toolDomain;
      const isActive = state.mode === 'tool' && state.activeTool === toolId;
      const isDimmed =
        state.mode === 'tool'
          ? !isActive
          : state.isFiltering && toolDomain !== state.activeDomain;
      btn.classList.toggle('is-active', isActive);
      btn.classList.toggle('is-dimmed', isDimmed);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    capCards.forEach((card) => {
      const cardId = card.dataset.capCard;
      card.classList.toggle('is-highlighted', state.highlightedCards.includes(cardId));
      card.classList.toggle('is-dimmed', state.dimmedCards.includes(cardId));
    });

    capBadges.forEach((badge) => {
      const badgeId = badge.dataset.capBadge;
      badge.classList.toggle('is-matched', state.matchedBadges.includes(badgeId));
    });

    if (capFilterReset) {
      capFilterReset.hidden = !state.isFiltering;
    }
    updateCapFilterStatus(state);

    if (syncSpotlight) {
      if (state.mode === 'tool' && state.activeTool) {
        renderCapSpotlight(state.activeTool, { syncToolTag: false });
      } else if (activeCapBadgeId && !state.matchedBadges.includes(activeCapBadgeId)) {
        renderCapSpotlight(null, { syncToolTag: false });
      }
    }
  }

  function renderCapSpotlight(badgeId, { syncToolTag = true } = {}) {
    if (!capSpotlight) return;
    if (!badgeId || !capBadgeDetails[badgeId]) {
      activeCapBadgeId = null;
      capSpotlight.hidden = true;
      capBadges.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      capCards.forEach((c) => c.classList.remove('is-selected'));
      if (syncToolTag && activeCapFilter.mode === 'tool') {
        applyCapFilter({ mode: 'domain', value: 'all' }, { syncSpotlight: false });
      }
      return;
    }

    activeCapBadgeId = badgeId;
    const isEn = document.documentElement.lang === 'en';
    const item = capBadgeDetails[badgeId];

    capBadges.forEach((b) => {
      const isMatch = b.dataset.capBadge === badgeId;
      b.classList.toggle('is-active', isMatch);
      b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      if (isMatch) {
        const parentCard = b.closest('.cap-card');
        capCards.forEach((c) => c.classList.toggle('is-selected', c === parentCard));
      }
    });

    if (syncToolTag) {
      applyCapFilter({ mode: 'tool', value: badgeId }, { syncSpotlight: false });
    }

    if (capSpotlightKicker) capSpotlightKicker.textContent = isEn ? item.kickerEn : item.kickerId;
    if (capSpotlightTitle) capSpotlightTitle.textContent = isEn ? item.titleEn : item.titleId;
    if (capSpotlightDesc) capSpotlightDesc.textContent = isEn ? item.descEn : item.descId;
    if (capSpotlightAction) capSpotlightAction.textContent = isEn ? item.actionEn : item.actionId;

    // Retrigger crisp entrance animation when switching badges
    capSpotlight.hidden = false;
    capSpotlight.style.animation = 'none';
    void capSpotlight.offsetWidth;
    capSpotlight.style.animation = '';
  }

  capDomainTags.forEach((btn) => {
    btn.addEventListener('click', () => {
      const domain = btn.dataset.capDomain || 'all';
      if (domain !== 'all' && activeCapFilter.mode === 'domain' && activeCapFilter.value === domain) {
        applyCapFilter({ mode: 'domain', value: 'all' });
        return;
      }
      if (domain === 'all') {
        renderCapSpotlight(null, { syncToolTag: false });
      }
      applyCapFilter({ mode: 'domain', value: domain });
    });
  });

  capToolTags.forEach((btn) => {
    btn.addEventListener('click', () => {
      const toolId = btn.dataset.toolTag;
      if (!toolId) return;
      if (activeCapFilter.mode === 'tool' && activeCapFilter.value === toolId) {
        renderCapSpotlight(null, { syncToolTag: false });
        applyCapFilter({ mode: 'domain', value: 'all' });
        return;
      }
      applyCapFilter({ mode: 'tool', value: toolId });
    });
  });

  capFilterReset?.addEventListener('click', () => {
    renderCapSpotlight(null, { syncToolTag: false });
    applyCapFilter({ mode: 'domain', value: 'all' });
  });

  capBadges.forEach((badge) => {
    badge.addEventListener('click', () => {
      const id = badge.dataset.capBadge;
      renderCapSpotlight(activeCapBadgeId === id ? null : id);
    });
  });

  capSpotlightClose?.addEventListener('click', () => {
    const prevBadge = activeCapBadgeId ? $(`.cap-badge[data-cap-badge="${activeCapBadgeId}"]`) : null;
    renderCapSpotlight(null);
    prevBadge?.focus();
  });

  applyCapFilter({ mode: 'domain', value: 'all' }, { syncSpotlight: false });

  capSpotlightAction?.addEventListener('click', () => {
    if (!activeCapBadgeId || !capBadgeDetails[activeCapBadgeId]) return;
    const { target } = capBadgeDetails[activeCapBadgeId];
    if (!target) return;

    if (target.type === 'project') {
      const card = projectCards.find((c) => (c.dataset.title || '').includes(target.match));
      if (card) {
        const cats = (card.dataset.category || '').split(/\s+/).filter(Boolean);
        if (!cats.includes(activeFilter) && cats[0]) {
          const tab = $(`.filter-tab[data-filter="${cats[0]}"]`);
          if (tab) {
            filterTabs.forEach((t) => {
              t.classList.remove('active');
              t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            applyFilter(cats[0]);
          }
        }
        openLightbox(card, capSpotlightAction);
      }
    } else if (target.type === 'timeline') {
      openTimelineRow(target.index);
      const row = timelineRows[target.index];
      (row || $('#timeline'))?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    } else if (target.type === 'section') {
      $(target.selector)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  });

  // -------------------------------------------------------------------------
  // Project Filter Tabs
  // -------------------------------------------------------------------------
  const filterTabs = $$('.filter-tab');
  const projectsGrid = $('#projectsGrid');
  const projectCards = $$('.project-card');
  const projectCount = $('#projectCount');
  let activeFilter = 'featured';
  let visibleCards = [];

  function updateProjectCountLabel() {
    if (!projectCount) return;
    const isEn = document.documentElement.lang === 'en';
    const num = String(visibleCards.length).padStart(2, '0');
    projectCount.textContent = isEn ? `${num} ITEMS` : `${num} KARYA`;
  }

  function applyFilter(filter) {
    activeFilter = filter;
    visibleCards = [];
    projectCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/).filter(Boolean);
      const show = cats.includes(filter);
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCards.push(card);
    });
    if (projectsGrid) {
      projectsGrid.classList.toggle('cols-3', visibleCards.length === 3 || visibleCards.length >= 5);
    }
    updateProjectCountLabel();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      applyFilter(tab.dataset.filter || 'featured');
    });
  });
  applyFilter('featured');

  // -------------------------------------------------------------------------
  // Accessible Lightbox Modal (Focus-Trapped + Return Focus + Proof Switch)
  // -------------------------------------------------------------------------
  const lightbox = $('#lightbox');
  const lbDialog = $('.lightbox-dialog');
  const lbClose = $('#lbClose');
  const lbImg = $('#lbImg');
  const lbCat = $('#lbCat');
  const lbTitle = $('#lbTitle');
  const lbDesc = $('#lbDesc');
  const lbRole = $('#lbRole');
  const lbLink = $('#lbLink');
  const lbLinkText = $('#lbLinkText');
  const lbCounter = $('#lbCounter');
  const lbProofSwitch = $('#lbProofSwitch');
  const proofToggleBtns = $$('.proof-toggle-btn', lbProofSwitch || document);
  let activeIdx = 0;
  let currentCard = null;
  let lastFocusedEl = null;

  function updateLightboxMedia(mode) {
    if (!currentCard || !lbImg) return;
    const artSrc = currentCard.dataset.img || '';
    const proofSrc = currentCard.dataset.proofImg || '';
    lbImg.src = mode === 'proof' && proofSrc ? proofSrc : artSrc;
    proofToggleBtns.forEach((b) => {
      const isCurrent = b.dataset.mode === mode;
      b.classList.toggle('active', isCurrent);
      b.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
  }

  proofToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateLightboxMedia(btn.dataset.mode || 'art'));
  });

  function openLightbox(card, triggerEl) {
    if (!lightbox || !card) return;
    if (triggerEl) lastFocusedEl = triggerEl;
    currentCard = card;

    const list = visibleCards.includes(card) ? visibleCards : projectCards;
    activeIdx = Math.max(0, list.indexOf(card));
    if (card.dataset.proofImg && lbProofSwitch) {
      lbProofSwitch.classList.add('show');
      updateLightboxMedia('art');
    } else {
      lbProofSwitch?.classList.remove('show');
      if (lbImg) lbImg.src = card.dataset.img || '';
    }

    const isId = document.documentElement.lang === 'id';
    const displayTitle = isId ? (card.dataset.title || card.dataset.titleEn || 'Project') : (card.dataset.titleEn || card.dataset.title || 'Project');
    if (lbImg) lbImg.alt = displayTitle;
    if (lbCat) {
      lbCat.textContent = isId ? (card.dataset.catLabel || card.dataset.catLabelEn || 'Project') : (card.dataset.catLabelEn || card.dataset.catLabel || 'Project');
    }
    if (lbTitle) lbTitle.textContent = displayTitle;
    if (lbDesc) {
      lbDesc.textContent = isId ? (card.dataset.descId || card.dataset.desc || '') : (card.dataset.descEn || card.dataset.desc || '');
    }

    const roleText = isId ? (card.dataset.role || card.dataset.roleEn || '') : (card.dataset.roleEn || card.dataset.role || '');
    if (lbRole) {
      if (roleText) {
        lbRole.textContent = roleText;
        lbRole.hidden = false;
      } else {
        lbRole.hidden = true;
      }
    }

    const href = card.dataset.link || '#';
    if (lbLink) lbLink.href = href;
    if (lbLinkText) {
      const isAiStudio = href.includes('ai.studio/apps');
      lbLinkText.textContent = isAiStudio
        ? (!isId ? 'Open Prototype' : 'Buka Prototipe')
        : (!isId ? 'Open Project' : 'Buka Proyek');
    }
    if (lbCounter) {
      lbCounter.textContent = String(activeIdx + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    }

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lbClose?.focus();
  }

  function stepLightbox(delta) {
    const list = visibleCards.length ? visibleCards : projectCards;
    if (!list.length) return;
    openLightbox(list[(activeIdx + delta + list.length) % list.length], null);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || !lbDialog) return;
    const focusables = $$(
      'a[href]:not([hidden]), button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])',
      lbDialog
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  projectCards.forEach((c) => c.addEventListener('click', () => openLightbox(c, c)));
  $('#lbPrev')?.addEventListener('click', () => stepLightbox(-1));
  $('#lbNext')?.addEventListener('click', () => stepLightbox(1));
  lbClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
      setDrawer(false);
    }
    if (e.key === 'Escape' && cvModal?.classList.contains('open')) {
      closeCvModal();
      return;
    }
    if (e.key === 'Escape' && qrModal?.classList.contains('open')) {
      closeQrModal();
      return;
    }
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
    else if (e.key === 'Tab') trapFocus(e);
  });

  // -------------------------------------------------------------------------
  // Copy, Share & Print Actions
  // -------------------------------------------------------------------------
  $$('.copy-chip[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy || '';
      const isEn = document.documentElement.lang === 'en';
      try {
        if (navigator.clipboard && val) await navigator.clipboard.writeText(val);
        showToast((isEn ? 'Copied: ' : 'Tersalin: ') + val);
      } catch (_) {}
    });
  });

  $('#shareBtn')?.addEventListener('click', async () => {
    const isEn = document.documentElement.lang === 'en';
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      if (navigator.clipboard) await navigator.clipboard.writeText(url);
      showToast(isEn ? 'Portfolio link copied' : 'Tautan portofolio disalin');
    } catch (_) {}
  });

  $('#printCvBtn')?.addEventListener('click', () => window.print());

  // -------------------------------------------------------------------------
  // Reliable CV PDF Download (Blob) & In-App A4 CV Preview Modal
  // -------------------------------------------------------------------------
  const cvModal = $('#cvModal');
  const cvModalClose = $('#cvModalClose');
  const cvModalPrint = $('#cvModalPrint');
  const cvPreviewFrame = $('#cvPreviewFrame');
  const previewCvBtn = $('#previewCvBtn');
  const footerCredBtn = $('#footerCredBtn');
  const cvDownloadLinks = $$('a[data-cv-download]');
  let lastCvTrigger = null;

  function getCurrentLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'id';
  }

  function getCvDownloadMeta(lang) {
    const isEn = lang === 'en';
    const filename = isEn ? 'CV-Nur-Abdullah-Kholiq-EN.pdf' : 'CV-Nur-Abdullah-Kholiq.pdf';
    return {
      url: `public/cv/${filename}`,
      apiUrl: `/cv/download?lang=${isEn ? 'en' : 'id'}`,
      filename,
      previewUrl: `public/cv/cv-print.html?lang=${isEn ? 'en' : 'id'}`,
    };
  }

  function updateCvLinks(lang) {
    const meta = getCvDownloadMeta(lang || getCurrentLang());
    cvDownloadLinks.forEach((link) => {
      link.setAttribute('href', meta.url);
      link.setAttribute('download', meta.filename);
    });
    if (cvModal?.classList.contains('open') && cvPreviewFrame) {
      cvPreviewFrame.src = meta.previewUrl;
    }
  }

  function openCvModal(triggerEl) {
    if (!cvModal) return;
    if (triggerEl) lastCvTrigger = triggerEl;
    const meta = getCvDownloadMeta(getCurrentLang());
    if (cvPreviewFrame && cvPreviewFrame.getAttribute('src') !== meta.previewUrl) {
      cvPreviewFrame.src = meta.previewUrl;
    }
    cvModal.classList.add('open');
    cvModal.setAttribute('aria-hidden', 'false');
    cvModalClose?.focus();
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('open');
    cvModal.setAttribute('aria-hidden', 'true');
    if (lastCvTrigger && typeof lastCvTrigger.focus === 'function') {
      lastCvTrigger.focus();
      lastCvTrigger = null;
    }
  }

  previewCvBtn?.addEventListener('click', () => openCvModal(previewCvBtn));
  footerCredBtn?.addEventListener('click', () => openCvModal(footerCredBtn));
  cvModalClose?.addEventListener('click', closeCvModal);
  cvModal?.addEventListener('click', (e) => {
    if (e.target === cvModal) closeCvModal();
  });

  cvModalPrint?.addEventListener('click', () => {
    const isEn = getCurrentLang() === 'en';
    try {
      const frameWin = cvPreviewFrame?.contentWindow;
      if (frameWin && typeof frameWin.print === 'function') {
        frameWin.focus();
        frameWin.print();
        return;
      }
    } catch (_) {}
    showToast(isEn ? 'Use Print button inside CV preview' : 'Gunakan tombol Cetak di dalam pratinjau CV');
  });

  async function handleCvDownload(e) {
    e.preventDefault();
    const link = e.currentTarget;
    if (!link || link.dataset.downloading === '1') return;

    const lang = getCurrentLang();
    const isEn = lang === 'en';
    const meta = getCvDownloadMeta(lang);

    link.dataset.downloading = '1';
    link.setAttribute('aria-busy', 'true');
    showToast(isEn ? 'Preparing CV PDF...' : 'Menyiapkan CV PDF...');

    try {
      let res = await fetch(`${meta.url}?t=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/pdf' },
      }).catch(() => null);
      if (!res || !res.ok || !(res.headers.get('content-type') || '').toLowerCase().includes('pdf')) {
        res = await fetch(`${meta.apiUrl}&t=${Date.now()}`, {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/pdf' },
        });
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const blob = await res.blob();
      if (!blob || blob.size < 1000) {
        throw new Error('Empty PDF payload');
      }

      const blobUrl = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      const tempAnchor = document.createElement('a');
      tempAnchor.href = blobUrl;
      tempAnchor.download = meta.filename;
      tempAnchor.style.display = 'none';
      document.body.appendChild(tempAnchor);
      tempAnchor.click();
      document.body.removeChild(tempAnchor);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);

      showToast(isEn ? 'CV PDF downloaded successfully' : 'CV PDF berhasil diunduh');
    } catch (_) {
      showToast(isEn ? 'Opening CV preview for Save / Print PDF' : 'Membuka pratinjau CV untuk Simpan / Cetak PDF');
      openCvModal(link);
    } finally {
      delete link.dataset.downloading;
      link.removeAttribute('aria-busy');
    }
  }

  cvDownloadLinks.forEach((link) => {
    link.addEventListener('click', handleCvDownload);
  });
  updateCvLinks();

  // -------------------------------------------------------------------------
  // QR Code Quick Shortcuts Modal (#qrModal)
  // -------------------------------------------------------------------------
  const qrModal = $('#qrModal');
  const qrModalClose = $('#qrModalClose');
  const qrOpenBtns = $$('[data-qr-open]');
  const qrPresetBtns = $$('.qr-preset-btn[data-qr-preset]');
  const qrPreviewImg = $('#qrPreviewImg');
  const qrPresetLabel = $('#qrPresetLabel');
  const qrTargetUrl = $('#qrTargetUrl');
  const qrDownloadPngBtn = $('#qrDownloadPng');
  const qrCopyUrlBtn = $('#qrCopyUrl');
  const qrOpenTarget = $('#qrOpenTarget');

  let lastQrTrigger = null;
  let activeQrPreset = 'portfolio';

  function getQrPresets(lang) {
    const isEn = lang === 'en';
    const baseHref = window.location.href;
    return {
      portfolio: {
        label: isEn ? 'Main Portfolio' : 'Portofolio Utama',
        url: new URL('./', baseHref).href,
      },
      cv: {
        label: isEn ? 'Executive CV (A4)' : 'CV Eksekutif (A4)',
        url: new URL(`public/cv/cv-print.html?lang=${isEn ? 'en' : 'id'}`, baseHref).href,
      },
      whatsapp: {
        label: isEn ? 'WhatsApp Direct Chat' : 'Chat WhatsApp Langsung',
        url: 'https://wa.me/6287824890792',
      },
      showreel: {
        label: isEn ? 'Motion Showreel' : 'Showreel Motion',
        url: new URL('showreel.html', baseHref).href,
      },
      ruangObat: {
        label: isEn ? 'Ruang Obat Web App' : 'Aplikasi Ruang Obat',
        url: 'https://ai.studio/apps/6e2fa72e-42aa-4451-a313-a0d526d60eeb',
      },
      linkedin: {
        label: isEn ? 'LinkedIn Profile' : 'Profil LinkedIn',
        url: 'https://www.linkedin.com/in/nur-abdullah-kholiq-905199295',
      },
    };
  }

  function updateQrGenerator(presetKey) {
    if (presetKey) activeQrPreset = presetKey;
    const lang = getCurrentLang();
    const presets = getQrPresets(lang);
    const chosen = presets[activeQrPreset] || presets.portfolio;

    qrPresetBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.qrPreset === activeQrPreset);
    });

    if (qrPresetLabel) qrPresetLabel.textContent = chosen.label;
    if (qrTargetUrl) qrTargetUrl.textContent = chosen.url;
    if (qrPreviewImg) {
      qrPreviewImg.alt = `QR ${chosen.label}`;
      if (window.LocalQRCode && typeof window.LocalQRCode.toString === 'function') {
        window.LocalQRCode.toString(
          chosen.url,
          { type: 'svg', errorCorrectionLevel: 'M', margin: 2, color: { dark: '#131217', light: '#FFFFFF' } },
          (err, svg) => {
            if (!err && svg) {
              qrPreviewImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
            } else {
              qrPreviewImg.src = `/api/qr?text=${encodeURIComponent(chosen.url)}`;
            }
          }
        );
      } else {
        qrPreviewImg.src = `/api/qr?text=${encodeURIComponent(chosen.url)}`;
      }
    }
    if (qrOpenTarget) {
      qrOpenTarget.href = chosen.url;
    }
  }

  function openQrModal(triggerEl) {
    if (!qrModal) return;
    if (triggerEl) lastQrTrigger = triggerEl;
    updateQrGenerator();
    qrModal.classList.add('open');
    qrModal.setAttribute('aria-hidden', 'false');
    qrModalClose?.focus();
  }

  function closeQrModal() {
    if (!qrModal) return;
    qrModal.classList.remove('open');
    qrModal.setAttribute('aria-hidden', 'true');
    if (lastQrTrigger && typeof lastQrTrigger.focus === 'function') {
      lastQrTrigger.focus();
      lastQrTrigger = null;
    }
  }

  qrOpenBtns.forEach((btn) => {
    btn.addEventListener('click', () => openQrModal(btn));
  });
  qrModalClose?.addEventListener('click', closeQrModal);
  qrModal?.addEventListener('click', (e) => {
    if (e.target === qrModal) closeQrModal();
  });

  qrPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateQrGenerator(btn.dataset.qrPreset || 'portfolio'));
  });

  qrCopyUrlBtn?.addEventListener('click', async () => {
    const isEn = getCurrentLang() === 'en';
    const url = qrTargetUrl?.textContent || '';
    try {
      if (navigator.clipboard && url) await navigator.clipboard.writeText(url);
      showToast(isEn ? 'Shortcut URL copied' : 'Tautan jalan pintas disalin');
    } catch (_) {}
  });

  qrDownloadPngBtn?.addEventListener('click', async () => {
    const isEn = getCurrentLang() === 'en';
    const url = qrTargetUrl?.textContent || '';
    if (!url) return;
    try {
      showToast(isEn ? 'Preparing QR PNG...' : 'Menyiapkan gambar QR...');
      let blobUrl = '';
      if (window.LocalQRCode && typeof window.LocalQRCode.toDataURL === 'function') {
        const dataUrl = await window.LocalQRCode.toDataURL(url, {
          errorCorrectionLevel: 'M',
          margin: 2,
          width: 512,
          color: { dark: '#131217', light: '#FFFFFF' },
        });
        const pngRes = await fetch(dataUrl);
        blobUrl = URL.createObjectURL(await pngRes.blob());
      } else {
        const res = await fetch(`/api/qr?format=png&download=1&text=${encodeURIComponent(url)}`, {
          cache: 'no-store',
        });
        if (!res.ok) throw new Error('QR PNG failed');
        blobUrl = URL.createObjectURL(await res.blob());
      }
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `qr-${activeQrPreset}-nur-abdullah.png`;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      showToast(isEn ? 'QR PNG downloaded' : 'Gambar QR PNG diunduh');
    } catch (_) {
      showToast(isEn ? 'Unable to download QR image' : 'Gagal mengunduh gambar QR');
    }
  });

  // -------------------------------------------------------------------------
  // Interactive Quick Inquiry Composer (Direct WhatsApp / Mailto Builder)
  // -------------------------------------------------------------------------
  const inqName = $('#inqName');
  const inqTopic = $('#inqTopic');
  const inqMsg = $('#inqMsg');
  const inqWaLink = $('#inquiryWaLink');
  const inqMailLink = $('#inquiryMailLink');

  function buildInquiryPayload() {
    const isEn = document.documentElement.lang === 'en';
    const name = (inqName?.value || '').trim();
    const topicText = inqTopic?.options[inqTopic.selectedIndex]?.text || '';
    const msg = (inqMsg?.value || '').trim();

    const greeting = isEn
      ? `Hello Breatodox Studio,\n\nI'm ${name || '[Name]'} reaching out regarding: ${topicText}.`
      : `Halo Breatodox Studio,\n\nSaya ${name || '[Nama]'} ingin berdiskusi mengenai: ${topicText}.`;
    const body = msg ? `${greeting}\n\n${msg}` : greeting;

    return {
      isValid: Boolean(name && msg),
      subject: isEn ? `Breatodox Studio Inquiry — ${topicText}` : `Konsultasi Breatodox Studio — ${topicText}`,
      body,
    };
  }

  function syncInquiryLinks() {
    const payload = buildInquiryPayload();
    if (inqWaLink) {
      inqWaLink.href = `https://wa.me/6287824890792?text=${encodeURIComponent(payload.body)}`;
    }
    if (inqMailLink) {
      inqMailLink.href = `mailto:snowypalter@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
    }
  }

  [inqName, inqTopic, inqMsg].forEach((el) => {
    el?.addEventListener('input', syncInquiryLinks);
    el?.addEventListener('change', syncInquiryLinks);
  });
  syncInquiryLinks();

  $$('[data-select-topic]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const topicVal = trigger.getAttribute('data-select-topic');
      if (inqTopic && topicVal) {
        inqTopic.value = topicVal;
        syncInquiryLinks();
      }
      if (trigger.id === 'auditHookBtn') {
        inqMsg?.focus();
      }
    });
  });

  function validateInquiryClick(e) {
    const payload = buildInquiryPayload();
    if (!payload.isValid) {
      e.preventDefault();
      const isEn = document.documentElement.lang === 'en';
      showToast(isEn ? 'Please enter your name and brief / URL first.' : 'Mohon isi nama dan ringkasan / URL terlebih dahulu.');
      if (!inqName?.value.trim()) inqName?.focus();
      else inqMsg?.focus();
    } else {
      syncInquiryLinks();
    }
  }

  inqWaLink?.addEventListener('click', validateInquiryClick);
  inqMailLink?.addEventListener('click', validateInquiryClick);

  // -------------------------------------------------------------------------
  // Active Section Highlight in Top Navigation
  // -------------------------------------------------------------------------
  const navLinks = $$('.nav-links a');
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  // -------------------------------------------------------------------------
  // Inline Homepage Showreel Switcher (#showreel)
  // -------------------------------------------------------------------------
  const inlineReelPlayer = $('#inlineShowreelPlayer');
  const inlineReelTitle = $('#inlineReelTitle');
  const inlineReelSub = $('#inlineReelSub');
  const inlineReelDownload = $('#inlineShowreelDownload');
  const inlineReelBtns = $$('[data-inline-reel]');

  function selectInlineReel(btn, autoPlay = true) {
    if (!btn || !inlineReelPlayer) return;
    const src = btn.getAttribute('data-inline-reel');
    const poster = btn.getAttribute('data-poster');
    if (!src) return;
    const isEn = getCurrentLang() === 'en';
    const title = btn.getAttribute(isEn ? 'data-reel-title-en' : 'data-reel-title') || '';
    const sub = btn.getAttribute(isEn ? 'data-reel-sub-en' : 'data-reel-sub') || '';

    if (poster) inlineReelPlayer.poster = poster;
    if (inlineReelPlayer.getAttribute('src') !== src) {
      inlineReelPlayer.src = src;
      inlineReelPlayer.load();
    }
    if (autoPlay) {
      inlineReelPlayer.play().catch(() => {});
    }
    if (inlineReelTitle && title) inlineReelTitle.textContent = title;
    if (inlineReelSub && sub) inlineReelSub.textContent = sub;
    if (inlineReelDownload) {
      const fileName = src.split('/').pop() || 'showreel.mp4';
      inlineReelDownload.dataset.videoFile = fileName;
    }
    inlineReelBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  inlineReelBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectInlineReel(btn, true));
  });

  inlineReelDownload?.addEventListener('click', async () => {
    if (inlineReelDownload.dataset.downloading === '1') return;
    const fileName = inlineReelDownload.dataset.videoFile || 'portfolio-minimal-showcase.mp4';
    const streamUrl = `public/videos/${encodeURIComponent(fileName)}`;
    const isEn = getCurrentLang() === 'en';

    inlineReelDownload.dataset.downloading = '1';
    inlineReelDownload.setAttribute('aria-busy', 'true');
    showToast(isEn ? 'Downloading MP4 video...' : 'Mengunduh video MP4...');

    try {
      const res = await fetch(streamUrl, {
        method: 'GET',
        credentials: 'include',
        headers: { Accept: 'video/mp4,application/octet-stream,*/*' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html')) {
        throw new Error('Blocked by proxy cookie check');
      }
      const rawBlob = await res.blob();
      if (!rawBlob || rawBlob.size < 100000 || (rawBlob.type || '').includes('html')) {
        throw new Error('Invalid MP4 payload');
      }

      const mp4Blob = new Blob([rawBlob], { type: 'video/mp4' });
      const blobUrl = URL.createObjectURL(mp4Blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = fileName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 8000);
      showToast(isEn ? 'MP4 video downloaded' : 'Video MP4 berhasil diunduh');
    } catch (_) {
      showToast(
        isEn
          ? 'Unable to save video inside iframe — open preview in a standalone tab to download.'
          : 'Gagal mengunduh di dalam frame preview — buka aplikasi di tab baru untuk mengunduh.'
      );
    } finally {
      delete inlineReelDownload.dataset.downloading;
      inlineReelDownload.removeAttribute('aria-busy');
    }
  });

  // -------------------------------------------------------------------------
  // Initialize Bilingual i18n Module
  // -------------------------------------------------------------------------
  if (window.PortfolioI18n) {
    window.PortfolioI18n.init((lang) => {
      updateProjectCountLabel();
      syncInquiryLinks();
      updateCvLinks(lang);
      updateQrGenerator();
      syncThemeToggleUi(getActiveTheme());
      const activeInlineBtn = inlineReelBtns.find((b) => b.classList.contains('active'));
      if (activeInlineBtn) selectInlineReel(activeInlineBtn, false);
      if (window.CapFilterLogic) {
        updateCapFilterStatus(window.CapFilterLogic.resolveCapFilterState(activeCapFilter));
      }
      if (activeCapBadgeId) {
        renderCapSpotlight(activeCapBadgeId, { syncToolTag: false });
      }
    });
  }
})();
