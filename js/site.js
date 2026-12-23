(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---- inks: each poster gets an SVG filter that prints its still in a few flat colours ---- */
  function ink(id, stops) {
    var ch = [0, 1, 2].map(function (i) {
      return stops.map(function (h) { var v = (parseInt(h.substr(1 + i * 2, 2), 16) / 255).toFixed(3); return v + ' ' + v; }).join(' ');
    });
    return '<filter id="ink-' + id + '" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1">' +
      '<feColorMatrix type="matrix" values=".3 .59 .11 0 0 .3 .59 .11 0 0 .3 .59 .11 0 0 0 0 0 1 0"/>' +
      '<feComponentTransfer><feFuncR type="table" tableValues="' + ch[0] + '"/><feFuncG type="table" tableValues="' + ch[1] + '"/><feFuncB type="table" tableValues="' + ch[2] + '"/></feComponentTransfer></filter>';
  }

  /* the film artwork has lighter AVIF copies; older browsers get the webp */
  var img = function (base, attrs) { return '<picture><source type="image/avif" srcset="assets/' + base + '.avif?v=7"><img src="assets/' + base + '.webp?v=7" ' + attrs + ' loading="lazy" decoding="async"></picture>'; };
  var BLANK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2400 760'/%3E";

  /* ---- build the wall ---- */
  var byId = {}, filters = '';
  var place = function (a) { return 'grid-column:' + a[0] + '/span ' + a[2] + ';grid-row:' + a[1] + '/span ' + a[3]; };

  /* a billboard of ten three-sided slats */
  var SLATS = Array.apply(0, Array(10)).map(function (_, i) { return '<i style="--i:' + i + '">' + [0, 1, 2].map(function (k) { return '<b style="--k:' + k + '"></b>'; }).join('') + '</i>'; }).join('');

  function poster(p) {
    byId[p.id] = p;
    var name = p.title || p.lines.join(' ').replace(' .', '.');
    p.name = name;
    var act = p.yt || p.sound ? 'Play' : p.large ? 'View' : 'Watch on Instagram';
    var cls = 'po ' + (p.art ? 'art ' + (p.layers ? 'film ' : '') + (p.own ? 'own ' : '') + 'p-' + p.id : 'billp') + (p.wide ? ' wide' : '');
    var open = p.url
      ? '<a class="' + cls + '" href="' + p.url + '" target="_blank" rel="noopener"'
      : '<button type="button" class="' + cls + '"';
    var out = open + ' data-id="' + p.id + '" style="' + place(p.at) + ';--t:' + (p.tilt || 0) + 'deg" aria-label="' +
      esc(act + ': ' + name + (p.kind ? ', ' + p.kind : '') + (p.by ? ', ' + p.by : '')) + '"><span class="pp">';
    if (p.layers) {
      var ttl = '<span class="ttl">' + (p.cut ? '<i class="mark" style="display:block"></i>' : p.mark ? '<img class="mark" src="assets/img/films/' + p.mark + '.svg" alt="">'
        : p.lines.map(function (l) { return '<b data-t="' + esc(l) + '">' + esc(l) + '</b>'; }).join(' ')) + '</span>';
      out += '<span class="pic">' + p.layers.map(function (l) {
        var n = l.split('>'), pic = n.pop(), still = pic && pic.charAt(0) !== '.' ? img('img/films/' + pic, 'class="l-' + pic + '" alt=""') : '';
        return n.length || !still ? '<i class="' + (n[0] || pic).slice(1) + '">' + (l === '.slats' ? SLATS : still) + '</i>' : still;
      }).join('') + '</span>' + (p.over ? ttl : '') +
        '<span class="foot">' + (p.over ? '' : ttl) + '<span class="cr"><span>' + esc(p.kind) + '</span>' + (p.by ? '<span>' + esc(p.by) + '</span>' : '') + '</span></span>';
    } else if (p.art) {
      filters += ink(p.id, p.inks);
      var src = p.still ? 'assets/' + p.still : 'https://img.youtube.com/vi/' + p.yt + '/maxresdefault.jpg';
      out += '<span class="pic"><img class="ink" style="filter:url(#ink-' + p.id + ')" src="' + src + '" alt="" loading="lazy" decoding="async">' +
        '<img class="live" src="' + src + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="ttl">' + p.lines.map(function (l) { return '<b data-t="' + esc(l) + '">' + esc(l) + '</b>'; }).join(' ') + '</span>' +
        '<span class="cr"><span>' + esc(p.kind) + '</span>' + (p.by ? '<span>' + esc(p.by) + '</span>' : '') + '</span>';
    } else {
      out += '<span class="pic"><img src="assets/covers/' + p.id + '.webp" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"></span>' +
        '<span class="strip"><b>' + esc(name) + '</b>' + (p.by ? '<span>' + esc(p.by) + '</span>' : '') + '</span>';
    }
    return out + '</span></' + (p.url ? 'a' : 'button') + '>';
  }

  /* a tribute, rising with the sun over the Reels section */
  var EGG = '<button class="egg" type="button" aria-label="Thalapathy Vijay, a tribute"><b lang="ta">தளபதி!</b><span>' + img('img/vijay-sun', 'width="960" height="1028" alt=""').replace('loading="lazy" ', '') + '</span></button>';

  $('#wall').innerHTML = WALL.map(function (s) {
    return '<section class="patch" id="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
      '<div class="scene"><h3 class="sign" id="h-' + s.id + '">' + esc(s.title) + '</h3>' +
      '<img src="' + BLANK + '" data-src="assets/art/' + s.id + '.svg" alt="" width="2400" height="760"></div><div class="grid">' +
      (s.prop ? '<span class="prop prop-' + s.prop + '" style="' + place(s.at) + '" aria-hidden="true"><img src="assets/art/' + s.prop + '.svg?v=7" alt="" loading="lazy"></span>' : '') +
      s.items.map(poster).join('') +
      (s.stencil ? '<p class="stencil" style="' + place(s.stencil) + '"><span lang="ta">சுவரொட்டி ஒட்டாதீர்கள்</span><span>Stick no bills</span></p>' : '') +
      (s.space ? '<a class="space" href="#book" style="' + place(s.space) + '"><span>This space is free</span><small>Book it for your next video</small></a>' : '') +
      '</div></section>';
  }).join('');
  $('#inks').innerHTML = filters;

  /* YouTube has no large thumbnail for some videos: fall back to the smaller one */
  $$('.art img').forEach(function (im) {
    var fix = function () { if (/maxresdefault/.test(im.src)) im.src = im.src.replace('maxresdefault', 'hqdefault'); };
    im.addEventListener('error', fix);
  });

  /* ---- a poster comes alive: flat ink gives way to the real footage ---- */
  function live(el, on) {
    var p = byId[el.dataset.id];
    el.classList.toggle('on', on);
    if (!p.clip || reduce || (navigator.connection && navigator.connection.saveData)) return;
    var v = $('video', el);
    if (on && !v) {
      v = document.createElement('video');
      v.className = 'live'; v.muted = v.loop = v.playsInline = true; v.setAttribute('aria-hidden', 'true');
      v.src = 'assets/' + p.clip;
      v.addEventListener('playing', function () { el.classList.add('rolling'); }, { once: true });
      $('.pic', el).appendChild(v);
    }
    if (!v) return;
    if (on) { var r = v.play(); if (r) r.catch(function () {}); } else v.pause();
  }
  var arts = $$('.art');
  if (hover) arts.forEach(function (el) {
    el.addEventListener('pointerenter', function () { live(el, true); });
    el.addEventListener('pointerleave', function () { if (!el.matches(':focus-visible')) live(el, false); });
  });
  arts.forEach(function (el) {
    el.addEventListener('focus', function () { if (el.matches(':focus-visible')) live(el, true); });
    el.addEventListener('blur', function () { live(el, false); });
  });
  /* no hover on touch screens, so the poster crossing the middle of the screen plays */
  if (!hover) {
    var mid = new IntersectionObserver(function (es) { es.forEach(function (e) { live(e.target, e.isIntersecting); }); }, { rootMargin: '-46% 0px -46% 0px' });
    arts.forEach(function (el) { mid.observe(el); });
  }

  /* ---- title illustrations move on a loop. Each one is fetched once, shortly before it is needed, as a
          drawing cut into layers (assets/art/<name>-live.html), and rests while it is off screen.
          With reduced motion, or if that fails, the still drawing is used ---- */
  var soon = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      soon.unobserve(e.target);
      var sc = e.target, im = $('img', sc), src = im.dataset.src, sea = sc.parentNode.id === 'reels';
      var layer = function (h) {
        var d = document.createElement('div');
        d.className = 'live-art'; d.innerHTML = h;
        [].forEach.call(d.children, function (c) { if (!c.matches('.egg')) c.setAttribute('aria-hidden', 'true'); });
        im.after(d); return d;
      };
      var still = function () { im.src = src; if (sea) layer(EGG).classList.add('run'); };
      if (reduce || !window.fetch) return still();
      fetch(src.replace('.svg', '-live.html?v=10')).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        layer(h.replace('<!--sun-->', EGG)); seen.observe(sc);
      }).catch(still);
    });
  }, { rootMargin: '120% 0px' });
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { $('.live-art', e.target).classList.toggle('run', e.isIntersecting); });
  }, { rootMargin: '25% 0px' });
  $$('.scene').forEach(function (s) { soon.observe(s); });

  /* ---- the marquee marks where you are, and the curtain closes at the end ---- */
  var here = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var a = $('.bar a[href="#' + (e.target.id || 'about') + '"]');
      if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  here.observe($('#work')); here.observe($('.lower'));
  var end = $('.end');
  if (reduce) end.classList.add('shut');
  else new IntersectionObserver(function (es) { if (es[0].isIntersecting) end.classList.add('shut'); }, { threshold: .3 }).observe(end);

  /* ---- posters get pasted up as they arrive ---- */
  if (!reduce) {
    var paste = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty('--d', (k++ * 60) + 'ms');
        e.target.classList.add('up'); paste.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    $$('.po').forEach(function (el) { el.classList.add('wait'); paste.observe(el); });
  }

  /* ---- hero: the portrait and its panel drift apart a little as the pointer moves ---- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('printed'); }); });
  if (hover && !reduce) {
    var me = $('#me'), hero = $('.hero'), tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    var step = function () {
      x += (tx - x) * .12; y += (ty - y) * .12;
      me.style.setProperty('--x', x.toFixed(2)); me.style.setProperty('--y', y.toFixed(2));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .01 ? requestAnimationFrame(step) : 0;
    };
    var aim = function (a, b) { tx = a; ty = b; if (!raf) raf = requestAnimationFrame(step); };
    hero.addEventListener('pointermove', function (e) { aim(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, { passive: true });
    hero.addEventListener('pointerleave', function () { aim(0, 0); });
  }

  /* ---- a click throws a few stars, the standee throws many ---- */
  var INKS = ['#FFB937', '#D92F6E', '#1E8584', '#F0654A', '#FFF4DC'];
  function pop(x, y, n, far) {
    for (var i = 0; i < n; i++) (function (i) {
      var s = document.createElement('i'), a = i / n * 6.283 + Math.random() * .6, d = far * (.55 + Math.random() * .6);
      s.className = 'pop' + (i % 3 === 2 ? ' dot' : ''); s.style.setProperty('--c', INKS[i % INKS.length]); document.body.appendChild(s);
      var at = function (k, drop, z) { return 'translate(' + (x + Math.cos(a) * d * k) + 'px,' + (y + Math.sin(a) * d * k + drop) + 'px) rotate(' + (k * 260) + 'deg) scale(' + z + ')'; };
      s.animate([{ transform: at(0, 0, .3) }, { transform: at(.8, 0, 1), offset: .45 }, { transform: at(1, far * .5, 0) }], { duration: 520 + far * 2.4 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { s.remove(); };
    })(i);
  }
  if (hover && !reduce) document.addEventListener('pointerdown', function (e) { if (e.button === 0 && !e.target.closest('dialog,.egg,input,textarea')) pop(e.clientX, e.clientY, 7, 46); }, { passive: true });
  var bye;
  $('#wall').addEventListener('click', function (e) {
    var egg = e.target.closest('.egg'); if (!egg) return;
    var r = egg.getBoundingClientRect();
    egg.classList.add('hi'); clearTimeout(bye); bye = setTimeout(function () { egg.classList.remove('hi'); }, 2600);
    if (!reduce) pop(r.left + r.width / 2, r.top + r.height * .4, 26, Math.min(260, innerWidth * .4));
  });

  /* ---- player ---- */
  var dlg = $('#player'), stage = $('#stage'), cap = $('#cap'), more = $('#more');
  function show(html, text, link, shape) {
    stage.innerHTML = html; cap.textContent = text; dlg.className = shape || '';
    more.hidden = !link; if (link) more.href = link; else more.removeAttribute('href');
    dlg.showModal(); document.documentElement.classList.add('lock');
  }
  function film(src, text, loop) {
    show('<video controls playsinline' + (loop ? ' loop' : ' poster="assets/img/reel-poster.webp?v=6"') + ' src="' + src + '"></video>', text);
    var r = $('video', stage).play(); if (r) r.catch(function () {});
  }
  $$('[data-reel]').forEach(function (b) { b.addEventListener('click', function () { film('assets/video/showreel.mp4?v=6', 'Showreel, 49 seconds'); }); });
  $('#wall').addEventListener('click', function (e) {
    var b = e.target.closest('button.po'); if (!b) return;
    var p = byId[b.dataset.id], text = p.name + (p.kind ? ', ' + p.kind : '') + (p.by ? ', ' + p.by : '');
    if (p.yt) show('<iframe src="https://www.youtube.com/embed/' + p.yt + '?autoplay=1&rel=0' + (p.list ? '&list=' + p.list : '') + '" title="' + esc(p.name) + '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>', text);
    else if (p.sound) film('assets/' + p.sound, text, true);
    else show('<img src="assets/covers/' + p.id + '-large.webp" alt="' + esc(p.alt) + '">', text, p.more, 'flat');
  });
  $('#shut').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === stage) dlg.close(); });
  dlg.addEventListener('close', function () { if (dlg.open) return; stage.innerHTML = ''; document.documentElement.classList.remove('lock'); });

  /* ---- booking: opens WhatsApp or email with the message written ---- */
  var form = $('#book'), err = $('#err');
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
