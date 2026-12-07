// Placeholder top page until P2-b (bilingual: ja / en). Rendered with textContent only.
const app = document.getElementById('app');
if (app) {
  const title = document.createElement('h1');
  title.textContent = '語学学習デモ（準備中） / Language Learning Demo (coming soon)';
  const ja = document.createElement('p');
  ja.lang = 'ja';
  ja.textContent =
    'Chrome 内蔵 AI（Gemini Nano）で例文の生成と発音チェックを行う語学学習デモです。現在準備中です。';
  const en = document.createElement('p');
  en.lang = 'en';
  en.textContent =
    'A language learning demo that generates example sentences and checks your pronunciation with Chrome built-in AI (Gemini Nano). Coming soon.';
  const version = document.createElement('p');
  version.textContent = `v${__APP_VERSION__}`;
  app.append(title, ja, en, version);
}
