# 灯環 TOWA — 公式サイト ローカル版

**The Eternal Ring of Light** — 一般社団法人 灯環 公式サイト MVP

## 起動コマンド

```bash
cd /Users/jungosakamoto/Claude/ventures/towa-website
npm install
npm run dev
# → http://localhost:3000
```

## ページ一覧

| URL | 説明 |
|-----|------|
| `/` | TOP — Hero + コア宣言 + waitlist |
| `/about` | MVVP（Purpose/Mission/Vision）+ 組織図 |
| `/philosophy` | 三賢人の言葉 + 三層言霊構造 |
| `/family` | 灯環・灯巡・持株会社の家系図 |
| `/contact` | お問い合わせフォーム（console.log） |
| `/v1` | Hero 案 v1 — 静謐の極み（白・極小タイポ） |
| `/v2` | Hero 案 v2 — 神秘の輪（深紺×金・回転アニメ） |
| `/v3` | Hero 案 v3 — 赤富士の灯（墨×朱・日本画的） |

## i18n

- デフォルト: 日本語 (`/`)
- 英語: `/en` プレフィックス (例: `/en/about`)
- ヘッダー右上の JP/EN ボタンで切替

## 技術選定メモ

- **Next.js 14 App Router** — サーバーコンポーネント + クライアントコンポーネント混在
- **next-intl v3** — ミドルウェアベースの locale ルーティング (`as-needed` モード)
- **Tailwind CSS + カスタムトークン** — `towa-*` カラー系列で灯環ブランド統一
- **Framer Motion** — 静謐なフェードイン・リング回転アニメーション
- **Noto Serif JP / Noto Sans JP** — Google Fonts 経由、next/font 最適化済み
- **shadcn/ui** — 追加コンポーネント導入可能（components.json 未設定、必要時 `npx shadcn init`）

## Hero 3案 比較

| 案 | 方向性 | 背景 | 主な動き |
|----|--------|------|---------|
| v1 | 静謐・ミニマル | 白 (#fafaf8) | フェードのみ・円相の薄線 |
| v2 | 神秘・神社灯明 | 深紺 (#0d1024) | 金の環3重回転 + 中心グロー |
| v3 | 赤富士・巡礼 | 墨 (#1c1c1c) | 富士SVG + 朱色 + 巡礼路点滅 |

## ブランドトークン

```
towa-ink:       #0a0a0a  (テキスト基本)
towa-white:     #fafaf8  (背景)
towa-gold:      #c9a84c  (アクセント)
towa-indigo:    #1a1f3c  (v2 背景系)
towa-vermilion: #c0392b  (v3 朱色)
towa-mist:      #f0ede8  (セクション背景)
```

## 次のステップ候補

1. Hero 採用案を決定 → メインの `[locale]/page.tsx` に適用
2. ロゴ SVG 本番版を `/public/logo.svg` に配置
3. waitlist フォームを実際の API（Resend / Notion DB 等）に接続
4. Vercel デプロイ + ドメイン設定 (towa.jp 等)
5. Playwright E2E テスト追加
