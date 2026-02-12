"use client";

import { Channel, Workspace, Profile } from "@/lib/types";
import { useState } from "react";

type SidebarProps = {
  channels: Channel[];
  currentChannelId?: string;
  workspace?: Workspace;
  currentUser?: Profile;
  onChannelSelect: (channelId: string) => void;
};

export function Sidebar({
  channels,
  currentChannelId,
  workspace,
  currentUser,
  onChannelSelect,
}: SidebarProps) {
  const [channelsExpanded, setChannelsExpanded] = useState(true);
  const [dmsExpanded, setDmsExpanded] = useState(true);

  return (
    <aside className="w-64 bg-gradient-to-b from-orange-100 to-pink-100 border-r border-orange-200/50 flex flex-col h-full">
      {/* Workspace Header */}
      <div className="px-4 py-3 border-b border-orange-200/50">
        <button className="w-full flex items-center justify-between hover:bg-white/40 rounded-2xl px-3 py-2 transition-all duration-200 group">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-200/50">
              <span className="text-white font-semibold text-lg tracking-tight">
                {workspace?.name?.[0] || "N"}
              </span>
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h1 className="font-semibold text-gray-800 text-base truncate tracking-tight">
                {workspace?.name || "Nook"}
              </h1>
            </div>
          </div>
          <svg
            className="w-4 h-4 text-gray-500 group-hover:text-gray-700 flex-shrink-0 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-3">
        {/* Quick Actions */}
        <div className="px-3 mb-4 space-y-1">
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/40 rounded-2xl text-sm transition-all duration-200 text-gray-700 hover:text-gray-800 group hover:shadow-lg hover:shadow-orange-200/50">
            <div className="w-8 h-8 bg-orange-200/50 rounded-2xl flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="font-medium tracking-tight">スレッド</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/40 rounded-2xl text-sm transition-all duration-200 text-gray-700 hover:text-gray-800 group hover:shadow-lg hover:shadow-orange-200/50">
            <div className="w-8 h-8 bg-orange-200/50 rounded-2xl flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <span className="font-medium tracking-tight">保存済み</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/40 rounded-2xl text-sm transition-all duration-200 text-gray-700 hover:text-gray-800 group hover:shadow-lg hover:shadow-orange-200/50">
            <div className="w-8 h-8 bg-orange-200/50 rounded-2xl flex items-center justify-center transition-colors">
              <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <span className="font-medium tracking-tight">メンバー</span>
          </button>
        </div>

        {/* Channels Section */}
        <div className="mb-4">
          <button
            onClick={() => setChannelsExpanded(!channelsExpanded)}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-white/30 transition-all duration-200 rounded-2xl mx-2 group"
          >
            <svg
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                channelsExpanded ? "rotate-90" : ""
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-gray-700 group-hover:text-gray-800 font-semibold tracking-tight">
              チャンネル
            </span>
          </button>

          {channelsExpanded && (
            <div className="mt-1 space-y-0.5">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => onChannelSelect(channel.id)}
                  className={`w-full flex items-center gap-2 px-4 py-2 text-sm transition-all duration-200 mx-2 rounded-2xl group ${
                    currentChannelId === channel.id
                      ? "bg-gradient-to-r from-orange-400 to-pink-400 text-white shadow-lg shadow-orange-200/50"
                      : "text-gray-700 hover:bg-white/40 hover:text-gray-800 hover:shadow-lg hover:shadow-orange-200/50"
                  }`}
                >
                  <span className={`text-base ${currentChannelId === channel.id ? "text-white/90" : "text-gray-500 group-hover:text-gray-700"}`}>#</span>
                  <span className="flex-1 text-left truncate font-medium tracking-tight">{channel.name}</span>
                  {currentChannelId === channel.id && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </button>
              ))}
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-white/40 transition-all duration-200 mx-2 rounded-2xl group">
                <div className="w-5 h-5 rounded-2xl bg-orange-200/50 group-hover:bg-orange-200/70 flex items-center justify-center transition-colors">
                  <svg className="w-3 h-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="tracking-tight">チャンネルを追加</span>
              </button>
            </div>
          )}
        </div>

        {/* Direct Messages Section */}
        <div>
          <button
            onClick={() => setDmsExpanded(!dmsExpanded)}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-white/30 transition-all duration-200 rounded-2xl mx-2 group"
          >
            <svg
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                dmsExpanded ? "rotate-90" : ""
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-gray-700 group-hover:text-gray-800 font-semibold tracking-tight">
              ダイレクトメッセージ
            </span>
          </button>

          {dmsExpanded && (
            <div className="mt-1 space-y-0.5">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-white/40 hover:text-gray-800 transition-all duration-200 mx-2 rounded-2xl group hover:shadow-lg hover:shadow-orange-200/50">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center text-xs flex-shrink-0 relative shadow-lg shadow-orange-200/50">
                  <span className="text-white font-semibold">P</span>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-orange-100 rounded-full"></div>
                </div>
                <span className="flex-1 text-left truncate font-medium tracking-tight">パートナー</span>
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-white/40 transition-all duration-200 mx-2 rounded-2xl group">
                <div className="w-5 h-5 rounded-2xl bg-orange-200/50 group-hover:bg-orange-200/70 flex items-center justify-center transition-colors">
                  <svg className="w-3 h-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="tracking-tight">メンバーを追加</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Profile */}
      <div className="border-t border-orange-200/50 p-3">
        <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/40 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center text-sm flex-shrink-0 relative shadow-lg shadow-orange-200/50">
            <span className="text-white font-semibold">
              {currentUser?.display_name?.[0] || "U"}
            </span>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-orange-100 rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-semibold text-gray-800 truncate tracking-tight">
              {currentUser?.display_name || "User"}
            </div>
            <div className="text-xs text-gray-600 truncate flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              オンライン
            </div>
          </div>
        </button>
      </div>
    </aside>
  );
}
