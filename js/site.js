/* Three illustrated scenes: the hero, the Films and music street, and the painted wall.
   Needs GSAP and ScrollTrigger. Without them, or with reduced motion, every drawing stands still and complete. */
(function () {
  var one = function (s, r) { return (r || document).querySelector(s); };
  var wall = one('#bill-wall');

  requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('printed'); }); });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---- parts every scene shares ---- */
  function kit(root, small, gain, pace) {
    /* gain: how far things move. pace: how long they take. */
    gain = gain || 1; pace = pace || 1;
    var k = { loops: [], small: small };
    k.all = function (s) { return gsap.utils.toArray(s, root); };
    k.loop = function (t) { k.loops.push(t); return t; };
    k.sway = function (el, v) { return k.loop(gsap.to(el, Object.assign({ ease: 'sine.inOut', yoyo: true, repeat: -1 }, v))); };
    /* start part-way through, so nothing begins in step */
    k.offset = function (t, by) { t.totalTime(t.duration() * by); return t; };

    /* each cloud crosses at its own pace, and wraps while it is out of sight */
    k.clouds = function (width, times) {
      k.all('.cloud').forEach(function (c, i) {
        var x = +c.dataset.x, w = +c.dataset.w, from = -w - x, to = width + w - x;
        k.loop(gsap.fromTo(c, { x: from }, { x: to, duration: times[i], ease: 'none', repeat: -1 })).progress(-from / (to - from));
      });
    };
    /* wings beat; each flock leaves the frame before its path repeats */
    k.birds = function (paths) {
      k.all('.bird').forEach(function (b, i) {
        k.offset(k.sway(b.querySelectorAll('.wing'), { scaleY: -.55, transformOrigin: '50% 100%', duration: .3 + (i % 3) * .05 }), 2 + (i * .37) % 1);
        k.offset(k.sway(b, { y: -7, duration: 1.5 + (i % 4) * .22 }), 2 + (i * .29) % 1);
      });
      k.all('.flock').forEach(function (f, i) {
        var p = paths[i];
        k.loop(gsap.timeline({ repeat: -1, repeatDelay: p.rest }))
          .fromTo(f, { x: p.x[0] }, { x: p.x[1], duration: p.time, ease: 'none' }, 0)
          .fromTo(f, { y: p.y[0] }, { y: p.y[1], duration: p.time / 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0).time(p.at);
      });
    };
    /* trunk, crown and three sets of fronds, each on its own clock */
    k.palms = function () {
      k.all('.palm').forEach(function (p, i) {
        var crown = p.querySelector('.crown'), o = crown.dataset.o;
        gsap.set(p, { rotation: -.5 * gain, svgOrigin: p.dataset.o });
        k.offset(k.sway(p, { rotation: .7 * gain, svgOrigin: p.dataset.o, duration: (4.6 + i * .7) * pace }), 2.3 + i * .3);
        gsap.set(crown, { rotation: -1.6 * gain, svgOrigin: o });
        k.offset(k.sway(crown, { rotation: 1.8 * gain, svgOrigin: o, duration: (3.4 + i * .5) * pace }), 2.6 + i * .2);
        if (small && i) return;
        crown.querySelectorAll('.fronds').forEach(function (f, j) {
          gsap.set(f, { rotation: (j % 2 ? 1.5 : -1.7) * gain, svgOrigin: o });
          k.offset(k.sway(f, { rotation: (j % 2 ? -1.9 : 1.6) * gain, svgOrigin: o, duration: (2.3 + j * .55 + i * .2) * pace }), 2 + j * .33);
        });
      });
    };
    k.crows = function () {
      k.all('.crow').forEach(function (c, i) {
        k.loop(gsap.timeline({ repeat: -1, repeatDelay: (3.4 + i * 2.3) * pace, delay: 1 + i })).to(c, { rotation: 9, transformOrigin: '50% 100%', duration: .16, yoyo: true, repeat: 3 }).to(c, { y: -6, duration: .14, yoyo: true, repeat: 1 }, '+=.8');
      });
    };
    /* wheels, engine, speakers and sound */
    k.van = function (id, turn) {
      k.loop(gsap.to(k.all('.wheel'), { rotation: 360, transformOrigin: '50% 50%', duration: turn, ease: 'none', repeat: -1 }));
      k.sway(id + 'van-body', { y: -2.4, duration: .24 });
      k.sway(id + 'van-horns', { rotation: .9, transformOrigin: '50% 100%', duration: .31 });
      k.all('.wave').forEach(function (w, i) {
        gsap.set(w, { opacity: 0 });
        k.loop(gsap.timeline({ repeat: -1, delay: i * .16, repeatDelay: .55 })).to(w, { opacity: .95 - i * .22, duration: .2 }).to(w, { opacity: 0, duration: .45 });
      });
    };
    /* distant layers lag behind the page a little */
    k.drift = function (layers, from, trigger) {
      k.all(layers).forEach(function (l) {
        var z = +l.dataset.drift * (small ? .6 : 1);
        if (!z) return;
        l.dataset.moves = '';
        gsap.fromTo(l, { yPercent: z * from }, { yPercent: z, ease: 'none', scrollTrigger: Object.assign({ scrub: .5 }, trigger) });
      });
    };
    /* everything rests while its scene is off screen */
    k.watch = function (trigger, then) {
      var run = function (on) {
        root.classList.toggle('run', on);
        if (then) then(on); else k.loops.forEach(function (t) { t.paused(!on); });
      };
      var st = ScrollTrigger.create({ trigger: trigger, start: 'top bottom+=80', end: 'bottom top-=80', onToggle: function (s) { run(s.isActive); } });
      run(st.isActive);
    };
    return k;
  }

  /* ---- hero ---- */
  function hero(small) {
    var sheet = one('.sheet'), k = kit(sheet, small, 1.9, .72);
    k.clouds(2400, [105, 135, 118, 150]);
    k.birds([{ x: [-1560, 1160], y: [70, -30], time: 25, rest: 2, at: 14.1 }, { x: [1760, -1100], y: [-14, 18], time: 31, rest: 3, at: 17 }]);
    k.palms(); k.crows(); k.van('#hero-', .8);
    k.all('.cloth').forEach(function (c, i) {
      gsap.set(c, { skewX: -7, svgOrigin: c.dataset.o });
      k.offset(k.sway(c, { skewX: 12, scaleY: .92, svgOrigin: c.dataset.o, duration: .8 + i * .15 }), 2 + i * .31);
    });
    k.sway('#hero-sun-halo-inner', { scale: 1.06, transformOrigin: '50% 50%', duration: 2.4 });
    k.sway('#hero-sun-halo-outer', { scale: 1.1, transformOrigin: '50% 50%', duration: 3.4 });
    /* the van crosses the flyover */
    k.loop(gsap.timeline({ repeat: -1, repeatDelay: 1.5 })).fromTo('#hero-ride', { x: -1420 }, { x: 1960, duration: 27, ease: 'none' }).progress(.34);
    k.all('.app').forEach(function (a, i) {     /* the apps bounce along behind it */
      gsap.set(a, { rotation: -4, svgOrigin: a.dataset.o });
      k.offset(k.sway(a, { rotation: 5, y: -7, svgOrigin: a.dataset.o, duration: .42 + (i % 3) * .06 }), 2 + i * .23);
    });
    k.drift('.hl', 0, { trigger: sheet, start: 'top top+=68', end: 'bottom top' });
    k.watch(sheet);

    /* the portrait and the sun drift with the pointer, as they do on the site, and the city slides by depth */
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return k;
    var pair = k.all('.me'), depth = { far: .3, mid: .8, near: 1.6, air: .5 }, slide = k.all('.hl').map(function (l) { return { d: depth[l.id.replace('hero-', '')], to: gsap.quickTo(l, 'xPercent', { duration: .9, ease: 'power3.out' }) }; }), at = { x: 0, y: 0 };
    var put = function () { pair.forEach(function (m) { m.style.setProperty('--x', at.x.toFixed(2)); m.style.setProperty('--y', at.y.toFixed(2)); }); };
    var aim = function (x, y) { gsap.to(at, { x: x, y: y, duration: .6, ease: 'power2.out', overwrite: true, onUpdate: put }); slide.forEach(function (s) { s.to(-x * s.d); }); };
    var move = function (e) { aim(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, leave = function () { aim(0, 0); };
    sheet.addEventListener('pointermove', move, { passive: true }); sheet.addEventListener('pointerleave', leave);
    k.undo = function () { sheet.removeEventListener('pointermove', move); sheet.removeEventListener('pointerleave', leave); gsap.killTweensOf(at); at.x = at.y = 0; put(); };
    return k;
  }

  /* ---- Films and music ---- */
  function films(small) {
    var art = one('.films-art'), scene = art.parentNode, k = kit(art, small);
    k.clouds(2400, [170, 230, 200, 260, 215]);
    k.birds([{ x: [-1620, 1080], y: [60, -34], time: 38, rest: 3, at: 22.5 }, { x: [1820, -860], y: [-22, 16], time: 52, rest: 7, at: 34 }]);
    k.palms(); k.crows(); k.van('#', .95);
    gsap.set('#bougainvillea', { skewX: -.8, svgOrigin: '190 402' });
    k.sway('#bougainvillea', { skewX: 1.4, svgOrigin: '190 402', duration: 3.8 });

    /* marquee: three sets of bulbs chase, then all glow together, then chase again */
    var bulbs = k.all('.bulbs'), m = k.loop(gsap.timeline({ repeat: -1, defaults: { duration: .12, ease: 'none' } }));
    for (var n = 0; n < 12; n++) bulbs.forEach(function (b, i) { m.to(b, { opacity: i === n % 3 ? 1 : .22 }, n * .34); });
    m.to(bulbs, { opacity: 1, duration: .5 }, 4.2).to(bulbs, { opacity: .5, duration: .7, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 5.2);

    /* the van: true perspective, so it grows out of the vanishing point and slows past the cinema */
    var van = one('#van'), still = van.getAttribute('transform'), VX = 430, VY = 596, car = { p: 0 };
    var drive = function () {
      var z = .42 + 15 * Math.pow(1 - car.p, 2), s = 1 / z;
      van.setAttribute('transform', 'matrix(' + s.toFixed(4) + ' 0 0 ' + s.toFixed(4) + ' ' + (VX * (1 - s)).toFixed(2) + ' ' + (VY * (1 - s)).toFixed(2) + ')');
    };
    k.loop(gsap.timeline({ repeat: -1, repeatDelay: 3 })).to(car, { p: .975, duration: 22, ease: 'none', onUpdate: drive }).progress(.66);
    drive();

    k.sway('#shop-shutter', { y: -7, duration: 2.1, repeatDelay: .7 });
    k.sway('#shopkeeper-arms', { y: -7, duration: 2.1, repeatDelay: .7 });
    k.drift('.fl', -.35, { trigger: scene, start: 'top bottom', end: 'bottom top' });
    k.watch(scene);
    k.undo = function () { van.setAttribute('transform', still); };
    return k;
  }

  /* ---- the wall: the lettering is the show ---- */
  function bills(small) {
    var k = kit(wall, small, 1, .6), ta = k.all('.ta b'), en = k.all('.en b'), seen = false, done = false;
    k.crows();
    gsap.set('#wall-palm-shadow', { rotation: -5, svgOrigin: '1010 40' });
    k.sway('#wall-palm-shadow', { rotation: 6, svgOrigin: '1010 40', duration: 2.6 });
    k.all('.scrap').forEach(function (s, i) {
      gsap.set(s, { skewY: -2, svgOrigin: s.dataset.o });
      k.offset(k.sway(s, { skewY: 5, skewX: -6, scaleY: .9, svgOrigin: s.dataset.o, duration: .55 + i * .17 }), 2.4 + i * .3);
    });

    /* a band of sun runs over the wall, and the words hop as it passes, left to right */
    var hop = { y: '-4.5%', scale: 1.05, duration: .17, ease: 'power2.out', yoyo: true, repeat: 1 };
    var pass = k.loop(gsap.timeline({ repeat: -1, repeatDelay: 1.4 }))
      .fromTo('#wall-sun-sweep', { x: 0 }, { x: 1460, duration: 1.9, ease: 'sine.inOut' }, 0)
      .to(ta, Object.assign({ stagger: .16 }, hop), .55)
      .to(en, Object.assign({ stagger: .22 }, hop), .7);

    /* first sight: Tamil is brushed on, then English is stamped, a word at a time, and the wall takes the knocks */
    var first = gsap.timeline({ paused: true, onComplete: function () { done = true; set(); } })
      .fromTo(ta, { clipPath: 'inset(-20% 100% -20% -5%)' }, { clipPath: 'inset(-20% -5% -20% -5%)', duration: .6, ease: 'power2.inOut', stagger: .38, clearProps: 'clipPath' })
      .fromTo(en, { opacity: 0, scale: 1.9, rotation: -7 }, { opacity: 1, scale: 1, rotation: 0, duration: .24, ease: 'power3.in', stagger: .27 }, '>-.05');
    en.forEach(function (w, i) { first.fromTo(wall, { y: 0, rotation: 0 }, { y: 5, rotation: i % 2 ? .5 : -.5, duration: .05, yoyo: true, repeat: 1, immediateRender: false }, 1.17 + i * .27); });

    var set = function () { k.loops.forEach(function (t) { t.paused(!seen || (t === pass && !done)); }); };
    k.watch(wall, function (on) { seen = on; set(); });
    ScrollTrigger.create({ trigger: wall, start: 'clamp(top 86%)', once: true, onEnter: function () { first.play(); } });
    return k;
  }

  /* ---- start, or put every still drawing back ---- */
  var mm;
  function start(calm) {
    if (mm) mm.revert();
    mm = gsap.matchMedia();
    if (calm) return;
    var go = function (small) {
      return function () {
        var ks = {};                              /* a page may hold any of the scenes */
        if (one('.sheet')) ks.hero = hero(small);
        if (one('.films-art')) ks.films = films(small);
        if (wall) ks.wall = bills(small);
        return function () { for (var n in ks) if (ks[n].undo) ks[n].undo(); };
      };
    };
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 761px)', go(false));
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 760px)', go(true));
  }
  start(false);
  window.sceneMotion = start;

})();

