-- ============================================
-- Simplify workspace_members RLS policy to avoid recursion
-- ============================================

-- 2つ目のポリシーを削除（これも無限再帰の原因となる）
drop policy if exists "Workspace members can view other members in same workspace" on public.workspace_members;

-- シンプルなポリシーのみを使用
-- ユーザーは自分自身のメンバーシップレコードを常に閲覧可能
-- （このポリシーは既に存在するため、念のため再作成）
drop policy if exists "Users can view their own memberships" on public.workspace_members;

create policy "Users can view their own memberships"
  on public.workspace_members for select
  to authenticated
  using (user_id = auth.uid());
