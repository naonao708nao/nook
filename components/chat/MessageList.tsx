"use client";

import { MessageWithProfile } from "@/lib/types";
import { useEffect, useRef, useState } from "react";

type MessageListProps = {
  messages: MessageWithProfile[];
  currentUserId?: string;
  isLoading?: boolean;
};

export function MessageList({
  messages,
  currentUserId,
  isLoading = false,
}: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (diffInHours < 48) {
      return "昨日 " + date.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      return date.toLocaleDateString("ja-JP", {
        month: "short",
        day: "numeric",
      }) + " " + date.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="text-center">
          <div className="w-12 h-12 bg-orange-200 rounded-2xl animate-pulse mx-auto mb-3"></div>
          <p className="text-sm text-gray-600">メッセージを読み込んでいます...</p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-200 to-pink-200 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-200/50">
            <svg
              className="w-10 h-10 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-gray-800 mb-2 tracking-tight">
            はじめましょう
          </h3>
          <p className="text-sm text-gray-600">
            最初のメッセージを送信して、会話を始めましょう！
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-br from-orange-50 to-pink-50">
      <div className="max-w-5xl mx-auto py-6">
        {messages.map((message, index) => {
          const isOwnMessage = message.user_id === currentUserId;
          const showAvatar =
            index === 0 || messages[index - 1].user_id !== message.user_id;
          const showName = showAvatar;

          return (
            <div
              key={message.id}
              className="group relative hover:bg-white/50 transition-all duration-200 rounded-2xl"
              onMouseEnter={() => setHoveredMessageId(message.id)}
              onMouseLeave={() => setHoveredMessageId(null)}
            >
              <div className="px-6 py-3 flex gap-3">
                {/* Avatar */}
                <div className="flex-shrink-0 w-10 pt-0.5">
                  {showAvatar ? (
                    message.profile.avatar_url ? (
                      <img
                        src={message.profile.avatar_url}
                        alt={message.profile.display_name}
                        className="w-10 h-10 rounded-full object-cover shadow-lg shadow-orange-200/50"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-orange-200/50 ${
                          isOwnMessage
                            ? "bg-gradient-to-br from-orange-400 to-pink-400"
                            : "bg-gradient-to-br from-gray-400 to-gray-500"
                        }`}
                      >
                        {getInitials(message.profile.display_name)}
                      </div>
                    )
                  ) : null}
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                  {showName && (
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-semibold text-gray-800 text-sm hover:underline cursor-pointer tracking-tight">
                        {message.profile.display_name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatTime(message.created_at)}
                      </span>
                    </div>
                  )}

                  <div className="text-gray-800 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
                    {message.content}
                  </div>
                </div>

                {/* Hover Actions */}
                {hoveredMessageId === message.id && (
                  <div className="absolute top-0 right-6 -mt-2 bg-white/95 backdrop-blur-sm border border-orange-200/50 rounded-2xl shadow-lg shadow-orange-200/50 flex items-center gap-0.5 px-1 py-1">
                    {/* Add Reaction */}
                    <button
                      className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group/btn"
                      title="リアクションを追加"
                    >
                      <svg
                        className="w-4 h-4 text-gray-500 group-hover/btn:text-orange-500 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>

                    {/* Reply in Thread */}
                    <button
                      className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group/btn"
                      title="スレッドで返信"
                    >
                      <svg
                        className="w-4 h-4 text-gray-500 group-hover/btn:text-orange-500 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                        />
                      </svg>
                    </button>

                    {/* Share */}
                    <button
                      className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group/btn"
                      title="共有"
                    >
                      <svg
                        className="w-4 h-4 text-gray-500 group-hover/btn:text-orange-500 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>

                    {/* More */}
                    <button
                      className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group/btn"
                      title="その他"
                    >
                      <svg
                        className="w-4 h-4 text-gray-500 group-hover/btn:text-gray-700 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
