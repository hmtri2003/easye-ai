"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-28 bg-bg-navy overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 right-[10%] w-40 h-40 border border-white/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 left-[5%] w-60 h-60 border border-white/5 rounded-full"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-heading)] mb-6">
            Sẵn sàng chinh phục tiếng Anh?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Hàng nghìn người Việt đã cải thiện tiếng Anh cùng EasyE AI. Bắt đầu
            miễn phí ngay hôm nay và trải nghiệm sự khác biệt.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-green text-white font-semibold rounded-full hover:bg-accent-green/90 transition-all hover:scale-105 text-base"
            >
              Bắt đầu miễn phí
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all text-base"
            >
              Xem bảng giá
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-white/40 text-sm mt-8">
            Không cần thẻ tín dụng • Hủy bất cứ lúc nào • Hỗ trợ 24/7
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
