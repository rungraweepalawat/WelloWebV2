/* Discourages casual saving of artwork: no right-click, drag or long-press save on images and videos. */
(function () {
  var css = document.createElement('style');
  css.textContent = 'img,video{-webkit-user-drag:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}';
  document.head.appendChild(css);
  function media(e) { return e.target.closest && e.target.closest('img,video,dialog,.samples,.grid,.videos,.feature'); }
  ['contextmenu', 'dragstart'].forEach(function (n) {
    document.addEventListener(n, function (e) { if (media(e)) e.preventDefault(); }, true);
  });
  function lock() {
    document.querySelectorAll('video').forEach(function (v) {
      v.setAttribute('controlslist', 'nodownload noremoteplayback');
      v.setAttribute('disablepictureinpicture', '');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lock); else lock();
})();
