"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Bot, BookOpen } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-bg-navy overflow-hidden flex items-center">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-[10%] w-20 h-20 bg-accent-yellow/20 rounded-3xl"
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 left-[5%] w-16 h-16 bg-accent-teal/20 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-32 right-[20%] w-12 h-12 bg-accent-green/20 rounded-2xl"
        />
        <motion.div
          animate={{ y: [0, 12, 0], x: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[60%] left-[15%] w-24 h-24 bg-primary/20 rounded-full"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20">
            <Sparkles size={16} className="text-accent-yellow" />
            <span className="text-white/80 text-sm">Powered by AI</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-[family-name:var(--font-heading)]">
            Học tiếng Anh{" "}
            <span className="text-accent-green">thông minh</span> cùng trí tuệ
            nhân tạo
          </h1>

          <p className="text-lg text-white/70 max-w-lg leading-relaxed">
            EasyE AI giúp bạn luyện hội thoại, cải thiện ngữ pháp, mở rộng từ
            vựng và chinh phục IELTS — mọi lúc, mọi nơi với AI cá nhân hóa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent-green text-white font-semibold rounded-full hover:bg-accent-green/90 transition-all hover:scale-105 text-base"
            >
              Khám phá ngay
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all text-base"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </motion.div>

        {/* Right - Floating cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full h-[500px]">
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-12 left-8 bg-white rounded-3xl p-6 shadow-2xl w-72"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Bot size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-dark">AI Tutor</p>
                  <p className="text-xs text-text-muted">Đang trực tuyến</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="bg-primary-light rounded-2xl rounded-tl-sm px-4 py-2">
                  <p className="text-sm text-text-dark">
                    Hi! Let&apos;s practice speaking today. How was your weekend?
                  </p>
                </div>
                <div className="bg-accent-green/10 rounded-2xl rounded-tr-sm px-4 py-2 ml-8">
                  <p className="text-sm text-text-dark">
                    It was great! I went to a coffee shop...
                  </p>
                </div>
              </div>
            </motion.div>

            {/* IELTS card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-4 right-4 bg-white rounded-2xl p-4 shadow-xl w-48"
            >
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={16} className="text-accent-yellow" />
                <span className="text-xs font-semibold text-text-dark">IELTS Score</span>
              </div>
              <p className="text-3xl font-bold text-primary font-[family-name:var(--font-heading)]">
                7.5
              </p>
              <p className="text-xs text-text-muted">Target band</p>
            </motion.div>

            {/* Progress card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-16 right-12 bg-white rounded-2xl p-4 shadow-xl w-56"
            >
              <p className="text-xs font-semibold text-text-dark mb-2">Tiến độ tuần này</p>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                <div className="bg-accent-green h-2 rounded-full w-[75%]" />
              </div>
              <p className="text-xs text-text-muted">75% hoàn thành</p>
            </motion.div>

            {/* Vocab card */}
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-4 left-4 bg-accent-teal/10 border border-accent-teal/30 rounded-2xl p-4 shadow-lg w-44"
            >
              <p className="text-xs font-semibold text-accent-teal mb-1">Từ mới hôm nay</p>
              <p className="text-lg font-bold text-text-dark">Resilient</p>
              <p className="text-xs text-text-muted">/rɪˈzɪl.i.ənt/</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
