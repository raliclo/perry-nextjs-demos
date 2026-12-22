# perry-nextjs-demos

用十個熱門的開源 Next.js 示範站，測試 [Perry](https://github.com/PerryTS/perry) 能不能編譯**整個動態的 Next.js 伺服器**。
這裡只有測試腳本，網站程式在 CI 執行時才從原作者的 repo 取得，授權依各專案。

Tests whether Perry can compile a **whole server-rendered Next.js app**, on ten popular open-source demos. Only the harness is
here; each demo is fetched from its own repository during CI, at a pinned commit, under its own licence.

## 流程 / What CI does

1. **node**：升級到最新的 Next 與 React、建置 standalone 伺服器，用 Node 啟動，再以 Playwright 逐頁截圖（電腦與手機）。
2. **build-perry**：從公開的 fork 建置一次 Perry，之後重複使用。
3. **perry**：編譯同一個伺服器，與 Node 逐一比對狀態碼、類型、轉址與內容，再逐頁截圖。

Node build and screenshots first; Perry is built once; then the same server is compiled, compared with Node and photographed.

**目前只跑第 1 步。** 最小的 Next 16 伺服器就有 1,811 個模組，Perry 在產生程式碼前就超過 9 GiB；找到可行的設定後，
手動執行時在 `perry_sites` 填網站名稱即可。

Only step 1 runs for now: even a minimal Next 16 server passes 9 GiB in Perry before any code is generated. Name sites in
`perry_sites` when starting the workflow by hand.

截圖與紀錄在每次執行的 **Artifacts**。Screenshots and logs are in each run's Artifacts.

| 檔案 / file | |
|---|---|
| [`sites.json`](sites.json) | 十個網站、固定的 commit 與要測的網址 / the demos, pinned commits and pages |
| [`scripts/prepare.sh`](scripts/prepare.sh) | 取得、升級、建置 / fetch, update, build |
| [`scripts/shots.mjs`](scripts/shots.mjs) | Playwright 截圖 / screenshots |
| [`scripts/compare.mjs`](scripts/compare.mjs) | Node 與 Perry 比對 / comparison |

沒有任何金鑰：資料庫是 CI 裡的臨時 Postgres，付款連到 `stripe-mock`。No secrets: a throwaway Postgres and `stripe-mock`.
