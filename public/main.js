(() => {
  const D = window.SANTA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
  const rnd = (a, b) => a + Math.random() * (b - a);

  const ICON = {
    img: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    megaphone: '<path d="M4 10v4l11 5V5zM15 9a3 3 0 0 1 0 6M7 15v4h3v-2.6"/>',
    bag: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
    tree: '<path d="m12 2-5 7h3l-5 7h5v4h4v-4h5l-5-7h3z"/>',
    school: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    star: '<path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z"/>',
  };
  const svg = n => `<svg viewBox="0 0 24 24">${ICON[n] || ICON.star}</svg>`;
  const ph = (txt, ic = 'img') => `<div class="ph"><div>${svg(ic)}<span>${esc(txt)}</span></div></div>`;

  /* ---------- Render ---------- */
  $('#carTrack').innerHTML = D.eventos.map((e, i) => `
    <article class="ev" data-i="${i}">
      <span class="ev-num">${String(i + 1).padStart(2, '0')}</span>
      <div class="ev-img">${e.img ? `<img src="${esc(e.img)}" alt="Santa Chileno, Viejito Pascuero, en ${esc(e.nombre)}" loading="lazy" decoding="async"${e.pos ? ` style="object-position:${esc(e.pos)}"` : ''}>` : ph('Rellenar foto')}</div>
      <h3>${esc(e.nombre)}</h3>
      <p class="${e.descripcion ? 'has' : ''}">${e.descripcion ? esc(e.descripcion) : 'Rellenar'}</p>
    </article>`).join('');

  $('#cast').innerHTML = D.otros.map((c, i) => `
    <button class="cast-card reveal" style="--rd:${i * 90}ms" data-i="${i}" aria-pressed="false">
      <span class="cast-img">${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.nombre)} para eventos navideños" loading="lazy">` : ph('Rellenar foto')}</span>
      <b>${esc(c.nombre)}</b><span class="cast-d${c.descripcion ? ' has' : ''}">${c.descripcion ? esc(c.descripcion) : 'Rellenar'}</span>
      <span class="cast-add"><i>+</i><em>Agregar a tu cotización</em></span></button>`).join('');

  $('#looks').innerHTML = D.vestuarios.map((v, i) => `
    <button class="look reveal" style="--rd:${i % 4 * 90}ms" data-i="${i}" aria-label="Ver vestuario ${i + 1}">
      <img src="${esc(v.img)}" alt="${esc(v.alt)}" loading="lazy"><span>${esc(v.nombre)}</span></button>`).join('');

  $('#videoGroups').innerHTML = D.videos.map(g => `
    <h3 class="mini-title reveal">${esc(g.titulo)}</h3>
    <div class="press-grid">${g.items.map((p, i) => `<button class="press reveal" style="--rd:${i * 90}ms" data-v="${esc(p.video)}" aria-label="Reproducir video: ${esc(p.titulo)}"><img src="${esc(p.img)}" alt="Video: ${esc(p.titulo)}" loading="lazy" decoding="async"><i class="press-play"></i><b>${esc(p.titulo)}</b></button>`).join('')}</div>`).join('');

  $('#gallery').innerHTML = D.galeria.map((g, i) => `
    <button class="g reveal" style="--rd:${i % 3 * 70}ms" data-i="${i}" aria-label="Ver foto: ${esc(g.alt)}"><img src="${esc(g.img)}" alt="${esc(g.alt)}" loading="lazy"${g.pos ? ` style="object-position:${esc(g.pos)}"` : ''}></button>`).join('');

  // Datos de los videos para Google
  const abs = p => 'https://santachileno.cl/' + p.split('?')[0];
  const ld = document.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': D.videos.flatMap(g => g.items).map(v => ({
    '@type': 'VideoObject', name: v.titulo.length < 16 ? 'Santa Chileno en ' + v.titulo : v.titulo, description: v.descripcion || v.titulo,
    thumbnailUrl: abs(v.img), contentUrl: abs(v.video), uploadDate: '2026-12-22T00:00:00-03:00', publisher: { '@id': 'https://santachileno.cl/#negocio' } })) });
  document.head.append(ld);

  // Google Analytics (solo si hay ID en content.js)
  if (/^G-[A-Z0-9]+$/.test(D.analytics || '')) {
    const g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + D.analytics; document.head.append(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', D.analytics);
    document.addEventListener('click', e => { const a = e.target.closest('a[href*="wa.me"],a[href*="instagram.com"]'); if (a) gtag('event', a.href.includes('wa.me') ? 'clic_whatsapp' : 'clic_instagram'); });
  }

  const baseMsg = 'Hola Santa Chileno, quiero cotizar disponibilidad para un evento.';
  $('#waFloat').href = wa(baseMsg);
  $('#cMail').href = 'mailto:' + D.correo; $('#cMailT').textContent = D.correo;
  $('#cIg').href = 'https://www.instagram.com/' + D.instagram + '/'; $('#cIgT').textContent = '@' + D.instagram;
  $('#formBtn').disabled = false;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Nieve ---------- */
  const cv = $('#snow'), cx = cv.getContext('2d');
  let W, H, flakes = [], snowOn = !reduce, wind = 0, raf;
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; cx.setTransform(1, 0, 0, 1, 0, 0); cx.scale(r, r); W /= r; H /= r; };
  const mk = top => ({ x: rnd(0, W), y: top ? -10 : rnd(0, H), r: rnd(1, 3.6), v: rnd(.4, 1.5), sw: rnd(0, 6.28), o: rnd(.35, .95) });
  const snowInit = () => { size(); flakes = Array.from({ length: Math.min(45, Math.round(W / 30)) }, () => mk(false)); };
  const snowTick = () => {
    cx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.sw += .015; f.y += f.v; f.x += Math.sin(f.sw) * .5 + wind * f.r * .3;
      if (f.y > H + 6 || f.x < -10 || f.x > W + 10) Object.assign(f, mk(true), f.x < -10 ? { x: W, y: rnd(0, H) } : f.x > W + 10 ? { x: 0, y: rnd(0, H) } : {});
      cx.globalAlpha = f.o; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fillStyle = '#fff'; cx.fill();
    }
    wind *= .97;
    raf = snowOn ? requestAnimationFrame(snowTick) : 0;
  };
  snowInit(); if (snowOn) snowTick();
  addEventListener('resize', snowInit);
  const st = $('#snowToggle'); st.setAttribute('aria-pressed', snowOn);
  st.onclick = () => { snowOn = !snowOn; st.setAttribute('aria-pressed', snowOn); if (snowOn) snowTick(); else { cancelAnimationFrame(raf); cx.clearRect(0, 0, W, H); } };
  /* ---------- Partículas ---------- */
  const burst = (x, y, n = 10, spread = 70) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), a = rnd(0, 6.28), d = rnd(spread * .3, spread);
      p.className = 'p' + (Math.random() < .3 ? ' dot' : '');
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 30}px;--sz:${rnd(6, 14)}px;--c:${['#f6d98a', '#fff', '#ff4d5e', '#39c98a'][i % 4]};--t:${rnd(.6, 1.1)}s;--rot:${rnd(90, 360)}deg`;
      document.body.appendChild(p); p.addEventListener('animationend', () => p.remove());
    }
  };
  document.addEventListener('click', e => { const b = e.target.closest('.burst'); if (b) burst(e.clientX, e.clientY); });
  /* ---------- Scroll: nav, progreso, link activo ---------- */
  const nav = $('#nav'), links = $$('.nav-links a[href^="#"]:not(.btn)');
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 30);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));

  const burger = $('#burger'), nl = $('#navLinks');
  const menu = o => { nl.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.onclick = () => menu(!nl.classList.contains('open'));
  nl.addEventListener('click', e => e.target.closest('a') && menu(false));

  /* ---------- Reveal + contadores ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('.count', e.target).forEach(c => {
      const to = +c.dataset.to, t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1600); c.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }), { threshold: .14 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Carrusel ---------- */
  const track = $('#carTrack'), cards = $$('.ev', track), dots = $('#carDots');
  dots.innerHTML = cards.map((_, i) => `<button aria-label="Ir al evento ${i + 1}"></button>`).join('');
  const dotEls = $$('button', dots);
  let cur = 0;
  const off = c => innerWidth > 960 ? parseFloat(getComputedStyle(track).paddingLeft) : (track.clientWidth - c.offsetWidth) / 2;
  let tgt = 0, idle;
  // El carrusel termina en la última tarjeta: ninguna posición pasa del final del scroll.
  const pos = c => Math.min(c.offsetLeft - off(c), track.scrollWidth - track.clientWidth);
  const go = i => { tgt = cur = (i + cards.length) % cards.length; track.scrollTo({ left: pos(cards[cur]), behavior: reduce ? 'auto' : 'smooth' }); };
  const step = d => { let i = tgt + d; while (cards[i] && Math.abs(pos(cards[i]) - pos(cards[tgt])) < 2) i += d; go(i); };
  const mark = () => {
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const d = Math.abs(pos(c) - track.scrollLeft); if (d < bd) { bd = d; best = i; } });
    if (track.scrollLeft > 2 && track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) best = cards.length - 1;
    cur = best; clearTimeout(idle); idle = setTimeout(() => tgt = cur, 160); cards.forEach((c, i) => c.classList.toggle('current', i === best)); dotEls.forEach((d, i) => d.classList.toggle('on', i === best));
  };
  track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true }); mark();
  $('.car-btn.prev').onclick = () => step(-1); $('.car-btn.next').onclick = () => step(1);
  dotEls.forEach((d, i) => d.onclick = () => go(i));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  // arrastre con mouse
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('drag'); } track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('drag'); if (moved) { mark(); go(cur); } });
  cards.forEach((c, i) => c.addEventListener('click', () => { if (!moved) go(i); }));

  /* ---------- Video ---------- */
  // El hosting no responde por rangos, así que se baja completo para poder adelantarlo.
  const blobUrl = src => fetch(src).then(r => r.blob()).then(b => URL.createObjectURL(b));
  const vid = $('#mainVideo');
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return; o.disconnect();
    blobUrl(vid.currentSrc || vid.src).then(u => {
      const t = vid.currentTime, playing = !vid.paused;
      vid.src = u; vid.currentTime = t; if (playing) vid.play();
    }).catch(() => {});
  }, { rootMargin: '600px' }).observe(vid);

  // Solo un video con sonido a la vez
  document.addEventListener('play', e => { $$('video').forEach(o => { if (o !== e.target) o.pause(); }); }, true);

  // En computador el video se abre en grande sobre la página; en celular, en su lugar
  const vm = document.createElement('div'); vm.className = 'lightbox vmodal'; vm.hidden = true;
  vm.innerHTML = '<button class="lb-close" aria-label="Cerrar video">×</button><video controls playsinline></video>';
  document.body.append(vm);
  const vmVid = $('video', vm); let vmOpener = null;
  const vmHide = () => { if (vm.hidden) return; vmVid.pause(); vm.hidden = true; if (vmOpener) vmOpener.focus(); };
  $('.lb-close', vm).onclick = vmHide;
  vm.addEventListener('click', e => { if (e.target === vm) vmHide(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') vmHide(); });
  const urls = {};
  $('#videoGroups').addEventListener('click', e => {
    const b = e.target.closest('button.press'); if (!b || b.classList.contains('loading')) return;
    const src = b.dataset.v, modal = innerWidth > 960;
    const go = u => {
      b.classList.remove('loading'); urls[src] = u;
      if (modal) { vmOpener = b; if (vmVid.dataset.v !== src) { vmVid.src = u; vmVid.dataset.v = src; } vm.hidden = false; $('.lb-close', vm).focus(); vmVid.play().catch(() => {}); return; }
      const v = document.createElement('video'); v.className = 'press reveal in'; v.controls = true; v.playsInline = true;
      v.src = u; b.replaceWith(v); v.focus(); v.play().catch(() => {});
    };
    if (urls[src]) return go(urls[src]);
    b.classList.add('loading');
    blobUrl(src).then(go, () => go(src));
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'); let li = 0, opener = null, list = D.vestuarios;
  const show = i => { li = (i + list.length) % list.length; lbImg.src = list[li].img; lbImg.alt = list[li].alt || ''; lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = ''; if (lb.hidden) { lb.hidden = false; $('.lb-close').focus(); } };
  const hide = () => { lb.hidden = true; if (opener) opener.focus(); };
  $('#looks').addEventListener('click', e => { const b = e.target.closest('.look'); if (b) { opener = b; list = D.vestuarios; show(+b.dataset.i); } });
  $('#gallery').addEventListener('click', e => { const b = e.target.closest('.g'); if (b) { opener = b; list = D.galeria; show(+b.dataset.i); } });
  $('.lb-close').onclick = hide;
  $('.lb-prev').onclick = () => show(li - 1); $('.lb-next').onclick = () => show(li + 1);
  lb.addEventListener('click', e => { if (e.target === lb) hide(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') hide(); if (e.key === 'ArrowRight') show(li + 1); if (e.key === 'ArrowLeft') show(li - 1);
    if (e.key === 'Tab') {
      const f = $$('button', lb), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- Pack ---------- */
  const pack = () => $$('.cast-card[aria-pressed="true"]').map(b => D.otros[b.dataset.i].nombre);
  const packSync = () => {
    const p = pack();
    $('#packList').textContent = ['Santa Chileno', ...p].join(' + ');
    $('#packBtn').href = wa(p.length ? `Hola Santa Chileno, quiero cotizar: Santa Chileno + ${p.join(' + ')}.` : baseMsg);
  };
  $('#cast').addEventListener('click', e => {
    const b = e.target.closest('.cast-card'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); $('em', b).textContent = on ? 'Agregado a tu cotización' : 'Agregar a tu cotización'; $('i', b).textContent = on ? '✓' : '+';
    packSync();
  });
  packSync();

  /* ---------- Formulario -> WhatsApp ---------- */
  const form = $('#form'), note = $('#formNote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form)); let ok = true;
    $$('[required]', form).forEach(el => { const bad = !el.value.trim(); el.classList.toggle('bad', bad); if (bad) ok = false; });
    if (!ok) { note.textContent = 'Faltan datos para enviar la carta.'; return; }
    note.textContent = '';
    const fecha = f.fecha.split('-').reverse().join('-');
    const msg = `Hola Santa Chileno, soy ${f.nombre}. Quiero cotizar disponibilidad.\n• Tipo de evento: ${f.tipo}\n• Fecha: ${fecha}\n• Ciudad o comuna: ${f.comuna}` + (pack().length ? `\n• Cotización: Santa Chileno + ${pack().join(' + ')}` : '') + (f.mensaje.trim() ? `\n• Mensaje: ${f.mensaje.trim()}` : '');
    window.open(wa(msg), '_blank', 'noopener');
  });
  form.addEventListener('input', e => e.target.classList.remove('bad'));

  /* ---------- Regalo ---------- */
  const gift = $('#gift');
  gift.onclick = () => { gift.classList.toggle('open'); if (gift.classList.contains('open')) { const r = gift.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 36, 170); } };
})();
