(function () {
  'use strict';

  const root = document.documentElement;
  const feedUrl = 'https://saidayapp.web.app/feed.json';
  const locales = { zh: 'zh-Hant', en: 'en', ja: 'ja', ko: 'ko' };
  const messages = {
    zh: {
      language: '顯示語言', pages: '主要導覽', support: 'App 支援與隱私權',
      darkMode: '深色模式', toDark: '切換到深色模式', toLight: '切換到淺色模式',
      copy: '複製 Email', copied: '已複製', greet: '跟泡泡打招呼',
      greetings: ['嗨！', '來坐呀！', '喝杯茶？'], original: '原文', updated: date => date + ' 更新'
    },
    en: {
      language: 'Display language', pages: 'Main navigation', support: 'App support and privacy',
      darkMode: 'Dark mode', toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
      copy: 'Copy email', copied: 'Copied', greet: 'Say hi to Paopao',
      greetings: ['Hey!', 'Come on in!', 'Tea?'], original: 'Original', updated: date => 'Updated ' + date
    },
    ja: {
      language: '表示言語', pages: 'メインナビゲーション', support: 'アプリのサポートとプライバシー',
      darkMode: 'ダークモード', toDark: 'ダークモードに切り替える', toLight: 'ライトモードに切り替える',
      copy: 'メールアドレスをコピー', copied: 'コピーしました', greet: 'パオパオに挨拶する',
      greetings: ['やあ！', 'どうぞ！', 'お茶でも？'], original: '原文', updated: date => date + ' 更新'
    },
    ko: {
      language: '표시 언어', pages: '주요 메뉴', support: '앱 지원 및 개인정보 보호',
      darkMode: '다크 모드', toDark: '다크 모드로 전환', toLight: '라이트 모드로 전환',
      copy: '이메일 주소 복사', copied: '복사했어요', greet: '파오파오에게 인사하기',
      greetings: ['안녕!', '어서 와요!', '차 한 잔?'], original: '원문', updated: date => date + ' 업데이트'
    }
  };

  function readPreference(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* The current page still works. */ }
  }

  function preferredLanguage() {
    const saved = readPreference('lang');
    if (Object.hasOwn(locales, saved)) return saved;
    for (const tag of navigator.languages || [navigator.language]) {
      const base = tag.split('-')[0].toLowerCase();
      if (Object.hasOwn(locales, base)) return base;
    }
    return 'en';
  }

  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let language = preferredLanguage();
  let themeChoice = readPreference('theme');

  function applyTheme() {
    const manual = themeChoice === 'light' || themeChoice === 'dark';
    const dark = manual ? themeChoice === 'dark' : systemTheme.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#191D25' : '#FBF9F4';
    const button = document.getElementById('theme');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', messages[language].darkMode);
      button.title = dark ? messages[language].toLight : messages[language].toDark;
    }
  }

  // Apply preferences in the head, before the page is painted.
  root.lang = locales[language];
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  // The live feed currently publishes zh/en. Match translations by source
  // text so an edited entry never inherits an older entry's translation.
  const feedTranslations = new Map([
    ['在幫曬日子抓 bug，順便偷拍下一支短片', {
      ja: 'SaiDayのバグを直しつつ、次のショート動画もこっそり撮影中。',
      ko: 'SaiDay 버그를 잡으면서 틈틈이 다음 쇼트 영상도 찍고 있어요.'
    }],
    ['曬日子新短片《年度最佳貼文》上線 IG 和 Threads', {
      ja: 'SaiDayの新しいショート動画「今年のベスト投稿」を Instagram と Threads に載せました。',
      ko: 'SaiDay의 새 쇼트 영상 ‘올해 최고의 게시물’을 인스타그램과 스레드에 올렸어요.'
    }],
    ['幫曬日子修了一堆小地方：草稿會乖乖存好、取消錄音不會弄丟、字放大也排得整齊', {
      ja: 'SaiDayをあちこち手直し。下書きがきちんと保存され、録音を取り消しても内容が消えず、文字を大きくしてもレイアウトが崩れなくなりました。',
      ko: 'SaiDay의 자잘한 부분을 손봤어요. 초안이 잘 저장되고, 녹음을 취소해도 내용이 남고, 글자를 키워도 화면이 깔끔해요.'
    }],
    ['下一支短片寫好劇本，第一鏡試拍完。片名先賣個關子', {
      ja: '次のショート動画の台本ができて、最初のカットを試し撮りしました。タイトルはまだ内緒。',
      ko: '다음 쇼트 영상 대본을 쓰고 첫 장면 테스트 촬영도 마쳤어요. 제목은 아직 비밀이에요.'
    }],
    ['偷偷在做一款新的小遊戲 App，還不能說名字 🤫', {
      ja: '新しいミニゲームアプリをこっそり作っています。名前はまだ言えません 🤫',
      ko: '새 미니 게임 앱을 몰래 만들고 있어요. 이름은 아직 말 못 해요 🤫'
    }],
    ['《雨中下跪》🌧️\n外送少給一包胡椒鹽，在曬日子裡值得一場大雨。你氣什麼，都有人陪你氣。', {
      ja: '雨の中でひざまずく\n出前の塩こしょうが一袋足りない。SaiDayでは、それだけで土砂降りになる。どんなに些細なことでも、一緒に怒ってくれる誰かがいる。',
      ko: '빗속에서 무릎을 꿇다\n배달에 후추 소금 한 봉지가 빠졌어요. SaiDay에선 그것만으로도 폭우가 쏟아져요. 사소한 일에도 같이 화내 줄 누군가가 있어요.'
    }],
    ['《年度最佳貼文》🏆\n你隨手發的一篇日常，在曬日子裡被頒了年度大獎。什麼都沒做，也很棒。', {
      ja: '今年のベスト投稿\n何気なく書いた日記が、SaiDayで年間大賞に。特別なことをしていない一日も、いいものです。',
      ko: '올해 최고의 게시물\n무심코 올린 일상 게시물이 SaiDay에서 올해의 대상을 받았어요. 특별히 한 일이 없는 날도 멋져요.'
    }]
  ]);

  document.addEventListener('DOMContentLoaded', function () {
    const selector = document.getElementById('lang');
    const themeButton = document.getElementById('theme');
    const copyButton = document.querySelector('[data-copy]');
    const mascot = document.querySelector('.mascot');
    const bubble = document.querySelector('.hello');
    const now = document.getElementById('now-text');
    const log = document.getElementById('log');
    const igPosts = document.getElementById('ig-posts');
    const igAction = igPosts?.querySelector('.ig-caption > span:last-child');
    const translatedImages = document.querySelectorAll('img[data-alt-en]');
    let feed = null;
    let greetingCount = 0;
    let greetingTimer;
    let copyTimer;
    let copyResult = '';

    for (const img of translatedImages) {
      img.dataset.altZh = img.alt;
      if (img.dataset.srcEn) img.dataset.srcZh = img.getAttribute('src');
    }

    function localizedEntry(entry) {
      if (!entry) return null;
      const translation = entry[language] || feedTranslations.get(entry.zh)?.[language];
      if (typeof translation === 'string' && translation.trim()) return { text: translation, lang: language };
      const original = Object.keys(locales).find(key => typeof entry[key] === 'string' && entry[key].trim());
      return original ? { text: entry[original], lang: original } : null;
    }

    function originalLabel() {
      const label = document.createElement('small');
      label.className = 'source-language';
      label.textContent = messages[language].original;
      return label;
    }

    function showEntry(target, entry) {
      const value = localizedEntry(entry);
      if (!value) return false;
      if (value.lang === language) {
        target.textContent = value.text;
      } else {
        const source = document.createElement('span');
        source.lang = locales[value.lang];
        source.textContent = value.text;
        target.replaceChildren(originalLabel(), ' ', source);
      }
      return true;
    }

    // Only link to individual posts. The separate @paopao.sai link opens the profile.
    function renderInstagram(posts) {
      if (!igPosts || !Array.isArray(posts)) return;
      const items = [];
      for (const post of posts) {
        const copy = localizedEntry(post);
        if (!copy || !/^https:\/\/www\.instagram\.com\/(?:reel|p|tv)\/[\w-]+\/?$/.test(post.url)) continue;
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'ig-entry';
        link.href = post.url;
        if (typeof post.image === 'string' && /^\/img\/feed\/[\w.-]+$/.test(post.image)) {
          const image = document.createElement('img');
          image.src = post.image === '/img/feed/best-post.jpg' ? 'assets/shots/saiday-best-post.jpg' : new URL(post.image, feedUrl).href;
          image.alt = post.alt?.[language] || '';
          image.loading = 'lazy';
          image.addEventListener('error', () => image.remove(), { once: true });
          link.append(image);
        }
        const caption = document.createElement('span');
        caption.className = 'ig-caption';
        if (/^\d{4}-\d{2}-\d{2}$/.test(post.date)) {
          const date = document.createElement('time');
          date.dateTime = post.date;
          date.textContent = post.date.replaceAll('-', '.');
          caption.append(date);
        }
        if (copy.lang !== language) caption.append(originalLabel());
        const [first, ...rest] = copy.text.trim().split(/\r?\n/);
        const title = document.createElement('strong');
        title.lang = locales[copy.lang];
        title.textContent = first;
        caption.append(title);
        if (rest.length) {
          const excerpt = document.createElement('small');
          excerpt.lang = locales[copy.lang];
          excerpt.textContent = rest.join(' ');
          caption.append(excerpt);
        }
        caption.append(igAction.cloneNode(true));
        link.append(caption);
        item.append(link);
        items.push(item);
        if (items.length === 4) break;
      }
      if (items.length) igPosts.replaceChildren(...items);
    }

    function renderFeed() {
      renderInstagram(feed?.posts);
      if (!feed?.chris) return;
      const format = new Intl.DateTimeFormat(locales[language], {
        month: 'short', day: 'numeric', timeZone: 'UTC'
      });
      function shortDate(value) {
        if (!value) return '';
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : format.format(date);
      }

      if (now && showEntry(now, feed.chris.status)) {
        const status = feed.chris.status;
        const saiday = status.project ? /^(saiday|famesim)$/i.test(status.project) :
          /曬日子|SaiDay|FameSim/i.test([status.zh, status.en].join(' '));
        const card = now.closest('.now');
        card.classList.toggle('saiday-note', saiday);
        card.querySelector('.note-sticker').hidden = !saiday;
        const date = shortDate(feed.updated);
        document.getElementById('now-date').textContent = date ? ' · ' + messages[language].updated(date) : '';
      }

      const entries = feed.chris.log;
      if (!log || !Array.isArray(entries)) return;
      const items = [];
      const limit = Number(log.dataset.limit) || entries.length;
      for (const entry of entries) {
        const body = document.createElement('p');
        if (!showEntry(body, entry)) continue;
        const item = document.createElement('li');
        const time = document.createElement('time');
        time.dateTime = entry.date || '';
        time.textContent = shortDate(entry.date);
        item.append(time, body);
        items.push(item);
        if (items.length >= limit) break;
      }
      if (items.length) log.replaceChildren(...items);
    }

    function renderGreeting() {
      if (mascot?.classList.contains('greeting')) {
        const choices = messages[language].greetings;
        bubble.textContent = choices[(greetingCount - 1) % choices.length];
      }
    }

    function renderCopy() {
      if (!copyButton) return;
      copyButton.textContent = copyResult === 'copied' ? messages[language].copied :
        copyResult === 'address' ? copyButton.dataset.copy : messages[language].copy;
    }

    function applyLanguage() {
      root.lang = locales[language];
      selector.value = language;
      selector.setAttribute('aria-label', messages[language].language);
      document.querySelector('.pages').setAttribute('aria-label', messages[language].pages);
      document.querySelector('.legal nav').setAttribute('aria-label', messages[language].support);
      const heading = document.querySelector('.page-head h1 .' + language);
      if (heading) document.title = heading.textContent + ' · ChrisSu';
      for (const link of document.querySelectorAll('[data-site-en]')) {
        const url = new URL(link.dataset.siteEn);
        link.href = language === 'zh' ? url.origin + '/' : url.href;
      }
      for (const img of translatedImages) {
        img.alt = img.getAttribute('data-alt-' + language);
        if (img.dataset.srcEn) {
          const src = language === 'zh' ? img.dataset.srcZh : img.dataset.srcEn;
          if (img.getAttribute('src') !== src) img.src = src;
        }
      }
      if (mascot) {
        mascot.title = messages[language].greet;
        mascot.setAttribute('aria-label', mascot.title);
        renderGreeting();
      }
      renderCopy();
      applyTheme();
      renderFeed();
    }

    function syncPreferences() {
      language = preferredLanguage();
      themeChoice = readPreference('theme');
      applyLanguage();
    }

    selector.addEventListener('change', function () {
      language = selector.value;
      savePreference('lang', language);
      applyLanguage();
    });

    themeButton.addEventListener('click', function () {
      themeChoice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      savePreference('theme', themeChoice);
      applyTheme();
    });

    copyButton?.setAttribute('aria-live', 'polite');
    copyButton?.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(copyButton.dataset.copy);
        copyResult = 'copied';
      } catch {
        copyResult = 'address';
      }
      clearTimeout(copyTimer);
      renderCopy();
      copyTimer = setTimeout(function () {
        copyResult = '';
        renderCopy();
      }, copyResult === 'copied' ? 1800 : 6000);
    });

    if (mascot) {
      mascot.addEventListener('click', function () {
        clearTimeout(greetingTimer);
        greetingCount++;
        mascot.classList.add('greeting');
        renderGreeting();
        greetingTimer = setTimeout(function () {
          mascot.classList.remove('greeting');
          bubble.textContent = '';
        }, 2400);
      });
    }

    applyLanguage();
    window.addEventListener('storage', function (event) {
      if (!event.key || event.key === 'theme' || event.key === 'lang') syncPreferences();
    });
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) syncPreferences();
    });

    if (now || log || igPosts) {
      fetch(feedUrl, { cache: 'no-cache' })
        .then(response => response.ok ? response.json() : null)
        .then(data => { feed = data; renderFeed(); })
        .catch(() => { /* Keep the local, translated fallback. */ });
    }
  });
})();
