"use client";

import { useState, FormEvent } from "react";

type ChannelModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, description: string) => Promise<void>;
};

export function ChannelModal({ isOpen, onClose, onSubmit }: ChannelModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await onSubmit(name, description);
      setName("");
      setDescription("");
      onClose();
    } catch (error) {
      console.error("Error creating channel:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            新しいチャンネル
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* チャンネル名 */}
          <div>
            <label
              htmlFor="channelName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              チャンネル名<span className="text-red-500">*</span>
            </label>
            <input
              id="channelName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
              placeholder="例: 旅行計画"
            />
          </div>

          {/* 説明 */}
          <div>
            <label
              htmlFor="channelDescription"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              説明（任意）
            </label>
            <textarea
              id="channelDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-2xl border border-gray-200 px-4 py-3 transition-all focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
              placeholder="このチャンネルの用途を説明しましょう"
            />
          </div>

          {/* ボタン */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 px-4 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-orange-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "作成中..." : "作成"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
