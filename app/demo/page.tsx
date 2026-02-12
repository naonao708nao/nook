"use client";

import { useState } from "react";
import {
  Sidebar,
  ChatHeader,
  MessageList,
  MessageInput,
} from "@/components/chat";
import { Channel, Workspace, MessageWithProfile } from "@/lib/types";

// Mock data
const mockWorkspace: Workspace = {
  id: "1",
  name: "私たちのNook",
  created_by: "user1",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const mockChannels: Channel[] = [
  {
    id: "1",
    workspace_id: "1",
    name: "日常会話",
    description: "毎日の出来事を話そう",
    created_by: "user1",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    workspace_id: "1",
    name: "思い出",
    description: "大切な思い出を残す場所",
    created_by: "user1",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    workspace_id: "1",
    name: "計画",
    description: "デートや旅行の計画",
    created_by: "user2",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const mockMessages: MessageWithProfile[] = [
  {
    id: "1",
    channel_id: "1",
    user_id: "user1",
    content: "おはよう！今日はいい天気だね☀️",
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    profile: {
      id: "user1",
      display_name: "あなた",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "2",
    channel_id: "1",
    user_id: "user2",
    content: "おはよう！本当に良い天気だね",
    created_at: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    profile: {
      id: "user2",
      display_name: "パートナー",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "3",
    channel_id: "1",
    user_id: "user2",
    content: "今日の夜、一緒にご飯食べに行かない？",
    created_at: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    profile: {
      id: "user2",
      display_name: "パートナー",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "4",
    channel_id: "1",
    user_id: "user1",
    content: "いいね！どこ行く？🍽️",
    created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    profile: {
      id: "user1",
      display_name: "あなた",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "5",
    channel_id: "1",
    user_id: "user2",
    content: "あの新しくできたイタリアンはどう？\n前から気になってたんだよね",
    created_at: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    profile: {
      id: "user2",
      display_name: "パートナー",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
  {
    id: "6",
    channel_id: "1",
    user_id: "user1",
    content: "いいね！予約しておくよ 🎉",
    created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    profile: {
      id: "user1",
      display_name: "あなた",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  },
];

const mockProfiles = [
  {
    id: "user1",
    display_name: "あなた",
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "user2",
    display_name: "パートナー",
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function DemoPage() {
  const [currentChannelId, setCurrentChannelId] = useState("1");
  const [messages, setMessages] = useState(mockMessages);

  const currentChannel = mockChannels.find((c) => c.id === currentChannelId);

  const handleSendMessage = async (content: string) => {
    // Simulate sending a message
    const newMessage: MessageWithProfile = {
      id: Date.now().toString(),
      channel_id: currentChannelId,
      user_id: "user1",
      content,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      profile: mockProfiles[0],
    };

    setMessages([...messages, newMessage]);

    // Simulate a reply after 2 seconds
    setTimeout(() => {
      const replyMessage: MessageWithProfile = {
        id: (Date.now() + 1).toString(),
        channel_id: currentChannelId,
        user_id: "user2",
        content: "それいいね！ 😊",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        profile: mockProfiles[1],
      };
      setMessages((prev) => [...prev, replyMessage]);
    }, 2000);
  };

  return (
    <div className="flex h-screen">
      <Sidebar
        channels={mockChannels}
        currentChannelId={currentChannelId}
        workspace={mockWorkspace}
        currentUser={mockProfiles[0]}
        onChannelSelect={setCurrentChannelId}
      />

      <main className="flex-1 flex flex-col bg-gradient-to-br from-orange-50 to-pink-50">
        <ChatHeader channel={currentChannel} members={mockProfiles} />

        <MessageList messages={messages} currentUserId="user1" />

        <MessageInput
          onSendMessage={handleSendMessage}
          channelName={currentChannel?.name}
        />
      </main>
    </div>
  );
}
