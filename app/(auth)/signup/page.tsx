"use client";

export const dynamic = "force-dynamic";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // パスワード確認
    if (password !== confirmPassword) {
      setError("パスワードが一致しません");
      return;
    }

    // パスワードの長さチェック
    if (password.length < 6) {
      setError("パスワードは6文字以上で入力してください");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName,
          },
          // 開発環境ではメール確認をスキップ
          emailRedirectTo: `${window.location.origin}/workspace`,
        },
      });

      if (error) throw error;

      // 成功したらワークスペースページへ
      router.push("/workspace");
      router.refresh();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "アカウント作成に失敗しました";

      // レート制限エラーの場合は分かりやすいメッセージに
      if (errorMessage.includes("rate limit")) {
        setError("メール送信の制限に達しました。しばらく待ってから再度お試しください。");
      } else {
        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* ロゴとタイトル */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Nook
          </h1>
          <p className="text-gray-600">思い出が混ざらない、消えない</p>
        </div>

        {/* サインアップフォーム */}
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-orange-200/50">
          <form onSubmit={handleSignup} className="space-y-6">
            {/* エラーメッセージ */}
            {error && (
              <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* 表示名 */}
            <div>
              <label
                htmlFor="displayName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                表示名
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="山田太郎"
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="example@email.com"
              />
            </div>

            {/* パスワード */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                パスワード
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="6文字以上"
              />
            </div>

            {/* パスワード確認 */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                パスワード（確認）
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="もう一度入力"
              />
            </div>

            {/* サインアップボタン */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-4 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "作成中..." : "アカウントを作成"}
            </button>
          </form>

          {/* ログインリンク */}
          <div className="mt-6 text-center text-sm text-gray-600">
            すでにアカウントをお持ちですか？{" "}
            <Link
              href="/login"
              className="font-medium text-orange-500 hover:text-orange-600 transition-colors"
            >
              ログイン
            </Link>
          </div>
        </div>

        {/* デモリンク */}
        <div className="mt-4 text-center">
          <Link
            href="/demo"
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            デモを見る
          </Link>
        </div>
      </div>
    </div>
  );
}
