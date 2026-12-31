(() => {
  const $ = (s) => document.querySelector(s);
  const nav = $('.nav'), menu = $('.menu');
  const solid = () => nav.classList.toggle('solid', scrollY > innerHeight * 0.6);
  addEventListener('scroll', solid, { passive: true });
  solid();
  const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  $('#links').onclick = (e) => { if (e.target.closest('a')) setMenu(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Tambahkan karya baru di sini.
  const projects = [{
    title: 'Personal Website', category: 'UI/UX & Web', status: 'In Progress',
    sections: {
      'Overview': 'Website portfolio pribadi dengan hero parallax berlapis.',
      'Concept and inspiration': 'From Curiosity to Creation. Interaksi terinspirasi referensi Kamui.',
      'Creative direction': 'Flat dan tenang, dengan palet Pastel Drift.',
      'Tools and technologies': 'HTML, CSS, JavaScript, Cloudflare Workers.',
      'Development process': 'Fondasi brand, sistem desain, hero parallax, lalu konten.',
      'Visual documentation': 'Halaman yang sedang Anda lihat.',
      'Final result': 'Masih dikembangkan.',
      'Learning and reflection': 'Menyusul setelah tahap audit.'
    }
  }];
  const categories = ['Semua', 'Art & Illustration', 'Graphic & Visual Design', 'UI/UX & Web', 'Creative Coding', 'AI & Technology', 'Game Development', 'Experimental Projects'];
  const works = $('#works'), filters = $('#filters'), dialog = $('#detail');

  const el = (tag, text, cls) => { const n = document.createElement(tag); n.textContent = text; if (cls) n.className = cls; return n; };
  function open(p) {
    const close = el('button', 'Tutup', 'btn');
    close.onclick = () => dialog.close();
    const title = el('h2', p.title); title.id = 'd-title';
    dialog.replaceChildren(title, el('p', p.category + ' · ' + p.status),
      ...Object.entries(p.sections).flatMap(([k, v]) => [el('h3', k), el('p', v)]), close);
    dialog.showModal();
  }
  function render(cat) {
    const list = projects.filter((p) => cat === 'Semua' || p.category === cat);
    works.replaceChildren(...list.map((p) => {
      const card = el('button', '', 'card');
      card.append(el('span', p.status, 'tag'), el('h3', p.title), el('span', p.category + ' · Baca detail'));
      card.onclick = () => open(p);
      return card;
    }));
    if (!list.length) works.append(el('p', 'Karya untuk kategori ini segera ditambahkan.'));
    for (const b of filters.children) b.setAttribute('aria-pressed', b.textContent === cat);
  }
  for (const c of categories) {
    const b = el('button', c); b.type = 'button'; b.onclick = () => render(c); filters.append(b);
  }
  render('Semua');

  $('#form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [$('#nama'), $('#pesan')];
    for (const f of fields) {
      const bad = !f.value.trim();
      f.setAttribute('aria-invalid', bad);
      $('#e-' + f.id).textContent = bad ? 'Bagian ini wajib diisi.' : '';
    }
    const first = fields.find((f) => !f.value.trim());
    if (first) return first.focus();
    const button = e.target.querySelector('button'), status = $('#status');
    button.disabled = true; button.textContent = 'Menyalin…';
    try {
      await navigator.clipboard.writeText(`Halo Muzakiy, saya ${fields[0].value.trim()}.\\n\\n${fields[1].value.trim()}`);
      status.textContent = 'Pesan tersalin. Tempelkan di kanal pilihan Anda.';
    } catch {
      status.textContent = 'Gagal menyalin. Silakan salin pesan secara manual.';
    }
    button.disabled = false; button.textContent = 'Salin Pesan';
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
    ctx.fillStyle = 'rgba(135,245,245,.55)';
    for (const d of dots) {
      d.y = (d.y - d.v + 1) % 1;
      ctx.beginPath();
      ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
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
  if (!motion.matches) startEffects();
  else stopEffects();
})();
