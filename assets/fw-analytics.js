/* 风物志访客统计（Cloudflare Web Analytics）
   站长本人与 Muse 的浏览器不计数：
   打开一次 https://cnre.ccwu.cc/?fw-notrack=1 即排除这台设备/浏览器；
   打开 https://cnre.ccwu.cc/?fw-notrack=0 恢复计数。 */
(function () {
  var KEY = 'fw-notrack';
  function toast(msg) {
    try {
      var d = document.createElement('div');
      d.textContent = msg;
      d.setAttribute('style', 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:99999;background:#2B2A28;color:#fff;font-size:14px;line-height:1.5;padding:10px 18px;border-radius:999px;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:88vw;text-align:center;');
      (document.body || document.documentElement).appendChild(d);
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 4200);
    } catch (e) {}
  }
  try {
    var q = location.search || '';
    if (/[?&]fw-notrack=1(&|$)/.test(q)) {
      localStorage.setItem(KEY, '1');
      toast('这台设备已排除统计，以后你访问不计数');
      return;
    }
    if (/[?&]fw-notrack=0(&|$)/.test(q)) {
      localStorage.removeItem(KEY);
      toast('这台设备已恢复统计');
    } else if (localStorage.getItem(KEY) === '1') {
      return;
    }
  } catch (e) {}
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "dd6babbbdf14475b8a5689d77e40e83f"}');
  (document.body || document.documentElement).appendChild(s);
})();