/* Motion, Reels and Posters. Hover, focus, touch, off-screen rest and the player come from films-wall.js. */
(function () {
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var one = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement;

  /* Vijay moves only when motion is welcome; otherwise his still picture stands in */
  var still = false, saver = !!(navigator.connection && navigator.connection.saveData);
  function pose() { all('#reels .live-art source').forEach(function (s) { s.media = still || saver ? 'not all' : '(prefers-reduced-motion: no-preference)'; }); }

  /* ---- the painted banners: fetched as each comes near, at rest while off screen, as on the site ---- */
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var l = one('.live-art', e.target); if (l) l.classList.toggle('run', e.isIntersecting); });
  }, { rootMargin: '25% 0px' });
  var soon = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      soon.unobserve(e.target);
      var im = one('img', e.target), egg = one('#egg', e.target.parentNode), extra = egg ? egg.innerHTML : '';
      var layer = function (h) {
        var d = document.createElement('div');
        d.className = 'live-art'; d.innerHTML = h;
        [].forEach.call(d.children, function (c) { if (!c.matches('.egg')) c.setAttribute('aria-hidden', 'true'); });
        im.after(d); seen.observe(e.target); pose();
      };
      fetch(im.dataset.live).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { layer(h.replace('<!--sun-->', extra)); })
        .catch(function () { im.src = im.dataset.still; if (extra) layer(extra); });
    });
  }, { rootMargin: '120% 0px' });
  all('.scene').forEach(function (s) { if (one('img[data-live]', s)) soon.observe(s); });

  /* the tribute: a tap raises the bubble. The confetti is in the page part below */
  var bye;
  document.addEventListener('click', function (e) {
    var egg = e.target.closest('.egg'); if (!egg) return;
    egg.classList.add('hi'); clearTimeout(bye); bye = setTimeout(function () { egg.classList.remove('hi'); }, 2600);
  });

  /* ---- the empty hoarding and the spare TV lead to Book me, with the right box already ticked ---- */
  all('[data-need]').forEach(function (a) { a.addEventListener('click', function () { var b = one('#book input[value="' + a.dataset.need + '"]'); if (b) b.checked = true; }); });

  /* ---- posters are rolled down the wall, one after another ---- */
  var pasted = all('.pasted'), ctx;
  /* fetched a screen ahead: while a poster waits to be rolled down, the browser would hold its picture back */
  var ahead = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    ahead.disconnect(); all('.pasted img').forEach(function (i) { i.loading = 'eager'; });
  }, { rootMargin: '120% 0px' });
  ahead.observe(one('#design'));
  root.addEventListener('walls', function (e) {
    still = e.detail.calm; pose();
    if (ctx) { ctx.revert(); ctx = null; }
    if (e.detail.calm || !window.gsap || !window.ScrollTrigger) return;
    ctx = gsap.context(function () {
      gsap.set(pasted, { clipPath: 'inset(-3% -8% 103% -8%)' });
      ScrollTrigger.batch(pasted, { start: 'clamp(top 90%)', once: true, onEnter: function (b) {
        gsap.to(b, { clipPath: 'inset(-3% -8% -8% -8%)', duration: .8, ease: 'power2.inOut', stagger: .16, clearProps: 'clipPath' });
      } });
    });
  });
})();

