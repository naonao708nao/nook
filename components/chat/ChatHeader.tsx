"use client";

import { Channel, Profile } from "@/lib/types";

type ChatHeaderProps = {
  channel?: Channel;
  members?: Profile[];
  onOpenSettings?: () => void;
};

export function ChatHeader({
  channel,
  members = [],
  onOpenSettings,
}: ChatHeaderProps) {
  if (!channel) {
    return (
      <header className="bg-white border-b border-orange-200/50 px-4 py-2 shadow-lg shadow-orange-200/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-100 rounded-2xl animate-pulse"></div>
            <div className="space-y-2">
              <div className="h-4 w-32 bg-orange-100 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white border-b border-orange-200/50 flex flex-col shadow-lg shadow-orange-200/50">
      {/* Top Row - Channel Info and Actions */}
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left - Channel Info */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <button className="flex items-center gap-2 hover:bg-orange-50 px-3 py-1.5 rounded-2xl transition-all duration-200 min-w-0 flex-1 group hover:shadow-lg hover:shadow-orange-200/50">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200/50">
              <span className="text-lg font-semibold text-white">#</span>
            </div>
            <h2 className="font-semibold text-gray-800 text-base truncate tracking-tight">
              {channel.name}
            </h2>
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

          {/* Star/Pin */}
          <button className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50">
            <svg
              className="w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </button>
        </div>

        {/* Right - Action Buttons */}
        <div className="flex items-center gap-1">
          {/* Search */}
          <button className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50" aria-label="Search">
            <svg
              className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Members */}
          <button className="flex items-center gap-1.5 px-3 py-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50">
            <svg
              className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span className="text-sm font-medium text-gray-700 group-hover:text-gray-800 tracking-tight">{members.length}</span>
          </button>

          {/* Notifications */}
          <button className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50" aria-label="Notifications">
            <svg
              className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>

          {/* Settings */}
          {onOpenSettings && (
            <button
              onClick={onOpenSettings}
              className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group hover:shadow-lg hover:shadow-orange-200/50"
              aria-label="Settings"
            >
              <svg
                className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Row - Channel Description / Topic */}
      {channel.description && (
        <div className="px-4 pb-2">
          <div className="flex items-center gap-2 text-sm">
            <button className="text-gray-600 hover:text-gray-800 hover:underline transition-colors truncate">
              {channel.description}
            </button>
          </div>
        </div>
      )}

      {/* Toolbar - Secondary Actions */}
      <div className="border-t border-orange-200/50 px-4 py-2 flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-orange-50 rounded-2xl transition-all duration-200 font-medium tracking-tight">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>すべてのスレッド</span>
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-orange-50 rounded-2xl transition-all duration-200 font-medium tracking-tight">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <span>保存済み</span>
        </button>
        <div className="ml-auto flex items-center gap-1">
          <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-orange-50 rounded-2xl transition-all duration-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
