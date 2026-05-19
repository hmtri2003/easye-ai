"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI, IELTSWritingResponse } from "@/lib/api";
import { motion } from "framer-motion";
import { GraduationCap, Loader2, Edit3, Volume2, Send, Bot, User } from "lucide-react";

type Tab = "writing" | "speaking";

export default function IELTSPage() {
  const { user, token } = useAuth();
  const [tab, setTab] = useState<Tab>("writing");

  // Writing
  const [essay, setEssay] = useState("");
  const [taskType, setTaskType] = useState("task2");
  const [writingLoading, setWritingLoading] = useState(false);
  const [writingResult, setWritingResult] = useState<IELTSWritingResponse | null>(null);

  // Speaking
  const [speakingInput, setSpeakingInput] = useState("");
  const [speakingPart, setSpeakingPart] = useState(1);
  const [speakingLoading, setSpeakingLoading] = useState(false);
  const [speakingMessages, setSpeakingMessages] = useState<{ role: string; content: string }[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [speakingMessages]);

  const handleWritingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!essay.trim() || !token) return;
    setWritingLoading(true);
    setWritingResult(null);
    try {
      const response = await aiAPI.ieltsWriting(token, essay, taskType);
      setWritingResult(response);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Lỗi");
    } finally {
      setWritingLoading(false);
    }
  };

  const handleSpeakingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!speakingInput.trim() || !token) return;
    const msg = speakingInput.trim();
    setSpeakingInput("");
    setSpeakingMessages((prev) => [...prev, { role: "user", content: msg }]);
    setSpeakingLoading(true);
    try {
      const response = await aiAPI.ieltsSpeaking(token, msg, speakingPart);
      setSpeakingMessages((prev) => [...prev, { role: "assistant", content: response.reply }]);
    } catch (err) {
      setSpeakingMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Error: ${err instanceof Error ? err.message : "Unknown"}` },
      ]);
    } finally {
      setSpeakingLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
            <GraduationCap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Luyện Thi IELTS</h1>
            <p className="text-xs text-white/50">Writing & Speaking với AI examiner</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("writing")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              tab === "writing"
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-[#1c2128] text-white/50 border border-white/10 hover:border-white/20"
            }`}
          >
            <Edit3 size={14} />
            Writing
          </button>
          <button
            onClick={() => setTab("speaking")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              tab === "speaking"
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-[#1c2128] text-white/50 border border-white/10 hover:border-white/20"
            }`}
          >
            <Volume2 size={14} />
            Speaking
          </button>
        </div>

        {/* Writing Tab */}
        {tab === "writing" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setTaskType("task1")}
                  className={`px-3 py-1.5 rounded-lg text-xs ${
                    taskType === "task1" ? "bg-red-500/20 text-red-400" : "bg-white/5 text-white/50"
                  }`}
                >
                  Task 1
                </button>
                <button
                  onClick={() => setTaskType("task2")}
                  className={`px-3 py-1.5 rounded-lg text-xs ${
                    taskType === "task2" ? "bg-red-500/20 text-red-400" : "bg-white/5 text-white/50"
                  }`}
                >
                  Task 2
                </button>
              </div>
              <form onSubmit={handleWritingSubmit}>
                <textarea
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                  placeholder="Nhập bài viết IELTS của bạn..."
                  rows={16}
                  className="w-full px-4 py-3 bg-[#1c2128] border border-white/10 rounded-2xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20 resize-none"
                />
                <button
                  type="submit"
                  disabled={!essay.trim() || writingLoading}
                  className="mt-3 w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                >
                  {writingLoading ? <Loader2 size={16} className="animate-spin" /> : <GraduationCap size={16} />}
                  Chấm điểm
                </button>
              </form>
            </div>

            <div>
              {writingResult ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="bg-[#1c2128] border border-red-500/20 rounded-2xl p-6 text-center">
                    <p className="text-xs text-white/50 mb-1">Overall Band</p>
                    <p className="text-5xl font-bold text-red-400 font-[family-name:var(--font-heading)]">
                      {writingResult.band_score}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Task", score: writingResult.task_achievement },
                      { label: "Coherence", score: writingResult.coherence_cohesion },
                      { label: "Lexical", score: writingResult.lexical_resource },
                      { label: "Grammar", score: writingResult.grammatical_range },
                    ].map((item) => (
                      <div key={item.label} className="bg-[#1c2128] border border-white/10 rounded-xl p-3 text-center">
                        <p className="text-[10px] text-white/40">{item.label}</p>
                        <p className="text-xl font-bold text-white">{item.score}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-white mb-2">Nhận xét</h3>
                    <p className="text-xs text-white/60 whitespace-pre-wrap">{writingResult.feedback}</p>
                  </div>

                  {writingResult.improvements.length > 0 && (
                    <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
                      <h3 className="text-sm font-semibold text-white mb-2">Cải thiện</h3>
                      <ul className="space-y-1.5">
                        {writingResult.improvements.map((imp, i) => (
                          <li key={i} className="text-xs text-white/60">• {imp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center h-full text-center">
                  <GraduationCap size={32} className="text-white/20 mb-3" />
                  <p className="text-white/40 text-sm">Kết quả chấm điểm</p>
                  <p className="text-white/30 text-xs mt-1">Nhập essay và bấm chấm điểm</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Speaking Tab */}
        {tab === "speaking" && (
          <div>
            <div className="flex gap-2 mb-4">
              {[1, 2, 3].map((part) => (
                <button
                  key={part}
                  onClick={() => {
                    setSpeakingPart(part);
                    setSpeakingMessages([]);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-medium ${
                    speakingPart === part
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-[#1c2128] text-white/50 border border-white/10"
                  }`}
                >
                  Part {part}
                </button>
              ))}
            </div>

            {/* Chat area */}
            <div className="bg-[#1c2128] border border-white/10 rounded-2xl overflow-hidden">
              <div className="h-[400px] overflow-y-auto p-5 space-y-4">
                {speakingMessages.length === 0 && (
                  <div className="text-center py-16">
                    <Volume2 size={32} className="text-white/20 mx-auto mb-3" />
                    <p className="text-white/40 text-sm">Gửi &ldquo;Start&rdquo; để bắt đầu mock test</p>
                  </div>
                )}
                {speakingMessages.map((msg, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="shrink-0">
                      {msg.role === "assistant" ? (
                        <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">
                          <Bot size={14} className="text-red-400" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center">
                          <User size={14} className="text-blue-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-white/40 mb-1">
                        {msg.role === "assistant" ? "IELTS Examiner" : user.name}
                      </p>
                      <p className="text-sm text-white/80 whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {speakingLoading && (
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">
                      <Bot size={14} className="text-red-400" />
                    </div>
                    <div className="flex items-center gap-1 pt-2">
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSpeakingSubmit} className="border-t border-white/10 p-3 flex gap-2">
                <input
                  type="text"
                  value={speakingInput}
                  onChange={(e) => setSpeakingInput(e.target.value)}
                  placeholder="Trả lời bằng tiếng Anh..."
                  className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/30 focus:outline-none"
                  disabled={speakingLoading}
                />
                <button
                  type="submit"
                  disabled={!speakingInput.trim() || speakingLoading}
                  className="w-10 h-10 bg-red-500/20 text-red-400 rounded-xl flex items-center justify-center hover:bg-red-500/30 disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
