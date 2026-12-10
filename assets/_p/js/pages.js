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

  /* The drag bench on Routing: two lines chase the point, each drawn when its engine drew a line in a recorded drag
     (data/drag.json). No route is worked out here:
     a line goes to where the point was at the recorded spot's moment. The recording loads when someone reaches for it. */
  const PAD = { a: { x: 70, y: 440 }, w: 800, h: 500 };
  /** A route-looking line from the start to p, bending one way or the other by where p is, as a reroute would. */
  function routeTo(p) {
    const A = PAD.a, dx = p.x - A.x, dy = p.y - A.y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, pts = [A];
    for (let i = 1; i < 6; i++) {
      const w = Math.sin(i * 1.9 + Math.round(p.x / 40) * 0.8 + Math.round(p.y / 40) * 1.3) * Math.min(42, len * 0.12);
      pts.push({ x: A.x + (dx * i) / 6 + nx * w, y: A.y + (dy * i) / 6 + ny * w });
    }
    pts.push(p);
    let d = `M${A.x} ${A.y}`;
    for (let i = 1; i < pts.length - 1; i++) d += ` Q${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${((pts[i].x + pts[i + 1].x) / 2).toFixed(1)} ${((pts[i].y + pts[i + 1].y) / 2).toFixed(1)}`;
    return `${d} L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }
  /** An engine's line at `ms` into a drag: the moment of the latest recorded move drawn by then (the recording looping
      after its last move, `period`), and how many lines it has drawn. Once a line reaches the point's last move
      (`still`), no more come: the app asks for no route while the point stays put. */
  function replay(trace, ms, step, period, still) {
    let at = null, lines = 0;
    for (let c = 0; c * period <= ms; c++) {
      for (let i = 0; i < trace.length; i += 2) {
        if (trace[i + 1] + c * period > ms || (at !== null && at >= still)) return { at, lines };
        if (i === 0 || trace[i] !== trace[i - 2]) lines++; // a move's two legs come as two entries: one line
        at = trace[i] * step + c * period;
      }
    }
    return { at, lines };
  }

  function bench(doc, win) {
    const box = doc.querySelector('[data-bench]');
    if (!box) return;
    const svg = box.querySelector('svg'), dot = box.querySelector('[data-finger]'), say = box.querySelector('[data-say]');
    const reduce = win.matchMedia('(prefers-reduced-motion: reduce)'), fmt = new Intl.NumberFormat(doc.documentElement.lang);
    const engines = ['new', 'old'].map((k) => ({ k, line: box.querySelector(`[data-line="${k}"]`), end: box.querySelector(`[data-end="${k}"]`), out: box.querySelector(`[data-count="${k}"]`) }));
    const hint = say.textContent;
    let rec = null, loading = null, place = box.querySelector('[data-place]').dataset.place, path = [], t0 = 0, frame = 0;
    let held = false, demo = false, shown = false, started = false, inView = !win.IntersectionObserver;
    const finger = () => path[path.length - 1] || { t: 0, x: +dot.getAttribute('cx'), y: +dot.getAttribute('cy') };

    function load() {
      loading ??= win.fetch(box.dataset.src).then((r) => r.json()).then((d) => { rec = d; if (started) run(); else first(); }).catch(() => { loading = null; });
      return loading;
    }
    function moveTo(x, y) {
      const p = { t: win.performance.now() - t0, x: Math.max(20, Math.min(PAD.w - 20, x)), y: Math.max(20, Math.min(PAD.h - 20, y)) };
      path.push(p);
      dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
    }
    const at = (ms) => { let p = path[0]; for (const q of path) { if (q.t > ms) break; p = q; } return p; };
    function begin() {
      const f = finger();
      t0 = win.performance.now(); path = [{ t: 0, x: f.x, y: f.y }];
      for (const e of engines) { e.line.setAttribute('d', ''); e.end.style.opacity = 0; e.out.value = fmt.format(0); }
      box.classList.add('is-on'); say.textContent = ''; shown = false; started = true;
    }
    function tick(now) {
      frame = 0;
      if (!rec) return;
      const ms = now - t0, r = rec[place];
      if (demo) { const s = Math.min(1, ms / 2200), a = s * Math.PI * 2.2; moveTo(400 + Math.sin(a) * 300, 250 - Math.sin(a * 2) * 160); if (s === 1) demo = false; }
      const last = finger();
      let behind = held || demo;
      for (const e of engines) {
        const { at: when, lines } = replay(r[e.k].trace, ms, r[e.k].step, r[e.k].period, last.t);
        e.out.value = fmt.format(lines);
        if (when == null) { behind = true; continue; }
        const p = at(when);
        e.line.setAttribute('d', routeTo(p)); e.end.setAttribute('cx', p.x); e.end.setAttribute('cy', p.y); e.end.style.opacity = 1;
        if (when < last.t) behind = true;
      }
      if (behind) { frame = win.requestAnimationFrame(tick); return; }
      if (!shown) {
        shown = true;
        say.textContent = box.dataset.done.replace('{new}', engines[0].out.value).replace('{old}', engines[1].out.value);
        box.querySelector('[data-poju]')?.poju?.play('jumping');
      }
    }
    const run = () => { if (!frame) frame = win.requestAnimationFrame(tick); };
    // the demo drag: two seconds out from the start and round, as a hand would; with reduced motion, the still
    function show() { begin(); if (reduce.matches) { say.textContent = hint; return; } demo = true; run(); }
    const first = () => { if (rec && inView && !started) show(); };

    const toPad = (ev) => { const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse()); return p; };
    // a tap moves the point there, a drag takes it along: either works without dragging (WCAG 2.5.7)
    svg.addEventListener('pointerdown', (ev) => {
      load(); svg.setPointerCapture(ev.pointerId); demo = false; held = true; begin();
      const p = toPad(ev); moveTo(p.x, p.y); run();
    });
    svg.addEventListener('pointermove', (ev) => { if (held) { const p = toPad(ev); moveTo(p.x, p.y); } });
    const up = () => { held = false; run(); };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('keydown', (ev) => {
      const d = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[ev.key];
      if (!d) return;
      ev.preventDefault(); load(); demo = false;
      if (!box.classList.contains('is-on') || shown) begin();
      const f = finger(); moveTo(f.x + d[0], f.y + d[1]); run();
    });
    for (const b of box.querySelectorAll('[data-place]')) b.addEventListener('click', () => {
      place = b.dataset.place;
      for (const o of box.querySelectorAll('[data-place]')) o.setAttribute('aria-pressed', String(o === b));
      for (const v of box.querySelectorAll('[data-for]')) v.hidden = v.dataset.for !== place;
      load().then(show);
    });
    // reaching for it: a pointer over it, a finger on it, focus in it or the first scroll
    for (const [el, type] of [[box, 'pointerover'], [box, 'focusin'], [win, 'scroll']]) el.addEventListener(type, load, { once: true, passive: true });
    if (win.IntersectionObserver) new win.IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; first(); }, { threshold: 0.5 }).observe(svg);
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
    menus(doc);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
