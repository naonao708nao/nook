# Nook 🏠

「思い出が混ざらない、消えない。」カップル・親友のためのイベント管理チャット

## 📝 プロジェクト概要

既存のSNSやチャットアプリでは、旅行の計画、日々の連絡、大切なメモがすべて一つのタイムラインに混ざり、後から見返すのが困難でした。
Nookはチャンネル構造を採用することで、情報を整理し、大切な思い出をストック型で残すことを目的としています。

## 🛠️ 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **バックエンド/認証**: Supabase
- **PWA対応**: @ducanh2912/next-pwa

## 📁 ディレクトリ構成

```
nook/
├── app/                      # Next.js App Router（ルーティングとページ）
│   ├── layout.tsx           # ルートレイアウト（メタデータ、PWA設定）
│   ├── page.tsx             # トップページ
│   ├── globals.css          # グローバルスタイル
│   └── favicon.ico          # ファビコン
│
├── components/               # Reactコンポーネント
│   └── chat/                # チャット関連コンポーネント
│       ├── Sidebar.tsx      # チャンネル一覧サイドバー
│       ├── ChatHeader.tsx   # チャットヘッダー
│       ├── MessageList.tsx  # メッセージ一覧表示
│       ├── MessageInput.tsx # メッセージ入力フォーム
│       └── index.ts         # コンポーネントエクスポート
│
├── lib/                      # ユーティリティとヘルパー関数
│   ├── types.ts             # TypeScript型定義
│   └── supabase/            # Supabaseクライアント設定
│       ├── client.ts        # クライアントコンポーネント用
│       ├── server.ts        # サーバーコンポーネント用
│       └── middleware.ts    # ミドルウェア用
│
├── supabase/                 # Supabaseマイグレーション
│   └── migrations/          # データベーススキーマ定義
│       └── *.sql            # SQLマイグレーションファイル
│
├── public/                   # 静的ファイル
│   ├── manifest.json        # PWAマニフェスト
│   └── *.svg                # 画像・アイコン
│
├── middleware.ts             # Next.jsミドルウェア（認証セッション管理）
├── next.config.ts            # Next.js設定（PWA設定含む）
├── tailwind.config.ts        # Tailwind CSS設定
├── tsconfig.json             # TypeScript設定
├── .env.local                # 環境変数（Supabase認証情報）
├── .env.local.example        # 環境変数のテンプレート
└── package.json              # 依存関係とスクリプト
```

## 🚀 セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Supabaseプロジェクトの作成

