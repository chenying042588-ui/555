# 島嶼文創設計學系

繁體中文系所形象網站與學生作品榮譽牆。純 HTML、CSS、JavaScript，不需要建置步驟或後端服務。作品搜尋支援標題、作者、年份、類別與關鍵字，並可依年份和類別篩選。

## 本機預覽

直接用瀏覽器開啟 `index.html`，或在專案資料夾啟動任何靜態檔案伺服器。

## 上傳到 GitHub

1. 在 GitHub 建立一個空白 repository。
2. 在此資料夾執行：

   ```bash
   git init
   git add index.html styles.css script.js render.yaml README.md
   git commit -m "Build cultural creative department website"
   git branch -M main
   git remote add origin https://github.com/你的帳號/你的repository.git
   git push -u origin main
   ```

## 部署到 Render

1. 登入 Render，選 **New + → Static Site**，連接剛上傳的 GitHub repository。
2. Render 會讀取 `render.yaml`；若手動設定，Build Command 留空，Publish Directory 設為 `.`。
3. 建立服務。之後推送到 `main`，Render 會自動重新部署。

## 上線前請替換

- 系名、校名、電話、地址與 `creative@example.edu.tw` 聯絡信箱。
- `script.js` 中的示範學生、作品、屆別與分類資料。
- 榮譽牆現在以 CSS 製作示意圖；正式展示時可在每筆作品加入圖片路徑，並改用實際作品圖片。
- 最新消息日期與內容。

目前資料寫在前端 JavaScript，適合展示型網站；若要讓系辦透過管理介面新增作品或上傳照片，下一階段需接上 CMS 或資料庫。
