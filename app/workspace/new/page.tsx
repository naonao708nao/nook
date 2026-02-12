"use client";

export const dynamic = "force-dynamic";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createWorkspace } from "./actions";

export default function NewWorkspacePage() {
  const [workspaceName, setWorkspaceName] = useState("");
  const [partnerEmail, setPartnerEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await createWorkspace(workspaceName, partnerEmail || undefined);

      if (result.error) {
        setError(result.error);
      } else if (result.workspaceId) {
        // 作成したワークスペースへリダイレクト
        router.push(`/workspace/${result.workspaceId}`);
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ワークスペースの作成に失敗しました"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link
            href="/workspace"
            className="mb-4 inline-flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            戻る
          </Link>
          <h1 className="mb-2 text-3xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            ワークスペースを作成
          </h1>
          <p className="text-gray-600">
            大切な人との思い出を整理する空間を作りましょう
          </p>
        </div>

        {/* 作成フォーム */}
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-orange-200/50">
          <form onSubmit={handleCreate} className="space-y-6">
            {/* エラーメッセージ */}
            {error && (
              <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* ワークスペース名 */}
            <div>
              <label
                htmlFor="workspaceName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                ワークスペース名<span className="text-red-500">*</span>
              </label>
              <input
                id="workspaceName"
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="例: カップルの思い出"
              />
              <p className="mt-2 text-xs text-gray-500">
                2人の関係性や目的を表す名前をつけましょう
              </p>
            </div>

            {/* パートナーのメールアドレス（オプション） */}
            <div>
              <label
                htmlFor="partnerEmail"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                パートナーのメールアドレス（後で招待可能）
              </label>
              <input
                id="partnerEmail"
                type="email"
                value={partnerEmail}
                onChange={(e) => setPartnerEmail(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
                placeholder="partner@example.com"
              />
              <p className="mt-2 text-xs text-gray-500">
                パートナーに招待メールを送信します（この機能は後日実装予定）
              </p>
            </div>

            {/* 作成ボタン */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-4 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "作成中..." : "ワークスペースを作成"}
            </button>
          </form>
        </div>

        {/* 説明 */}
        <div className="mt-6 rounded-2xl bg-white p-4 text-sm text-gray-600">
          <p className="mb-2 font-medium text-gray-800">作成後に：</p>
          <ul className="space-y-1 text-xs">
            <li>• デフォルトで「一般」チャンネルが作成されます</li>
            <li>• 好きなだけチャンネルを追加できます</li>
            <li>• パートナーを招待して2人だけの空間に</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
