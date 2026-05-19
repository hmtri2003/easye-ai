"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI, WritingResponse } from "@/lib/api";
import { motion } from "framer-motion";
import { PenTool, Loader2, CheckCircle, Sparkles } from "lucide-react";

export default function WritingPage() {
  const { token } = useAuth();
  const [text, setText] = useState("");
  const [type, setType] = useState("general");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WritingResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !token) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await aiAPI.checkWriting(token, text, type);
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
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
            <PenTool size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Hỗ Trợ Viết</h1>
            <p className="text-xs text-white/50">AI kiểm tra và cải thiện bài viết của bạn</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="space-y-4">
            <div className="flex gap-2">
              {["general", "email", "essay", "report"].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    type === t
                      ? "bg-teal-500/20 text-teal-400 border border-teal-500/30"
                      : "bg-white/5 text-white/50 border border-white/10 hover:border-white/20"
                  }`}
                >
                  {t === "general" ? "Chung" : t === "email" ? "Email" : t === "essay" ? "Essay" : "Báo cáo"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Nhập bài viết tiếng Anh của bạn tại đây..."
                rows={14}
                className="w-full px-4 py-3 bg-[#1c2128] border border-white/10 rounded-2xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20 resize-none"
              />
              <button
                type="submit"
                disabled={!text.trim() || loading}
                className="mt-3 w-full py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                Kiểm tra bài viết
              </button>
            </form>
          </div>

          {/* Result */}
          <div>
            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {result.score && (
                  <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5 text-center">
                    <p className="text-xs text-white/50 mb-1">Điểm đánh giá</p>
                    <p className="text-4xl font-bold text-teal-400">{result.score}/10</p>
                  </div>
                )}

                <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-white mb-3">Bài viết đã sửa</h3>
                  <p className="text-sm text-white/70 whitespace-pre-wrap leading-relaxed">
                    {result.corrected_text}
                  </p>
                </div>

                {result.improvements.length > 0 && (
                  <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-white mb-3">Cải thiện</h3>
                    <ul className="space-y-2">
                      {result.improvements.map((imp, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle size={14} className="text-teal-400 shrink-0 mt-0.5" />
                          <span className="text-white/60">{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.feedback && (
                  <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-white mb-2">Nhận xét</h3>
                    <p className="text-sm text-white/60">{result.feedback}</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center h-full text-center">
                <PenTool size={32} className="text-white/20 mb-3" />
                <p className="text-white/40 text-sm">Kết quả sẽ hiển thị ở đây</p>
                <p className="text-white/30 text-xs mt-1">Nhập bài viết và bấm kiểm tra</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
