/* Clinical Dungeon: shared glue for the title screen and the arena.
 * - CD_SERVER: the API host. The app passes its own (?server=), remembered
 *   for the arena; production otherwise.
 * - CD_GO / CD_HOME: moves between the dungeon pages and back to the app.
 * - Scales the fixed-size artboard to fit any window. */
(function () {
  'use strict';
  var PROD = 'https://usmle-battle-royale-production.up.railway.app';
  var s = null;
  try {
    s = new URLSearchParams(location.search).get('server');
    if (s) localStorage.setItem('cdServer', s);
    else s = localStorage.getItem('cdServer');
  } catch (e) { /* private mode */ }
  window.CD_SERVER = String(s || PROD).replace(/\/+$/, '');
  window.CD_HOME = function () { location.href = '/?play=online'; };
  // path is relative to the dungeon folder: 'index.html' or 'arena/index.html'
  window.CD_GO = function (path, params) {
    var base = location.pathname.replace(/\/arena\/[^/]*$/, '/').replace(/[^/]*$/, '');
    var q = params ? '?' + new URLSearchParams(params).toString() : '';
    location.href = base + path + q;
  };
  function fit() {
    var a = document.querySelector('.sc-host > div');
    if (!a) return;
    var w = a.offsetWidth, h = a.offsetHeight;
    if (!w || !h) return;
    var k = Math.min(innerWidth / w, innerHeight / h);
    a.style.position = 'absolute';
    a.style.transformOrigin = '0 0';
    a.style.transform = 'scale(' + k + ')';
    a.style.left = Math.round((innerWidth - w * k) / 2) + 'px';
    a.style.top = Math.round((innerHeight - h * k) / 2) + 'px';
  }
  var css = document.createElement('style');
  css.textContent = 'html,body{margin:0;height:100%;overflow:hidden;background:#07031a}';
  document.head.appendChild(css);
  addEventListener('resize', fit);
  setInterval(fit, 400);
})();
