/* ═══════════════════════════════════════════════════════════
   fans.js — "Fans Art" alley gallery
   Scroll = you walk down the alley. Click a painting for the
   artist's name, description and a link to their page.
   Add AFTER theme.js:  <script src="fans.js"></script>
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ════════════ EDIT YOUR FAN ART HERE ════════════
     img      : put the picture in the  fansart/  folder and write its path
                (if the file is missing, a placeholder is drawn instead)
     artist   : artist name (shown on the plaque, popup and artist list)
     platform : label for the link button, e.g. Instagram / Twitter / FurAffinity
     link     : the artist's own page
     desc     : description shown in the popup
     Paintings are hung left, right, left, right… down the alley.
     Add or remove lines freely — the alley grows or shrinks to fit.      */
  var ART = [
    { title: 'The scenery of Aurora Borealis', artist: 'Edwolf', platform: 'Linktree', link: 'https://linktr.ee/Edwolfdao', img: 'fansart/art1.jpg',
      desc: 'cold winter day in Norway where Aurora is beautiful and Axel loves it' },
    { title: 'AxelOwO', artist: 'Alfredoesart', platform: 'Instagram', link: 'https://www.instagram.com/alfredoesart/?hl=en', img: 'fansart/art2.jpg',
      desc: 'OwO' },
    { title: 'AxelFanart', artist: 'Alfredoesart', platform: 'Instagram', link: 'https://www.instagram.com/alfredoesart/?hl=en', img: 'fansart/art3.jpg',
      desc: 'None' },
    { title: 'Kouhai Axel', artist: 'iyuix06', platform: 'Twitter / X', link: 'https://x.com/iYuix06', img: 'fansart/art4.jpg',
      desc: 'Axel fox drawn doing the kitsune sign / gesture' },
    { title: 'Fursuit Portrait', artist: 'Sample Artist 4', platform: 'TikTok', link: 'https://www.tiktok.com/@presidentjackies', img: 'fansart/art5.jpg',
      desc: 'Sample description. A portrait drawn from a fursuit photo, with the colours pushed a little brighter.' },
    { title: 'Fursuit Portrait', artist: 'Sample Artist 2', platform: 'TikTok', link: 'https://www.tiktok.com/@presidentjackies', img: 'fansart/art6.jpg',
      desc: 'If you draw me, your image will be displayed here!' },
    { title: 'Fursuit Portrait', artist: 'Sample Artist 5', platform: 'TikTok', link: 'https://www.tiktok.com/@presidentjackies', img: 'fansart/art7.jpg',
      desc: 'If you draw me, your image will be displayed here!' },
    { title: 'Fursuit Portrait', artist: 'Sample Artist 3', platform: 'TikTok', link: 'https://www.tiktok.com/@presidentjackies', img: 'fansart/art8.jpg',
      desc: 'If you draw me, your image will be displayed here!' }
  ];
  var ALLEY_W = 700, ALLEY_H = 620, ROW_GAP = 950, FIRST_Z = 1000;
  /* ═══════════════════════════════════════════════ */

  var page = document.getElementById('page-fans');
  if (!page) { page = document.createElement('div'); page.className = 'page'; page.id = 'page-fans'; page.setAttribute('data-theme', 'kali'); document.body.appendChild(page); }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* placeholder artwork (original abstract fox) */
  function placeholder(i) {
    var h = (210 + i * 37) % 360;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="hsl(' + h + ',75%,48%)"/><stop offset="1" stop-color="hsl(' + (h + 55) + ',70%,14%)"/></linearGradient></defs>' +
      '<rect width="300" height="380" fill="url(#g)"/><circle cx="228" cy="84" r="44" fill="rgba(255,255,255,.13)"/>' +
      '<g transform="translate(150 218)"><polygon points="-74,-18 -66,-98 -22,-52" fill="hsl(' + (h + 12) + ',80%,58%)"/><polygon points="74,-18 66,-98 22,-52" fill="hsl(' + (h + 12) + ',80%,58%)"/>' +
      '<path d="M-80 -24 L0 -62 L80 -24 L52 58 L0 88 L-52 58Z" fill="hsl(' + (h + 12) + ',80%,62%)"/><path d="M-52 58 L0 20 L52 58 L0 88Z" fill="#f4fbff"/>' +
      '<circle cx="-30" cy="-6" r="7" fill="#08121c"/><circle cx="30" cy="-6" r="7" fill="#08121c"/><ellipse cx="0" cy="38" rx="9" ry="6" fill="#08121c"/></g>' +
      '<text x="150" y="352" text-anchor="middle" font-family="monospace" font-size="13" fill="rgba(255,255,255,.7)" letter-spacing="3">YOUR ART HERE</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  function imgTag(i, cls) {
    var a = ART[i];
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(a.img || placeholder(i)) + '" alt="' + esc(a.title + ' by ' + a.artist) + '" draggable="false" onerror="this.onerror=null;this.src=\'' + placeholder(i).replace(/'/g, '%27') + '\'">';
  }

  /* ───────── build the page ───────── */
  var rows = Math.ceil(ART.length / 2);
  var L = FIRST_Z + (rows - 1) * ROW_GAP + 1200;          // alley length
  var Z0 = 800, T = L + Z0, zc = (Z0 - L) / 2;             // surfaces span z = +800 … -L
  var CAM_MAX = L - 680;

  var neon = function (cls, top) { return '<i class="al-neon ' + cls + '" style="left:0;width:100%;top:' + top + 'px"></i>'; };
  var html = '<div class="fans-scroll" id="fansScroll"><div class="fans-stage" id="fansStage"><div class="fans-scene"><div class="fans-rig" id="fansRig"><div class="alley" id="alley">' +
    '<div class="al-wall" style="left:' + (-T / 2) + 'px;top:' + (-ALLEY_H / 2) + 'px;width:' + T + 'px;height:' + ALLEY_H + 'px;transform:translate3d(' + (-ALLEY_W / 2) + 'px,0,' + zc + 'px) rotateY(90deg)">' + neon('c', 46) + neon('p', ALLEY_H - 54) + '</div>' +
    '<div class="al-wall r" style="left:' + (-T / 2) + 'px;top:' + (-ALLEY_H / 2) + 'px;width:' + T + 'px;height:' + ALLEY_H + 'px;transform:translate3d(' + (ALLEY_W / 2) + 'px,0,' + zc + 'px) rotateY(-90deg)">' + neon('p', 46) + neon('c', ALLEY_H - 54) + '</div>' +
    '<div class="al-floor" style="left:' + (-ALLEY_W / 2) + 'px;top:' + (-T / 2) + 'px;width:' + ALLEY_W + 'px;height:' + T + 'px;transform:translate3d(0,' + (ALLEY_H / 2) + 'px,' + zc + 'px) rotateX(90deg)"></div>' +
    '<div class="al-ceil" style="left:' + (-ALLEY_W / 2) + 'px;top:' + (-T / 2) + 'px;width:' + ALLEY_W + 'px;height:' + T + 'px;transform:translate3d(0,' + (-ALLEY_H / 2) + 'px,' + zc + 'px) rotateX(-90deg)"></div>' +
    '<div class="al-end" style="left:' + (-ALLEY_W / 2) + 'px;top:' + (-ALLEY_H / 2) + 'px;width:' + ALLEY_W + 'px;height:' + ALLEY_H + 'px;transform:translate3d(0,0,' + (-L) + 'px)">' +
    '<div class="sign">FANS ART</div><div class="sub">— END OF THE ALLEY —</div><div class="credit">Every piece here belongs to its artist. Click a painting to find them and say thanks.</div></div>';
  ART.forEach(function (a, i) {
    var side = i % 2 === 0 ? -1 : 1, z = -(FIRST_Z + Math.floor(i / 2) * ROW_GAP);
    var tf = 'translate3d(' + (side * (ALLEY_W / 2 - 10)) + 'px,-10px,' + z + 'px) rotateY(' + (side < 0 ? 90 : -90) + 'deg)';
    html += '<div class="painting" data-i="' + i + '" data-z="' + z + '" style="transform:' + tf + '" role="button" tabindex="0" aria-label="' + esc(a.title + ' by ' + a.artist) + '">' +
      '<div class="glow"></div><div class="lamp"></div><div class="frame">' + imgTag(i) + '<span class="tapme">click ↗</span></div>' +
      '<div class="plaque"><b>' + esc(a.title) + '</b>by <i>' + esc(a.artist) + '</i></div></div>';
  });
  html += '</div></div></div><div class="fans-fog"></div>' +
    '<div class="fans-hud"><span class="arrow">▼</span><span class="hint">scroll to walk · click a painting</span><span class="bar"><i></i></span><span id="fansMeters">0 m</span></div>' +
    '</div></div>';

  // list at the end: one card per painting (same count as the wall), friends-list style
  html += '<div class="fans-artists"><div class="section-label">artworks.db</div><div class="friends-grid">';
  ART.forEach(function (a, i) {
    html += '<div class="friend-card"><div class="friend-photo">' + imgTag(i) + '</div>' +
      '<div class="friend-info"><div class="friend-name">' + esc(a.title) + '</div><div class="friend-fursona">by ' + esc(a.artist) + '</div>' +
      '<div class="friend-about">' + esc(a.desc || '') + '</div>' +
      '<a class="friend-website" href="' + esc(a.link) + '" target="_blank" rel="noopener">' + esc(a.platform) + ' ↗</a>' +
      '<button class="artist-btn" data-open="' + i + '">view artwork</button></div></div>';
  });
  html += '</div></div>';
  page.insertAdjacentHTML('beforeend', html);

  // popup
  var modal = document.createElement('div');
  modal.className = 'fans-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = '<div class="fm-card"><button class="fm-x" aria-label="Close">✕ esc</button><div class="fm-art"></div><div class="fm-info">' +
    '<div class="fm-tag"></div><h2 class="fm-title"></h2><div class="fm-by">by <b></b></div><p class="fm-desc"></p>' +
    '<div class="fm-links"><a class="fm-visit" target="_blank" rel="noopener"></a><span class="fm-plat"></span></div>' +
    '<div class="fm-nav"><button data-step="-1">← prev</button><span class="fm-count"></span><button data-step="1">next →</button></div></div></div>';
  document.body.appendChild(modal);

  var paintings = [].slice.call(page.querySelectorAll('.painting'));
  paintings.forEach(function (p) { p._frame = p.querySelector('.frame'); });
  var cur = 0;
  function show(i) {
    cur = (i + ART.length) % ART.length; var a = ART[cur];
    modal.querySelector('.fm-art').innerHTML = imgTag(cur);
    modal.querySelector('.fm-tag').textContent = 'cat artwork_' + ('0' + (cur + 1)).slice(-2) + '.meta';
    modal.querySelector('.fm-title').textContent = a.title;
    modal.querySelector('.fm-by b').textContent = a.artist;
    modal.querySelector('.fm-desc').textContent = a.desc || '';
    var v = modal.querySelector('.fm-visit'); v.href = a.link || '#'; v.textContent = 'Visit ' + a.artist + ' ↗';
    modal.querySelector('.fm-plat').textContent = a.platform || '';
    modal.querySelector('.fm-count').textContent = ('0' + (cur + 1)).slice(-2) + ' / ' + ('0' + ART.length).slice(-2);
  }
  function open(i) { show(i); modal.classList.add('open'); document.body.style.overflow = 'hidden'; modal.querySelector('.fm-x').focus(); }
  function close() { modal.classList.remove('open'); document.body.style.overflow = ''; }
  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('.fm-x')) return close();
    var s = e.target.closest('[data-step]'); if (s) show(cur + parseInt(s.getAttribute('data-step'), 10));
  });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
  }, true);
  // Picking is done by us (projected frame rectangles), because browsers' own hit-testing is unreliable
  // for objects that sit flush against walls in a 3D scene.
  function pick(x, y) {
    var best = null, bw = 0;
    for (var i = 0; i < paintings.length; i++) {
      var p = paintings[i];
      if (p.style.pointerEvents === 'none') continue;
      var r = p._frame.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && r.width > bw) { best = p; bw = r.width; }
    }
    return best;
  }
  var hot = null;
  function setHot(p) {
    if (p === hot) return;
    if (hot) hot.classList.remove('hot');
    hot = p; if (hot) hot.classList.add('hot');
    stage.style.cursor = hot ? 'pointer' : '';
  }
  page.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (b) return open(parseInt(b.getAttribute('data-open'), 10));
    if (!e.target.closest('.fans-stage')) return;
    var p = e.target.closest('.painting') || pick(e.clientX, e.clientY);
    if (p) open(parseInt(p.getAttribute('data-i'), 10));
  });
  page.addEventListener('keydown', function (e) {
    var p = e.target.closest && e.target.closest('.painting');
    if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(parseInt(p.getAttribute('data-i'), 10)); }
  });

  /* ───────── camera ───────── */
  var scroll = document.getElementById('fansScroll'), stage = document.getElementById('fansStage');
  var alley = document.getElementById('alley'), rig = document.getElementById('fansRig');
  var meters = document.getElementById('fansMeters'), hud = page.querySelector('.fans-hud');
  var cam = 0, camT = 0, rx = 0, ry = 0, tx = 0, ty = 0, running = false;

  function layout() { scroll.style.height = (window.innerHeight + CAM_MAX * 0.6) + 'px'; }
  stage.addEventListener('pointermove', function (e) {
    var r = stage.getBoundingClientRect();
    ty = ((e.clientX - r.left) / r.width - 0.5) * 9; tx = (0.5 - (e.clientY - r.top) / r.height) * 4;
    setHot(pick(e.clientX, e.clientY));
  }, { passive: true });
  stage.addEventListener('pointerleave', function () { setHot(null); });

  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    var r = scroll.getBoundingClientRect();
    var total = Math.max(1, r.height - window.innerHeight);
    var p = clamp(-r.top / total, 0, 1);
    camT = p * CAM_MAX;
    cam += (camT - cam) * (reduce ? 1 : 0.12);
    rx += (tx - rx) * 0.06; ry += (ty - ry) * 0.06;
    alley.style.transform = 'translateZ(' + cam.toFixed(1) + 'px)';
    rig.style.setProperty('--rx', rx.toFixed(2) + 'deg'); rig.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    for (var i = 0; i < paintings.length; i++) {
      var el = paintings[i], dz = parseFloat(el.getAttribute('data-z')) + cam;
      var near = clamp(1 - (dz - 260) / 380, 0, 1), far = clamp(1 - (-dz - 2100) / 1300, 0, 1), o = Math.min(near, far);
      el.style.opacity = o.toFixed(2); el.style.pointerEvents = o < 0.35 ? 'none' : 'auto';
    }
    hud.style.setProperty('--fp', p.toFixed(3));
    hud.style.opacity = p > 0.985 ? 0 : 1;
    page.classList.toggle('past', r.bottom < window.innerHeight + 4);
    meters.textContent = Math.round(cam / 22) + ' m';
  }

  var prev = window.onPageEnter;
  window.onPageEnter = function (id) {
    if (typeof prev === 'function') prev(id);
    if (id === 'fans') { layout(); cam = 0; if (!running) { running = true; requestAnimationFrame(tick); } }
    else { running = false; if (modal.classList.contains('open')) close(); }
  };
  window.addEventListener('resize', layout);
  layout();
})();