1. [Supabase](https://supabase.com/dashboard)でプロジェクトを作成
2. プロジェクト設定から以下の情報を取得：
   - Project URL
   - Anon/Public Key

### 3. 環境変数の設定

`.env.local.example`をコピーして`.env.local`を作成し、Supabaseの認証情報を設定してください：

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. データベースマイグレーションの実行

Supabaseダッシュボードの「SQL Editor」で、`supabase/migrations/20260117000000_initial_schema.sql`の内容を実行してください。

または、Supabase CLIを使用する場合：

```bash
# Supabase CLIのインストール
npm install -g supabase

# プロジェクトとリンク
supabase link --project-ref your-project-ref

# マイグレーション実行
supabase db push
```

### 5. PWAアイコンの準備

以下のアイコンを`public/`ディレクトリに配置してください：

- `icon-192x192.png` (192x192px)
- `icon-512x512.png` (512x512px)

### 6. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 📱 PWA機能

このアプリはPWA（Progressive Web App）として動作します：

- **オフライン対応**: Service Workerによるキャッシュ
- **ホーム画面追加**: スマートフォンのホーム画面に追加可能
- **アプリライク**: ネイティブアプリのような体験

開発環境ではPWA機能は無効化されており、本番ビルドで有効化されます。

## 🎨 UIコンポーネント

### デザインコンセプト

「Nook」という名前にふさわしい、角が丸くて柔らかい、温かみのあるUIを実現：

- **角丸デザイン**: `rounded-2xl`, `rounded-3xl`を使用した優しい印象
- **グラデーション**: `from-orange-400 to-pink-400`の暖色系グラデーション
- **柔らかい背景**: `from-orange-50 to-pink-50`のパステルカラー
- **優しいシャドウ**: `shadow-lg shadow-orange-200/50`で立体感
- **スムーズなアニメーション**: `transition-all duration-200`で滑らかな動き

### チャットコンポーネント

#### Sidebar.tsx
チャンネル一覧を表示するサイドバー

- 折りたたみ可能な設計
- チャンネルリストの表示
- アクティブチャンネルのハイライト
- チャンネル追加ボタン

#### ChatHeader.tsx
チャットエリアのヘッダー

- チャンネル情報の表示
- メンバー数の表示
- 検索・設定ボタン

#### MessageList.tsx
メッセージ一覧の表示

- 自動スクロール機能
- 送信者別のメッセージバブル（自分/相手で色分け）
- アバター表示
- タイムスタンプ表示（日本語形式）
- 空状態の優しいプレースホルダー

#### MessageInput.tsx
メッセージ入力フォーム

- 自動サイズ調整のテキストエリア
- Enter キーで送信、Shift+Enter で改行
- 送信中の状態表示
- 送信ボタンのアニメーション

### 使用例

```tsx
import { Sidebar, ChatHeader, MessageList, MessageInput } from "@/components/chat";

// コンポーネントの使用
<Sidebar
  channels={channels}
  currentChannelId={channelId}
  workspace={workspace}
  onChannelSelect={handleChannelSelect}
/>

<ChatHeader
  channel={currentChannel}
  members={members}
  onOpenSettings={handleOpenSettings}
/>

<MessageList
  messages={messages}
  currentUserId={userId}
  isLoading={isLoading}
/>

<MessageInput
  onSendMessage={handleSendMessage}
  disabled={!channelId}
/>
```

## 🔧 主要コマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバー起動
npm start

# リンター実行
npm run lint
```

## 📦 主要パッケージ

- `next` - Reactフレームワーク
- `react` & `react-dom` - UIライブラリ
- `typescript` - 型安全性
- `tailwindcss` - ユーティリティファーストCSS
- `@supabase/supabase-js` - Supabaseクライアント
- `@supabase/ssr` - Next.js用Supabase SSR対応
- `@ducanh2912/next-pwa` - PWA対応

## 🗄️ データベーススキーマ

### テーブル構成

#### profiles
ユーザープロフィール（auth.usersと連携）

- `id`: UUID (Primary Key, auth.usersへの参照)
- `display_name`: テキスト (表示名)
- `avatar_url`: テキスト (アバター画像URL、nullable)
- `created_at`, `updated_at`: タイムスタンプ

#### workspaces
カップルのワークスペース（2人だけの空間）

- `id`: UUID (Primary Key)
- `name`: テキスト (ワークスペース名)
- `created_by`: UUID (作成者、profilesへの参照)
- `created_at`, `updated_at`: タイムスタンプ

#### workspace_members
ワークスペースのメンバー（中間テーブル）

- `workspace_id`: UUID (workspacesへの参照)
- `user_id`: UUID (profilesへの参照)
- `joined_at`: タイムスタンプ
- Primary Key: (workspace_id, user_id)

#### channels
ワークスペース内のチャンネル

- `id`: UUID (Primary Key)
- `workspace_id`: UUID (workspacesへの参照)
- `name`: テキスト (チャンネル名)
- `description`: テキスト (説明、nullable)
- `created_by`: UUID (作成者、profilesへの参照)
- `created_at`, `updated_at`: タイムスタンプ

#### messages
チャンネル内のメッセージ

- `id`: UUID (Primary Key)
- `channel_id`: UUID (channelsへの参照)
- `user_id`: UUID (送信者、profilesへの参照)
- `content`: テキスト (メッセージ内容)
- `created_at`, `updated_at`: タイムスタンプ

### セキュリティ

全てのテーブルでRow Level Security (RLS)が有効化されており、以下のポリシーが適用されています：

- **profiles**: 認証済みユーザーは全プロフィールを閲覧可能、自分のプロフィールのみ更新可能
- **workspaces**: メンバーのみワークスペースを閲覧可能、作成者のみ更新・削除可能
- **workspace_members**: メンバーのみメンバーリストを閲覧可能、作成者のみメンバー追加可能
- **channels**: ワークスペースメンバーのみチャンネルを閲覧・作成可能
- **messages**: チャンネルメンバーのみメッセージを閲覧・送信可能、送信者のみ更新・削除可能

## 🔐 認証について

Supabaseを使用した認証システムを実装予定：

- メール/パスワード認証
- セッション管理（Cookie経由）
- ミドルウェアによる保護されたルート
- 新規ユーザー登録時に自動でプロフィール作成

## 📄 ライセンス

プライベートプロジェクト
