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

## 目前狀態 / Status（2026-12-30）

- **Node 基準：十個網站都能建置並啟動**（Next 16.5.3、React 19.3.1）。打開 88 頁，86 頁回應 200。
  紀錄與截圖：[run 51161010463](https://github.com/raliclo/perry-nextjs-demos/actions/runs/51161010463)。
- **範例版本 [`perry-sample-2026-12-30`](https://github.com/raliclo/perry-nextjs-demos/releases/tag/perry-sample-2026-12-30)**：非官方，僅供測試。
  只含公開的程式碼：Perry 的 `main`、公開的 PR，以及[公開 fork](https://github.com/raliclo/perry/commit/74a022409f572c1435b6945a0b89ad442d1d4115) 上的 `perry compile --next`。並非每個網站都已通過，結果請看 Actions。

- **Node baseline: all ten build and serve** (Next 16.5.3, React 19.3.1). 88 pages opened, 86 answered 200. Logs and screenshots:
  [run 51161010463](https://github.com/raliclo/perry-nextjs-demos/actions/runs/51161010463).
- **Sample build [`perry-sample-2026-12-30`](https://github.com/raliclo/perry-nextjs-demos/releases/tag/perry-sample-2026-12-30)**: unofficial, for testing only.
  It contains only public code: Perry's `main`, public pull requests, and `perry compile --next` from the
  [public fork](https://github.com/raliclo/perry/commit/74a022409f572c1435b6945a0b89ad442d1d4115). Not every demo passes yet; see Actions for the results.

基準本身的已知問題，與 Perry 無關 / Faults already in the Node baseline, not Perry's:

| 網站 / demo | |
|---|---|
| app-router-playground | `/api/og` 回 500：程式在工作目錄找字型，但檔案放在 `app/api/og/` / 500: the route looks for its font in the working folder, but the file is in `app/api/og/` |
| tailadmin | 有一頁 404 / one page is 404 |
| starter-blog | 每頁有 React 錯誤 #418，仍回 200 / React error #418 on every page, still 200 |

截圖與紀錄在每次執行的 **Artifacts**。Screenshots and logs are in each run's Artifacts.

| 檔案 / file | |
|---|---|
| [`sites.json`](sites.json) | 十個網站、固定的 commit 與要測的網址 / the demos, pinned commits and pages |
| [`scripts/prepare.sh`](scripts/prepare.sh) | 取得、升級、建置 / fetch, update, build |
| [`scripts/shots.mjs`](scripts/shots.mjs) | Playwright 截圖 / screenshots |
| [`scripts/compare.mjs`](scripts/compare.mjs) | Node 與 Perry 比對 / comparison |

沒有任何金鑰：資料庫是 CI 裡的臨時 Postgres，付款連到 `stripe-mock`。No secrets: a throwaway Postgres and `stripe-mock`.
