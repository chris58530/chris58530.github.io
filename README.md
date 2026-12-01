# chris58530.github.io

Personal site of Chris Su (小仔): apps, games and how to reach me.

Live at https://chris58530.github.io

## 「日常」

首頁的日常區和 `daily.html` 讀的是曬日子網站上的 `https://saidayapp.web.app/feed.json`（`chris.status` 和 `chris.log`），跟曬日子官網的「泡泡最近發了什麼」同一份資料。要更新就改 FameSim repo 的 `firebase/public/feed.json` 再部署 Firebase Hosting，這個 repo 不用動。讀不到時會顯示預設文字。

## 頁面

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 首頁：我是誰、日常（最新三則）、專案、聯絡 |
| `daily.html` | 日常：現在在做什麼和全部動態 |
| `apps.html` | 專案：已上線的 App、遊戲入口、開源工具 |
| `games.html` | 遊戲（從專案頁進入） |
| `about.html` | 關於我、合作 |

各頁共用 `assets/site.css` 和 `assets/site.js`，頁尾的聯絡區每頁都有。頁面由 HTML 直接編輯，沒有建置步驟。只放已經上線的作品。舊的單頁錨點（例如 `/#famesim`）會自動轉到對應分頁。
