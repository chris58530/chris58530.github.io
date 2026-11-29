(function () {
  var root = document.documentElement;

  /* 中英切換（語言在 <head> 裡就先決定好，避免閃一下） */
  var btn = document.getElementById('lang');
  function setLang(l) {
    root.dataset.lang = l;
    root.lang = l === 'zh' ? 'zh-Hant' : 'en';
    if (btn) btn.setAttribute('aria-label', l === 'zh' ? 'Switch to English' : '切換成中文');
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  setLang(root.dataset.lang === 'en' ? 'en' : 'zh');
  if (btn) btn.addEventListener('click', function () { setLang(root.dataset.lang === 'zh' ? 'en' : 'zh'); });

  /* 複製 Email */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () {
        var zh = b.querySelector('.zh'), en = b.querySelector('.en');
        var z0 = zh ? zh.textContent : '', e0 = en ? en.textContent : '';
        if (zh) zh.textContent = '已複製';
        if (en) en.textContent = 'Copied';
        setTimeout(function () { if (zh) zh.textContent = z0; if (en) en.textContent = e0; }, 1600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {});
    });
  });

  /* 首頁「最近在忙」：讀曬日子網站的 feed.json，讀不到就留預設文字 */
  var nowText = document.getElementById('now-text');
  if (nowText) {
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    fetch('https://saidayapp.web.app/feed.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var s = data && data.chris && data.chris.status;
        if (!s || (!s.zh && !s.en)) return;
        nowText.innerHTML = '<span class="zh">' + esc(s.zh || s.en) + '</span><span class="en" lang="en">' + esc(s.en || s.zh) + '</span>';
      })
      .catch(function () {});
  }
})();
