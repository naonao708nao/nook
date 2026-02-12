-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- Profiles Table
-- ユーザープロフィール（auth.usersと連携）
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text not null,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

-- ============================================
-- Workspaces Table
-- カップルのワークスペース（2人だけの空間）
-- ============================================
create table public.workspaces (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  created_by uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.workspaces enable row level security;

-- Workspaces policies
create policy "Workspace members can view their workspaces"
  on public.workspaces for select
  to authenticated
  using (
    exists (
      select 1 from public.workspace_members
      where workspace_id = workspaces.id
      and user_id = auth.uid()
    )
  );

create policy "Users can create workspaces"
  on public.workspaces for insert
  to authenticated
  with check (auth.uid() = created_by);

create policy "Workspace creators can update their workspaces"
  on public.workspaces for update
  to authenticated
  using (created_by = auth.uid());

create policy "Workspace creators can delete their workspaces"
  on public.workspaces for delete
  to authenticated
  using (created_by = auth.uid());

-- ============================================
-- Workspace Members Table
-- ワークスペースのメンバー（中間テーブル）
-- ============================================
create table public.workspace_members (
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (workspace_id, user_id)
);

-- Enable RLS
alter table public.workspace_members enable row level security;

-- Workspace members policies
create policy "Workspace members can view members"
  on public.workspace_members for select
  to authenticated
  using (
    exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = workspace_members.workspace_id
      and wm.user_id = auth.uid()
    )
  );

create policy "Workspace creators can add members"
  on public.workspace_members for insert
  to authenticated
  with check (
    exists (
      select 1 from public.workspaces
      where id = workspace_id
      and created_by = auth.uid()
    )
  );

create policy "Members can leave workspaces"
  on public.workspace_members for delete
  to authenticated
  using (user_id = auth.uid());

-- ============================================
-- Channels Table
-- ワークスペース内のチャンネル
-- ============================================
create table public.channels (
  id uuid default uuid_generate_v4() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  name text not null,
  description text,
  created_by uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.channels enable row level security;

-- Channels policies
create policy "Workspace members can view channels"
  on public.channels for select
  to authenticated
  using (
    exists (
      select 1 from public.workspace_members
      where workspace_id = channels.workspace_id
      and user_id = auth.uid()
    )
  );

create policy "Workspace members can create channels"
  on public.channels for insert
  to authenticated
  with check (
    exists (
      select 1 from public.workspace_members
      where workspace_id = channels.workspace_id
      and user_id = auth.uid()
    )
  );

create policy "Channel creators can update their channels"
  on public.channels for update
  to authenticated
  using (created_by = auth.uid());

create policy "Channel creators can delete their channels"
  on public.channels for delete
  to authenticated
  using (created_by = auth.uid());

-- ============================================
-- Messages Table
-- チャンネル内のメッセージ
-- ============================================
create table public.messages (
  id uuid default uuid_generate_v4() primary key,
  channel_id uuid references public.channels(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.messages enable row level security;

-- Messages policies
create policy "Channel members can view messages"
  on public.messages for select
  to authenticated
  using (
    exists (
      select 1 from public.channels c
      join public.workspace_members wm on wm.workspace_id = c.workspace_id
      where c.id = messages.channel_id
      and wm.user_id = auth.uid()
    )
  );

create policy "Workspace members can create messages"
  on public.messages for insert
  to authenticated
  with check (
    exists (
      select 1 from public.channels c
      join public.workspace_members wm on wm.workspace_id = c.workspace_id
      where c.id = channel_id
      and wm.user_id = auth.uid()
    )
  );

create policy "Message authors can update their messages"
  on public.messages for update
  to authenticated
  using (user_id = auth.uid());

create policy "Message authors can delete their messages"
  on public.messages for delete
  to authenticated
  using (user_id = auth.uid());

-- ============================================
-- Indexes
-- パフォーマンス最適化のためのインデックス
-- ============================================
create index workspace_members_user_id_idx on public.workspace_members(user_id);
create index workspace_members_workspace_id_idx on public.workspace_members(workspace_id);
create index channels_workspace_id_idx on public.channels(workspace_id);
create index messages_channel_id_idx on public.messages(channel_id);
create index messages_user_id_idx on public.messages(user_id);
create index messages_created_at_idx on public.messages(created_at desc);

-- ============================================
-- Functions
-- 自動更新のためのトリガー関数
-- ============================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
create trigger profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create trigger workspaces_updated_at
  before update on public.workspaces
  for each row
  execute function public.handle_updated_at();

create trigger channels_updated_at
  before update on public.channels
  for each row
  execute function public.handle_updated_at();

create trigger messages_updated_at
  before update on public.messages
  for each row
  execute function public.handle_updated_at();

-- ============================================
-- Function to handle new user signup
-- 新規ユーザー登録時に自動でプロフィールを作成
-- ============================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
