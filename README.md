# language-learning-demo

A language learning demo that generates example sentences with **Chrome built-in AI (Gemini Nano, Prompt API)** and checks your pronunciation with speech recognition. Everything runs in your browser; there is no server.

> Status: pre-development. Only a placeholder top page is available for now.

Chrome 内蔵 AI（Gemini Nano / Prompt API）で例文を作り、音声認識で発音をチェックする語学学習のデモです。処理はすべてブラウザ内で行い、サーバーはありません。現在は準備中で、トップページのみ公開しています。

## Requirements / 動作環境

- Desktop Chrome 148+ (Windows 10/11, macOS 13+, Linux, ChromeOS on Chromebook Plus)
- 22 GB free disk space on the Chrome profile volume, and a GPU with more than 4 GB VRAM or 16 GB RAM + 4 cores
- See <https://developer.chrome.com/docs/ai/get-started>

## Development / 開発

```sh
npm ci
npm run dev        # http://localhost:5173/language-learning-demo/
npm run check      # Biome + tsc --noEmit + forbidden HTML sink check
npm test           # Vitest
npm run build      # dist/
npm run preview    # serve dist/
```

Node.js 24 LTS is used in CI and recommended locally.

### Build settings / ビルド設定

| Variable         | Default                    | Purpose                                                                             |
| ---------------- | -------------------------- | ----------------------------------------------------------------------------------- |
| `VITE_BASE`      | `/language-learning-demo/` | Public base path (`/` for Firebase Hosting)                                         |
| `VITE_OT_TOKENS` | empty                      | Origin trial tokens, comma separated; emitted as `<meta http-equiv="origin-trial">` |

In GitHub Actions these come from repository variables (`vars.VITE_BASE`, `vars.VITE_OT_TOKENS`).

The production build adds a Content-Security-Policy `<meta>` (including `require-trusted-types-for 'script'`). AI output is rendered with `textContent` only; `npm run check` fails on `innerHTML` and similar HTML-string sinks.

## Deploy / デプロイ

Pushing to `main` runs `.github/workflows/ci.yml` (check, test, build) and deploys `dist/` to GitHub Pages. Set **Settings → Pages → Source** to **GitHub Actions** once.

## Notes / 注意

- AI output may be inaccurate. / AI の出力は誤りを含むことがあります。
- Do not use this demo in ways that violate Google's [Generative AI Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy). / Google の生成 AI 禁止用途ポリシーに反する使い方をしないでください。
