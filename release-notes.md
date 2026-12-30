**Unofficial sample build. It does not come from the PerryTS project, and it is not for production use.** Please report problems with it here, not to PerryTS. For normal use, install an official release from https://github.com/PerryTS/perry.

It is Perry's `main` of 2026-12-30 (`7d1cb81a9e3`) plus changes that are not merged there yet: pull requests [#18971](https://github.com/PerryTS/perry/pull/18971), [#18972](https://github.com/PerryTS/perry/pull/18972), [#18975](https://github.com/PerryTS/perry/pull/18975), [#18978](https://github.com/PerryTS/perry/pull/18978), [#18982](https://github.com/PerryTS/perry/pull/18982), [#18987](https://github.com/PerryTS/perry/pull/18987), [#18991](https://github.com/PerryTS/perry/pull/18991) to [#18995](https://github.com/PerryTS/perry/pull/18995), and the option `perry compile --next` for Next.js 16 standalone builds.

- **Source:** https://github.com/raliclo/perry/commit/74a022409f572c1435b6945a0b89ad442d1d4115
- **Checked before publishing:** two small programs, compiled on a machine without Rust and LLVM, print the same as Node 26.12.1.
- **Next.js demos:** see the workflow run named "sample release" for the result of each demo. A demo that fails there does not work with this build.
- **Linux package:** x86-64, built on Ubuntu 24.04, needs its glibc (2.39) or newer and `gcc`. **macOS package:** Apple silicon, needs the Xcode command line tools; the program is not notarised. **Windows package:** x86-64, needs the Visual Studio Build Tools with "Desktop development with C++"; not signed, so Windows may warn.

```sh
shasum -a 256 -c perry-*.tar.gz.sha256 && tar -xzf perry-*.tar.gz
npx next build                                    # with output: "standalone"
perry-*/bin/perry compile --next . -o ../site
cd ../site && NODE_ENV=production PORT=3000 ./server-perry
```

---

**非官方的範例版本,不是 PerryTS 專案發行,也不適合正式環境。** 使用時遇到問題請回報到這裡,不要回報給 PerryTS。一般使用請安裝[官方版本](https://github.com/PerryTS/perry)。

內容是 Perry 2026-12-30 的 `main`(`7d1cb81a9e3`),加上上面列出、尚未合併的 PR,以及編譯 Next.js 16 standalone 建置的 `perry compile --next` 選項。

- **發布前的檢查:** 在沒有 Rust 與 LLVM 的機器上編譯兩個小程式,輸出與 Node 26.12.1 相同。
- **Next.js 示範站:** 每個網站的結果請看名為「sample release」的工作流程。在那裡失敗的網站,表示這個版本還不能用。
- **Linux 套件:** x86-64,在 Ubuntu 24.04 建置,需要 glibc 2.39 以上與 `gcc`。**macOS 套件:** Apple 晶片,需要 Xcode 命令列工具,程式未經公證。**Windows 套件:** x86-64,需要 Visual Studio Build Tools 的「使用 C++ 的桌面開發」,程式沒有簽章,Windows 可能會顯示警告。