/* The poster wall. CSS holds each film's own look and loops; this file decides when they play. */
(function () {
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var one = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement, bills = all('.bill'), booth = all('.booth');
  var os = matchMedia('(prefers-reduced-motion: reduce)'), touch = !matchMedia('(hover: hover) and (pointer: fine)').matches;
  var view = 'rest', calm = false;

  /* ---- a poster comes alive on hover, on keyboard focus, or mid-screen on touch ---- */
  function live(el, on) {
    on = on || view === 'hover';
    if (el.classList.contains('on') === on) return;
    el.classList.toggle('on', on);
    var v = one('video', el);
    if (on && !v && el.dataset.clip && !calm && !(navigator.connection && navigator.connection.saveData)) {
      v = document.createElement('video');
      v.muted = v.loop = v.playsInline = true; v.src = el.dataset.clip;
      v.addEventListener('playing', function () { el.classList.add('rolling'); }, { once: true });
      one('.gap, .photo, .shot', el).append(v);
    }
    if (v) { if (on && !calm) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }
    el.dispatchEvent(new Event('live'));
  }
  bills.forEach(function (el) {
    if (!touch) { el.addEventListener('pointerenter', function () { live(el, true); }); el.addEventListener('pointerleave', function () { live(el, el.matches(':focus-visible')); }); }
    el.addEventListener('focus', function () { if (el.matches(':focus-visible')) live(el, true); });
    el.addEventListener('blur', function () { live(el, false); });
  });
  if (touch) {
    var mid = new IntersectionObserver(function (es) { es.forEach(function (e) { live(e.target, e.isIntersecting); }); }, { rootMargin: '-46% 0px -46% 0px' });
    bills.forEach(function (el) { mid.observe(el); });
  }

  /* ---- loops rest while a poster is off screen ---- */
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      e.target.classList.toggle('run', e.isIntersecting && !calm);
      var v = one('video', e.target);
      if (v && e.target.classList.contains('on')) { if (e.isIntersecting && !calm) v.play().catch(function () {}); else v.pause(); }
      e.target.dispatchEvent(new Event('live'));
    });
  }, { rootMargin: '60px' });
  bills.concat(booth).forEach(function (el) { seen.observe(el); });

  /* ---- GSAP: the filmstrip, the paste-up and the depth ---- */
  var ctx;
  function motion() {
    if (ctx) { ctx.forEach(function (f) { f(); }); ctx = null; }
    if (calm || !window.gsap || !window.ScrollTrigger) return;
    gsap.ticker.lagSmoothing(0);               /* on a slow machine the reveals still end on time */
    ctx = [];
    var g = gsap.context(function () {
      /* strips advance a frame at a time, like a projector gate: often on hover, now and then at rest */
      var m = one('#montage'), pos = one('.pos .track', m), neg = one('.neg .track', m), k = 0, next;
      gsap.set(neg, { xPercent: -100 / 3 });
      var step = function () {
        var on = m.classList.contains('on');
        if (m.classList.contains('run')) {
          k++;
          gsap.timeline({ onComplete: function () { if (k === 3) { k = 0; gsap.set(pos, { xPercent: 0 }); gsap.set(neg, { xPercent: -100 / 3 }); } } })
            .to(pos, { xPercent: -100 / 9 * k, duration: .5, ease: 'back.out(1.25)' }, 0)
            .to(neg, { xPercent: -100 / 3 + 100 / 9 * k, duration: .62, ease: 'back.out(1.1)' }, .06);
        }
        next = gsap.delayedCall(on ? 1.05 : 7.5, step);
      };
      next = gsap.delayedCall(4, step);
      var hurry = function () { if (m.classList.contains('on') && next.duration() > 2) { next.kill(); next = gsap.delayedCall(.12, step); } };
      m.addEventListener('live', hurry);

      ctx.push(function () { m.removeEventListener('live', hurry); next.kill(); });

      /* posters are pasted up as they arrive */
      var loose = bills.filter(function (b) { return !b.classList.contains('pasted'); });
      gsap.set(loose, { opacity: 0, y: 34, scale: 1.05 });
      ScrollTrigger.batch(loose, { start: 'clamp(top 92%)', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, scale: 1, duration: .55, ease: 'power3.out', stagger: .11, clearProps: 'opacity,transform,translate,rotate,scale' }); } });
      /* rooms sit a little behind the people in them */
      all('[data-depth]').forEach(function (l) {
        gsap.fromTo(l, { yPercent: +l.dataset.depth }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: l.closest('.bill'), start: 'top bottom', end: 'bottom top', scrub: .6 } });
      });
    });
    ctx.push(function () { g.revert(); });
  }

  /* ---- a click plays the film, as on the site ---- */
  var show = one('.show'), screen = one('.screen');
  var see = one('.see');
  bills.forEach(function (el) {
    if (el.href) return;                       /* reels open on Instagram */
    el.addEventListener('click', function () {
      var d = el.dataset, n;
      show.className = 'show' + (d.large ? ' big' : 'tall' in d ? ' tall' : '');
      if (see) { see.hidden = !d.more; if (d.more) { see.href = d.more; see.textContent = 'See it on Instagram'; } }
      if (d.large) { n = new Image(); n.src = d.large; n.alt = one('img', el).alt; }
      else if (d.yt) {
        n = document.createElement('iframe');
        n.src = 'https://www.youtube-nocookie.com/embed/' + d.yt + '?autoplay=1&rel=0' + (d.list ? '&list=' + d.list : '');
        n.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; n.title = one('.cap b', el).textContent;
      } else { n = document.createElement('video'); n.controls = n.autoplay = n.playsInline = true; n.src = 'assets/clips/' + d.sound.replace('clips/', ''); }
      open(n);
    });
  });
  function open(n) { screen.replaceChildren(n); show.showModal(); root.classList.add('lock'); }
  all('[data-reel]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = document.createElement('video');
      v.controls = v.autoplay = v.playsInline = true; v.poster = 'assets/img/reel-poster.webp?v=6'; v.src = 'assets/video/showreel.mp4?v=6'; v.setAttribute('aria-label', 'Showreel, 49 seconds');
      show.className = 'show'; if (see) see.hidden = true;
      open(v);
    });
  });
  /* the resume opens on the page; a tap makes it bigger */
  all('[data-resume]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = new Image(); n.src = b.dataset.resume; n.width = 1500; n.height = 2123; n.alt = b.dataset.alt;
      n.addEventListener('click', function () { n.classList.toggle('zoom'); });
      show.className = 'show page'; if (see) { see.hidden = false; see.href = b.dataset.pdf; see.textContent = 'Open the PDF'; }
      open(n);
    });
  });
  one('.show .shut').addEventListener('click', function () { show.close(); });
  show.addEventListener('click', function (e) { if (e.target === show) show.close(); });
  show.addEventListener('close', function () { screen.replaceChildren(); root.classList.remove('lock'); });

  /* ---- moving, or at rest: the visitor's own setting, or the switch at the foot of the page ---- */
  function set(v) {
    view = v; calm = v === 'calm' || os.matches;
    root.classList.toggle('calm', calm);
    all('.review button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.view === v); });
    if (calm) bills.forEach(function (el) { el.classList.remove('rolling'); var w = one('video', el); if (w) w.remove(); });
    bills.concat(booth).forEach(function (el) { if (el.classList.contains('bill')) live(el, false); seen.unobserve(el); seen.observe(el); });
    if (window.sceneMotion) window.sceneMotion(calm);
    motion();
    root.dispatchEvent(new CustomEvent('walls', { detail: { view: view, calm: calm } }));
  }
  all('.review button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.view); }); });
  os.addEventListener('change', function () { set(view); });
  window.wallView = set;
  set('rest');
})();

