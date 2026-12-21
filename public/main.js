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
      <div class="ev-img">${e.img ? `<img src="${esc(e.img)}" alt="${esc(e.nombre)}" loading="lazy">` : ph('Rellenar foto')}</div>
      <h3>${esc(e.nombre)}</h3>
      <p class="${e.descripcion ? 'has' : ''}">${e.descripcion ? esc(e.descripcion) : 'Rellenar'}</p>
    </article>`).join('');

  $('#services').innerHTML = D.servicios.map((s, i) => `
    <article class="svc reveal tilt" style="--rd:${i % 4 * 80}ms"><span class="cap"></span>
      <div class="svc-ico">${svg(s.icono)}</div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></article>`).join('');

  $('#cast').innerHTML = D.elenco.map((c, i) => `
    <button class="cast-card reveal" style="--rd:${i * 90}ms" data-i="${i}" aria-pressed="false">
      <span class="cast-img">${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy">` : ph('Rellenar foto')}</span>
      <b>${esc(c.nombre)}</b><span class="cast-d${c.descripcion ? ' has' : ''}">${c.descripcion ? esc(c.descripcion) : 'Rellenar'}</span>
      <span class="cast-add"><i>+</i><em>Sumar al pack</em></span></button>`).join('');

  $('#looks').innerHTML = D.vestuarios.map((v, i) => `
    <button class="look reveal" style="--rd:${i % 4 * 90}ms" data-i="${i}" aria-label="Ver vestuario ${i + 1}">
      <img src="${esc(v.img)}" alt="Vestuario de Santa Chileno ${i + 1}" loading="lazy"><span>${esc(v.nombre)}</span></button>`).join('');

  $('#pressGrid').innerHTML = D.prensa.map((p, i) => {
    const inner = p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy"><b>${esc(p.titulo)}</b>` : ph('Rellenar video', 'video');
    return p.url ? `<a class="press reveal" style="--rd:${i * 90}ms" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="press reveal" style="--rd:${i * 90}ms">${inner}</div>`;
  }).join('');

  $('#gallery').innerHTML = D.galeria.map((g, i) => `
    <div class="g reveal" style="--rd:${i % 4 * 70}ms" data-c="${esc(g.categoria)}">${g.img ? `<img src="${esc(g.img)}" alt="" loading="lazy">` : ph('Rellenar foto')}</div>`).join('');

  $('#accordion').innerHTML = D.requerimientos.map((r, i) => `
    <div class="acc reveal" style="--rd:${i % 5 * 50}ms"><button aria-expanded="false"><span class="n">${i + 1}</span>${esc(r.titulo)}<span class="pm"></span></button>
      <div class="body"><p>${esc(r.texto)}</p></div></div>`).join('');

  const baseMsg = 'Hola Santa Chileno, quiero cotizar disponibilidad para un evento.';
  $('#waFloat').href = wa(baseMsg);
  $('#cWa').href = wa(baseMsg); $('#cTel').textContent = D.telefono;
  $('#cMail').href = 'mailto:' + D.correo; $('#cMailT').textContent = D.correo;
  $('#cIg').href = 'https://instagram.com/' + D.instagram; $('#cIgT').textContent = '@' + D.instagram;
  $('#formBtn').disabled = false;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Decoración ---------- */
  const cols = ['#ff4d5e', '#f6d98a', '#39c98a', '#6fb7ff', '#ff9d3c'];
  const nB = Math.max(10, Math.round(innerWidth / 62));
  $('#garland').innerHTML = Array.from({ length: nB }, (_, i) => {
    const x = (i + .5) / nB, y = 16 * (1 - Math.pow(2 * x - 1, 2)) - 2;
    return `<i style="--c:${cols[i % cols.length]};--d:${(i % 5) * .32}s;--y:${y.toFixed(1)}px"></i>`;
  }).join('');
  $('#stars').innerHTML = Array.from({ length: 46 }, () =>
    `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 80)}%;--s:${rnd(2, 5)}s;--d:${rnd(-5, 0)}s"></i>`).join('');

  /* ---------- Nieve ---------- */
  const cv = $('#snow'), cx = cv.getContext('2d');
  let W, H, flakes = [], snowOn = !reduce, wind = 0, raf;
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; cx.setTransform(1, 0, 0, 1, 0, 0); cx.scale(r, r); W /= r; H /= r; };
  const mk = top => ({ x: rnd(0, W), y: top ? -10 : rnd(0, H), r: rnd(1, 3.6), v: rnd(.4, 1.5), sw: rnd(0, 6.28), o: rnd(.35, .95) });
  const snowInit = () => { size(); flakes = Array.from({ length: Math.min(130, Math.round(W / 11)) }, () => mk(false)); };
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
  let lastX = null;
  addEventListener('pointermove', e => { if (lastX !== null) wind = Math.max(-3, Math.min(3, wind + (e.clientX - lastX) * .01)); lastX = e.clientX; }, { passive: true });

  /* ---------- Partículas ---------- */
  const burst = (x, y, n = 16, spread = 90) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), a = rnd(0, 6.28), d = rnd(spread * .3, spread);
      p.className = 'p' + (Math.random() < .3 ? ' dot' : '');
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 30}px;--sz:${rnd(6, 14)}px;--c:${['#f6d98a', '#fff', '#ff4d5e', '#39c98a'][i % 4]};--t:${rnd(.6, 1.1)}s;--rot:${rnd(90, 360)}deg`;
      document.body.appendChild(p); p.addEventListener('animationend', () => p.remove());
    }
  };
  document.addEventListener('click', e => { const b = e.target.closest('.burst,.chip,.car-btn'); if (b) burst(e.clientX, e.clientY); });
  if (fine && !reduce) {
    let t = 0;
    addEventListener('pointermove', e => {
      const now = performance.now(); if (now - t < 55) return; t = now;
      const p = document.createElement('i'); p.className = 'p';
      p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${rnd(-14, 14)}px;--dy:${rnd(18, 40)}px;--sz:${rnd(5, 9)}px;--t:.8s;--c:${Math.random() < .5 ? '#f6d98a' : '#fff'}`;
      document.body.appendChild(p); p.addEventListener('animationend', () => p.remove());
    }, { passive: true });
  }

  /* ---------- Scroll: nav, progreso, link activo ---------- */
  const nav = $('#nav'), bar = $('.scroll-cane span'), links = $$('.nav-links a[href^="#"]:not(.btn)');
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 30);
    bar.style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%';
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

  /* ---------- Parallax hero + tilt ---------- */
  if (fine && !reduce) {
    const art = $('#heroArt'), hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $$('[data-depth]', art).forEach(el => { const d = +el.dataset.depth; el.style.transform = `translate(${-x * d}px,${-y * d}px)`; });
    });
    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(700px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 12}deg) translateY(-4px)`;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    });
  }

  /* ---------- Carrusel ---------- */
  const track = $('#carTrack'), cards = $$('.ev', track), dots = $('#carDots'), prog = $('#carProgress');
  dots.innerHTML = cards.map((_, i) => `<button aria-label="Ir al evento ${i + 1}"></button>`).join('');
  const dotEls = $$('button', dots);
  let cur = 0, hover = false, touch = false, pT = 0;
  const AUTO = 4200;
  const off = c => innerWidth > 960 ? parseFloat(getComputedStyle(track).paddingLeft) : (track.clientWidth - c.offsetWidth) / 2;
  let tgt = 0, idle;
  const go = i => { tgt = cur = (i + cards.length) % cards.length; const c = cards[cur]; track.scrollTo({ left: c.offsetLeft - off(c), behavior: reduce ? 'auto' : 'smooth' }); pT = 0; };
  const mark = () => {
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft - off(c) - track.scrollLeft); if (d < bd) { bd = d; best = i; } });
    cur = best; clearTimeout(idle); idle = setTimeout(() => tgt = cur, 160); cards.forEach((c, i) => c.classList.toggle('current', i === best)); dotEls.forEach((d, i) => d.classList.toggle('on', i === best));
  };
  track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true }); mark();
  $('.car-btn.prev').onclick = () => go(tgt - 1); $('.car-btn.next').onclick = () => go(tgt + 1);
  dotEls.forEach((d, i) => d.onclick = () => go(i));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(tgt + 1); if (e.key === 'ArrowLeft') go(tgt - 1); });
  const car = $('#carousel');
  car.addEventListener('pointerenter', () => hover = true); car.addEventListener('pointerleave', () => hover = false);
  car.addEventListener('touchstart', () => touch = true, { passive: true }); car.addEventListener('touchend', () => touch = false, { passive: true });
  const held = () => hover || touch || car.contains(document.activeElement);
  let carVisible = false; new IntersectionObserver(e => carVisible = e[0].isIntersecting, { threshold: .4 }).observe(car);
  let lt = performance.now();
  const auto = t => { const dt = t - lt; lt = t; if (!held() && carVisible && !reduce && !document.hidden) { pT += dt; if (pT >= AUTO) go(tgt + 1); } prog.style.width = Math.min(100, pT / AUTO * 100) + '%'; requestAnimationFrame(auto); };
  requestAnimationFrame(auto);
  // arrastre con mouse
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('drag'); } track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('drag'); if (moved) { mark(); go(cur); } });
  cards.forEach((c, i) => c.addEventListener('click', () => { if (!moved) go(i); }));

  /* ---------- Video ---------- */
  const vid = $('#mainVideo'), shell = vid.parentElement;
  $('#playBtn').onclick = () => { vid.controls = true; vid.play(); };
  vid.addEventListener('play', () => shell.classList.add('playing'));
  vid.addEventListener('pause', () => shell.classList.remove('playing'));

  /* ---------- Galería (filtros) ---------- */
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.toggle('on', c === b));
    $$('.g').forEach((g, i) => {
      const show = b.dataset.f === 'todos' || g.dataset.c === b.dataset.f;
      g.classList.toggle('hide', !show); g.classList.remove('popin');
      if (show) { g.classList.add('in'); void g.offsetWidth; g.style.animationDelay = i * 40 + 'ms'; g.classList.add('popin'); }
    });
  });

  /* ---------- Acordeón ---------- */
  $('#accordion').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.parentElement, open = !a.classList.contains('open');
    $$('.acc.open').forEach(o => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', false); });
    a.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'); let li = 0, opener = null;
  const show = i => { li = (i + D.vestuarios.length) % D.vestuarios.length; lbImg.src = D.vestuarios[li].img; lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = ''; if (lb.hidden) { lb.hidden = false; $('.lb-close').focus(); } };
  const hide = () => { lb.hidden = true; if (opener) opener.focus(); };
  $('#looks').addEventListener('click', e => { const b = e.target.closest('.look'); if (b) { opener = b; show(+b.dataset.i); } });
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
  const pack = () => $$('.cast-card[aria-pressed="true"]').map(b => D.elenco[b.dataset.i].nombre);
  const packSync = () => {
    const p = pack();
    $('#packList').textContent = ['Santa Chileno', ...p].join(' + ');
    $('#packBtn').href = wa(p.length ? `Hola Santa Chileno, quiero cotizar un pack navideño: Santa Chileno + ${p.join(' + ')}.` : baseMsg);
  };
  $('#cast').addEventListener('click', e => {
    const b = e.target.closest('.cast-card'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); $('em', b).textContent = on ? 'En tu pack' : 'Sumar al pack';
    if (on) burst(e.clientX, e.clientY);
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
    const msg = `Hola Santa Chileno, soy ${f.nombre}. Quiero cotizar disponibilidad.\n• Tipo de evento: ${f.tipo}\n• Fecha: ${fecha}\n• Comuna: ${f.comuna}` + (pack().length ? `\n• Pack: Santa Chileno + ${pack().join(' + ')}` : '') + (f.mensaje.trim() ? `\n• Mensaje: ${f.mensaje.trim()}` : '');
    window.open(wa(msg), '_blank', 'noopener');
  });
  form.addEventListener('input', e => e.target.classList.remove('bad'));

  /* ---------- Regalo ---------- */
  const gift = $('#gift');
  gift.onclick = () => { gift.classList.toggle('open'); if (gift.classList.contains('open')) { const r = gift.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 36, 170); } };
})();
