// Database types based on Supabase schema

export type Profile = {
  id: string;
  display_name: string;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Workspace = {
  id: string;
  name: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type WorkspaceMember = {
  workspace_id: string;
  user_id: string;
  joined_at: string;
};

export type Channel = {
  id: string;
  workspace_id: string;
  name: string;
  description: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: string;
  channel_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
};

// Extended types with relations
export type MessageWithProfile = Message & {
  profile: Profile;
};

export type ChannelWithDetails = Channel & {
  workspace: Workspace;
  message_count?: number;
  last_message?: Message;
};
