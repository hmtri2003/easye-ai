"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI, PronunciationResponse } from "@/lib/api";
import { motion } from "framer-motion";
import { Mic, Loader2, Volume2 } from "lucide-react";

export default function PronunciationPage() {
  const { token } = useAuth();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PronunciationResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !token) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await aiAPI.analyzePronunciation(token, text);
      setResult(response);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Lỗi kết nối backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
            <Mic size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Luyện Phát Âm</h1>
            <p className="text-xs text-white/50">Phân tích phát âm và hướng dẫn chi tiết</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nhập từ hoặc câu cần phân tích (vd: thought, schedule, comfortable)"
              className="flex-1 px-4 py-3 bg-[#1c2128] border border-white/10 rounded-xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20"
            />
            <button
              type="submit"
              disabled={!text.trim() || loading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center gap-2 text-sm"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
              Phân tích
            </button>
          </div>
        </form>

        {/* Quick words */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["thought", "through", "schedule", "comfortable", "entrepreneur", "pronunciation", "determine", "vegetable"].map((w) => (
            <button
              key={w}
              onClick={() => setText(w)}
              className="px-3 py-1.5 bg-[#1c2128] border border-white/10 rounded-lg text-xs text-white/50 hover:text-white hover:border-purple-500/30 transition-colors"
            >
              {w}
            </button>
          ))}
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Phonetic */}
            <div className="bg-[#1c2128] border border-purple-500/20 rounded-2xl p-6 text-center">
              <p className="text-xs text-white/50 mb-2">Phiên âm IPA</p>
              <p className="text-3xl text-purple-400 font-mono">{result.phonetic}</p>
            </div>

            {/* Tips */}
            <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-3">💡 Mẹo phát âm</h3>
              <ul className="space-y-2">
                {result.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                    <span className="text-purple-400">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common mistakes */}
            {result.common_mistakes.length > 0 && (
              <div className="bg-[#1c2128] border border-red-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-red-400 mb-3">⚠️ Lỗi thường gặp của người Việt</h3>
                <ul className="space-y-2">
                  {result.common_mistakes.map((mistake, i) => (
                    <li key={i} className="text-sm text-white/60">{mistake}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Practice words */}
            <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-3">🎯 Luyện tập thêm</h3>
              <div className="flex flex-wrap gap-2">
                {result.practice_words.map((word) => (
                  <button
                    key={word}
                    onClick={() => setText(word)}
                    className="px-4 py-2 bg-purple-500/10 text-purple-400 rounded-lg text-sm font-medium hover:bg-purple-500/20 transition-colors"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
