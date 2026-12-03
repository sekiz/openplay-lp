// Site betiği: hero sahneleri, sekmeler, ödül izi, üç adım kaydırıcısı, sistem dizini, kod kopyalama, üst çubuk menüsü.
// Metinler sayfadaki JSON bloklarından okunur (#hx-data, #op-i18n, #fd-data); betikte dile bağlı metin yoktur.
(function () {
  var hx = document.getElementById('hx');
  if (!hx) return;
  var HD = JSON.parse(document.getElementById('hx-data').textContent);
  var SCENES = HD.scenes, UI = HD.ui;

  var $ = function (id) { return document.getElementById(id); };
  var title = $('hx-title'), copy = hx.querySelector('.hx-copy'), panel = $('hx-panel');
  var game = $('hx-game'), story = $('hx-story');
  var callout = $('hx-callout'), ci = $('hx-ci'), ce = $('hx-ce'), cm = $('hx-cm'), cg = $('hx-cg');
  var pin = $('hx-pin'), pl = $('hx-pl'), pr = $('hx-pr'), pd = $('hx-pd');
  var rec = $('hx-rec'), ri = $('hx-ri'), rg = $('hx-rg'), rf = $('hx-rf'), rv = $('hx-rv');
  var pauseBtn = $('hx-pause'), tablist = $('hx-tabs'), menuBtn = $('hx-menu-btn'), menu = $('hx-menu');
  var tabs = [].slice.call(hx.querySelectorAll('[role="tab"]'));
  var backs = hx.querySelectorAll('.st-back .sc'), fronts = hx.querySelectorAll('.st-front .sc');
  var icons = tabs.map(function (t) { return t.querySelector('svg').outerHTML; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(pointer: fine)');
  var st = { i: 0, lang: 'tr', playing: !reduce.matches, hover: false, hidden: document.hidden, inView: true, mobile: false, s: 1, tx: 0, ty: 0 };
  var n = SCENES.length;

  function T() { return UI; }
  function S(i) { return SCENES[i].t; }

  function load(i) {
    [backs[i], fronts[i]].forEach(function (sc) {
      sc.querySelectorAll('img[data-src]').forEach(function (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); });
    });
  }

  function runState() {
    if (!st.playing) return 'off';
    if (st.hover || st.hidden || !st.inView) return 'hold';
    return 'on';
  }
  function syncRun() {
    var r = runState();
    hx.dataset.run = r;
    panel.setAttribute('aria-live', r === 'on' ? 'off' : 'polite');
    pauseBtn.setAttribute('aria-label', st.playing ? T().pause : T().play);
    motes.toggle(st.playing && !st.hidden && st.inView && !reduce.matches);
  }
  function restartFill() {
    var u = tabs[st.i].querySelector('u');
    u.style.animation = 'none'; void u.offsetWidth; u.style.animation = '';
  }

  function fillTexts(i) {
    var d = S(i);
    game.textContent = d.game;
    story.textContent = d.copy;
    ci.innerHTML = icons[SCENES[i].ic];
    ce.textContent = d.event;
    cm.textContent = d.message;
    cg.setAttribute('aria-label', T().see + ': ' + d.panel);
    ri.innerHTML = icons[SCENES[i].ic];
    rg.textContent = d.studio + ' / ' + d.game + ' · ' + d.panel;
    rf.textContent = d.field;
    rv.textContent = d.value;
  }

  var swapTimer;
  function show(i, byUser) {
    if (byUser) { st.playing = false; }
    if (i === st.i && !byUser) return;
    var prev = st.i;
    st.i = i;
    load(i); load((i + 1) % n);
    [backs, fronts].forEach(function (list) {
      list[prev].classList.remove('on');
      list[i].classList.add('on');
    });
    tabs.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      t.tabIndex = k === i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[i].id);
    scrollTab(i);
    restartFill();
    syncRun();
    layout();
    callout.classList.remove('show'); pin.classList.remove('show');
    panel.classList.add('sw'); rec.classList.add('sw');
    clearTimeout(swapTimer);
    swapTimer = setTimeout(function () {
      fillTexts(i);
      panel.classList.remove('sw'); rec.classList.remove('sw');
      layout();
      callout.classList.add('show'); pin.classList.add('show');
    }, reduce.matches ? 0 : 280);
  }

  function scrollTab(i) {
    var t = tabs[i];
    var target = t.offsetLeft - (tablist.clientWidth - t.offsetWidth) / 2;
    tablist.scrollTo({ left: Math.max(0, target), behavior: reduce.matches ? 'auto' : 'smooth' });
  }

  var measurer = document.createElement('span');
  measurer.setAttribute('aria-hidden', 'true');
  measurer.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0';
  hx.appendChild(measurer);

  function fitTitle(W, H) {
    var lines = st.mobile ? T().titleM : T().title;
    var cs = getComputedStyle(title);
    measurer.style.fontFamily = cs.fontFamily;
    measurer.style.fontWeight = cs.fontWeight;
    measurer.style.letterSpacing = hx.dataset.font === 'o' ? '-0.055em' : '0';
    measurer.style.fontSize = '100px';
    var widest = 0;
    lines.forEach(function (l) { measurer.textContent = l; widest = Math.max(widest, measurer.getBoundingClientRect().width); });
    var pad = parseFloat(cs.paddingLeft) || 20;
    var target = st.mobile ? (W - pad * 2) : W * 0.42;
    var lh = hx.dataset.font === 'o' ? 1.02 : 0.9;
    var maxH = st.mobile ? 999 : H * 0.42;
    var fs = Math.min(st.mobile ? 84 : 136, target / (widest / 100), maxH / (lines.length * lh));
    hx.style.setProperty('--hx-fs', Math.floor(fs) + 'px');
    var html = lines.map(function (l) { return '<span>' + l + '</span>'; }).join(' ');
    if (title.innerHTML !== html) title.innerHTML = html;
  }

  function rel(el) {
    var a = el.getBoundingClientRect(), b = hx.getBoundingClientRect();
    return { l: a.left - b.left, t: a.top - b.top, r: a.right - b.left, b: a.bottom - b.top };
  }
  function hits(a, b) { return a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t; }

  function layout() {
    var W = hx.clientWidth;
    st.mobile = W < 761;
    var H = hx.clientHeight;
    fitTitle(W, H);
    H = hx.clientHeight;
    var a = SCENES[st.i].a, s, tx, ty;
    if (!st.mobile) {
      s = Math.max(W / 1440, H / 810);
      tx = (W - 1440 * s) / 2;
      ty = (H - 810 * s) / 2;
    } else {
      var cb = rel(copy).b;
      hx.style.setProperty('--fade', Math.round(cb) + 'px');
      s = Math.max((H - cb + 70) / 810, W / 1440);
      ty = H - 810 * s;
      tx = Math.min(0, Math.max(W - 1440 * s, W / 2 - a[0] * s));
    }
    st.s = s; st.tx = tx; st.ty = ty;
    hx.style.setProperty('--s', s.toFixed(4));
    hx.style.setProperty('--tx', tx.toFixed(1) + 'px');
    hx.style.setProperty('--ty', ty.toFixed(1) + 'px');
    placeCallout(W, H);
    motes.resize(W, H);
  }

  function placeCallout(W, H) {
    var a = SCENES[st.i].a;
    var ax = st.tx + a[0] * st.s, ay = st.ty + a[1] * st.s;
    var cw = callout.offsetWidth, ch = callout.offsetHeight;
    var barTop = rel(hx.querySelector('.hx-bar')).t;
    var navB = rel(hx.querySelector('.hx-nav')).b;
    var blocks = [].slice.call(title.children).map(rel).concat([rel(copy)]).map(function (x) { return { l: x.l - 24, t: x.t - 16, r: x.r + 24, b: x.b + 16 }; });
    var clampBox = function (l, t) {
      l = Math.max(16, Math.min(W - cw - 16, l));
      t = Math.max(navB + 12, Math.min(barTop - ch - 12, t));
      return { l: l, t: t, r: l + cw, b: t + ch };
    };
    var box, side;
    if (!st.mobile) {
      var cands = [
        ['left', ax - cw - 64, ay - ch / 2 - 44],
        ['left', ax - cw - 64, ay + 40],
        ['right', ax + 64, ay - ch / 2 - 44],
        ['left', ax - cw - 64, barTop - ch - 24]
      ];
      for (var k = 0; k < cands.length; k++) {
        var b = clampBox(cands[k][1], cands[k][2]);
        if (!blocks.some(function (x) { return hits(b, x); }) && !(ax > b.l - 8 && ax < b.r + 8 && ay > b.t - 8 && ay < b.b + 8)) { box = b; side = cands[k][0]; break; }
      }
      if (!box) { box = clampBox(cands[0][1], cands[0][2]); side = 'left'; }
    } else {
      var cb = rel(copy).b;
      var above = ay - ch - 40;
      side = above >= cb + 10 ? 'top' : 'bottom';
      box = clampBox(ax - cw / 2, side === 'top' ? above : barTop - ch - 14);
    }
    callout.style.transform = 'translate(' + Math.round(box.l) + 'px,' + Math.round(box.t) + 'px)';
    var x1, y1;
    if (side === 'left') { x1 = box.r; y1 = box.t + ch / 2; }
    else if (side === 'right') { x1 = box.l; y1 = box.t + ch / 2; }
    else if (side === 'top') { x1 = Math.max(box.l + 18, Math.min(box.r - 18, ax)); y1 = box.b; }
    else { x1 = Math.max(box.l + 18, Math.min(box.r - 18, ax)); y1 = box.t; }
    pl.setAttribute('x1', x1); pl.setAttribute('y1', y1); pl.setAttribute('x2', ax); pl.setAttribute('y2', ay);
    [pr, pd].forEach(function (c) { c.setAttribute('cx', ax); c.setAttribute('cy', ay); });
  }


  /* toz zerreleri */
  var motes = (function () {
    var cv = $('hx-motes'), ctx = cv.getContext('2d'), raf = 0, on = false, pts = [], w = 0, h = 0, dpr = 1;
    var css = getComputedStyle(document.documentElement);
    var cols = [css.getPropertyValue('--on-night').trim(), css.getPropertyValue('--amber').trim()];
    function seed() {
      pts = [];
      for (var k = 0; k < 34; k++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.4, v: .08 + Math.random() * .22, a: .15 + Math.random() * .4, c: cols[k % 5 === 0 ? 1 : 0], ph: Math.random() * 6.28 });
    }
    function frame(t) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach(function (p) {
        p.y -= p.v; p.x += Math.sin(t / 2400 + p.ph) * .12;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x * dpr, p.y * dpr, p.r * dpr, 0, 6.283); ctx.fill();
      });
      raf = on ? requestAnimationFrame(frame) : 0;
    }
    return {
      resize: function (W, H) { dpr = Math.min(2, window.devicePixelRatio || 1); w = W; h = H; cv.width = W * dpr; cv.height = H * dpr; if (!pts.length) seed(); },
      toggle: function (v) { if (v === on) return; on = v; if (on && !raf) raf = requestAnimationFrame(frame); if (!on) ctx.clearRect(0, 0, cv.width, cv.height); }
    };
  })();

  /* olaylar */
  tablist.addEventListener('animationend', function (e) {
    if (e.animationName !== 'hx-fill' || runState() !== 'on') return;
    show((st.i + 1) % n, false);
  });
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k, true); }); });
  tablist.addEventListener('keydown', function (e) {
    var k = { ArrowRight: st.i + 1, ArrowLeft: st.i - 1, Home: 0, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    k = (k + n) % n;
    show(k, true);
    tabs[k].focus();
  });
  pauseBtn.addEventListener('click', function () {
    st.playing = !st.playing;
    if (st.playing) restartFill();
    syncRun();
  });
  hx.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { st.hover = true; syncRun(); } });
  hx.addEventListener('pointerleave', function () { st.hover = false; syncRun(); hx.style.setProperty('--mx', 0); hx.style.setProperty('--my', 0); });
  hx.addEventListener('focusin', function (e) {
    if (e.target !== pauseBtn && e.target.matches(':focus-visible') && st.playing) { st.playing = false; syncRun(); }
  });
  var pmRaf = 0;
  hx.addEventListener('pointermove', function (e) {
    if (!fine.matches || reduce.matches || pmRaf) return;
    pmRaf = requestAnimationFrame(function () {
      pmRaf = 0;
      var b = hx.getBoundingClientRect();
      hx.style.setProperty('--mx', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
      hx.style.setProperty('--my', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
    });
  });
  document.addEventListener('visibilitychange', function () { st.hidden = document.hidden; syncRun(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { st.inView = es[0].isIntersecting; syncRun(); }, { threshold: .15 }).observe(hx);
  }
  reduce.addEventListener && reduce.addEventListener('change', function () { if (reduce.matches) st.playing = false; syncRun(); });

  cg.addEventListener('click', function () {
    st.playing = false; syncRun();
    rec.scrollIntoView({ block: 'center', behavior: reduce.matches ? 'auto' : 'smooth' });
    rec.focus({ preventScroll: true });
    rec.classList.add('flash');
    setTimeout(function () { rec.classList.remove('flash'); }, 1600);
  });


  function closeMenu(focusBtn) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); if (focusBtn) menuBtn.focus(); }
  menuBtn.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { st.playing = false; syncRun(); var f = menu.querySelector('a'); if (f) f.focus(); }
  });
  menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(true); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
  menuBtn.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) closeMenu(true); });
  menu.addEventListener('focusout', function (e) { if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== menuBtn) closeMenu(false); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(false); });


  if ('ResizeObserver' in window) new ResizeObserver(function () { layout(); }).observe(hx);
  else window.addEventListener('resize', layout);

  fillTexts(0);
  load(1);
  syncRun();
  layout();
  callout.classList.add('show'); pin.classList.add('show');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  requestAnimationFrame(function () { requestAnimationFrame(function () { hx.classList.remove('boot'); setTimeout(function () { hx.classList.add('pan'); }, 900); }); });
})();

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* yapışkan çubuk: hero geçilince görünür, gizliyken odak almaz (visibility) */
  var I = JSON.parse(document.getElementById('op-i18n').textContent);
  var sticky = $('#sticky'), hero = $('#hx');
  if ('IntersectionObserver' in window && sticky && hero) {
    new IntersectionObserver(function (es) { sticky.classList.toggle('show', !es[0].isIntersecting); }, { rootMargin: '-60px 0px 0px 0px' }).observe(hero);
  }

  /* üst çubuk menüsü (mobil) */
  var smBtn = $('#site-menu-btn'), sm = $('#site-menu');
  if (smBtn && sm) {
    var smClose = function (focus) { sm.hidden = true; smBtn.setAttribute('aria-expanded', 'false'); if (focus) smBtn.focus(); };
    smBtn.addEventListener('click', function () {
      var open = sm.hidden;
      sm.hidden = !open; smBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var f = sm.querySelector('a'); if (f) f.focus(); }
    });
    sm.addEventListener('keydown', function (e) { if (e.key === 'Escape') smClose(true); });
    smBtn.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sm.hidden) smClose(true); });
    sm.addEventListener('focusout', function (e) { if (e.relatedTarget && !sm.contains(e.relatedTarget) && e.relatedTarget !== smBtn) smClose(false); });
    sm.addEventListener('click', function (e) { if (e.target.closest('a')) smClose(false); });
    document.addEventListener('click', function (e) { if (!sm.hidden && !sm.contains(e.target) && !smBtn.contains(e.target)) smClose(false); });
  }

  /* aktif bölüm işaretleri */
  function spy(linkSel, attr) {
    var links = $$(linkSel);
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if (!('IntersectionObserver' in window) || !targets.length) return;
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute(attr, 'true'); else a.removeAttribute(attr);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(function (t) { obs.observe(t); });
  }
  spy('.mod-nav a', 'aria-current');
  spy('.sticky ul a', 'aria-current');

  /* ödül izini yeniden oynat */
  var replay = $('#replay'), trace = $('#trace'), row = $('#row-new'), bal = $('#bal'), status = $('#trace-status');
  var timers = [];
  if (replay) replay.addEventListener('click', function () {
    timers.forEach(clearTimeout); timers = [];
    var steps = $$('li', trace);
    var gap = reduce.matches ? 0 : 650;
    trace.classList.add('playing');
    steps.forEach(function (li) { li.classList.remove('lit'); });
    row.classList.remove('flash'); bal.textContent = bal.dataset.from;
    steps.forEach(function (li, k) {
      timers.push(setTimeout(function () {
        li.classList.add('lit');
        if (k === 2) { void row.offsetWidth; row.classList.add('flash'); }
        if (k === 3) bal.textContent = bal.dataset.to;
      }, gap * (k + 1)));
    });
    timers.push(setTimeout(function () {
      trace.classList.remove('playing');
      steps.forEach(function (li) { li.classList.remove('lit'); });
      status.textContent = status.dataset.done;
    }, gap * 5 + 400));
  });

  /* sekme grupları: ok tuşları, Home, End */
  function tabs(list, onSelect) {
    var ts = $$('[role="tab"]', list);
    function pick(i, focus) {
      ts.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      if (focus) ts[i].focus();
      onSelect(ts[i], i);
    }
    ts.forEach(function (t, k) { t.addEventListener('click', function () { pick(k, false); }); });
    list.addEventListener('keydown', function (e) {
      var i = ts.indexOf(document.activeElement);
      if (i < 0) return;
      var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ts.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      pick((n + ts.length) % ts.length, true);
    });
  }
  var s2 = $('#how-it-works .mini-tabs');
  if (s2) tabs(s2, function (t) {
    var panel = $('#s2-panel');
    panel.setAttribute('aria-labelledby', t.id);
    $$('pre', panel).forEach(function (p) { p.hidden = p.dataset.sdk !== (t.id === 's2-ts' ? 'ts' : 'unity'); });
  });
  var dt = $('.dev-tabs');
  if (dt) {
    var DEV = { unity: 'dt-unity', typescript: 'dt-ts', mcp: 'dt-mcp' };
    tabs(dt, function (t) {
      $$('.dev-panel').forEach(function (p) { p.hidden = p.id !== t.getAttribute('aria-controls'); });
      var name = Object.keys(DEV).filter(function (k) { return DEV[k] === t.id; })[0];
      if (name && history.replaceState) history.replaceState(null, '', '#' + name);
    });
    var devHash = function () {
      var t = document.getElementById(DEV[location.hash.slice(1)] || '');
      if (!t) return;
      t.click();
      dt.scrollIntoView({ block: 'center' });
    };
    window.addEventListener('hashchange', devHash);
    if (DEV[location.hash.slice(1)]) devHash();
  }

  /* TypeScript: istemci / sunucu */
  $$('#dp-ts .sw2 button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#dp-ts .sw2 button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('#dp-ts .code-body').forEach(function (cb) { cb.hidden = cb.dataset.side !== b.dataset.side; });
    });
  });

  /* kodu kopyala */
  $$('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var win = btn.closest('.code-win');
      var body = $$('.code-body', win).filter(function (b) { return !b.hidden; })[0];
      var pre = $('pre', body);
      var done = function () { btn.textContent = I.copied; setTimeout(function () { btn.textContent = I.copy; }, 1600); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(pre);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        btn.textContent = I.selected;
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pre.textContent).then(done, fallback);
      else fallback();
    });
  });
  /* footer yazısı: görünüme girince harfler kalkar, tek ışık süzmesi; fareyle ışık imleci izler */
  var wm = $('#wordmark');
  if (wm && !reduce.matches) {
    wm.classList.add('wm-ready');
    if ('IntersectionObserver' in window) {
      var wio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { wm.classList.add('in'); wio.disconnect(); } }, { threshold: .25 });
      wio.observe(wm);
    } else wm.classList.add('in');
    if (window.matchMedia('(hover: hover)').matches) {
      wm.addEventListener('pointermove', function (e) {
        var r = wm.getBoundingClientRect();
        wm.classList.add('live');
        wm.style.setProperty('--wx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        wm.style.setProperty('--wy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
      wm.addEventListener('pointerleave', function () { wm.style.setProperty('--wx', '120%'); });
    }
  }
})();

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var smooth = function () { return reduce.matches ? 'auto' : 'smooth'; };

  /* üç adım: yatay kart dizisi */
  var rail = $('#rail');
  if (rail) {
    var cards = $$('.scard', rail), prev = $('#rc-prev'), next = $('#rc-next'), count = $('#rc-count'), fill = $('#rc-fill'), ctl = $('.rail-ctl');
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var step = function () { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : rail.clientWidth; };
    var raf = 0;
    var sync = function () {
      raf = 0;
      var max = rail.scrollWidth - rail.clientWidth;
      ctl.classList.toggle('static', max < 4);
      var i = Math.min(cards.length - 1, Math.round(rail.scrollLeft / step()));
      if (max > 4 && rail.scrollLeft >= max - 4) i = cards.length - 1;
      count.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(cards.length);
      var atStart = rail.scrollLeft <= 4, atEnd = rail.scrollLeft >= max - 4;
      /* düğme devre dışı kalmadan önce odak diğerine geçer; klavye kullanıcısı odağı kaybetmez */
      if (atStart && document.activeElement === prev) next.focus();
      if (atEnd && document.activeElement === next) prev.focus();
      prev.disabled = atStart;
      next.disabled = atEnd;
      fill.style.setProperty('--p', max > 4 ? Math.max(1 / cards.length, rail.scrollLeft / max) : 1);
    };
    rail.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: smooth() }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: smooth() }); });
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(rail);
    sync();
  }

  /* sistem envanteri */
  var list = $('#fd-list');
  if (!list) return;
  var D = JSON.parse($('#fd-data').textContent), I = JSON.parse($('#op-i18n').textContent);
  var q = $('#fd-q'), cats = $$('.fd-cats button'), empty = $('#fd-empty'), status = $('#fd-status');
  var slots = $$('.slot', list), groups = $$('.fd-grp', list);
  var card = { icon: $('#fd-c-icon'), grp: $('#fd-c-grp'), name: $('#fd-name'), desc: $('#fd-c-desc'), path: $('#fd-c-path'), gdesc: $('#fd-c-gdesc'), sibs: $('#fd-c-sibs'), at: $('#fd-c-at'), el: $('#fd-card') };
  var cat = '';
  var norm = function (s) {
    return s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ç/g, 'c').replace(/ö/g, 'o').replace(/ü/g, 'u');
  };
  slots.forEach(function (s) { s.dataset.n = norm(s.dataset.k); });

  function show(id) {
    var s = D.sys[id]; if (!s) return;
    var g = D.groups[s.g];
    card.icon.setAttribute('href', '#' + s.ic);
    card.grp.textContent = g.name;
    card.name.textContent = s.name;
    card.desc.textContent = s.desc || g.desc;
    card.path.textContent = g.name + ' › ' + s.name;
    card.gdesc.textContent = g.desc;
    card.sibs.innerHTML = '';
    Object.keys(D.sys).filter(function (k) { return D.sys[k].g === s.g && k !== id; }).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = D.sys[k].name; b.dataset.sys = k;
      card.sibs.appendChild(b);
    });
    if (s.at) { card.at.hidden = false; card.at.href = s.at; card.at.firstChild.nodeValue = I.seeAt + ' ' + s.atName + ' '; }
    else card.at.hidden = true;
  }
  function pick(id, focus) {
    var input = list.querySelector('input[value="' + id + '"]');
    if (!input) return;
    var slot = input.closest('.slot');
    if (slot.hidden) { resetFilters(); }
    input.checked = true;
    show(id);
    if (focus) input.focus({ preventScroll: true });
  }
  function resetFilters(announce) {
    q.value = ''; cat = '';
    cats.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === '' ? 'true' : 'false'); });
    filter(true);
    if (announce) status.textContent = I.cleared;
  }
  function filter(quiet) {
    var term = norm(q.value.trim());
    var shown = 0;
    slots.forEach(function (s) {
      var ok = (!cat || s.dataset.g === cat) && (!term || s.dataset.n.indexOf(term) !== -1);
      s.hidden = !ok; if (ok) shown++;
    });
    groups.forEach(function (g) { g.hidden = !$$('.slot', g).some(function (s) { return !s.hidden; }); });
    empty.hidden = shown > 0;
    if (!quiet) status.textContent = shown ? (shown === 1 ? I.shownOne : I.shown.replace('{n}', shown)) : I.none;
    var cur = list.querySelector('input:checked');
    if (shown && (!cur || cur.closest('.slot').hidden)) {
      var first = slots.filter(function (s) { return !s.hidden; })[0].querySelector('input');
      first.checked = true; show(first.value);
    }
  }

  var setHash = function (id) { if (history.replaceState) history.replaceState(null, '', '#' + id); };
  list.addEventListener('change', function (e) {
    if (e.target.name !== 'fd-sys') return;
    show(e.target.value); setHash(e.target.value);
  });
  /* adres: /platform/#cloud-save bir sistemi, /platform/#economy bir başlığı açar */
  function fromHash() {
    var h, hit = false;
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (err) { return; }
    if (D.sys[h]) { pick(h, false); hit = true; }
    else if (D.groups[h]) {
      q.value = ''; cat = h;
      cats.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === h ? 'true' : 'false'); });
      filter(true); hit = true;
    }
    /* tek sütunlu düzende seçilen sistemin kartı ekranın altında kalır: görünür alana getir */
    if (hit && window.innerWidth <= 979) card.el.scrollIntoView({ block: 'start', behavior: 'auto' });
  }
  window.addEventListener('hashchange', fromHash);
  /* "/" aramaya odaklanır, Esc aramayı temizler */
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); q.select(); }
  });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (q.value || cat)) { e.preventDefault(); resetFilters(true); } });
  list.addEventListener('click', function (e) {
    if (!e.target.closest('.slot') || window.innerWidth > 979) return;
    var r = card.el.getBoundingClientRect();
    if (r.bottom < 70) card.el.scrollIntoView({ block: 'start', behavior: smooth() });
  });
  q.addEventListener('input', function () {
    /* arama her zaman dizinin tamamında yapılır: yazmaya başlayınca başlık süzgeci kalkar */
    if (q.value.trim() && cat) { cat = ''; cats.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === '' ? 'true' : 'false'); }); }
    filter(false);
  });
  cats.forEach(function (b) {
    b.addEventListener('click', function () {
      cat = b.dataset.g;
      cats.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      filter(false);
    });
  });
  $('#fd-clear').addEventListener('click', function () { resetFilters(true); q.focus(); });
  card.sibs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-sys]');
    if (b) pick(b.dataset.sys, true);
  });

  /* sayfadaki rehber bağlantıları ilgili sistemi açar */
  $$('a[data-sys]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      pick(a.dataset.sys, false); setHash(a.dataset.sys);
      $('#directory').scrollIntoView({ behavior: smooth(), block: 'start' });
      var input = list.querySelector('input[value="' + a.dataset.sys + '"]');
      setTimeout(function () { input.focus({ preventScroll: true }); }, reduce.matches ? 0 : 500);
    });
  });

  show(list.querySelector('input:checked').value);
  fromHash();
})();
