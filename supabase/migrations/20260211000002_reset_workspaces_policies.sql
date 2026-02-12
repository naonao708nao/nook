-- ============================================
-- Reset workspaces RLS policies
-- ============================================

-- すべての既存ポリシーを削除
DROP POLICY IF EXISTS "Workspace members can view their workspaces" ON public.workspaces;
DROP POLICY IF EXISTS "Users can create workspaces" ON public.workspaces;
DROP POLICY IF EXISTS "Workspace creators can update their workspaces" ON public.workspaces;
DROP POLICY IF EXISTS "Workspace creators can delete their workspaces" ON public.workspaces;

-- 新しいポリシーを作成
-- SELECT: ワークスペースのメンバーは自分のワークスペースを閲覧可能
CREATE POLICY "Workspace members can view their workspaces"
  ON public.workspaces FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.workspace_members
      WHERE workspace_id = workspaces.id
      AND user_id = auth.uid()
    )
  );

-- INSERT: 認証済みユーザーは誰でもワークスペースを作成可能
-- （自分が作成者であることを条件とする）
CREATE POLICY "Users can create workspaces"
  ON public.workspaces FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- UPDATE: ワークスペースの作成者のみが更新可能
CREATE POLICY "Workspace creators can update their workspaces"
  ON public.workspaces FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid());

-- DELETE: ワークスペースの作成者のみが削除可能
CREATE POLICY "Workspace creators can delete their workspaces"
  ON public.workspaces FOR DELETE
  TO authenticated
  USING (created_by = auth.uid());
