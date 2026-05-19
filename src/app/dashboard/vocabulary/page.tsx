"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { aiAPI, VocabularyWord } from "@/lib/api";
import { motion } from "framer-motion";
import { BookOpen, Loader2, Search } from "lucide-react";

export default function VocabularyPage() {
  const { token } = useAuth();
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("intermediate");
  const [loading, setLoading] = useState(false);
  const [words, setWords] = useState<VocabularyWord[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !token) return;
    setLoading(true);
    setWords([]);
    try {
      const response = await aiAPI.generateVocabulary(token, topic, level);
      setWords(response.words);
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Xây Dựng Từ Vựng</h1>
            <p className="text-xs text-white/50">Học từ mới theo chủ đề với AI</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Nhập chủ đề (vd: travel, business, technology...)"
            className="flex-1 px-4 py-3 bg-[#1c2128] border border-white/10 rounded-xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-4 py-3 bg-[#1c2128] border border-white/10 rounded-xl text-white text-sm focus:outline-none"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <button
            type="submit"
            disabled={!topic.trim() || loading}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center gap-2 text-sm"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Tạo
          </button>
        </form>

        {/* Quick topics */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["Travel", "Business", "Technology", "Food", "Health", "Education", "Sports", "Environment"].map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className="px-3 py-1.5 bg-[#1c2128] border border-white/10 rounded-lg text-xs text-white/50 hover:text-white hover:border-amber-500/30 transition-colors"
            >
              {t}
            </button>
          ))}
        </div>

        {/* Words grid */}
        {words.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {words.map((word, i) => (
              <motion.div
                key={word.word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#1c2128] border border-white/10 rounded-2xl p-5 hover:border-amber-500/20 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-base font-bold text-white">{word.word}</h3>
                  <span className="text-xs text-white/40 font-mono">{word.pronunciation}</span>
                </div>
                <p className="text-sm text-amber-400 font-medium mb-1">{word.meaning_vi}</p>
                <p className="text-xs text-white/50 mb-3">{word.meaning_en}</p>
                <div className="bg-white/5 rounded-lg px-3 py-2 mb-3">
                  <p className="text-xs text-white/60 italic">&ldquo;{word.example}&rdquo;</p>
                </div>
                {word.synonyms.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {word.synonyms.map((s) => (
                      <span key={s} className="px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
