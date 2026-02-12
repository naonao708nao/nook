"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Sidebar,
  ChatHeader,
  MessageList,
  MessageInput,
  ChannelModal,
} from "@/components/chat";
import type {
  Workspace,
  Channel,
  MessageWithProfile,
  Profile,
} from "@/lib/types";

export default function WorkspaceChatPage() {
  const params = useParams();
  const router = useRouter();
  const workspaceId = params.id as string;
  const supabase = createClient();

  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [currentChannel, setCurrentChannel] = useState<Channel | null>(null);
  const [messages, setMessages] = useState<MessageWithProfile[]>([]);
  const [members, setMembers] = useState<Profile[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChannelModalOpen, setIsChannelModalOpen] = useState(false);

  // 初期データ読み込み
  useEffect(() => {
    const loadData = async () => {
      try {
        // ユーザー認証確認
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.push("/login");
          return;
        }
        setCurrentUserId(user.id);

        // ワークスペース情報取得
        const { data: workspaceData, error: workspaceError } = await supabase
          .from("workspaces")
          .select("*")
          .eq("id", workspaceId)
          .single();

        if (workspaceError || !workspaceData) {
          console.error("Workspace not found:", workspaceError);
          router.push("/workspace");
          return;
        }
        setWorkspace(workspaceData);

        // チャンネル一覧取得
        const { data: channelsData, error: channelsError } = await supabase
          .from("channels")
          .select("*")
          .eq("workspace_id", workspaceId)
          .order("created_at", { ascending: true });

        if (channelsError) {
          console.error("Error fetching channels:", channelsError);
        } else {
          setChannels(channelsData || []);
          if (channelsData && channelsData.length > 0) {
            setCurrentChannel(channelsData[0]);
          }
        }

        // メンバー一覧取得
        const { data: membersData, error: membersError } = await supabase
          .from("workspace_members")
          .select(
            `
            profiles (*)
          `
          )
          .eq("workspace_id", workspaceId);

        if (membersError) {
          console.error("Error fetching members:", membersError);
        } else {
          const memberProfiles = membersData
            ?.map((m: any) => m.profiles)
            .filter(Boolean);
          setMembers(memberProfiles || []);
        }
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [workspaceId, router, supabase]);

  // メッセージ読み込み
  useEffect(() => {
    if (!currentChannel) return;

    const loadMessages = async () => {
      const { data, error } = await supabase
        .from("messages")
        .select(
          `
          *,
          profile:profiles (*)
        `
        )
        .eq("channel_id", currentChannel.id)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error fetching messages:", error);
      } else {
        setMessages(data || []);
      }
    };

    loadMessages();

    // リアルタイム更新の購読
    const channel = supabase
      .channel(`messages:${currentChannel.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `channel_id=eq.${currentChannel.id}`,
        },
        async (payload) => {
          // 新しいメッセージを取得（プロフィール情報付き）
          const { data } = await supabase
            .from("messages")
            .select(
              `
              *,
              profile:profiles (*)
            `
            )
            .eq("id", payload.new.id)
            .single();

          if (data) {
            setMessages((prev) => [...prev, data]);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentChannel, supabase]);

  // メッセージ送信
  const handleSendMessage = async (content: string) => {
    if (!currentChannel || !currentUserId) return;

    const { error } = await supabase.from("messages").insert({
      channel_id: currentChannel.id,
      user_id: currentUserId,
      content,
    });

    if (error) {
      console.error("Error sending message:", error);
    }
  };

  // チャンネル選択
  const handleChannelSelect = (channelId: string) => {
    const channel = channels.find((c) => c.id === channelId);
    if (channel) {
      setCurrentChannel(channel);
    }
  };

  // チャンネル作成
  const handleCreateChannel = async (name: string, description: string) => {
    if (!currentUserId) return;

    const { data, error } = await supabase
      .from("channels")
      .insert({
        workspace_id: workspaceId,
        name,
        description: description || null,
        created_by: currentUserId,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating channel:", error);
      throw error;
    }

    if (data) {
      setChannels((prev) => [...prev, data]);
      setCurrentChannel(data);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="text-gray-600">読み込み中...</div>
      </div>
    );
  }

  if (!workspace) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      {/* サイドバー */}
      <Sidebar
        channels={channels}
        currentChannelId={currentChannel?.id}
        workspace={workspace}
        onChannelSelect={handleChannelSelect}
      />

      {/* メインチャットエリア */}
      <div className="flex flex-1 flex-col">
        {currentChannel ? (
          <>
            <ChatHeader channel={currentChannel} members={members} />
            <MessageList
              messages={messages}
              currentUserId={currentUserId || undefined}
              isLoading={false}
            />
            <MessageInput
              onSendMessage={handleSendMessage}
              disabled={!currentChannel}
            />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <h3 className="mb-2 text-lg font-semibold text-gray-800">
                チャンネルがありません
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                まずはチャンネルを作成しましょう
              </p>
              <button
                onClick={() => setIsChannelModalOpen(true)}
                className="rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-6 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50"
              >
                チャンネルを作成
              </button>
            </div>
          </div>
        )}
      </div>

      {/* チャンネル作成モーダル */}
      <ChannelModal
        isOpen={isChannelModalOpen}
        onClose={() => setIsChannelModalOpen(false)}
        onSubmit={handleCreateChannel}
      />
    </div>
  );
}
