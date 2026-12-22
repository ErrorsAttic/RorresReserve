var MEDIA = {"file290swi":"media/file290swi.mp3","file27fmsd":"media/file27fmsd.wav"};
var MUSIC = ["file290swi"];
function siteRuntime() {
function fx(name) {
    var target = document.querySelector('.site');
    function layer(css) { var d = document.createElement('div'); d.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;' + css; document.body.appendChild(d); return d; }
    if (name === 'shake') target.animate([0, -14, 12, -10, 8, -4, 0].map(function (x) { return { translate: x + 'px ' + -x / 2 + 'px' }; }), 500);
    if (name === 'glitch') target.animate([0, 1, 2, 3, 4, 5].map(function (i) { return { filter: 'hue-rotate(' + (i % 5) * 90 + 'deg) contrast(' + (1 + i % 2) + ')', translate: (i % 5 ? (i % 2 ? 9 : -9) : 0) + 'px 0' }; }), { duration: 450, easing: 'steps(6)' });
    if (name === 'flash') { var f = layer('inset:0;background:#fff'); f.animate([{ opacity: 1 }, { opacity: 0 }], 500).onfinish = function () { f.remove(); }; }
    if (name === 'confetti') for (var i = 0; i < 120; i++) (function (c) {
      c.animate([{ translate: '0 0', rotate: '0deg' }, { translate: (Math.random() - .5) * 300 + 'px 110vh', rotate: Math.random() * 900 + 'deg' }], { duration: 1500 + Math.random() * 1800, easing: 'ease-in' }).onfinish = function () { c.remove(); };
    })(layer('top:-20px;width:9px;height:15px;left:' + Math.random() * 100 + 'vw;background:hsl(' + Math.random() * 360 + ',95%,60%)'));
  }
function clock(t) { return Math.floor(t / 60) + ':' + ('0' + Math.floor(t % 60)).slice(-2); }
function playFx(scope, on) {
    if (!on) return;
    scope.querySelectorAll('[data-count]').forEach(function (n) {
      clearInterval(n.timer); var end = Date.now() + n.getAttribute('data-count') * 1000;
      n.timer = setInterval(function () { var left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); n.textContent = clock(left); if (!left) clearInterval(n.timer); }, 200);
    });
    scope.querySelectorAll('.an-type .tx').forEach(function (n) {
      clearInterval(n.timer);
      var w = document.createTreeWalker(n, 4), list = [], i = 0, x;
      while ((x = w.nextNode())) { if (x.full === undefined) x.full = x.data; x.data = ''; list.push(x); }
      n.timer = setInterval(function () { var t = list[i]; if (!t) return clearInterval(n.timer); t.data = t.full.slice(0, t.data.length + 1); if (t.data === t.full) i++; }, 55);
    });
  }
function cursorFx(kind) {
    var old = document.getElementById('fxcur'); if (old) old.remove();
    document.onpointermove = null;
    if (!kind) return;
    var c = document.createElement('div'); c.id = 'fxcur';
    c.style.cssText = 'position:fixed;left:-99px;top:-99px;z-index:9999;pointer-events:none;font-size:34px;translate:-50% -10%;';
    if (kind === 'ring') c.style.cssText += 'width:46px;height:46px;border-radius:50%;background:rgba(255,230,0,.4);border:2px solid #ffe600;translate:-50% -50%;';
    else c.textContent = kind;
    document.body.appendChild(c);
    document.onpointermove = function (e) { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; };
  }
function onKey(k, fn) { document.addEventListener("keydown", function (e) { if (!e.repeat && e.key.toLowerCase() === k) fn(); }); }
cursorFx("");
window.addEventListener("hashchange", function () { setTimeout(function () { playFx(document, true); }, 0); });
setTimeout(function () { playFx(document, true); }, 0);
function EVENTS() {
  onPress("el31n3jq", function () { playSound("file27fmsd", 0); });
  onPress("el10vbdf", function () { playSound("file27fmsd", 0); });
  onPress("el13hytd", function () { playSound("file27fmsd", 0); });
  onPress("el326rli", function () { playSound("file27fmsd", 0); });
  onPress("el336qct", function () { playSound("file27fmsd", 0); });
  onPress("el13hytd", function () { playSound("file27fmsd", 0); });
  onPress("el320cyk", function () { playSound("file27fmsd", 0); });
  onPress("el282b16", function () { playSound("file27fmsd", 0); });
  onPress("el29qkdk", function () { playSound("file27fmsd", 0); });
  onPress("el31n3jq", function () { location.hash = "pg29vzld"; });
  onPress("el326rli", function () { location.hash = "pg33l6o8"; });
  onPress("el336qct", function () { location.hash = "pg37vrnc"; });
  onPress("el320cyk", function () { location.hash = "pg18o2w"; });
  onPress("el282b16", function () { location.hash = "pg18o2w"; });
  onPress("el29qkdk", function () { location.hash = "pg18o2w"; });
}
function start() {
  startMusic();
  after(1, function () { startMusic(); });
}
    var music = null, mediaTimer = 0, o = document.getElementById('overlay');
    function play(a) {
      var p = a.play(); if (!p) return;
      p.catch(function () {
        // Autoplay was blocked: start on the visitor's first interaction.
        var events = ['click', 'touchend', 'keydown'];
        function off() { events.forEach(function (n) { document.removeEventListener(n, retry, true); }); }
        function retry(e) { if (!e.target.hasAttribute('data-mp')) a.play().catch(function () {}); }
        events.forEach(function (n) { document.addEventListener(n, retry, true); });
        a.addEventListener('playing', off, { once: true });
      });
    }
    function startMusic() { if (!MUSIC.length) return; if (!music) { var i = 0; music = new Audio(MEDIA[MUSIC[0]]); music.loop = MUSIC.length === 1; music.onended = function () { i = (i + 1) % MUSIC.length; this.src = MEDIA[MUSIC[i]]; play(this); }; } music.volume = vol; play(music); }
    function stopMusic() { if (music) { music.pause(); music = null; } }
    function hideMedia() { clearTimeout(mediaTimer); var v = o.querySelector('video'); if (v) v.pause(); o.textContent = ''; o.hidden = true; }
    function showMedia(id, gif, stop) {
      hideMedia();
      var m = document.createElement(gif ? 'img' : 'video'), x = document.createElement('button');
      m.src = MEDIA[id];
      if (gif) m.alt = ''; else { m.controls = true; m.playsInline = true; m.onended = hideMedia; }
      x.textContent = 'Close'; x.onclick = hideMedia;
      o.appendChild(m); o.appendChild(x); o.hidden = false;
      if (!gif) m.play().catch(function () { m.muted = true; m.play().catch(function () {}); });
      if (stop > 0) mediaTimer = setTimeout(hideMedia, stop * 1000);
    }
    function playSound(id, stop) { var a = new Audio(MEDIA[id]); play(a); if (stop > 0) setTimeout(function () { a.pause(); }, stop * 1000); }
    function node(id) { return document.querySelector('[data-id="' + id + '"]'); }
    function halt(n) { var v = n.querySelector('video'); if (v) v.pause(); else n.classList.add('waiting'); }
    function stopPlayers() { document.querySelectorAll('.t-media').forEach(halt); }
    function playPlayer(id, stop) {
      var n = node(id); if (!n) return; n.classList.remove('waiting');
      var v = n.querySelector('video');
      if (v) v.play().catch(function () { v.muted = true; v.play().catch(function () {}); });
      if (stop > 0) setTimeout(function () { halt(n); }, stop * 1000);
    }
    document.addEventListener('click', function (e) { if (e.target.hasAttribute('data-mp')) { if (music && !music.paused) music.pause(); else startMusic(); } });
    var vol = 1;
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-top]')) return scrollTo({ top: 0, behavior: 'smooth' });
      var n = e.target.closest('[data-href]'); if (n && !e.target.closest('a, input')) window.open(n.getAttribute('data-href'), '_blank', 'noopener');
    });
    document.addEventListener('input', function (e) { if (e.target.hasAttribute('data-mv')) { vol = +e.target.value; if (music) music.volume = vol; } });
    function after(secs, fn) { setTimeout(fn, secs * 1000); }
    function onPress(el, fn) { var b = document.querySelector('[data-id="' + el + '"]'); if (b) b.addEventListener('click', fn); }
    function route() {
      var id = location.hash.slice(1), all = document.querySelectorAll('[data-page]');
      if (!document.querySelector('[data-page="' + id + '"]')) id = all[0].getAttribute('data-page');
      all.forEach(function (s) { s.hidden = s.getAttribute('data-page') !== id; });
      document.querySelectorAll('.links a').forEach(function (a) { a.classList.toggle('on', a.hash === '#' + id); });
      window.scrollTo(0, 0);
    }
    document.querySelectorAll('[data-file]').forEach(function (n) { var m = n.querySelector('video, img'); if (m) { m.src = MEDIA[n.getAttribute('data-file')]; if (m.autoplay) m.play().catch(function () {}); } });
    window.addEventListener('hashchange', route); route();
    EVENTS();
    start();
  }
siteRuntime();