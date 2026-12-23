// 3-D viewer hint (as on the Shape from Radar page): a translucent card over the viewer ("Drag to rotate", zoom, pan)
// until the reader first touches, drags or scrolls inside it. The card ignores the pointer, so that first gesture
// already moves the view. It appears once the scene has loaded (viewer.js hides #viewer-loading). The first gesture
// also stops the camera sway (viewer.js demo()).
(function () {
  var wrap = document.getElementById('viewer-wrap');
  var loading = document.getElementById('viewer-loading');
  if (!wrap) return;
  var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
    'stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/><path d="M12 8v4l2.5 2.5"/></svg>';
  var TEXT = touch ? '<b>Drag</b> to rotate<br><b>Pinch</b> to zoom<br><b>Two fingers</b> to pan'
                   : '<b>Drag</b> to rotate<br><b>Scroll</b> to zoom<br><b>Right-drag</b> to pan';
  var h = document.createElement('div');
  h.className = 'pane-hint is-waiting';
  h.innerHTML = '<div class="pane-hint-card">' + ICON + '<span>' + TEXT + '</span></div>';
  wrap.appendChild(h);
  var done = false;
  function loaded() { return !loading || loading.style.display === 'none'; }
  function sync() { if (!done) h.classList.toggle('is-waiting', !loaded()); }
  if (loading) new MutationObserver(sync).observe(loading, { attributes: true, attributeFilter: ['style'] });
  sync();
  function dismiss() {
    if (done || !loaded()) return;
    done = true;
    window.fdpsViewerDemo = false;   // viewer.js stops the sway; the view stays where the sway left it
    h.classList.add('is-gone');
    setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 400);
  }
  ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) { wrap.addEventListener(ev, dismiss, { passive: true }); });
})();
