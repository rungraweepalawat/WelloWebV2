/* Cookie consent + LINE click tracking. Must load before the Google tag. */
(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var KEY = 'wello_cookie_consent', saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: saved === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="lin.ee"]');
    if (a) gtag('event', 'line_click', { link_url: a.href, page_path: location.pathname });
  }, true);

  function choose(value, bar) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    if (value === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
    bar.remove();
  }

  function showBar() {
    var bar = document.createElement('div');
    bar.id = 'wello-consent';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'การใช้คุกกี้');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;max-width:640px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;background:#fff;color:#171A2B;border:1px solid #E5E8F0;border-radius:16px;box-shadow:0 10px 30px rgba(9,15,34,.18);padding:12px 16px;font:14px/1.6 system-ui,sans-serif';
    var text = document.createElement('span');
    text.style.cssText = 'flex:1 1 240px';
    text.textContent = 'เว็บไซต์นี้ใช้คุกกี้เพื่อเก็บสถิติการเข้าชมด้วย Google Analytics';
    bar.appendChild(text);
    [['ปฏิเสธ', 'denied', '#fff', '#022CB7'], ['ยอมรับ', 'granted', '#022CB7', '#fff']].forEach(function (b) {
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = b[0];
      button.style.cssText = 'cursor:pointer;border:1px solid #022CB7;border-radius:999px;padding:8px 18px;font:inherit;font-weight:600;background:' + b[2] + ';color:' + b[3];
      button.onclick = function () { choose(b[1], bar); };
      bar.appendChild(button);
    });
    document.body.appendChild(bar);
  }

  if (!saved) {
    if (document.body) showBar();
    else document.addEventListener('DOMContentLoaded', showBar);
  }
})();
