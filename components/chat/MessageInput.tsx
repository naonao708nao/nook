"use client";

import { useState, useRef, KeyboardEvent } from "react";

type MessageInputProps = {
  onSendMessage: (content: string) => void | Promise<void>;
  disabled?: boolean;
  placeholder?: string;
  channelName?: string;
};

export function MessageInput({
  onSendMessage,
  disabled = false,
  placeholder,
  channelName,
}: MessageInputProps) {
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const defaultPlaceholder = channelName
    ? `#${channelName} へメッセージを送信...`
    : "メッセージを入力...";

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!content.trim() || isSending || disabled) return;

    const messageContent = content.trim();
    setContent("");
    setIsSending(true);

    try {
      await onSendMessage(messageContent);
    } catch (error) {
      console.error("Failed to send message:", error);
      setContent(messageContent);
    } finally {
      setIsSending(false);
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
        textareaRef.current.focus();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200
      )}px`;
    }
  };

  return (
    <div className="border-t border-orange-200/50 bg-white px-5 py-4">
      <form onSubmit={handleSubmit}>
        {/* Input Area */}
        <div className="border border-orange-200/50 rounded-2xl focus-within:border-orange-400 focus-within:shadow-lg focus-within:shadow-orange-200/50 transition-all duration-200 bg-white">
          {/* Main Text Area */}
          <div className="px-4 py-3">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              disabled={disabled || isSending}
              placeholder={placeholder || defaultPlaceholder}
              rows={1}
              className="w-full bg-transparent resize-none outline-none text-gray-800 placeholder-gray-400 text-sm max-h-[200px]"
            />
          </div>

          {/* Formatting Toolbar */}
          <div className="border-t border-orange-200/50 px-3 py-2 flex items-center justify-between">
            {/* Left - Formatting Tools */}
            <div className="flex items-center gap-1">
              {/* Bold */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="太字 (Ctrl+B)"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"
                  />
                </svg>
              </button>

              {/* Italic */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="斜体 (Ctrl+I)"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 4h4m-4 16h4M14 4L10 20"
                  />
                </svg>
              </button>

              {/* Strike */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="取り消し線"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12h18M9 5l6 14M15 5L9 19"
                  />
                </svg>
              </button>

              <div className="w-px h-5 bg-orange-200/50 mx-1"></div>

              {/* Link */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="リンク"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </button>

              {/* List */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="リスト"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              {/* Code Block */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="コードブロック"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </button>
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-2">
              {/* Attachment */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="ファイル添付"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                  />
                </svg>
              </button>

              {/* Emoji */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="絵文字"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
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

              {/* Mention */}
              <button
                type="button"
                className="p-2 hover:bg-orange-50 rounded-2xl transition-all duration-200 group"
                title="メンション (@)"
              >
                <svg
                  className="w-4 h-4 text-gray-500 group-hover:text-orange-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  />
                </svg>
              </button>

              <div className="w-px h-5 bg-orange-200/50 mx-1"></div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={!content.trim() || disabled || isSending}
                className="px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 hover:from-orange-500 hover:to-pink-500 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-2xl transition-all duration-200 flex items-center gap-2 shadow-lg shadow-orange-200/50 hover:shadow-xl hover:shadow-orange-200/60 hover:translate-y-[-1px] disabled:shadow-none disabled:translate-y-0 tracking-tight"
              >
                {isSending ? (
                  <>
                    <svg
                      className="animate-spin w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>送信中...</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                    <span>送信</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
