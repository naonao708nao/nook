import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function WorkspacePage() {
  const supabase = await createClient();

  // 認証チェック
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // ユーザーのワークスペースを取得
  const { data: memberRecords, error } = await supabase
    .from("workspace_members")
    .select(
      `
      workspaces(*)
    `
    )
    .eq("user_id", user.id);

  if (error) {
    console.error("Error fetching workspaces:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
  }

  const workspaces = memberRecords?.map((record: any) => record.workspaces) ?? [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* ヘッダー */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              ワークスペース
            </h1>
            <p className="text-gray-600">
              大切な人との思い出を整理しましょう
            </p>
          </div>
          <form action="/api/auth/signout" method="POST">
            <button
              type="submit"
              className="rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition-all hover:bg-gray-50"
            >
              ログアウト
            </button>
          </form>
        </div>

        {/* ワークスペース一覧 */}
        {workspaces && workspaces.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {workspaces.map((workspace) => (
              <Link
                key={workspace.id}
                href={`/workspace/${workspace.id}`}
                className="group rounded-3xl bg-white p-6 shadow-lg shadow-orange-200/50 transition-all hover:shadow-xl hover:shadow-orange-200/50"
              >
                <h3 className="mb-2 text-xl font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">
                  {workspace.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {new Date(workspace.created_at).toLocaleDateString("ja-JP")}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-12 text-center shadow-lg shadow-orange-200/50">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 opacity-20" />
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
              ワークスペースがありません
            </h3>
            <p className="mb-6 text-sm text-gray-600">
              大切な人とのワークスペースを作成しましょう
            </p>
            <Link
              href="/workspace/new"
              className="inline-block rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-6 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50"
            >
              ワークスペースを作成
            </Link>
          </div>
        )}

        {/* 新規作成ボタン（既存のワークスペースがある場合） */}
        {workspaces && workspaces.length > 0 && (
          <div className="mt-6 text-center">
            <Link
              href="/workspace/new"
              className="inline-block rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-6 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50"
            >
              新しいワークスペースを作成
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
