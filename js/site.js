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

  /* ---- build the wall ---- */
  var byId = {}, filters = '';
  var place = function (a) { return 'grid-column:' + a[0] + '/span ' + a[2] + ';grid-row:' + a[1] + '/span ' + a[3]; };

  function poster(p) {
    byId[p.id] = p;
    var name = p.title || p.lines.join(' ').replace(' .', '.');
    p.name = name;
    var act = p.yt || p.sound ? 'Play' : p.large ? 'View' : 'Watch on Instagram';
    var cls = 'po ' + (p.art ? 'art ' + (p.layers ? 'film ' : '') + 'p-' + p.id : 'billp') + (p.wide ? ' wide' : '');
    var open = p.url
      ? '<a class="' + cls + '" href="' + p.url + '" target="_blank" rel="noopener"'
      : '<button type="button" class="' + cls + '"';
    var out = open + ' data-id="' + p.id + '" style="' + place(p.at) + ';--t:' + (p.tilt || 0) + 'deg" aria-label="' +
      esc(act + ': ' + name + (p.kind ? ', ' + p.kind : '') + (p.by ? ', ' + p.by : '')) + '"><span class="pp">';
    if (p.layers) {
      var ttl = '<span class="ttl">' + p.lines.map(function (l) { return '<b data-t="' + esc(l) + '">' + esc(l) + '</b>'; }).join(' ') + '</span>';
      out += '<span class="pic">' + p.layers.map(function (l) {
        return l.charAt(0) === '.' ? '<i class="' + l.slice(1) + '"></i>'
          : '<img class="l-' + l + '" src="assets/img/films/' + l + '.webp" alt="" loading="lazy" decoding="async">';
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

  $('#wall').innerHTML = WALL.map(function (s) {
    return '<section class="patch" id="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
      '<div class="scene"><h3 class="sign" id="h-' + s.id + '">' + esc(s.title) + '</h3>' +
      '<img src="assets/art/' + s.id + '.svg" alt="" width="2400" height="760" loading="lazy" decoding="async"></div><div class="grid">' +
      (s.prop ? '<span class="prop prop-' + s.prop + '" style="' + place(s.at) + '" aria-hidden="true"><img src="assets/art/' + s.prop + '.svg" alt="" loading="lazy"></span>' : '') +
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
    if (!p.clip || reduce) return;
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

  /* ---- hero: the ink plates sit slightly out of register and follow the pointer ---- */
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
