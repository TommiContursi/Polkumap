'use strict';
/* The pages' moving parts: Poju wherever a page has him, his scenes beside the pictures, and on a guide his field
   device in the corner. Poju shows a still until someone reaches for him: his sprite sheet loads only then. */
(function (root) {
  const sceneTimings = Object.freeze({
    paddle: [130, 110, 150, 110, 130, 110, 150, 110],
    bike: [120, 120, 120, 120, 120, 120, 120, 120],
    map: [360, 320, 380, 320, 280, 320, 580, 1640],
  });
  const sceneFace = (value) => (value === 'left' ? 'left' : 'right');
  function sceneFrame(times, elapsed) {
    for (let frame = 0; frame < times.length; frame++) {
      if (elapsed < times[frame]) return frame;
      elapsed -= times[frame];
    }
    return null;
  }

  /* Poju's field device on a guide: as a part of the page (data-step) reaches the middle of the screen, he acts it
     out, says one line and shows the numbers that matter there; a pin on a picture makes him look at it and explain it. */
  function device(doc, win, wake) {
    const box = doc.querySelector('[data-device]'), data = doc.getElementById('opas');
    if (!box || !data) return;
    const steps = Object.fromEntries(JSON.parse(data.textContent).map((s) => [s.id, s]));
    const msg = box.querySelector('[data-device-msg]'), read = box.querySelector('[data-device-read]'), track = box.querySelector('[data-device-track]');
    const toggle = box.querySelector('[data-device-toggle]'), canvas = box.querySelector('[data-poju]');
    let current = null, hidden = false, pinnedUntil = 0;
    for (const id of Object.keys(steps)) { const li = doc.createElement('li'); li.dataset.id = id; track.append(li); }
    const act = (state) => { if (canvas.poju && !hidden) try { canvas.poju.play(state); } catch { /* an unknown state only skips the gesture */ } };
    function show(id) {
      if (!steps[id] || id === current) return;
      current = id;
      msg.textContent = steps[id].msg;
      canvas.poju?.clearLook();
      read.replaceChildren(...(steps[id].read || []).map(([k, v]) => { const d = doc.createElement('div'), dt = doc.createElement('dt'), dd = doc.createElement('dd'); dt.textContent = k; dd.textContent = v; d.append(dt, dd); return d; }));
      for (const li of track.children) li.classList.toggle('on', li.dataset.id === id);
      act(steps[id].state);
    }
    function fold(next) {
      hidden = next;
      box.classList.toggle('is-folded', hidden);
      toggle.setAttribute('aria-expanded', String(!hidden));
      toggle.textContent = hidden ? box.dataset.show : box.dataset.hide;
      if (canvas.poju) hidden ? canvas.poju.pause() : canvas.poju.resume();
    }
    fold(win.matchMedia('(max-width: 640px)').matches);
    canvas.addEventListener('poju-ready', () => {
      if (hidden) canvas.poju.pause();
      else if (current) act(steps[current].state);
    });
    // the sheet loads when the reader moves on with the device open, or reaches for it or a pin
    const reach = () => { if (!hidden) wake(canvas); };
    win.addEventListener('scroll', reach, { passive: true, once: true });
    box.addEventListener('pointerenter', () => wake(canvas), { once: true });
    for (const pin of doc.querySelectorAll('.pin[data-tip]')) {
      const explain = () => {
        pinnedUntil = win.performance.now() + 450;
        canvas.poju?.stop();
        msg.textContent = pin.dataset.tip;
        for (const o of doc.querySelectorAll('.pin.on')) o.classList.remove('on');
        pin.classList.add('on');
        const b = pin.getBoundingClientRect();
        if (canvas.poju && !hidden) canvas.poju.lookAt(b.left + b.width / 2, b.top + b.height / 2);
      };
      pin.addEventListener('pointerenter', explain); pin.addEventListener('focus', explain);
      pin.addEventListener('click', () => { fold(false); wake(canvas); explain(); });
    }
    toggle.addEventListener('click', () => { fold(!hidden); if (!hidden) { wake(canvas); if (current) act(steps[current].state); } });
    // the part of the page in the middle of the screen is the current step
    // margins in px from the screen's height: a percentage is resolved against the width in some browsers
    let io = null;
    const watch = () => {
      io?.disconnect();
      const m = `-${Math.round(win.innerHeight * 0.45)}px`;
      io = new win.IntersectionObserver((es) => {
        const seen = es.filter((e) => e.isIntersecting).map((e) => e.target.dataset.step);
        if (seen.length && win.performance.now() > pinnedUntil) show(seen[seen.length - 1]);
      }, { rootMargin: `${m} 0px ${m} 0px` });
      for (const el of doc.querySelectorAll('[data-step]')) io.observe(el);
    };
    watch();
    win.addEventListener('resize', watch, { passive: true });
    // the last part may never reach the middle of a tall screen: at the page's end it's the current step
    const ids = Object.keys(steps), end = () => {
      if (win.innerHeight + win.scrollY >= doc.documentElement.scrollHeight - 4 && win.performance.now() > pinnedUntil) show(ids[ids.length - 1]);
    };
    win.addEventListener('scroll', end, { passive: true });
    show(ids[0]);
  }

  function scenes(doc, win) {
    const reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
    let active = null;
    const clips = new Map();
    function stop(keepLast = false) {
      if (!active) return;
      const { animation, poster, raf } = active;
      win.cancelAnimationFrame(raf);
      if (!keepLast) { animation.hidden = true; poster.hidden = false; }
      active = null;
    }
    function play(el) {
      if (reduce.matches || doc.hidden) return;
      if (active?.el === el) return;
      stop();
      const times = sceneTimings[el.dataset.scene];
      const animation = el.querySelector('canvas'), poster = el.querySelector('img');
      const ctx = animation.getContext('2d');
      if (!times || !ctx) return;
      let atlas = clips.get(el.dataset.atlas);
      if (!atlas) {
        const image = new win.Image();
        atlas = new Promise((ok, no) => {
          image.onload = () => (image.naturalWidth === 2560 && image.naturalHeight === 240 ? ok(image) : no());
          image.onerror = no;
          image.src = el.dataset.atlas;
        });
        clips.set(el.dataset.atlas, atlas);
      }
      const playback = { el, animation, poster, raf: 0 };
      active = playback;
      atlas.then((image) => {
        if (active !== playback) return;
        const cycle = times.reduce((a, b) => a + b, 0), cycles = el.dataset.scene === 'map' ? 1 : 2;
        let start = null, previous = -1;
        const tick = (now) => {
          if (active !== playback) return;
          start ??= now;
          const time = now - start;
          if (time >= cycle * cycles) { stop(el.dataset.scene === 'map'); return; }
          const frame = sceneFrame(times, time % cycle);
          if (previous !== frame) {
            ctx.clearRect(0, 0, 320, 240);
            ctx.drawImage(image, frame * 320, 0, 320, 240, 0, 0, 320, 240);
            animation.dataset.frame = String(frame);
            previous = frame;
          }
          poster.hidden = true;
          animation.hidden = false;
          playback.raf = win.requestAnimationFrame(tick);
        };
        playback.raf = win.requestAnimationFrame(tick);
      }).catch(() => { clips.delete(el.dataset.atlas); if (active === playback) stop(); });
    }
    const items = [...doc.querySelectorAll('[data-scene]')];
    for (const el of items) {
      el.dataset.face = sceneFace(el.dataset.face);
      el.addEventListener('pointerenter', (evt) => { if (evt.pointerType === 'mouse' && evt.buttons === 0) play(el); });
      el.addEventListener('click', () => play(el));
    }
    const motion = () => {
      if (reduce.matches) stop();
      for (const el of items) {
        el.disabled = reduce.matches;
        if (reduce.matches) { el.querySelector('canvas').hidden = true; el.querySelector('img').hidden = false; }
      }
    };
    motion();
    reduce.addEventListener('change', motion);
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) stop(); });
    if (win.IntersectionObserver) {
      const io = new win.IntersectionObserver((entries) => {
        if (active && entries.some((ent) => ent.target === active.el && !ent.isIntersecting)) stop();
      });
      for (const el of items) io.observe(el);
    }
  }

  /* The drag bench on Routing: one measured drag replayed over Polku's map (data/drag.json): the finger's path, and every
     line the prepared map, BRouter on the device and brouter.de drew for it, each when it was drawn. No route is worked out
     here. The recording loads when someone reaches for it and plays once in view; with reduced motion it shows the end. */
  function bench(doc, win) {
    const box = doc.querySelector('[data-bench]');
    if (!box) return;
    const KEYS = ['new', 'old', 'web'], ds = box.dataset;
    const dot = box.querySelector('[data-finger]'), say = box.querySelector('[data-say]'), run = box.querySelector('[data-run]'), time = box.querySelector('[data-time]');
    const reduce = win.matchMedia('(prefers-reduced-motion: reduce)'), lang = doc.documentElement.lang, fmt = new Intl.NumberFormat(lang);
    const sec = new Intl.NumberFormat(lang, { style: 'unit', unit: 'second', minimumFractionDigits: 1, maximumFractionDigits: 1 });
    let rec = null, loading = null, place = box.querySelector('[data-place]').dataset.place, P = null, t = 0, from = 0, start = 0, frame = 0, played = false;
    let inView = !win.IntersectionObserver;

    const undelta = (a) => { const out = []; for (let i = 0, x = 0, y = 0; i < a.length; i += 2) out.push([(x += a[i]), (y += a[i + 1])]); return out; };
    // a place's recording, ready to draw: the finger's spots and their times, each engine's lines and moves answered so far
    function ready(id) {
      const r = rec[id];
      if (r.ready) return r.ready;
      let at = 0;
      const times = r.at.map((d) => (at += d)), eng = {};
      for (const k of KEYS) { let n = 0; eng[k] = r[k].d.map(([ms, c, l]) => ({ ms, n: (n += c), d: l.map((s) => 'M' + undelta(s).join('L')).join('') })); }
      return (r.ready = { times, finger: undelta(r.finger), eng, end: Math.max(times.at(-1), ...KEYS.map((k) => eng[k].at(-1)?.ms ?? 0)) + 400 });
    }
    const latest = (list, ms) => { let i = -1; while (i + 1 < list.length && (list[i + 1].ms ?? list[i + 1]) <= ms) i++; return i; };
    const counts = () => KEYS.map((k) => box.querySelector(`[data-for="${place}"] [data-count="${k}"]`).value);
    function draw(ms) {
      t = ms;
      const f = P.finger[Math.max(0, latest(P.times, ms))];
      dot.setAttribute('cx', f[0]); dot.setAttribute('cy', f[1]);
      for (const k of KEYS) {
        const e = P.eng[k][latest(P.eng[k], ms)];
        for (const el of box.querySelectorAll(`[data-line="${k}"], [data-halo="${k}"]`)) el.setAttribute('d', e ? e.d : '');
        box.querySelector(`[data-for="${place}"] [data-count="${k}"]`).value = fmt.format(e ? e.n : 0);
      }
      time.value = Math.round(ms);
      time.setAttribute('aria-valuetext', `${sec.format(ms / 1000)} / ${sec.format(P.end / 1000)}`);
    }
    function end() {
      draw(P.end); stop();
      const [n, o, w] = counts();
      say.textContent = ds.done.replace('{new}', n).replace('{old}', o).replace('{web}', w);
    }
    function tick(now) {
      frame = 0;
      const ms = from + now - start;
      if (ms >= P.end) { end(); return; }
      draw(ms); frame = win.requestAnimationFrame(tick);
    }
    function play() {
      from = t >= P.end ? 0 : t; start = win.performance.now(); say.textContent = ''; run.textContent = ds.pause;
      frame ||= win.requestAnimationFrame(tick);
    }
    function stop() {
      if (frame) win.cancelAnimationFrame(frame);
      frame = 0; run.textContent = P && t >= P.end ? ds.again : ds.play;
    }
    // the place's picture, legend and recording; with reduced motion its end, still
    function show() {
      P = ready(place); time.max = P.end; t = 0;
      if (reduce.matches) end(); else draw(0);
    }
    function load() {
      loading ??= win.fetch(ds.src).then((r) => r.json()).then((d) => { rec = d; show(); first(); }).catch(() => { loading = null; });
      return loading;
    }
    const first = () => { if (P && inView && !played && !reduce.matches) { played = true; play(); } };

    reduce.addEventListener('change', () => { if (reduce.matches && P) end(); });
    box.querySelector('.bench-run').hidden = false;
    say.textContent = ds.hint;
    // played before the load, so the first click isn't undone by the autoplay
    run.addEventListener('click', () => { played = true; load().then(() => { if (!P) return; if (frame) stop(); else play(); }); });
    time.addEventListener('input', () => { if (!P) return; played = true; stop(); draw(+time.value); if (t >= P.end) end(); });
    for (const b of box.querySelectorAll('[data-place]')) b.addEventListener('click', () => {
      if (P) stop();
      place = b.dataset.place;
      for (const o of box.querySelectorAll('[data-place]')) o.setAttribute('aria-pressed', String(o === b));
      for (const v of box.querySelectorAll('[data-for]')) v.hidden = v.dataset.for !== place;
      box.querySelectorAll('.pad-map').forEach((m, i) => m.classList.toggle('is-hidden', box.querySelectorAll('[data-place]')[i] !== b));
      load().then(() => { if (!P) return; show(); played = true; if (!reduce.matches) play(); });
    });
    // reaching for it: a pointer over it, a finger on it, focus in it or the first scroll
    for (const [el, type] of [[box, 'pointerover'], [box, 'focusin'], [win, 'scroll']]) el.addEventListener(type, load, { once: true, passive: true });
    if (win.IntersectionObserver) new win.IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; first(); }, { threshold: 0.5 }).observe(box.querySelector('.pad'));
  }

  /* A pull: frames of Polku's own map, moved by a slider or by a finger on the picture. The frames load as it comes near, or with
     data saving on when you take hold of it; it runs once by itself in view, but not with reduced motion. */
  // The front page's film: fetched once the page is up, never by itself with reduced motion or a saved connection. A map's name goes to its place in the film and stays there.
  function film(doc, win) {
    const box = doc.querySelector('[data-film]');
    if (!box) return;
    const src = JSON.parse(box.dataset.film), v = doc.createElement('video'), bar = box.querySelector('.film-maps'), play = bar.querySelector('.film-play'), maps = [...bar.querySelectorAll('[data-at]')];
    const quiet = win.matchMedia('(prefers-reduced-motion: reduce)').matches || win.navigator.connection?.saveData;
    let mine = false;
    v.muted = v.loop = v.playsInline = true; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
    const load = () => { if (!v.src) { const [av1, h264] = win.matchMedia('(max-width: 900px)').matches ? src.small : src.big; v.src = v.canPlayType('video/mp4; codecs="av01.0.08M.10"') === 'probably' ? av1 : h264; box.querySelector('img').after(v); } };
    const go = () => { load(); v.play().catch(() => {}); };
    const says = () => { // the map that has the picture to itself, or none while the bands are all in sight
      const now = maps.findLast((b) => v.currentTime > b.dataset.at - 1), last = maps.at(-1), of = v.currentTime > +last.dataset.at + 2 ? null : now;
      for (const b of maps) b.setAttribute('aria-pressed', b === of);
    };
    v.addEventListener('playing', () => v.classList.add('is-on')); v.addEventListener('seeked', () => { v.classList.add('is-on'); says(); }); v.addEventListener('timeupdate', says);
    for (const type of ['play', 'pause']) v.addEventListener(type, () => { box.classList.toggle('is-playing', !v.paused); play.ariaLabel = v.paused ? play.dataset.play : play.dataset.pause; });
    play.addEventListener('click', () => { mine = true; if (v.paused) go(); else v.pause(); });
    for (const b of maps) b.addEventListener('click', () => { mine = true; load(); v.pause(); const to = () => { v.currentTime = +b.dataset.at; says(); }; if (v.readyState) to(); else v.addEventListener('loadedmetadata', to, { once: true }); });
    bar.hidden = false; says();
    if (quiet) return;
    const start = () => new win.IntersectionObserver(([e]) => { if (mine) return; if (e.isIntersecting) go(); else v.pause(); }).observe(box);
    if (doc.readyState === 'complete') start(); else win.addEventListener('load', start, { once: true });
  }

  function pulls(doc, win) {
    const still = win.matchMedia('(prefers-reduced-motion: reduce)'), small = win.matchMedia('(max-width: 640px)');
    for (const box of doc.querySelectorAll('[data-pull]')) {
      const o = JSON.parse(box.dataset.pull), pic = box.querySelector('.pull-pic'), range = box.querySelector('input'), out = box.querySelector('output');
      const says = JSON.parse(range.dataset.says), last = says.length - 1, canvas = doc.createElement('canvas'), ctx = canvas.getContext('2d');
      let frames = null, view = '', at = o.still, run = 0, mine = false, seen = false, asked = 0;
      const there = (i) => { for (let d = 0; d <= last; d++) for (const k of [i - d, i + d]) if (frames[k]?.is) return frames[k]; return null; };
      function draw() {
        asked = 0;
        const i = o.blend ? Math.floor(at) : Math.round(at), f = o.blend ? at - i : 0, one = frames && there(i), k = Math.round(at);
        range.value = at; out.value = says[k]; range.setAttribute('aria-valuetext', says[k]);
        if (!one) return;
        if (canvas.width !== one.naturalWidth) { canvas.width = one.naturalWidth; canvas.height = one.naturalHeight; }
        ctx.globalAlpha = 1; ctx.drawImage(one, 0, 0);
        if (f && frames[i + 1]?.is) { ctx.globalAlpha = f; ctx.drawImage(frames[i + 1], 0, 0); }
        if (!canvas.isConnected) pic.append(canvas);
      }
      const show = (to) => { at = Math.max(0, Math.min(last, to)); asked ||= win.requestAnimationFrame(draw); };
      function load() {
        const now = !o.sets.tall ? Object.keys(o.sets)[0] : small.matches ? 'tall' : 'wide';
        if (view === now) return;
        view = now; canvas.remove();
        const mineNow = (frames = o.sets[now].map((src) => { const im = new win.Image(); im.decoding = 'async'; im.src = src; return im; }));
        let left = mineNow.length;
        for (const im of mineNow) im.decode().then(() => { im.is = true; }, () => {}).then(() => { left--; if (frames === mineNow && (mine || !left)) show(at); if (frames === mineNow && !left) play(); });
      }
      const take = () => { mine = true; win.cancelAnimationFrame(run); load(); };
      function play() {
        if (box.classList.contains("pull-leave") || mine || !seen || still.matches || !frames?.every((im) => im.is)) return;
        mine = true;
        const t0 = win.performance.now(), ms = 4500;
        const step = (now) => { const q = Math.min(1, (now - t0) / ms); show(o.from + (o.to - o.from) * (0.5 - Math.cos(Math.PI * q) / 2)); if (q < 1) run = win.requestAnimationFrame(step); };
        run = win.requestAnimationFrame(step);
      }
      range.addEventListener('input', () => { take(); show(+range.value); });
      range.addEventListener('keydown', (e) => {
        const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 }[e.key];
        if (by) { e.preventDefault(); take(); show(Math.round(at) + by); }
      });
      let x0 = null, at0 = 0;
      pic.addEventListener('pointerdown', (e) => { if (e.button) return; take(); x0 = e.clientX; at0 = at; pic.setPointerCapture(e.pointerId); });
      pic.addEventListener('pointermove', (e) => { if (x0 !== null) show(at0 + ((e.clientX - x0) / pic.clientWidth) * last * 1.1); });
      for (const type of ['pointerup', 'pointercancel']) pic.addEventListener(type, () => { x0 = null; });
      small.addEventListener('change', () => { if (view) load(); });
      box.classList.add('is-ready'); box.querySelector('.pull-run').hidden = false; draw();
      if (box.hasAttribute('data-manual')) {
        range.step = '1';
        box.addEventListener('pointerenter', take, { once: true });
        range.addEventListener('focus', take, { once: true });
        continue;
      }
      if (!win.IntersectionObserver) { load(); continue; }
      if (!win.navigator.connection?.saveData) { const near = new win.IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { near.disconnect(); load(); } }, { rootMargin: '700px 0px' }); near.observe(box); }
      new win.IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; play(); }, { threshold: 0.6 }).observe(pic);
    }
  }

  /* Poju: each canvas shows his still at once; wake() loads the sheet and brings him to life. */
  function poju(doc, win) {
    const canvases = [...doc.querySelectorAll('[data-poju]')];
    const visible = new WeakMap();
    for (const canvas of canvases) {
      const still = new win.Image();
      still.onload = () => {
        if (canvas.poju) return;
        const ctx = canvas.getContext('2d');
        if (sceneFace(canvas.dataset.face) === 'left') { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
        ctx.drawImage(still, 0, 0, canvas.width, canvas.height);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        canvas.classList.add('is-ready');
      };
      still.src = canvas.dataset.still;
    }
    function wake(canvas) {
      if (canvas.poju || !win.PolkuPoju) return;
      const box = canvas.closest('[data-device]');
      const pointerTarget = canvas.closest('.hero-shot');
      const p = win.PolkuPoju.createPoju(canvas, {
        src: canvas.dataset.src, facing: () => (box && win.matchMedia('(max-width: 640px)').matches ? 'right' : sceneFace(canvas.dataset.face)), pointerTarget, followPointer: !!pointerTarget && !box,
      });
      canvas.poju = p;
      p.ready.then(() => {
        canvas.classList.add('is-ready');
        if (box) canvas.dispatchEvent(new win.Event('poju-ready'));
        else {
          p.play(canvas.dataset.play || 'waving');
          if (visible.get(canvas) === false) p.pause();
        }
      }).catch(() => { p.destroy?.(); delete canvas.poju; });
    }
    // the hero's Poju wakes when a pointer comes over the picture or a finger touches it
    for (const canvas of canvases) {
      const hero = canvas.closest('.hero-shot');
      if (!hero) continue;
      const go = () => wake(canvas);
      hero.addEventListener('pointerover', go, { once: true });
      hero.addEventListener('pointerdown', go, { once: true });
    }
    if (win.IntersectionObserver) {
      const io = new win.IntersectionObserver((entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
          if (entry.target.closest('[data-device]')) continue;
          if (entry.isIntersecting) entry.target.poju?.resume(); else entry.target.poju?.pause();
        }
      });
      for (const canvas of canvases) io.observe(canvas);
    }
    return wake;
  }

  /* The menus are <details name="menu">, so they open and close without this, one at a time. It closes them on Esc (focus
     back on the button), on a tap outside and when focus leaves, and marks one opened from the keyboard so it doesn't move. */
  function menus(doc) {
    const all = () => doc.querySelectorAll('details[data-menu]');
    // With a mouse, a dropdown opens on hover after a short intent delay (at once when another is already open) and closes a
    // moment after the pointer leaves, so a diagonal move to the panel keeps it; touch and keyboard still tap or press Enter.
    const fine = matchMedia('(hover: hover) and (pointer: fine)'), drops = [...doc.querySelectorAll('.nav-drop')];
    for (const d of drops) {
      let t, byHover = false;
      d.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !fine.matches) return;
        clearTimeout(t);
        t = setTimeout(() => { if (!d.open) { d.open = true; byHover = true; } }, drops.some((x) => x.open) ? 0 : 120);
      });
      d.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(t);
        t = setTimeout(() => { if (!d.querySelector(':focus-visible')) { d.open = false; byHover = false; } }, 300);
      });
      // the first mouse click (detail > 0; a key's click has 0) on a dropdown the hover opened keeps it open; the next closes it
      d.querySelector('summary').addEventListener('click', (e) => { if (byHover && d.open && e.detail) { e.preventDefault(); byHover = false; } });
      d.addEventListener('toggle', () => { if (!d.open) byHover = false; });
    }
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { for (const m of all()) if (m.open) { m.open = false; m.querySelector('summary').focus(); } }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('details[data-menu]>summary')) e.target.parentElement.dataset.kbd = '';
    });
    doc.addEventListener('pointerdown', (e) => {
      const s = e.target.closest('details[data-menu]>summary');
      if (s) delete s.parentElement.dataset.kbd;
      for (const m of all()) if (m.open && !m.contains(e.target)) m.open = false;
    });
    doc.addEventListener('focusout', (e) => {
      const m = e.target.closest?.('details[data-menu]');
      if (m?.open && e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false;
    });
  }

  if (root.document) {
    const doc = root.document;
    scenes(doc, root); // first, so a guide's device can't keep the scenes from playing
    device(doc, root, poju(doc, root));
    bench(doc, root);
    film(doc, root);
    pulls(doc, root);
    menus(doc);
    for (const group of doc.querySelectorAll('[data-views]')) {
      const tabs = group.querySelector('.switcher');
      tabs.hidden = false;
      for (const choice of tabs.querySelectorAll('button')) choice.addEventListener('click', () => {
        for (const button of tabs.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === choice));
        for (const panel of group.querySelectorAll('[data-panel]')) panel.hidden = panel.id !== choice.getAttribute('aria-controls');
      });
    }
    for (const next of doc.querySelectorAll('[data-next]')) {
      next.hidden = false;
      next.addEventListener('click', () => {
        const current = next.closest('details'), target = current.nextElementSibling;
        current.open = false;
        target.open = true;
        target.querySelector('summary').focus({ preventScroll: true });
        if (root.matchMedia('(max-width:47em)').matches) target.scrollIntoView({ block: 'start' });
        else target.parentElement.scrollIntoView({ block: 'nearest' });
      });
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
