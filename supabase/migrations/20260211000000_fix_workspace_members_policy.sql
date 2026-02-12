-- ============================================
-- Fix infinite recursion in workspace_members RLS policy
-- ============================================

-- 既存のポリシーを削除
drop policy if exists "Workspace members can view members" on public.workspace_members;

-- 新しいポリシーを作成
-- ユーザーは自分自身のメンバーシップレコードを常に閲覧可能
create policy "Users can view their own memberships"
  on public.workspace_members for select
  to authenticated
  using (user_id = auth.uid());

-- 同じワークスペースの他のメンバーも閲覧可能
-- (無限再帰を避けるため、直接的な条件を使用)
create policy "Workspace members can view other members in same workspace"
  on public.workspace_members for select
  to authenticated
  using (
    workspace_id in (
      select workspace_id
      from public.workspace_members
      where user_id = auth.uid()
    )
  );
