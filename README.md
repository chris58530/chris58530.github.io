# chris58530.github.io

Personal site of Chris Su (小仔): apps, games and how to reach me.

Live at https://chris58530.github.io

## 「日常」

`daily.html` 從曬日子官網的 `https://saidayapp.web.app/feed.json` 讀取開發手記與有 Instagram 原文連結的貼文。要更新就改 FameSim repo 的 `firebase/public/feed.json` 再部署 Firebase Hosting。讀不到動態時，頁上仍有精選短片與 X 的連結。

## 頁面

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 首頁，收錄曬日子官網、精選短片、其他作品、自介與聯絡方式 |
| `apps.html` | 作品，包含三個 App 與網站、兩款團隊遊戲，以及獨立的小實驗區 |
| `daily.html` | 日常，收錄開發手記與泡泡的 Instagram |

各頁共用 `assets/site.css` 和 `assets/site.js`。頁面由 HTML 直接編輯，沒有建置步驟。舊的 `about.html`、`games.html` 及首頁作品錨點會轉到對應區塊。
