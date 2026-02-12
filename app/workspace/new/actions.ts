"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createWorkspace(workspaceName: string, partnerEmail?: string) {
  const supabase = await createClient();

  console.log("=== Server Action: createWorkspace ===");

  // 現在のユーザーを取得
  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("Server: User fetched:", user?.id);

  if (!user) {
    console.error("Server: No user found");
    return { error: "ログインが必要です" };
  }

  // サーバー側でauth.uid()を確認
  const { data: debugData, error: debugError } = await supabase.rpc("debug_auth_uid");
  console.log("Server: Debug auth.uid():", debugData);
  if (debugError) {
    console.error("Server: Debug RPC error:", debugError);
  }

  try {
    // プロフィールが存在するか確認
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    // プロフィールが存在しない場合は作成
    if (!profile) {
      const displayName = user.user_metadata?.display_name || user.email?.split("@")[0] || "ユーザー";

      const { error: profileError } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          display_name: displayName,
          avatar_url: user.user_metadata?.avatar_url || null,
        });

      if (profileError) {
        console.error("Profile creation error:", profileError);
        return { error: `プロフィール作成に失敗: ${profileError.message}` };
      }
    }

    // ワークスペースを作成
    const { data: workspace, error: workspaceError } = await supabase
      .from("workspaces")
      .insert({
        name: workspaceName,
        created_by: user.id,
      })
      .select()
      .single();

    if (workspaceError) {
      console.error("Workspace creation error:", workspaceError);
      return { error: `ワークスペースの作成に失敗: ${workspaceError.message}` };
    }

    // 作成者をメンバーに追加
    const { error: memberError } = await supabase
      .from("workspace_members")
      .insert({
        workspace_id: workspace.id,
        user_id: user.id,
      });

    if (memberError) {
      console.error("Member addition error:", memberError);
      return { error: `メンバー追加に失敗: ${memberError.message}` };
    }

    // デフォルトチャンネルを作成
    const { error: channelError } = await supabase.from("channels").insert({
      workspace_id: workspace.id,
      name: "一般",
      description: "雑談や日常会話用のチャンネル",
      created_by: user.id,
    });

    if (channelError) {
      console.error("Channel creation error:", channelError);
      return { error: `チャンネル作成に失敗: ${channelError.message}` };
    }

    // パートナーが指定されている場合、招待処理（オプション）
    if (partnerEmail) {
      // TODO: パートナー招待メール送信機能を実装
      console.log("Partner email:", partnerEmail);
    }

    // キャッシュを無効化
    revalidatePath("/workspace");

    return { success: true, workspaceId: workspace.id };
  } catch (err) {
    console.error("Unexpected error:", err);
    return { error: err instanceof Error ? err.message : "予期しないエラーが発生しました" };
  }
}
