/* ═══════════════════════════════════════════════════════════
   theme.js — sea / kali effects for the axeltan site
   • sea pages: water, light rays, rising bubbles, depth gauge,
     Axel falls into the water and keeps sinking as you scroll
   • every page: typed terminal prompt + scroll-reveal animations
   Add AFTER the main <script>:  <script src="theme.js"></script>
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__themeLoaded) return;
  window.__themeLoaded = true;

  /* ───────── settings (edit these) ───────── */
  var PAGE_THEME = { home: 'sea', about: 'sea', friends: 'sea', fursona: 'kali', gallery: 'kali', fans: 'kali' };
  var PAGE_CMD = {                       // [folder shown in prompt, command that gets typed]
    about: ['~/about', 'cat about.txt'],
    fursona: ['~/fursona', 'whoami'],
    friends: ['~/friends', 'ls -la friends/'],
    gallery: ['~/gallery', 'ls -la gallery/'],
    fans: ['~/fans-art', './walk_alley.sh']
  };
  var AXEL_IMG = 'axel-drown.png';
  /* ───────────────────────────────────────── */

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.matchMedia('(max-width: 760px)').matches;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var rand = function (a, b) { return a + Math.random() * (b - a); };

  /* ───────── build the layers ───────── */
  function el(tag, id, html) { var e = document.createElement(tag); if (id) e.id = id; if (html) e.innerHTML = html; return e; }
  var first = document.body.firstChild;
  var kaliBg = el('div', 'kaliBg');
  var sea = el('div', 'sea', '<div class="rays"></div><div class="rays b"></div><div class="murk"></div>');
  var cv = el('canvas', 'bubbles'); cv.setAttribute('aria-hidden', 'true');
  var water = el('div', 'waterline'); water.setAttribute('aria-hidden', 'true');
  var depth = el('div', 'depth', '<span>DEPTH</span><div class="rail"><i class="dot"></i></div><span class="val">0000 m</span>');
  var axel = el('div', 'axelFall', '<img src="' + AXEL_IMG + '" alt="" draggable="false">');
  [kaliBg, sea, cv, water, depth, axel].forEach(function (n) { document.body.insertBefore(n, first); });
  var depthVal = $('.val', depth);
  var axelImg = $('img', axel);

  /* ───────── page themes ───────── */
  $$('.page').forEach(function (p) {
    var id = p.id.replace('page-', '');
    if (!p.getAttribute('data-theme')) p.setAttribute('data-theme', PAGE_THEME[id] || 'kali');
  });
  function themeOf(id) { var p = document.getElementById('page-' + id); return p ? p.getAttribute('data-theme') : 'kali'; }
  function isSea() { return document.body.classList.contains('is-sea'); }

  /* ───────── typed terminal prompt ───────── */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function typePrompt(id) {
    var cfg = PAGE_CMD[id], page = document.getElementById('page-' + id);
    if (!cfg || !page) return;
    var line = page.querySelector(':scope > .prompt-line');
    if (!line) { line = document.createElement('div'); line.className = 'prompt-line'; page.insertBefore(line, page.firstChild); }
    line._t = (line._t || 0) + 1;
    var mine = line._t, i = 0;
    var head = '┌──(<span class="g">axel㉿kali</span>)-[<span class="u">' + cfg[0] + '</span>]\n└─$ ';
    (function step() {
      if (line._t !== mine) return;
      line.innerHTML = head + '<span class="c">' + esc(cfg[1].slice(0, i)) + '</span><span class="caret"></span>';
      if (i++ < cfg[1].length) setTimeout(step, reduce ? 0 : 42 + Math.random() * 55);
    })();
  }

  /* ───────── scroll reveal ───────── */
  var RV = [
    ['.about-hero, .fursona-hero, .gallery-title, .home-avatar, .home-name, .home-chinese, .status-pill, .home-desc', 'up'],
    ['.section-label, .folder-tabs, .fans-hint', 'side'],
    ['.about-txt-box, .yap-box, .stats-grid, .fursona-stats-grid, .ld-box, .name-card, .game-card, .friend-card, .social-card-wrap, .trait-chip', 'cargo'],
    ['.gallery-img, .artist-card', 'up']
  ];
  var io = new IntersectionObserver(function (entries) {
    var k = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var n = e.target; io.unobserve(n);
      n.style.setProperty('--d', (Math.min(k++, 9) * 0.09).toFixed(2) + 's');
      n.classList.add('in');
      setTimeout(function () { n.classList.add('rv-done'); }, 1800);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  function armReveal(id) {
    var page = document.getElementById('page-' + id);
    if (!page) return;
    var sea = themeOf(id) === 'sea';
    RV.forEach(function (rule) {
      $$(rule[0], page).forEach(function (n) {
        io.unobserve(n);
        n.classList.remove('in', 'rv-done');
        n.setAttribute('data-rv', rule[1] === 'cargo' ? (sea ? 'sink' : 'up') : rule[1]);
        n.style.removeProperty('--d');
        io.observe(n);
      });
    });
  }

  /* ───────── scroll-linked sea ───────── */
  var P = 0, lastY = window.scrollY, vel = 0, ticking = false;
  var C1 = [[11, 100, 140], [2, 28, 42]], C2 = [[5, 52, 76], [1, 14, 24]], C3 = [[1, 12, 22], [0, 3, 7]];
  function mix(c, t) { return 'rgb(' + c[0].map(function (v, i) { return Math.round(lerp(v, c[1][i], t)); }).join(',') + ')'; }
  function pair(c, t) { return [c[0], c[1]]; }

  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = Math.max(1, document.documentElement.scrollHeight - vh);
    P = clamp(y / max, 0, 1);
    vel = vel * 0.8 + (y - lastY) * 0.2; lastY = y;
    root.style.setProperty('--p', P.toFixed(4));
    if (!isSea()) return;
    sea.style.setProperty('--s1', mix(C1, P)); sea.style.setProperty('--s2', mix(C2, P)); sea.style.setProperty('--s3', mix(C3, P));
    var m = Math.round(y / 7 + P * 40);
    depthVal.textContent = ('0000' + m).slice(-4) + ' m';
    // Axel sinks as you scroll, spins slowly, leans with scroll speed
    var ay = vh * (0.13 + 0.5 * P);
    var rot = 8 + P * 160 + clamp(vel, -40, 40) * 0.6;
    axel.style.transform = 'translate3d(0,' + ay.toFixed(1) + 'px,0) rotate(' + rot.toFixed(1) + 'deg)';
    axel.style.opacity = (1 - P * 0.28).toFixed(2);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ───────── bubbles + marine snow (canvas) ───────── */
  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1;
  var bubbles = [], snow = [], pops = [];
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mkBubble(b, fresh) {
    b.x = Math.random() * W; b.y = fresh ? H + rand(10, 220) : Math.random() * H;
    b.r = 1.5 + Math.pow(Math.random(), 2.2) * 13; b.v = 0.25 + b.r * 0.045 + Math.random() * 0.35;
    b.ph = Math.random() * 6.28; b.w = 0.4 + Math.random() * 1.1; return b;
  }
  function spawnBurst(x, y, n) {
    for (var i = 0; i < n; i++) bubbles.push({ x: x + rand(-14, 14), y: y + rand(-10, 10), r: rand(2, 8), v: rand(0.7, 2), ph: rand(0, 6), w: rand(.6, 1.6), temp: 1 });
  }
  function initBubbles() {
    var nb = isMobile ? 24 : 52, ns = isMobile ? 30 : 70;
    for (var i = 0; i < nb; i++) bubbles.push(mkBubble({}, false));
    for (i = 0; i < ns; i++) snow.push({ x: Math.random() * W, y: Math.random() * H, r: rand(.6, 1.8), v: rand(.1, .4), a: rand(.15, .5) });
  }
  var last = performance.now(), trail = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    var f = Math.min((now - last) / 16.67, 3); last = now;
    if (!isSea()) { if (ctx._dirty) { ctx.clearRect(0, 0, W, H); ctx._dirty = false; } return; }
    ctx._dirty = true;
    ctx.clearRect(0, 0, W, H);
    var push = clamp(vel, -50, 50);
    var i, b, t = now * 0.001;
    for (i = 0; i < snow.length; i++) {
      b = snow[i]; b.y += (b.v - push * 0.12) * f; b.x += Math.sin(t + i) * 0.1 * f;
      if (b.y > H + 4) { b.y = -4; b.x = Math.random() * W; } else if (b.y < -4) b.y = H + 4;
      ctx.fillStyle = 'rgba(200,235,255,' + b.a + ')'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
    }
    for (i = bubbles.length - 1; i >= 0; i--) {
      b = bubbles[i];
      b.y -= (b.v + Math.max(0, push) * 0.35 * (b.r / 9 + .35) - Math.min(0, push) * 0.1) * f;
      b.x += Math.sin(t * b.w + b.ph) * 0.45 * f;
      if (b.y < -b.r * 2) { if (b.temp) { bubbles.splice(i, 1); continue; } mkBubble(b, true); }
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283);
      ctx.fillStyle = 'rgba(170,225,255,.07)'; ctx.fill();
      ctx.strokeStyle = 'rgba(205,242,255,.5)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(b.x - b.r * .35, b.y - b.r * .35, Math.max(b.r * .2, .6), 0, 6.283);
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    }
    // Axel breathes out bubbles
    trail += f;
    if (trail > 22 && !reduce) {
      trail = 0; var r = axel.getBoundingClientRect();
      if (r.width) spawnBurst(r.left + r.width * 0.68, r.top + r.height * 0.62, 1);
    }
  }

  window.addEventListener('pointerdown', function (e) { if (isSea() && !e.target.closest('a,button')) spawnBurst(e.clientX, e.clientY, 9); }, { passive: true });
  window.addEventListener('resize', function () { isMobile = window.matchMedia('(max-width: 760px)').matches; size(); onScroll(); });

  /* ───────── Axel drops into the water ───────── */
  function dropAxel() {
    axel.classList.remove('drop', 'sway'); void axel.offsetWidth;
    if (reduce) { axel.classList.add('sway'); return; }
    axel.classList.add('drop');
    var r = axel.getBoundingClientRect();
    setTimeout(function () {                                  // splash at the surface
      if (window.scrollY > 120) return;
      var s = document.createElement('div'); s.className = 'splash';
      s.style.left = (r.left + r.width / 2 - 60) + 'px'; s.style.top = '88px';
      document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1000);
      spawnBurst(r.left + r.width / 2, 100, 10);
    }, 700);
  }
  axelImg.addEventListener('animationend', function (e) {
    if (e.animationName === 'axelDrop') {
      axel.classList.remove('drop'); axel.classList.add('sway');
      var r = axel.getBoundingClientRect(); spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 14);
    }
  });

  /* ───────── enter a page ───────── */
  function enterPage(id) {
    var sea = themeOf(id) === 'sea';
    document.body.classList.toggle('is-sea', sea);
    document.body.setAttribute('data-page', id);
    var tab = $('.nav-links button.active'), strip = $('.nav-links');   // keep the active tab visible on phones
    if (tab && strip) strip.scrollTo({ left: tab.offsetLeft - strip.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' });
    lastY = window.scrollY; vel = 0;
    armReveal(id);
    typePrompt(id);
    if (sea) dropAxel();
    update();
    if (typeof window.onPageEnter === 'function') window.onPageEnter(id);
  }
  var origGoTo = window.goTo;
  window.goTo = function (page) {
    var out = origGoTo.apply(this, arguments);
    enterPage(page);
    return out;
  };

  size(); initBubbles();
  requestAnimationFrame(frame);
  var act = $('.page.active');
  enterPage(act ? act.id.replace('page-', '') : 'home');
})();
