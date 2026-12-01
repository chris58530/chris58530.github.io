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

  /* 「日常」：讀曬日子網站的 feed.json，讀不到就留預設文字 */
  var nowText = document.getElementById('now-text');
  var logEl = document.getElementById('log');
  if (nowText || logEl) {
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var pair = function (o) { return '<span class="zh">' + esc(o.zh || o.en) + '</span><span class="en" lang="en">' + esc(o.en || o.zh) + '</span>'; };
    var md = function (d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? (+m[2]) + '/' + (+m[3]) : ''; };
    fetch('https://saidayapp.web.app/feed.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var c = data && data.chris;
        if (!c) return;
        var s = c.status;
        if (nowText && s && (s.zh || s.en)) {
          nowText.innerHTML = pair(s);
          var up = document.getElementById('now-date'), d = md(data.updated);
          if (up && d) up.innerHTML = '<span class="zh"> · ' + d + ' 更新</span><span class="en" lang="en"> · updated ' + d + '</span>';
        }
        var log = (c.log || []).filter(function (e) { return e && (e.zh || e.en); });
        if (logEl && log.length) {
          var n = +logEl.dataset.limit || log.length;
          logEl.innerHTML = log.slice(0, n).map(function (e) {
            return '<li><time datetime="' + esc(e.date) + '">' + md(e.date) + '</time><p>' + pair(e) + '</p></li>';
          }).join('');
        }
      })
      .catch(function () {});
  }
})();
