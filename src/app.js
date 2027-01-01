(() => {
  const $ = (s) => document.querySelector(s);
  const t = (key, fallback = '') => { const lang = document.getElementById('langToggle')?.dataset.lang || 'id'; const dict = lang === 'en' ? window.LANG_EN : window.LANG_ID; return dict?.[key] ?? fallback; };
  const nav = $('.nav'), menu = $('.menu');
  const solid = () => nav.classList.toggle('solid', scrollY > innerHeight * 0.6);
  addEventListener('scroll', solid, { passive: true });
  solid();
  const linksEl = $('#links');
  let menuGlideSync = null;
  const setMenu = (open) => {
    if (!nav || !menu) return;
    const isOpen = Boolean(open);
    nav.classList.toggle('open', isOpen);
    linksEl?.classList.toggle('open', isOpen);
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? t('a11y.menu.close', 'Tutup menu navigasi') : t('a11y.menu.open', 'Buka menu navigasi'));
    if (isOpen) {
      document.body.style.overflow = '';
      requestAnimationFrame(() => {
        if (typeof menuGlideSync === 'function') menuGlideSync(true);
      });
      setTimeout(() => {
        if (nav.classList.contains('open') && typeof menuGlideSync === 'function') menuGlideSync(true);
      }, 260);
    } else {
      linksEl?.classList.remove('is-hovering-link');
    }
  };
  menu?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(!nav.classList.contains('open'));
  });
  linksEl?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !e.target.closest('.nav-right-group')) setMenu(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false);
  });
  window.__setPortfolioMenu = setMenu;
  window.__registerMenuGlideSync = (fn) => { menuGlideSync = fn; };

  // Selected Works: exact requested button order, sticky stacking cards & shared element transition.
  const categories = [
    'Semua',
    'UI/UX & Web',
    'Game Development',
    'AI & Technology',
    'Graphic & Visual Design',
    'Experimental Projects'
  ];

  const UIUX_IMAGES = [
    { src: './assets/uiux-store-panel.png', alt: 'Store Control Panel' },
    { src: './assets/uiux-my-ra.png', alt: 'My RA' },
    { src: './assets/uiux-pelhog-music.png', alt: 'Pelhog Music' },
    { src: './assets/uiux-self-up.png', alt: 'Self Up' },
    { src: './assets/uiux-github-repos.png', alt: 'All Repo GitHub' },
    { src: './assets/uiux-btc-stats.png', alt: 'BTC Bitcoin Tracker - Statistik Harga' },
    { src: './assets/uiux-btc-home.jpg', alt: 'BTC Bitcoin Tracker - Beranda' }
  ];

  const GAME_IMAGES = [
    { src: './assets/game-art-world-camp.jpg', alt: 'Art World Camp gameplay dan HUD di Roblox Studio' },
    { src: './assets/game-bull-cart.png', alt: 'Karakter sapi dan gerobak di ladang Bull Cart Tycoon' },
    { src: './assets/game-bull-seller.jpg', alt: 'Kios NPC Seller di Bull Cart Tycoon' },
    { src: './assets/game-bull-inventory.jpg', alt: 'Panel Inventory dan set ikon Bull Cart Tycoon' }
  ];

  const AI_IMAGES = [
    { src: './images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac.jpeg', alt: 'Struktur kubus kristal yang merepresentasikan komputasi dan geometri digital' },
    { src: './images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac%20(1).jpeg', alt: 'Pulau fantasi terapung dengan jalur cahaya dan elemen teknologi' },
    { src: './images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac%20(2).jpeg', alt: 'Antarmuka visualisasi gelombang dan data digital' },
    { src: './images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428.jpeg', alt: 'Eksplorasi bentuk material transparan dan struktur generatif' },
    { src: './images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428%20(1).jpeg', alt: 'Jaringan node dan alur koneksi dalam visualisasi kecerdasan buatan' }
  ];

  const DESIGN_IMAGES = [
    { src: './images/present/graphic-design/20211222_193925.jpg', alt: 'Logo dan identitas visual Kusumo Budoyo' },
    { src: './images/present/graphic-design/20220531_122945.jpg', alt: 'Eksplorasi tipografi dan desain identitas visual' },
    { src: './images/present/graphic-design/20220714_170344.png', alt: 'Desain logo dan komposisi grafis digital' },
    { src: './images/present/graphic-design/ChatGPT%20Image%20Sep%2011,%202026,%2010_02_47%20PM.png', alt: 'Eksplorasi lettering dan identitas visual San Village' },
    { src: './images/present/graphic-design/Picsart_24-12-14_18-07-23-064.png', alt: 'Eksplorasi logo gaming dan visual branding' }
  ];

  const projects = [
    {
      title: 'UI/UX & Web',
      category: 'UI/UX & Web',
      hasDescription: true,
      gallery: UIUX_IMAGES,
      sections: {
        'Overview': 'Website Repo GitHub project pribadi.',
        'Store Control Panel': 'Monitoring, Draf chat, product list, dan announce pesan BOT Discord.',
        'My RA': 'Daily task report untuk Housekeeper.',
        'Pelhog Music': 'Pertama kali test Web builder via AI integration GitHub, untuk membuat Clone Spotify.',
        'Self Up': 'Web Growth and healing reflection content, Platform.',
        'All Repo GitHub': 'List draf Repo GitHub project pribadi.',
        'BTC Bitcoin Tracker (Statistik Harga)': 'Ala broker tracking harga dan monitoringnya.',
        'BTC Bitcoin Tracker (Beranda)': 'Ala broker tracking harga dan monitoringnya.'
      }
    },
    {
      title: 'Game Development',
      category: 'Game Development',
      hasDescription: true,
      gallery: GAME_IMAGES,
      galleryLayout: 'uiux-bento--game',
      sections: {
        'Overview': 'Pengembangan dua proyek game di Roblox Studio: Art World Camp dan Bull Cart Tycoon.',
        'Art World Camp': 'Game eksplorasi dan aksi bertema desa fantasi malam hari lengkap dengan VFX tebasan energi biru, sistem level, bar XP/HP bernuansa alami, serta menu Setting, Index, Bag, Shop, dan Daily.',
        'Bull Cart Tycoon': 'Game tycoon pertanian dengan karakter sapi low-poly yang menarik gerobak melintasi ladang panen menuju loop penjualan dan upgrade bertahap.',
        'UI & Inventory System': 'Perancangan panel Inventory (kategori Bull, Cart, Crops, Trait) beserta set ikon HUD berkontras tinggi seperti Lucky Wheel, Shop, Rewards, Daily, Codes, Index, Seller, Bag, dan Upgrade.',
        'Seller & Economy Loop': 'Sistem kios NPC Seller untuk menjual hasil panen pemain yang terhubung langsung dengan konfigurasi keseimbangan ekonomi modular (BalanceConfig).',
        'Tools & Development': 'Roblox Studio, Luau scripting, desain UI/HUD lintas perangkat (desktop & mobile), pembuatan aset 3D low-poly, serta pengujian client-server.',
        'Status': 'Keduanya berada dalam tahap pengembangan aktif (playable prototype di Roblox Studio).'
      }
    },
    {
      title: 'AI & Technology',
      category: 'AI & Technology',
      hasDescription: true,
      gallery: AI_IMAGES,
      galleryLayout: 'uiux-bento--five',
      sections: {
        'Overview': 'Eksplorasi visual berbasis AI yang menghubungkan teknologi, geometri, data, dan imajinasi digital.',
        'Conceptual Geometry': 'Eksperimen bentuk kubus kristal sebagai representasi struktur komputasi, ruang, dan kemungkinan desain generatif.',
        'Floating Worlds': 'Penggabungan dunia fantasi, arsitektur, dan elemen teknologi dalam komposisi pulau terapung.',
        'Data Visualization': 'Eksplorasi antarmuka futuristik melalui gelombang, pola sinyal, dan visualisasi data.',
        'Generative Materials': 'Eksperimen material transparan, refleksi warna, dan bentuk organik untuk mengeksplorasi estetika digital.',
        'Neural Networks': 'Representasi jaringan node dan koneksi sebagai interpretasi visual tentang sistem AI dan pemrosesan informasi.'
      }
    },
    {
      title: 'Graphic & Visual Design',
      category: 'Graphic & Visual Design',
      hasDescription: true,
      gallery: DESIGN_IMAGES,
      galleryLayout: 'uiux-bento--five',
      sections: {
        'Overview': 'Kumpulan eksplorasi desain grafis dan identitas visual, dari logo komunitas hingga kebutuhan branding digital.',
        'Kusumo Budoyo': 'Eksplorasi identitas komunitas dengan pendekatan ornamen budaya, tipografi dekoratif, dan karakter visual yang kuat.',
        'Typography & Composition': 'Eksperimen lettering, hierarki tipografi, dan komposisi untuk membangun karakter desain yang mudah dikenali.',
        'Logo Exploration': 'Pengembangan simbol dan bentuk logo melalui perpaduan ilustrasi, bentuk geometris, dan pengolahan visual digital.',
        'San Village': 'Eksplorasi identitas visual bertema komunitas dan gaming dengan fokus pada lettering serta karakter grafis.',
        'Gaming Visual Identity': 'Eksperimen logo gaming dengan kontras warna, bentuk ekspresif, dan elemen visual bertema fantasi.'
      }
    },
    {
      title: 'Experimental Projects',
      category: 'Experimental Projects',
      hasDescription: false
    }
  ];

  const works = $('#works');
  const filters = $('#filters');
  const sharedOverlay = $('#sharedOverlay');
  const sharedPanel = $('#sharedPanel');
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  let lastCardEl = null;
  let isAnimatingShared = false;

  let pulseTimer = 0;

  function stopPulseEffect() {
    if (pulseTimer) {
      clearInterval(pulseTimer);
      pulseTimer = 0;
    }
  }

  function createUiuxBento(images, isPulse, layoutClass = '') {
    const cls = ['uiux-bento', layoutClass, isPulse ? 'uiux-bento--pulse' : ''].filter(Boolean).join(' ');
    const grid = el('div', '', cls);
    const items = images.map((imgData, idx) => {
      const tile = el('figure', '', `uiux-bento-tile uiux-bento-tile--${idx + 1}`);
      const img = document.createElement('img');
      img.src = imgData.src;
      img.alt = imgData.alt;
      img.loading = 'eager';
      tile.append(img);
      return tile;
    });
    grid.append(...items);

    if (isPulse) {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) {
        let lastTarget = -1;
        const triggerPulse = () => {
          if (!grid.isConnected) {
            stopPulseEffect();
            return;
          }
          let targetIdx = Math.floor(Math.random() * items.length);
          if (targetIdx === lastTarget) targetIdx = (targetIdx + 1) % items.length;
          lastTarget = targetIdx;

          const targetTile = items[targetIdx];
          const tRect = targetTile.getBoundingClientRect();
          const tCx = tRect.left + tRect.width * 0.5;
          const tCy = tRect.top + tRect.height * 0.5;

          items.forEach((tile, i) => {
            if (i === targetIdx) {
              tile.classList.add('is-pulsed');
              tile.classList.remove('is-pushed');
              tile.style.setProperty('--push-x', '0px');
              tile.style.setProperty('--push-y', '0px');
            } else {
              const r = tile.getBoundingClientRect();
              const cx = r.left + r.width * 0.5;
              const cy = r.top + r.height * 0.5;
              let dx = cx - tCx;
              let dy = cy - tCy;
              const dist = Math.hypot(dx, dy) || 1;
              // Closer tiles get a slightly stronger elastic spring push
              const strength = Math.max(5, Math.min(13, 2200 / (dist + 120)));
              const px = (dx / dist) * strength;
              const py = (dy / dist) * strength;
              tile.style.setProperty('--push-x', `${px.toFixed(1)}px`);
              tile.style.setProperty('--push-y', `${py.toFixed(1)}px`);
              tile.classList.remove('is-pulsed');
              tile.classList.add('is-pushed');
            }
          });
        };
        requestAnimationFrame(() => requestAnimationFrame(triggerPulse));
        pulseTimer = setInterval(triggerPulse, 1850);
      }
    }

    return grid;
  }

  function buildSharedContent(p) {
    stopPulseEffect();
    const media = el('div', '', p.gallery ? 'shared-media shared-media--gallery' : 'shared-media');
    const closeBtn = el('button', t('works.close', 'Tutup'), 'shared-close');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', closeShared);
    media.append(closeBtn);
    if (p.gallery && p.gallery.length) {
      media.append(createUiuxBento(p.gallery, true, p.galleryLayout || ''));
    } else {
      media.append(
        el('span', p.category, 'stack-cat'),
        el('p', t('works.empty', 'Karya untuk kategori ini segera ditambahkan'), 'stack-placeholder')
      );
    }

    const body = el('div', '', 'shared-body');
    const heading = el('h2', p.title);
    heading.id = 'sharedTitle';
    body.append(heading);

    if (p.hasDescription && p.sections) {
      for (const [k, v] of Object.entries(p.sections)) {
        const sec = el('div', '', 'shared-section');
        const sectionKey = ({ 'Overview': p.category === 'Game Development' ? 'works.game.overview' : p.category === 'AI & Technology' ? 'works.ai.overview' : p.category === 'Graphic & Visual Design' ? 'works.design.overview' : 'works.uiux.overview', 'Store Control Panel': 'works.uiux.store', 'My RA': 'works.uiux.myra', 'Pelhog Music': 'works.uiux.pelhog', 'Self Up': 'works.uiux.selfup', 'All Repo GitHub': 'works.uiux.github', 'BTC Bitcoin Tracker (Statistik Harga)': 'works.uiux.btc.stats', 'BTC Bitcoin Tracker (Beranda)': 'works.uiux.btc.home', 'Art World Camp': 'works.game.awc', 'Bull Cart Tycoon': 'works.game.bct', 'UI & Inventory System': 'works.game.ui', 'Seller & Economy Loop': 'works.game.economy', 'Tools & Development': 'works.game.tools', 'Status': 'works.game.status', 'Conceptual Geometry': 'works.ai.geometry', 'Floating Worlds': 'works.ai.worlds', 'Data Visualization': 'works.ai.data', 'Generative Materials': 'works.ai.materials', 'Neural Networks': 'works.ai.networks', 'Kusumo Budoyo': 'works.design.kusumo', 'Typography & Composition': 'works.design.typography', 'Logo Exploration': 'works.design.logo', 'San Village': 'works.design.sanvillage', 'Gaming Visual Identity': 'works.design.gaming' })[k];
        const sectionTitleKey = ({ 'BTC Bitcoin Tracker (Statistik Harga)': 'works.section.btc.stats', 'BTC Bitcoin Tracker (Beranda)': 'works.section.btc.home', 'Conceptual Geometry': 'works.ai.title.geometry', 'Floating Worlds': 'works.ai.title.worlds', 'Data Visualization': 'works.ai.title.data', 'Generative Materials': 'works.ai.title.materials', 'Neural Networks': 'works.ai.title.networks', 'Kusumo Budoyo': 'works.design.title.kusumo', 'Typography & Composition': 'works.design.title.typography', 'Logo Exploration': 'works.design.title.logo', 'San Village': 'works.design.title.sanvillage', 'Gaming Visual Identity': 'works.design.title.gaming' })[k];
        sec.append(el('h3', sectionTitleKey ? t(sectionTitleKey, k) : k), el('p', sectionKey ? t(sectionKey, v) : v));
        body.append(sec);
      }
    } else {
      body.append(el('p', t('works.empty.description', 'Deskripsi untuk kategori ini segera ditambahkan'), 'shared-empty-desc'));
    }

    sharedPanel.replaceChildren(media, body);
  }

  function openShared(p, cardEl) {
    if (isAnimatingShared || !sharedOverlay || !sharedPanel) return;
    isAnimatingShared = true;
    lastCardEl = cardEl;

    const fromRect = cardEl.getBoundingClientRect();
    buildSharedContent(p);

    sharedOverlay.hidden = false;
    sharedOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const toRect = sharedPanel.getBoundingClientRect();
    const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
    const sx = Math.max(0.25, fromRect.width / Math.max(1, toRect.width));
    const sy = Math.max(0.25, fromRect.height / Math.max(1, toRect.height));

    sharedPanel.style.transition = 'none';
    sharedPanel.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    sharedPanel.style.opacity = '0.65';
    sharedPanel.scrollTop = 0;

    requestAnimationFrame(() => {
      sharedOverlay.classList.add('is-open');
      sharedPanel.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
      sharedPanel.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      sharedPanel.style.opacity = '1';
      setTimeout(() => { isAnimatingShared = false; }, 390);
    });
  }

  function closeShared() {
    if (isAnimatingShared || !sharedOverlay || sharedOverlay.hidden) return;
    stopPulseEffect();
    isAnimatingShared = true;
    sharedOverlay.classList.remove('is-open');

    if (lastCardEl && lastCardEl.isConnected) {
      const toRect = lastCardEl.getBoundingClientRect();
      const fromRect = sharedPanel.getBoundingClientRect();
      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const sx = Math.max(0.25, toRect.width / Math.max(1, fromRect.width));
      const sy = Math.max(0.25, toRect.height / Math.max(1, fromRect.height));

      sharedPanel.style.transition = 'transform 0.32s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.24s ease';
      sharedPanel.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      sharedPanel.style.opacity = '0.35';
    } else {
      sharedPanel.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      sharedPanel.style.opacity = '0';
      sharedPanel.style.transform = 'scale(0.95)';
    }

    setTimeout(() => {
      sharedOverlay.hidden = true;
      sharedOverlay.setAttribute('aria-hidden', 'true');
      sharedPanel.style.transition = '';
      sharedPanel.style.transform = '';
      sharedPanel.style.opacity = '';
      document.body.style.overflow = '';
      isAnimatingShared = false;
      lastCardEl?.focus?.();
    }, 330);
  }

  if (sharedOverlay) {
    sharedOverlay.addEventListener('click', (e) => {
      if (e.target.dataset.close === 'true') closeShared();
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sharedOverlay.hidden) closeShared();
    });
  }

  const FOLDER_ICONS = {
    'UI/UX & Web': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M9 9v11"/></svg>',
    'Game Development': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>',
    'AI & Technology': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    'Graphic & Visual Design': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><circle cx="11" cy="11" r="2"/></svg>',
    'Experimental Projects': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.2L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 9.2V3"/><path d="M8 15h8"/></svg>'
  };

  function makeIconSpan(svgMarkup, cls) {
    const s = document.createElement('span');
    if (cls) s.className = cls;
    s.innerHTML = svgMarkup;
    return s;
  }

  function render(cat, shouldScroll = false) {
    const list = projects.filter((p) => cat === 'Semua' || p.category === cat);
    works.replaceChildren(...list.map((p, idx) => {
      const folder = el('article', '', 'stack-folder');
      folder.style.setProperty('--stack-i', String(idx));

      const iconSvg = FOLDER_ICONS[p.category] || FOLDER_ICONS['UI/UX & Web'];

      const tab = el('button', '', 'stack-folder-tab');
      tab.type = 'button';
      tab.setAttribute('aria-label', p.title);
      tab.title = p.title;
      tab.append(makeIconSpan(iconSvg, 'stack-folder-icon'), el('span', p.title, 'stack-tab-label'));

      const card = el('button', '', 'stack-folder-card');
      card.type = 'button';

      let visual;
      if (p.gallery && p.gallery.length) {
        visual = el('div', '', 'stack-gallery-frame');
        visual.append(createUiuxBento(p.gallery, false, p.galleryLayout || ''));
      } else {
        visual = el('div', '', 'stack-bento');
        const mainCell = el('div', '', 'bento-cell bento-cell--main');
        mainCell.append(
          el('span', p.category, 'stack-cat'),
          el('span', t('works.empty', 'Karya untuk kategori ini segera ditambahkan'), 'stack-placeholder')
        );
        const sideTop = el('div', '', 'bento-cell bento-cell--side');
        sideTop.append(el('span', t('works.preview.one', 'Preview 01'), 'bento-label'));
        const sideBot = el('div', '', 'bento-cell bento-cell--side');
        sideBot.append(el('span', t('works.preview.two', 'Preview 02'), 'bento-label'));
        visual.append(mainCell, sideTop, sideBot);
      }

      const meta = el('div', '', 'stack-card-meta');
      meta.append(el('strong', p.title), el('span', t('works.open.hint', 'Tekan untuk melihat deskripsi →')));

      card.append(visual, meta);

      tab.addEventListener('click', () => openShared(p, card));
      card.addEventListener('click', () => openShared(p, card));

      folder.append(tab, card);
      return folder;
    }));

    for (const b of filters.children) b.setAttribute('aria-pressed', String(b.dataset.category === cat));
    if (shouldScroll) {
      works.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  for (const c of categories) {
    const categoryKeys = { 'Semua': 'works.category.all', 'UI/UX & Web': 'works.category.uiux', 'Game Development': 'works.category.game', 'AI & Technology': 'works.category.ai', 'Graphic & Visual Design': 'works.category.design', 'Experimental Projects': 'works.category.experimental' };
    const b = el('button', t(categoryKeys[c], c));
    b.dataset.category = c;
    b.type = 'button';
    b.addEventListener('click', () => renderWorks(c, true));
    filters.append(b);
  }
  let activeCategory = 'Semua';
  const renderWorks = (category = activeCategory, shouldScroll = false) => { activeCategory = category; render(category, shouldScroll); };
  renderWorks('Semua', false);

  window.addEventListener('portfolio:languagechange', () => {
    const categoryKeys = { 'Semua': 'works.category.all', 'UI/UX & Web': 'works.category.uiux', 'Game Development': 'works.category.game', 'AI & Technology': 'works.category.ai', 'Graphic & Visual Design': 'works.category.design', 'Experimental Projects': 'works.category.experimental' };
    for (const b of filters.children) b.textContent = t(categoryKeys[b.dataset.category], b.dataset.category);
    renderWorks(activeCategory, false);
  });

  $('#form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [$('#nama'), $('#pesan')];
    for (const f of fields) {
      const bad = !f.value.trim();
      f.setAttribute('aria-invalid', bad);
      $('#e-' + f.id).textContent = bad ? t('form.required', 'Bagian ini wajib diisi.') : '';
    }
    const first = fields.find((f) => !f.value.trim());
    if (first) return first.focus();
    const button = e.target.querySelector('button'), status = $('#status');
    button.disabled = true; button.textContent = t('form.copying', 'Menyalin…');
    try {
      await navigator.clipboard.writeText(`Halo Muzakiy, saya ${fields[0].value.trim()}.\n\n${fields[1].value.trim()}`);
      status.textContent = t('form.copied', 'Pesan tersalin. Tempelkan di kanal pilihan Anda.');
    } catch {
      status.textContent = t('form.copy.failed', 'Gagal menyalin. Silakan salin pesan secara manual.');
    }
    button.disabled = false; button.textContent = t('form.copy', 'Salin Pesan');
  });

  // Efek dekoratif berhenti dan kembali aktif saat preferensi motion berubah.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const view = $('.sticky-viewport');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:9;pointer-events:none';
  view.append(canvas);

  const dots = Array.from({ length: innerWidth < 700 ? 24 : 48 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.6,
    v: 0.0002 + Math.random() * 0.0005
  }));
  let frame = 0;
  let revealObserver = null;

  const stopEffects = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    revealObserver?.disconnect();
    revealObserver = null;
    canvas.hidden = true;
    document.querySelectorAll('.card[data-tilt]').forEach((card) => {
      card.style.removeProperty('transform');
      delete card.dataset.tilt;
    });
  };

  const draw = () => {
    if (motion.matches || !view.isConnected || !view.clientWidth || !view.clientHeight) {
      frame = 0;
      return;
    }
    if (canvas.width !== view.clientWidth || canvas.height !== view.clientHeight) {
      canvas.width = view.clientWidth;
      canvas.height = view.clientHeight;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const nowT = performance.now() * 0.0022;
    ctx.save();
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.y = (d.y - d.v + 1) % 1;
      const px = d.x * canvas.width;
      const py = d.y * canvas.height;
      const twinkle = 0.65 + 0.35 * Math.sin(nowT + i * 1.7);
      // Soft outer glow halo
      const grad = ctx.createRadialGradient(px, py, 0, px, py, d.r * 5.2);
      grad.addColorStop(0, `rgba(210, 255, 255, ${(0.88 * twinkle).toFixed(2)})`);
      grad.addColorStop(0.35, `rgba(135, 245, 245, ${(0.42 * twinkle).toFixed(2)})`);
      grad.addColorStop(1, 'rgba(135, 245, 245, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, d.r * 5.2, 0, Math.PI * 2);
      ctx.fill();
      // Crisp bright star core
      ctx.fillStyle = `rgba(240, 255, 255, ${(0.95 * twinkle).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, d.r * 0.95, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    frame = requestAnimationFrame(draw);
  };

  const startEffects = () => {
    if (motion.matches) return stopEffects();
    canvas.hidden = false;
    if (!frame) frame = requestAnimationFrame(draw);
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        if (motion.matches) return;
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.animate(
            [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
            { duration: 500, easing: 'ease-out' }
          );
          revealObserver.unobserve(entry.target);
        }
      }, { rootMargin: '0px 0px -10% 0px' });
      document.querySelectorAll('main > section:not(.parallax-track) > .wrap')
        .forEach((node) => revealObserver.observe(node));
    }
  };

  const heroObserver = new IntersectionObserver(([entry]) => {
    if (motion.matches) return stopEffects();
    if (entry.isIntersecting) startEffects();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  heroObserver.observe($('#beranda'));

  const tilt = (event) => {
    if (motion.matches || !matchMedia('(pointer: fine)').matches) return;
    const card = event.target.closest?.('.card');
    document.querySelectorAll('.card[data-tilt]').forEach((item) => {
      if (item !== card) {
        item.style.removeProperty('transform');
        delete item.dataset.tilt;
      }
    });
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.dataset.tilt = 'true';
    card.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  };
  addEventListener('pointermove', tilt, { passive: true });

  motion.addEventListener?.('change', (event) => {
    if (event.matches) stopEffects();
    else startEffects();
  });
  if (motion.matches) stopEffects();
})();


(() => {
  const cardBtn = document.getElementById('profileFlipCard');
  const tapHint = document.getElementById('cardTapHint');
  if (!cardBtn) return;
  const slot = cardBtn.closest('.hero-card-slot');
  const slideWrap = cardBtn.closest('.card-slide-wrap');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && slot && slideWrap) {
    requestAnimationFrame(() => {
      slot.classList.add('animate-enter');
      slideWrap.classList.add('animate-enter');
    });
  }
  let flipped = false;
  let toggleAnim = false;
  cardBtn.addEventListener('click', () => {
    flipped = !flipped;
    toggleAnim = !toggleAnim;
    cardBtn.classList.toggle('is-flipped', flipped);
    cardBtn.setAttribute('aria-pressed', String(flipped));
    cardBtn.classList.remove('is-lifting-forward', 'is-lifting-back');
    void cardBtn.offsetWidth;
    cardBtn.classList.add(toggleAnim ? 'is-lifting-forward' : 'is-lifting-back');
    if (tapHint) tapHint.textContent = flipped ? 'Tap untuk foto' : 'Tap untuk flip';
  });
})();


(() => {
  const pillNav = document.querySelector('.nav-pill');
  const glide = pillNav?.querySelector('.nav-glide-pill');
  if (!pillNav || !glide) return;
  const links = [...pillNav.querySelectorAll('a[href^="#"]')];
  if (!links.length) return;

  let activeLink = links[0];

  function moveGlide(target, instant = false) {
    if (!target) return;
    const isOpen = pillNav.classList.contains('open');
    if (!isOpen) {
      glide.style.opacity = '0';
      return;
    }
    const h = target.offsetHeight;
    const y = target.offsetTop;
    if (!h) return;
    if (instant) {
      glide.style.transition = 'none';
      glide.style.height = `${h}px`;
      glide.style.transform = `translate3d(0, ${y}px, 0)`;
      glide.style.opacity = '1';
      requestAnimationFrame(() => { glide.style.transition = ''; });
    } else {
      glide.style.height = `${h}px`;
      glide.style.transform = `translate3d(0, ${y}px, 0)`;
      glide.style.opacity = '1';
    }
  }

  if (typeof window.__registerMenuGlideSync === 'function') {
    window.__registerMenuGlideSync((instant) => moveGlide(activeLink, instant));
  }

  function setActive(target, instant = false) {
    if (!target) return;
    activeLink = target;
    links.forEach((a) => a.classList.toggle('is-active', a === target));
    if (pillNav.classList.contains('open')) moveGlide(target, instant);
  }

  links.forEach((link) => {
    link.addEventListener('click', () => setActive(link));
    link.addEventListener('mouseenter', () => {
      if (!pillNav.classList.contains('open')) return;
      pillNav.classList.add('is-hovering-link');
      moveGlide(link);
    });
    link.addEventListener('focus', () => {
      if (!pillNav.classList.contains('open')) return;
      pillNav.classList.add('is-hovering-link');
      moveGlide(link);
    });
    link.addEventListener('blur', () => {
      pillNav.classList.remove('is-hovering-link');
    });
  });
  pillNav.addEventListener('mouseleave', () => {
    pillNav.classList.remove('is-hovering-link');
    if (pillNav.classList.contains('open')) moveGlide(activeLink);
  });
  window.addEventListener('resize', () => {
    if (pillNav.classList.contains('open')) moveGlide(activeLink, true);
  }, { passive: true });

  const sections = links
    .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => item.el);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const found = sections.find((s) => s.el === visible.target);
      if (found) setActive(found.link);
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] });
    sections.forEach((s) => spy.observe(s.el));
  }

  setActive(links[0], true);
})();


(() => {
  const items = [...document.querySelectorAll('#perjalanan .journey-item')];
  if (!items.length) return;

  function setItemOpen(item, open) {
    const btn = item.querySelector('.journey-toggle');
    const panel = item.querySelector('.journey-expand');
    item.classList.toggle('is-open', open);
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Tutup Album' : 'Lihat Album';
    }
    if (panel) {
      panel.setAttribute('aria-hidden', String(!open));
    }
  }

  for (const item of items) {
    const btn = item.querySelector('.journey-toggle');
    if (!btn) continue;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      for (const other of items) {
        if (other !== item) setItemOpen(other, false);
      }
      setItemOpen(item, willOpen);
    });
  }
})();

(() => {
  const CHARS = '!<>-_/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scrambleText(el, target, duration = 520) {
    if (!el) return;
    if (reduceMotion) {
      el.textContent = target;
      return;
    }
    if (el._scrambleRaf) cancelAnimationFrame(el._scrambleRaf);
    const start = performance.now();
    const len = target.length;

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(progress * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = target[i];
        if (ch === ' ' || i < revealed) {
          out += ch;
        } else {
          out += CHARS[(Math.floor(now / 28) + i * 7) % CHARS.length];
        }
      }
      el.textContent = out;
      if (progress < 1) {
        el._scrambleRaf = requestAnimationFrame(tick);
      } else {
        el.textContent = target;
        el._scrambleRaf = 0;
      }
    }
    el._scrambleRaf = requestAnimationFrame(tick);
  }

  const marquees = [...document.querySelectorAll('[data-scramble-marquee]')];
  if (!marquees.length) return;

  function buildSeamlessTrack(root) {
    const viewport = root.querySelector('.marquee-viewport');
    const track = root.querySelector('.marquee-track');
    if (!viewport || !track) return [];

    // Capture the original unique sequence (1, 2, 3...) once
    if (!track._baseItems) {
      const primaries = [...track.children].filter((el) => el.getAttribute('aria-hidden') !== 'true');
      const source = primaries.length ? primaries : [...track.children];
      track._baseItems = source.map((el) => el.cloneNode(true));
    }
    const baseItems = track._baseItems;
    if (!baseItems.length) return [];

    // Repeat 1>2>3>1>2>3 inside group A until wider than viewport (min 2 cycles for 3-item sets)
    const targetMinW = Math.max(window.innerWidth || 1280, viewport.clientWidth || 0) + 360;
    const estItemW = track.classList.contains('cert-track') ? 320 : 250;
    const minRepeats = Math.max(2, Math.ceil(targetMinW / (baseItems.length * estItemW)));

    const groupA = document.createElement('div');
    groupA.className = 'marquee-group';
    for (let r = 0; r < minRepeats; r++) {
      for (const orig of baseItems) {
        const clone = orig.cloneNode(true);
        if (r > 0) clone.setAttribute('aria-hidden', 'true');
        clone.classList.remove('is-active');
        groupA.appendChild(clone);
      }
    }

    const groupB = groupA.cloneNode(true);
    groupB.setAttribute('aria-hidden', 'true');
    for (const child of groupB.children) child.setAttribute('aria-hidden', 'true');

    track.replaceChildren(groupA, groupB);
    track.classList.add('is-seamless');

    // Keep scrolling speed consistent regardless of item count (~68px/sec)
    const speedPx = track.classList.contains('cert-track') ? 56 : 68;
    const approxGroupW = minRepeats * baseItems.length * estItemW;
    const dur = Math.max(14, Math.round(approxGroupW / speedPx));
    track.style.setProperty('--marquee-dur', `${dur}s`);

    return [...track.querySelectorAll('[data-caption]')];
  }

  const states = marquees.map((root) => ({
    root,
    viewport: root.querySelector('.marquee-viewport'),
    cards: buildSeamlessTrack(root),
    capEl: root.querySelector('[data-marquee-caption]'),
    subEl: root.querySelector('[data-marquee-sub]'),
    lastCaption: '',
    lastCard: null,
  }));

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      for (const st of states) {
        st.cards = buildSeamlessTrack(st.root);
        st.lastCard = null;
      }
    }, 180);
  }, { passive: true });

  function updateAll() {
    for (const st of states) {
      if (!st.viewport || !st.cards.length || !st.capEl) continue;
      const vRect = st.viewport.getBoundingClientRect();
      if (vRect.width < 20 || vRect.height < 20) continue;
      // Only spend work when near viewport vertically
      if (vRect.bottom < -200 || vRect.top > window.innerHeight + 200) continue;

      const centerX = vRect.left + vRect.width * 0.5;
      let bestCard = null;
      let bestDist = Infinity;
      for (const card of st.cards) {
        const cRect = card.getBoundingClientRect();
        const cardCenter = cRect.left + cRect.width * 0.5;
        const dist = Math.abs(cardCenter - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          bestCard = card;
        }
      }
      if (!bestCard) continue;

      if (bestCard !== st.lastCard) {
        if (st.lastCard) st.lastCard.classList.remove('is-active');
        bestCard.classList.add('is-active');
        st.lastCard = bestCard;
      }

      const nextCap = bestCard.getAttribute('data-caption') || '';
      const nextSub = bestCard.getAttribute('data-sub') || '';
      if (nextCap && nextCap !== st.lastCaption) {
        const isFirst = st.lastCaption === '';
        st.lastCaption = nextCap;
        if (isFirst) {
          st.capEl.textContent = nextCap;
          if (st.subEl && nextSub) st.subEl.textContent = nextSub;
        } else {
          scrambleText(st.capEl, nextCap, 540);
          if (st.subEl && nextSub) scrambleText(st.subEl, nextSub, 600);
        }
      }
    }
    requestAnimationFrame(updateAll);
  }

  requestAnimationFrame(updateAll);
})();

(() => {
  const openBtn = document.getElementById('openJackPopover');
  const popover = document.getElementById('jackPopover');
  const holdBtn = document.getElementById('jackHoldBtn');
  if (!openBtn || !popover || !holdBtn) return;

  const labelEl = holdBtn.querySelector('.liquid-label');
  const HOLD_MS = 1100;
  let holding = false;
  let confirmed = false;
  let startTime = 0;
  let rafId = 0;

  function setHold(val) {
    holdBtn.style.setProperty('--hold', val.toFixed(3));
  }

  function resetHold() {
    holding = false;
    confirmed = false;
    cancelAnimationFrame(rafId);
    holdBtn.classList.remove('is-holding', 'is-confirmed');
    setHold(0);
    if (labelEl) labelEl.textContent = 'Tahan untuk Lanjut';
  }

  function openPopover() {
    resetHold();
    popover.hidden = false;
    popover.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => popover.classList.add('is-open'));
  }

  function closePopover(scrollToContact = false) {
    cancelAnimationFrame(rafId);
    popover.classList.remove('is-open');
    setTimeout(() => {
      popover.hidden = true;
      popover.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      resetHold();
      if (scrollToContact) {
        const contact = document.getElementById('kontak');
        contact?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 240);
  }

  function tick(now) {
    if (!holding || confirmed) return;
    const progress = Math.min(1, (now - startTime) / HOLD_MS);
    setHold(progress);
    if (progress >= 1) {
      confirmed = true;
      holding = false;
      holdBtn.classList.remove('is-holding');
      holdBtn.classList.add('is-confirmed');
      if (labelEl) labelEl.textContent = 'Lanjut ke Contact ✓';
      setTimeout(() => closePopover(true), 260);
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function beginHold(e) {
    if (confirmed || holding) return;
    if (e.type === 'pointerdown' && e.button !== 0 && e.pointerType === 'mouse') return;
    holding = true;
    startTime = performance.now();
    holdBtn.classList.add('is-holding');
    if (labelEl) labelEl.textContent = 'Menahan…';
    rafId = requestAnimationFrame(tick);
  }

  function cancelHold() {
    if (confirmed || !holding) return;
    holding = false;
    cancelAnimationFrame(rafId);
    holdBtn.classList.remove('is-holding');
    if (labelEl) labelEl.textContent = 'Tahan untuk Lanjut';
    // Smooth drain back to 0
    const cur = parseFloat(holdBtn.style.getPropertyValue('--hold')) || 0;
    const drainStart = performance.now();
    const drainMs = 260;
    function drain(now) {
      if (holding || confirmed) return;
      const t = Math.min(1, (now - drainStart) / drainMs);
      setHold(cur * (1 - t));
      if (t < 1) rafId = requestAnimationFrame(drain);
      else setHold(0);
    }
    rafId = requestAnimationFrame(drain);
  }

  openBtn.addEventListener('click', openPopover);
  popover.addEventListener('click', (e) => {
    if (e.target.closest('[data-jack-close="true"]')) closePopover(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popover.hidden) closePopover(false);
  });

  holdBtn.addEventListener('pointerdown', beginHold);
  holdBtn.addEventListener('pointerup', cancelHold);
  holdBtn.addEventListener('pointerleave', cancelHold);
  holdBtn.addEventListener('pointercancel', cancelHold);
  holdBtn.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      beginHold(e);
    }
  });
  holdBtn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') cancelHold();
  });
})();

(() => {
  const btn = document.getElementById('langToggle');
  const flagEl = document.getElementById('langFlag');
  if (!btn || !flagEl) return;

  const FLAG_ID = '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="24" height="8" fill="#E11D48"/><rect y="8" width="24" height="8" fill="#FFFFFF"/></svg>';
  const FLAG_EN = '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" stroke-width="3.2"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" stroke-width="1.6"/><path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" stroke-width="4.8"/><path d="M12,0 V16 M0,8 H24" stroke="#C8102E" stroke-width="2.6"/></svg>';

  function applyLang(lang, animate = false) {
    const isEn = lang === 'en';
    const dict = isEn ? (window.LANG_EN || {}) : (window.LANG_ID || {});
    document.documentElement.lang = isEn ? 'en' : 'id';
    btn.dataset.lang = isEn ? 'en' : 'id';
    btn.setAttribute('aria-checked', String(isEn));
    flagEl.innerHTML = isEn ? FLAG_EN : FLAG_ID;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      for (const entry of el.getAttribute('data-i18n-attr').split(';')) {
        const [attr, key] = entry.split(':').map((part) => part.trim());
        if (attr && key && dict[key] !== undefined) el.setAttribute(attr, dict[key]);
      }
    });
    document.querySelectorAll('[data-i18n-caption]').forEach((el) => {
      const key = el.getAttribute('data-i18n-caption');
      if (key && dict[key] !== undefined) el.setAttribute('data-caption', dict[key]);
    });
    document.querySelectorAll('[data-i18n-sub]').forEach((el) => {
      const key = el.getAttribute('data-i18n-sub');
      if (key && dict[key] !== undefined) el.setAttribute('data-sub', dict[key]);
    });
    window.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { lang: isEn ? 'en' : 'id' } }));

    document.querySelectorAll('#perjalanan .journey-toggle').forEach((jb) => {
      const isOpen = jb.getAttribute('aria-expanded') === 'true';
      const label = isOpen ? dict['journey.btn_close'] : dict['journey.btn_open'];
      if (label) jb.textContent = label;
    });

    const hint = document.getElementById('cardTapHint');
    const cardBtn = document.getElementById('profileFlipCard');
    if (hint && cardBtn) {
      const flipped = cardBtn.getAttribute('aria-pressed') === 'true';
      hint.textContent = flipped ? (dict['hero.tap_back'] || hint.textContent) : (dict['hero.tap'] || hint.textContent);
    }

    if (animate) {
      btn.classList.remove('is-squashing');
      void btn.offsetWidth;
      btn.classList.add('is-squashing');
    }

    try { localStorage.setItem('muzakiy_lang', isEn ? 'en' : 'id'); } catch {}
  }

  btn.addEventListener('click', () => {
    const next = btn.dataset.lang === 'en' ? 'id' : 'en';
    applyLang(next, true);
  });

  let saved = 'id';
  try {
    const st = localStorage.getItem('muzakiy_lang');
    if (st === 'en' || st === 'id') saved = st;
  } catch {}
  applyLang(saved, false);
})();
