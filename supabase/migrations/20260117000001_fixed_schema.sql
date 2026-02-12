-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- STEP 1: Create all tables first
-- ============================================

-- Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text not null,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Workspaces Table
create table if not exists public.workspaces (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  created_by uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Workspace Members Table
create table if not exists public.workspace_members (
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (workspace_id, user_id)
);

-- Channels Table
create table if not exists public.channels (
  id uuid default uuid_generate_v4() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  name text not null,
  description text,
  created_by uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Messages Table
create table if not exists public.messages (
  id uuid default uuid_generate_v4() primary key,
  channel_id uuid references public.channels(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================
-- STEP 2: Create indexes
-- ============================================
create index if not exists workspace_members_user_id_idx on public.workspace_members(user_id);
create index if not exists workspace_members_workspace_id_idx on public.workspace_members(workspace_id);
create index if not exists channels_workspace_id_idx on public.channels(workspace_id);
create index if not exists messages_channel_id_idx on public.messages(channel_id);
create index if not exists messages_user_id_idx on public.messages(user_id);
create index if not exists messages_created_at_idx on public.messages(created_at desc);

-- ============================================
-- STEP 3: Enable RLS on all tables
-- ============================================
alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.channels enable row level security;
alter table public.messages enable row level security;

-- ============================================
-- STEP 4: Create RLS policies
-- ============================================

-- Profiles policies
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'profiles' and policyname = 'Public profiles are viewable by authenticated users'
  ) then
    create policy "Public profiles are viewable by authenticated users"
      on public.profiles for select
      to authenticated
      using (true);
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'profiles' and policyname = 'Users can insert their own profile'
  ) then
    create policy "Users can insert their own profile"
      on public.profiles for insert
      to authenticated
      with check (auth.uid() = id);
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'profiles' and policyname = 'Users can update their own profile'
  ) then
    create policy "Users can update their own profile"
      on public.profiles for update
      to authenticated
      using (auth.uid() = id);
  end if;
end $$;

-- Workspaces policies
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspaces' and policyname = 'Workspace members can view their workspaces'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspaces' and policyname = 'Users can create workspaces'
  ) then
    create policy "Users can create workspaces"
      on public.workspaces for insert
      to authenticated
      with check (auth.uid() = created_by);
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspaces' and policyname = 'Workspace creators can update their workspaces'
  ) then
    create policy "Workspace creators can update their workspaces"
      on public.workspaces for update
      to authenticated
      using (created_by = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspaces' and policyname = 'Workspace creators can delete their workspaces'
  ) then
    create policy "Workspace creators can delete their workspaces"
      on public.workspaces for delete
      to authenticated
      using (created_by = auth.uid());
  end if;
end $$;

-- Workspace members policies
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspace_members' and policyname = 'Workspace members can view members'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspace_members' and policyname = 'Workspace creators can add members'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'workspace_members' and policyname = 'Members can leave workspaces'
  ) then
    create policy "Members can leave workspaces"
      on public.workspace_members for delete
      to authenticated
      using (user_id = auth.uid());
  end if;
end $$;

-- Channels policies
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'channels' and policyname = 'Workspace members can view channels'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'channels' and policyname = 'Workspace members can create channels'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'channels' and policyname = 'Channel creators can update their channels'
  ) then
    create policy "Channel creators can update their channels"
      on public.channels for update
      to authenticated
      using (created_by = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'channels' and policyname = 'Channel creators can delete their channels'
  ) then
    create policy "Channel creators can delete their channels"
      on public.channels for delete
      to authenticated
      using (created_by = auth.uid());
  end if;
end $$;

-- Messages policies
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'messages' and policyname = 'Channel members can view messages'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'messages' and policyname = 'Workspace members can create messages'
  ) then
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
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'messages' and policyname = 'Message authors can update their messages'
  ) then
    create policy "Message authors can update their messages"
      on public.messages for update
      to authenticated
      using (user_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'messages' and policyname = 'Message authors can delete their messages'
  ) then
    create policy "Message authors can delete their messages"
      on public.messages for delete
      to authenticated
      using (user_id = auth.uid());
  end if;
end $$;

-- ============================================
-- STEP 5: Create functions and triggers
-- ============================================

-- Function for updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

drop trigger if exists workspaces_updated_at on public.workspaces;
create trigger workspaces_updated_at
  before update on public.workspaces
  for each row
  execute function public.handle_updated_at();

drop trigger if exists channels_updated_at on public.channels;
create trigger channels_updated_at
  before update on public.channels
  for each row
  execute function public.handle_updated_at();

drop trigger if exists messages_updated_at on public.messages;
create trigger messages_updated_at
  before update on public.messages
  for each row
  execute function public.handle_updated_at();

-- Function to handle new user signup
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
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
