# ttvs 開發與發布

先閱讀 README.md。網站是單一檔案的 Three.js 3D 校園探索遊戲「草商探索趣」（`index.html` ＋ `media/`），不需要建置工具或更換框架。

使用者已在本專案對話中授權：目前及之後要求的修改在完成驗證後直接發布，不必再次詢問發布授權。若使用者提出新的限制，優先遵守最新指示。

完成要求的修改後，執行 `npm test` 與 `npm run build`，正常提交與推送 main，再執行 `npm run deploy`，等待原生 Pages 及 `Verify published site` 指紋驗證成功。發布採 gh-pages 分支；腳本不強制推送，也不修改未知遠端工作。不得把推送成功說成網站已上線。

保留存檔 key `caotun-explore-v1`、名次 API 網址（`caotun-rank-api`）與舊網址 `/explore/` 的轉址頁。不印出認證值，不將認證存入倉庫或發布檔。