/* The page around the walls: the marquee, the curtain, confetti, the motion switch and booking. */
(function () {
  var one = function (s, r) { return (r || document).querySelector(s); };
  var root = document.documentElement;
  var os = matchMedia('(prefers-reduced-motion: reduce)'), hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var calm = function () { return root.classList.contains('calm') || os.matches; };

  /* the marquee marks where you are, and the curtain closes at the end */
  var here = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var a = one('.bar a[href="#' + (e.target.id === 'work' ? 'work' : 'about') + '"]');
      if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  here.observe(one('#work')); here.observe(one('.lower'));
  var end = one('.end');
  if (os.matches) end.classList.add('shut');
  else new IntersectionObserver(function (es) { if (es[0].isIntersecting) end.classList.add('shut'); }, { threshold: .3 }).observe(end);

  /* a click throws a few stars, the tribute throws many */
  var INKS = ['#FFB937', '#D92F6E', '#1E8584', '#F0654A', '#FFF4DC'];
  function pop(x, y, n, far) {
    for (var i = 0; i < n; i++) (function (i) {
      var s = document.createElement('i'), a = i / n * 6.283 + Math.random() * .6, d = far * (.55 + Math.random() * .6);
      s.className = 'pop' + (i % 3 === 2 ? ' dot' : ''); s.style.setProperty('--c', INKS[i % INKS.length]); document.body.appendChild(s);
      var at = function (k, drop, z) { return 'translate(' + (x + Math.cos(a) * d * k) + 'px,' + (y + Math.sin(a) * d * k + drop) + 'px) rotate(' + (k * 260) + 'deg) scale(' + z + ')'; };
      s.animate([{ transform: at(0, 0, .3) }, { transform: at(.8, 0, 1), offset: .45 }, { transform: at(1, far * .5, 0) }], { duration: 520 + far * 2.4 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { s.remove(); };
    })(i);
  }
  if (hover) document.addEventListener('pointerdown', function (e) { if (!calm() && e.button === 0 && !e.target.closest('dialog,.egg,input,textarea')) pop(e.clientX, e.clientY, 7, 46); }, { passive: true });
  document.addEventListener('click', function (e) {
    var egg = e.target.closest('.egg'); if (!egg || calm()) return;
    var r = egg.getBoundingClientRect();
    pop(r.left + r.width / 2, r.top + r.height * .4, 26, Math.min(260, innerWidth * .4));
  });

  /* a switch for anyone who wants the page to hold still */
  var still = one('#still');
  if (os.matches) still.hidden = true;
  still.addEventListener('click', function () {
    var on = still.getAttribute('aria-pressed') !== 'true';
    still.setAttribute('aria-pressed', on);
    window.wallView(on ? 'calm' : 'rest');
  });

  /* booking opens WhatsApp or email with the message written */
  var form = one('#book'), err = one('#err');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form), name = String(d.get('name')).trim(), msg = String(d.get('msg')).trim(), need = d.getAll('need');
    if (!name) { err.textContent = 'Add your name so I know who is writing.'; form.elements.name.setAttribute('aria-invalid', 'true'); form.elements.name.focus(); return; }
    err.textContent = ''; form.elements.name.removeAttribute('aria-invalid');
    var text = 'Hi Madhan, I’m ' + name + '.' + (need.length ? '\nI need: ' + need.join(', ') + '.' : '') + (msg ? '\n\n' + msg : '');
    if (e.submitter && e.submitter.value === 'mail') location.href = 'mailto:madhankumar1080@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + name) + '&body=' + encodeURIComponent(text);
    else window.open('https://wa.me/919789858037?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
})();
