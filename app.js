/* app.js — builds the page from data.js and runs the scroll animations. You normally don't need to edit this. */
(function () {
  'use strict';
  var S = window.SITE, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* placeholder picture when a file is missing */
  var hues = [215, 250, 190, 280, 230, 200];
  window.PH = function (i) {
    var h = hues[i % hues.length];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + h + ',70%,38%)"/><stop offset="1" stop-color="hsl(' + (h + 30) + ',60%,16%)"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/>' +
      '<text x="200" y="158" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="17" fill="rgba(255,255,255,.75)">your picture here</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  };
  function img(src, i, alt) { return '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" onerror="this.onerror=null;this.src=PH(' + (i | 0) + ')">'; }

  /* ───── fill the text ───── */
  $('#introTitle').innerHTML = S.welcome.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('');
  var A = S.about;
  $('#hiSmall').textContent = A.hi; $('#hiName').textContent = A.name; $('#hiCn').textContent = A.chinese;
  $('#socialBtn').textContent = A.socialButton; $('#aboutText').textContent = A.text;
  var pb = $('#projectBtn'); pb.textContent = A.projectButton + ' ↗'; pb.href = A.projectLink;
  var pimg = $('#portraitImg'); pimg.src = A.photo;
  (function () { var t = S.portfolioTitle, k = t.toLowerCase().indexOf('o'); $('#wipeTitle').innerHTML = k < 0 ? esc(t) : esc(t.slice(0, k)) + '<i class="zo">' + esc(t.charAt(k)) + '</i>' + esc(t.slice(k + 1)); })();
  $('#contactTitle').textContent = S.contactTitle; $('#footer').textContent = S.footer;
  $('#contactPhoto').src = S.contactPhoto;

  /* ───── lists (games / experience) ───── */
  function fillList(box, items) {
    box.innerHTML = items.map(function (it, i) {
      return '<div class="tl"><span class="n">' + (i + 1) + '</span><span class="ic"><b>' + esc(it.title.charAt(0)) + '</b>' + (it.icon ? '<img src="' + esc(it.icon) + '" alt="" onerror="iconTry(this)">' : '') + '</span><div class="tx"><b>' + esc(it.title) + '</b><small>' + esc(it.sub) + '</small></div>' +
        '<div class="meta">' + (it.year ? esc(it.year) + '<br>' : '') + (it.tag ? '<i>' + esc(it.tag) + '</i>' : '') + '</div></div>';
    }).join('');
    function focus() {
      var b = box.getBoundingClientRect(), mid = b.top + b.height / 2;
      $$('.tl', box).forEach(function (el) {
        var r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid) / (b.height / 2);
        el.style.opacity = (1 - clamp(d, 0, 1) * .72).toFixed(2); el.style.filter = d > .55 ? 'blur(' + ((d - .55) * 3).toFixed(1) + 'px)' : 'none';
      });
    }
    box.addEventListener('scroll', focus, { passive: true }); window.addEventListener('resize', focus); setTimeout(focus, 50); setTimeout(focus, 900);
  }
  $('#gamesTitle').textContent = S.gamesTitle; $('#expTitle').textContent = S.experienceTitle;
  fillList($('#gamesBox'), S.games); fillList($('#expBox'), S.experience);

  /* ───── folders: click to open, click a picture to go to Portfolio ───── */
  $('#folders').innerHTML = S.folders.map(function (f) {
    var items = (S.items[f.key] || []).slice(0, 6);
    return '<div class="folder rv" data-k="' + esc(f.key) + '" role="button" tabindex="0" aria-expanded="false"><span class="fo"><span class="fo-back"></span><span class="fo-pics">' +
      items.map(function (it, i) { return '<span class="fc" style="--k:' + i + '" data-i="' + i + '">' + img(it.img, i, it.title || '') + '</span>'; }).join('') + '</span><span class="fo-front"></span>' +
      '<span class="fo-meta"><span><b>' + (S.items[f.key] || []).length + '</b><small>' + esc(f.title) + '</small></span><u>↑</u></span></span></div>';
  }).join('');
  function toggleFolder(f) {
    var willOpen = !f.classList.contains('open');
    $$('.folder', $('#folders')).forEach(function (o) { o.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); });
    if (willOpen) { f.classList.add('open'); f.setAttribute('aria-expanded', 'true'); }
  }
  $('#folders').addEventListener('click', function (e) {
    var f = e.target.closest('.folder'); if (!f) return;
    var c = e.target.closest('.fc');
    if (c && f.classList.contains('open')) { selectTab(f.dataset.k); goto('portfolio', true); return; }
    toggleFolder(f);
  });
  $('#folders').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('folder')) { e.preventDefault(); toggleFolder(e.target); } });

  /* ───── portfolio tabs + carousel ───── */
  var tabsEl = $('#tabs'), track = $('#track'), curTab = S.tabs[0].key;
  tabsEl.innerHTML = '<span class="bar"></span>' + S.tabs.map(function (t) { return '<button data-k="' + esc(t.key) + '">' + esc(t.label) + '</button>'; }).join('');
  function moveBar() { var b = $('button.on', tabsEl), bar = $('.bar', tabsEl); if (!b) return; bar.style.width = b.offsetWidth + 'px'; bar.style.transform = 'translateX(' + b.offsetLeft + 'px)'; }
  var data = {};
  function selectTab(k) {
    curTab = k; $$('button', tabsEl).forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); }); moveBar();
    var items = S.items[k] || []; data = items;
    track.innerHTML = items.map(function (it, i) {
      return '<article class="card-i" style="--i:' + i + '"><div class="im" data-i="' + i + '">' + img(it.img, i, it.title) + '</div><div class="bd"><h4>' + esc(it.title) + '</h4>' +
        (it.artist ? '<div class="by">by ' + esc(it.artist) + '</div>' : '') + '<p>' + esc(it.desc || '') + '</p>' +
        (it.link ? '<a class="go" href="' + esc(it.link) + '" target="_blank" rel="noopener">' + esc(it.platform || 'Visit') + ' ↗</a>' : '<button class="go" data-i="' + i + '">View ↗</button>') + '</div></article>';
    }).join('');
    track.scrollLeft = 0;
  }
  tabsEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) selectTab(b.dataset.k); });
  $('#next').onclick = function () { track.scrollBy({ left: 322, behavior: 'smooth' }); };
  $('#prev').onclick = function () { track.scrollBy({ left: -322, behavior: 'smooth' }); };
  window.addEventListener('resize', moveBar);
  selectTab(curTab); setTimeout(moveBar, 300); window.addEventListener('load', moveBar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveBar);

  /* viewer */
  var lb = $('#lb');
  function openLb(i) {
    var it = data[i]; if (!it) return;
    var im = $('#lbImg'); im.onerror = function () { im.onerror = null; im.src = PH(i); }; im.src = it.img; im.alt = it.title;
    $('#lbT').textContent = it.title; $('#lbD').textContent = (it.artist ? 'by ' + it.artist + ' — ' : '') + (it.desc || '');
    var a = $('#lbA'); if (it.link) { a.href = it.link; a.textContent = (it.platform || 'Visit') + ' ↗'; } else { a.removeAttribute('href'); a.textContent = ''; }
    lb.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  track.addEventListener('click', function (e) { var t = e.target.closest('[data-i]'); if (t) openLb(+t.dataset.i); });
  $('#lbX').onclick = closeLb; lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  $('#info3').innerHTML = (S.infoBoxes || []).map(function (b) {
    return '<div class="card rv ib"><h3><span class="ico">' + esc(b.icon) + '</span> ' + esc(b.title) + '</h3><ul>' + b.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
  }).join('');
  /* ───── contact: find me ───── */
  $('#findList').innerHTML = S.contact.map(function (c) {
    return '<a class="find" href="' + esc(c.link) + '" target="_blank" rel="noopener"><span class="ci" style="--c:' + esc(c.color) + '">' + (window.ICONS[c.icon] || '') + '</span><span><b>' + esc(c.name) + '</b><small>' + esc(c.handle) + '</small></span><span class="ext">↗</span></a>';
  }).join('');

  /* ───── comments ───── */
  (function () {
    var URL = (S.firebaseUrl || '').replace(/\/+$/, ''), list = $('#cList'), form = $('#cForm'), msg = $('#cMsg'), note = $('#cNote'), count = $('#cCount'), last = 0;
    var LS = 'axel-comments-demo', colors = ['#2f6bff', '#7c3aed', '#0891b2', '#db2777', '#ea580c', '#059669'];
    function demoGet() { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } }
    function demoSet(a) { try { localStorage.setItem(LS, JSON.stringify(a)); } catch (e) {} }
    if (!URL) { note.hidden = false; note.textContent = 'Demo mode: comments are not connected to the internet yet, so only you can see them. Follow README.txt to switch it on for everyone.'; }
    function fmt(t) { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
    function render(rows) {
      count.textContent = '(' + rows.length + ')';
      if (!rows.length) { list.innerHTML = '<div class="empty">No comments yet. Be the first!</div>'; return; }
      list.innerHTML = rows.slice().reverse().map(function (r, i) {
        var n = String(r.name || '?').slice(0, 30);
        return '<div class="c"><span class="av" style="background:' + colors[(n.charCodeAt(0) || 0) % colors.length] + '">' + esc(n.charAt(0).toUpperCase()) + '</span><div class="tx"><b>' + esc(n) + '</b><p>' + esc(String(r.text || '').slice(0, 300)) + '</p></div><time>' + fmt(r.t) + '</time></div>';
      }).join('');
    }
    function load() {
      if (!URL) return render(demoGet());
      fetch(URL + '/comments.json?orderBy=%22%24key%22&limitToLast=100').then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (o) { var rows = o ? Object.keys(o).sort().map(function (k) { return o[k]; }).filter(function (x) { return x && x.text; }) : []; render(rows); })
        .catch(function () { if (!list.children.length) list.innerHTML = '<div class="empty">Couldn’t load comments right now.</div>'; });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); msg.className = 'c-msg';
      var name = $('#cName').value.trim().slice(0, 30), text = $('#cText').value.trim().slice(0, 300);
      if (!name || !text) { msg.textContent = 'Please write your name and a comment.'; msg.className = 'c-msg err'; return; }
      if (Date.now() - last < 15000) { msg.textContent = 'Please wait a few seconds before sending another one.'; msg.className = 'c-msg err'; return; }
      var row = { name: name, text: text, t: Date.now() }, btn = $('#cSend'); btn.disabled = true;
      function done() { last = Date.now(); $('#cText').value = ''; msg.textContent = 'Thank you! Your comment was added.'; msg.className = 'c-msg ok'; btn.disabled = false; load(); }
      if (!URL) { var a = demoGet(); a.push(row); demoSet(a); return done(); }
      fetch(URL + '/comments.json', { method: 'POST', body: JSON.stringify(row) }).then(function (r) { if (!r.ok) throw 0; done(); })
        .catch(function () { msg.textContent = 'Sorry, it could not be sent. Please try again.'; msg.className = 'c-msg err'; btn.disabled = false; });
    });
    load(); if (URL) setInterval(function () { if (!document.hidden) load(); }, 25000);
  })();

  /* ───── portrait: a small circle follows the mouse and shows the second picture ───── */
  (function () {
    var wrap = $('#portrait'), top = $('#portraitImg2'); top.src = A.photoHover;
    var tx = 0, ty = 0, cx = 0, cy = 0, tr = 0, cr = 0, raf = 0, on = false;
    function loop() {
      cx += (tx - cx) * .22; cy += (ty - cy) * .22; cr += (tr - cr) * .16;
      top.style.setProperty('--x', cx.toFixed(1) + 'px'); top.style.setProperty('--y', cy.toFixed(1) + 'px'); top.style.setProperty('--rr', cr.toFixed(1) + 'px');
      if (Math.abs(tx - cx) + Math.abs(ty - cy) + Math.abs(tr - cr) > .4) raf = requestAnimationFrame(loop); else raf = 0;
    }
    function go() { if (!raf) raf = requestAnimationFrame(loop); }
    function move(e) {
      var r = wrap.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; tr = Math.max(48, r.width * .15);
      if (!on) { cx = tx; cy = ty; on = true; } go();
    }
    wrap.addEventListener('pointermove', move); wrap.addEventListener('pointerdown', move);
    wrap.addEventListener('pointerleave', function () { tr = 0; on = false; go(); });
    wrap.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') { tr = 0; on = false; go(); } });
  })();

  /* ───── moments: build the flying photos ───── */
  var zgEl = $('#zg'), zgStage = $('#zgStage'), zgItems = [];
  $('#momentsTitle').textContent = S.momentsTitle;
  var pos = [[-27, -17, -7], [24, 14, 6], [-21, 20, 4], [29, -15, -5], [-34, 3, 8], [11, -25, 5], [-9, 24, -6], [34, 7, -4], [-2, -11, 3]];
  S.moments.slice(0, 9).forEach(function (src, i) {
    var el = document.createElement('div'); el.className = 'zp'; el.innerHTML = img(src, i + 2, ''); zgStage.appendChild(el);
    zgItems.push({ el: el, x: pos[i][0], y: pos[i][1], r: pos[i][2] });
  });

  /* ───── navigation ───── */
  var nav = $('#nav'), mascot = $('#mascot'), links = $$('.pill a'), cur = '';
  function goto(id, instant) { var el = document.getElementById(id === 'portfolio' ? 'wipe' : id); if (!el) return; var y = el.getBoundingClientRect().top + window.scrollY; if (id === 'portfolio') y = $('#portfolio').getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  links.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); goto(a.dataset.s); }); });
  $('#socialBtn').onclick = function () { goto('contact'); };
  function place(on) {
    var a = $('a[data-s="' + on + '"]'); if (!a) return;
    mascot.style.setProperty('--x', (a.parentNode.offsetLeft + a.offsetWidth / 2) + 'px');
    mascot.classList.remove('hop'); void mascot.offsetWidth; mascot.classList.add('hop'); mascot.classList.add('ready');
  }
  function setActive(id) { if (id === cur) return; cur = id; links.forEach(function (a) { a.classList.toggle('on', a.dataset.s === id); }); place(id); }
  window.addEventListener('resize', function () { var c = cur; cur = ''; setActive(c || 'home'); });

  /* ───── scroll-driven animation ───── */
  var intro = $('#home'), stage = $('#introStage'), introTitle = $('#introTitle'), fade = $('#introFade'), hint = $('#scrollHint'), wipe = $('#wipe'), wipeIn = $('#wipeIn'), wt = $('#wipeTitle'), ticking = false;
  var lyBg = $('#lyBg'), lyP = $('#lyPerson'), lyL = $('#lyL'), lyR = $('#lyR'), layers = [lyBg, lyP, lyL, lyR], RATIO = 1838 / 856, sw = 0;
  function sizeScene() {
    var vw = window.innerWidth, vh = stage.offsetHeight || window.innerHeight, w = Math.max(vw, vh * RATIO), h = w / RATIO;
    sw = w; layers.forEach(function (l) { l.style.width = w + 'px'; l.style.height = h + 'px'; l.style.left = ((vw - w) / 2) + 'px'; l.style.top = ((vh - h) / 2) + 'px'; });
  }
  sizeScene(); window.addEventListener('resize', function () { sizeScene(); update(); });
  window.iconTry = function (im) {
    var ex = ['.jpg', '.png', '.jpeg', '.webp'], base = im.getAttribute('src').replace(/\.[a-z]+$/i, ''), n = +(im.dataset.t || 0);
    if (n < ex.length) { im.dataset.t = n + 1; im.setAttribute('src', base + ex[n]); } else im.remove();
  };
  var qs = null, zoomEnd = 30, zoomDX = 0, zoomDY = 0;
  function measureO() {
    var o = wt.querySelector('.zo'); if (!o) return; wt.style.transform = 'none';
    var wr = wt.getBoundingClientRect(), or = o.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    var ox = or.left + or.width / 2, oy = or.top + or.height * .56;
    wt.style.transformOrigin = (ox - wr.left).toFixed(1) + 'px ' + (oy - wr.top).toFixed(1) + 'px';
    var ir = wipeIn.getBoundingClientRect(); zoomDX = ir.left + vw / 2 - ox; zoomDY = ir.top + vh / 2 - oy; zoomEnd = 1.25 * Math.max(vw / (or.width * .42), vh / (or.height * .4));
  }
  window.addEventListener('resize', function () { measureO(); update(); }); window.addEventListener('load', function () { measureO(); update(); }); setTimeout(function () { measureO(); update(); }, 200);
  function update() {
    ticking = false; var more = false; var vh = window.innerHeight, y = window.scrollY;
    var p = clamp(y / (intro.offsetHeight - vh), 0, 1);
    var open = smooth(0.02, 0.46, p), zoom = 1 + smooth(0, 0.72, p) * 0.62, out = 1 - smooth(0.8, 0.97, p);
    var tx = open * sw * 0.5, z = 'scale(' + zoom.toFixed(3) + ')';
    lyBg.style.transform = z; lyP.style.transform = z;
    lyL.style.transform = 'translate3d(' + (-tx).toFixed(1) + 'px,0,0) ' + z; lyR.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0) ' + z;
    var t = smooth(0.1, 0.4, p);
    introTitle.style.opacity = (t * out).toFixed(3);
    introTitle.style.transform = 'translateY(calc(-50% + ' + ((1 - t) * 6).toFixed(1) + 'vh)) scale(' + (0.9 + p * 0.3).toFixed(3) + ')';
    fade.style.opacity = smooth(0.8, 1, p).toFixed(3); hint.style.opacity = (1 - smooth(0, .05, p)).toFixed(2);
    /* moments: photos from far to near */
    if (zgItems.length) {
      var zr = zgEl.getBoundingClientRect(), q0 = clamp(-zr.top / (zgEl.offsetHeight - vh), 0, 1); if (qs === null) qs = q0; qs += (q0 - qs) * .1; if (Math.abs(q0 - qs) > .0004) more = true; else qs = q0; var q = qs, N = zgItems.length, g = .3, cam = q * ((N - 1) * g + 1), W = window.innerWidth, H = vh, k = Math.min(W, H * 1.4) / 100;
      zgItems.forEach(function (it, i) {
        var tt = cam - i * g;
        if (tt <= 0 || tt >= 1) { it.el.style.opacity = 0; return; }
        var s = .09 * Math.pow(30, tt), op = smooth(0, .14, tt) * (1 - smooth(.8, .98, tt));
        var px = it.x * k * s * 1.25, py = it.y * k * s * 1.25;
        it.el.style.opacity = op.toFixed(3); it.el.style.zIndex = Math.round(tt * 100);
        it.el.style.filter = tt < .3 ? 'blur(' + ((1 - tt / .3) * 5).toFixed(1) + 'px)' : 'none';
        it.el.style.transform = 'translate(-50%,-50%) translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ') rotate(' + (it.r * (1 - tt * .6)).toFixed(1) + 'deg)';
      });
    }
    /* dark → light wipe */
    var wr = wipe.getBoundingClientRect(), wp = clamp(-wr.top / (wipe.offsetHeight - vh), 0, 1);
    var we = smooth(0, .32, wp);
    wipeIn.style.setProperty('--r', (4 + Math.pow(we, 1.6) * 146).toFixed(1) + '%');
    wt.style.setProperty('--o', smooth(.14, .34, wp).toFixed(2));
    var u = smooth(.42, .95, wp), zs = Math.pow(zoomEnd, u), mv = smooth(.42, .8, wp);
    wt.style.transform = 'translate3d(' + (zoomDX * mv).toFixed(1) + 'px,' + (zoomDY * mv).toFixed(1) + 'px,0) scale(' + zs.toFixed(3) + ')';
    /* which section + light or dark menu */
    var mid = y + vh * .5, wTop = wipe.offsetTop, pTop = $('#portfolio').offsetTop, cTop = $('#contact').offsetTop, aTop = $('#about').offsetTop, id = 'home';
    var lightY = wTop + (wipe.offsetHeight - vh) * .2;
    if (mid >= aTop - vh * .3 && y < lightY) id = 'about';
    if (y >= lightY) id = 'portfolio';
    if (mid >= cTop - vh * .1) id = 'contact';
    if (y + vh >= document.documentElement.scrollHeight - 4) id = 'contact';
    setActive(id);
    document.body.classList.toggle('light', y >= lightY);
    if (more && !ticking) { ticking = true; requestAnimationFrame(update); }
    document.querySelector('meta[name=theme-color]').content = document.body.classList.contains('light') ? '#f3f5fb' : '#050b1c';
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update); update(); window.addEventListener('load', update);

  /* ───── fade-in when scrolled into view ───── */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el, i) { el.style.setProperty('--d', ((i % 4) * 90) + 'ms'); io.observe(el); });
      } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }
  setTimeout(function () { setActive('home'); }, 60);
})();
