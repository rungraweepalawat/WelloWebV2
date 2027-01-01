/* Small promo card on the homepage that links to /landing-page/ */
(function () {
  var KEY = 'wello_promo_closed';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var css = '#wello-promo{position:fixed;right:12px;bottom:14px;z-index:9999;width:212px;padding:3px;border-radius:20px;background:linear-gradient(120deg,#FAD46C,#F76595,#6d8bff,#FAD46C);background-size:300% 100%;font-family:Prompt,sans-serif;animation:wp-in .5s ease both,wp-glow 1.4s ease-in-out .5s infinite,wp-run 3s linear infinite}'
    + '#wello-promo a{display:block;background:#061329;color:#fff;border-radius:17px;padding:14px 16px;text-decoration:none;line-height:1.35}'
    + '#wello-promo .t{display:inline-block;background:#FAD46C;color:#061329;border-radius:99px;padding:2px 10px;font-size:11px;font-weight:700}'
    + '#wello-promo strong{display:block;font-size:17px;margin-top:6px}'
    + '#wello-promo .p{display:flex;align-items:baseline;gap:8px}#wello-promo s{opacity:.6;font-size:13px}#wello-promo em{font-style:normal;font-weight:700;font-size:28px;color:#FAD46C}'
    + '#wello-promo .go{display:block;text-align:center;background:#F76595;color:#061329;border-radius:99px;font-weight:700;font-size:13px;padding:6px;margin-top:6px}'
    + '#wello-promo button{position:absolute;top:-10px;right:-6px;width:30px;height:30px;border-radius:50%;border:0;background:#fff;color:#061329;font-size:18px;line-height:1;cursor:pointer;box-shadow:0 3px 10px #0005}'
    + '@keyframes wp-in{from{opacity:0;transform:translateY(30px)}}@keyframes wp-glow{0%,100%{box-shadow:0 8px 20px #0006,0 0 4px #F76595}50%{box-shadow:0 8px 20px #0006,0 0 26px 6px #F76595}}@keyframes wp-run{to{background-position:300% 0}}'
    + '@media(prefers-reduced-motion:reduce){#wello-promo{animation:none}}';

  function show() {
    // wait until the cookie bar is answered so the two never overlap
    if (document.getElementById('wello-consent')) return setTimeout(show, 1000);
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var box = document.createElement('aside');
    box.id = 'wello-promo';
    box.setAttribute('aria-label', 'โปรโมชั่น Landing Page');
    box.innerHTML = '<a href="/landing-page/"><span class="t">โปรโมชันต้อนรับปีใหม่</span><strong>รับทำ Landing Page</strong><span class="p"><s>7,900</s><em>4,999</em> บาท</span><span class="go">ดูแพ็กเกจ</span></a><button type="button" aria-label="ปิดโปรโมชั่น">×</button>';
    box.querySelector('button').onclick = function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      box.remove();
    };
    document.body.appendChild(box);
  }
  setTimeout(show, 2500);
})();
