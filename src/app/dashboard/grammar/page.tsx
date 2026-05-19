"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI, GrammarResponse } from "@/lib/api";
import { motion } from "framer-motion";
import { CheckCircle, Loader2, AlertCircle, Sparkles } from "lucide-react";

export default function GrammarPage() {
  const { token } = useAuth();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GrammarResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !token) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await aiAPI.checkGrammar(token, text);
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Kiểm Tra Ngữ Pháp</h1>
            <p className="text-xs text-white/50">Phát hiện và giải thích lỗi ngữ pháp chi tiết</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nhập câu hoặc đoạn văn tiếng Anh cần kiểm tra ngữ pháp..."
            rows={5}
            className="w-full px-4 py-3 bg-[#1c2128] border border-white/10 rounded-2xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20 resize-none"
          />
          <button
            type="submit"
            disabled={!text.trim() || loading}
            className="mt-3 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2 text-sm"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            Kiểm tra ngữ pháp
          </button>
        </form>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Summary */}
            <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">{result.summary}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                result.errors.length === 0
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}>
                {result.errors.length} lỗi
              </div>
            </div>

            {/* Errors */}
            {result.errors.map((error, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#1c2128] border border-white/10 rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="px-2 py-1 bg-red-500/10 text-red-400 rounded text-xs line-through">
                        {error.original}
                      </span>
                      <span className="text-white/30">→</span>
                      <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-xs">
                        {error.corrected}
                      </span>
                    </div>
                    <p className="text-sm text-white/70">{error.explanation}</p>
                    <p className="text-xs text-white/40">📖 {error.rule}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Corrected text */}
            <div className="bg-[#1c2128] border border-green-500/20 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-green-400 mb-2">✓ Câu đã sửa</h3>
              <p className="text-sm text-white/80 whitespace-pre-wrap">{result.corrected_text}</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
