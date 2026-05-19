"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI } from "@/lib/api";
import { motion } from "framer-motion";
import { Send, Loader2, Bot, User, Plus, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ConversationPage() {
  const { user, token } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !token || sending) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setSending(true);

    try {
      const response = await aiAPI.conversation(token, userMessage, conversationId);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response.reply },
      ]);
      setConversationId(response.conversation_id);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Xin lỗi, đã có lỗi xảy ra: ${err instanceof Error ? err.message : "Unknown error"}. Hãy kiểm tra backend đang chạy.`,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setConversationId(undefined);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  if (!user) return null;

  return (
    <div className="h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white">AI Conversation Tutor</h1>
            <p className="text-[10px] text-green-400">● Online</p>
          </div>
        </div>
        <button
          onClick={startNewChat}
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <Plus size={14} />
          Cuộc trò chuyện mới
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          /* Empty state - like Claude */
          <div className="h-full flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-lg"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                <Sparkles size={28} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-heading)]">
                Luyện hội thoại tiếng Anh
              </h2>
              <p className="text-white/50 text-sm mb-8">
                Hãy nói bất cứ điều gì bằng tiếng Anh. AI tutor sẽ trò chuyện tự nhiên
                và sửa lỗi nếu có.
              </p>

              {/* Suggestion chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { text: "Hi! Can we practice small talk?", emoji: "👋" },
                  { text: "I want to prepare for a job interview", emoji: "💼" },
                  { text: "Let's discuss a topic: technology", emoji: "💡" },
                  { text: "Help me practice ordering food", emoji: "🍕" },
                ].map((suggestion) => (
                  <button
                    key={suggestion.text}
                    onClick={() => setInput(suggestion.text)}
                    className="flex items-center gap-3 px-4 py-3 bg-[#1c2128] border border-white/10 rounded-xl text-left hover:border-white/20 hover:bg-[#22272e] transition-all group"
                  >
                    <span className="text-lg">{suggestion.emoji}</span>
                    <span className="text-xs text-white/60 group-hover:text-white/80">
                      {suggestion.text}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          /* Messages */
          <div className="max-w-3xl mx-auto px-6 py-6 space-y-6">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4"
              >
                {/* Avatar */}
                <div className="shrink-0">
                  {msg.role === "assistant" ? (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <Bot size={16} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-accent-green/20 flex items-center justify-center">
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt="" className="w-8 h-8 rounded-lg" />
                      ) : (
                        <User size={16} className="text-accent-green" />
                      )}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white/50 mb-1">
                    {msg.role === "assistant" ? "AI Tutor" : user.name}
                  </p>
                  <div className="text-sm text-white/90 leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Typing indicator */}
            {sending && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="flex items-center gap-1 pt-2">
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area - Claude style */}
      <div className="px-6 pb-6 pt-2">
        <form
          onSubmit={sendMessage}
          className="max-w-3xl mx-auto relative"
        >
          <div className="bg-[#1c2128] border border-white/10 rounded-2xl focus-within:border-white/20 transition-colors">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Nhập tin nhắn bằng tiếng Anh..."
              rows={1}
              className="w-full px-4 pt-4 pb-12 bg-transparent text-white text-sm placeholder:text-white/30 focus:outline-none resize-none max-h-[200px]"
              disabled={sending}
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className="text-[10px] text-white/30">
                Shift+Enter để xuống dòng
              </span>
              <button
                type="submit"
                disabled={!input.trim() || sending}
                className="w-8 h-8 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-white/10 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                {sending ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
