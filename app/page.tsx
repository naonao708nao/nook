import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();

  // 認証チェック
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // ログインしている場合はワークスペースへリダイレクト
  if (user) {
    redirect("/workspace");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      {/* ナビゲーション */}
      <nav className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
          Nook
        </h1>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50"
          >
            ログイン
          </Link>
          <Link
            href="/signup"
            className="rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-4 py-2 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50"
          >
            新規登録
          </Link>
        </div>
      </nav>

      {/* ヒーローセクション */}
      <main className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="mb-6 text-5xl font-bold leading-tight text-gray-800 sm:text-6xl">
            思い出が混ざらない、
            <br />
            消えない。
          </h2>
          <p className="mb-8 text-xl text-gray-600">
            カップル・親友のためのイベント管理チャット
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/signup"
              className="w-full rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-8 py-4 font-medium text-white transition-all hover:shadow-xl hover:shadow-orange-200/50 sm:w-auto"
            >
              無料で始める
            </Link>
            <Link
              href="/demo"
              className="w-full rounded-2xl border border-gray-300 bg-white px-8 py-4 font-medium text-gray-700 transition-all hover:bg-gray-50 sm:w-auto"
            >
              デモを見る
            </Link>
          </div>
        </div>

        {/* 機能紹介 */}
        <div className="mt-24 grid gap-8 sm:grid-cols-3">
          <div className="rounded-3xl bg-white p-8 shadow-lg shadow-orange-200/50">
            <div className="mb-4 inline-block rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 p-3">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
              チャンネルで整理
            </h3>
            <p className="text-gray-600">
              旅行の計画、日々の連絡、大切なメモを別々のチャンネルで管理
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg shadow-orange-200/50">
            <div className="mb-4 inline-block rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 p-3">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
              プライベート空間
            </h3>
            <p className="text-gray-600">
              2人だけの安全な空間で、思い出を共有
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg shadow-orange-200/50">
            <div className="mb-4 inline-block rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 p-3">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
              ストック型
            </h3>
            <p className="text-gray-600">
              過去の思い出もいつでも簡単に見返せる
            </p>
          </div>
        </div>
      </main>

      {/* フッター */}
      <footer className="mt-20 border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-gray-600">
          © 2026 Nook. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
