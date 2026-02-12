# CLAUDE.md - Nook 🏠

## 🛠 開発・ビルドコマンド
- 開発サーバー: `npm run dev`
- ビルド: `npm run build`
- リンター実行: `npm run lint`
- 型チェック: `npx tsc --noEmit`
- DBマイグレーション(Push): `supabase db push`

## 🎨 デザイン・UIガイドライン
- **コンセプト**: 「角が丸くて柔らかい、温かみのあるUI」
- **配色**: 
  - 背景: `bg-gradient-to-br from-orange-50 to-pink-50`
  - アクセント: `from-orange-400 to-pink-400`
- **形状**: 原則として `rounded-2xl` または `rounded-3xl` を使用。
- **影**: `shadow-lg shadow-orange-200/50` で柔らかい浮遊感を出す。
- **アニメーション**: `transition-all duration-200` を標準とする。

## 💻 コードスタイルと規約
- **フレームワーク**: Next.js 16 (App Router)
- **TypeScript**:
  - 型定義は `lib/types.ts` に集約し、コンポーネント間で共有する。
  - `any` は禁止。厳格な型定義を行う。
- **コンポーネント**:
  - `components/` 配下に機能単位（例: `chat/`）で分類。
  - `index.ts` を使用して、名前付きエクスポートを整理する。
- **Supabase (SSR)**:
  - クライアントサイド: `lib/supabase/client.ts` を使用。
  - サーバーサイド: `lib/supabase/server.ts` を使用。
- **ディレクトリ規則**:
  - `app/`: ルーティングとデータ取得の責務。
  - `components/`: UIの表示とインタラクションの責務。

## 🗄️ データベース / セキュリティ
- 認証: Supabase Auth (Email)
- RLS: 常に有効であることを前提とし、クエリを書く際はメンバーシップ確認が含まれているか留意する。
- テーブル名: `profiles`, `workspaces`, `channels`, `messages` 等（スネークケース）。