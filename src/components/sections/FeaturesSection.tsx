"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Brain, Clock, TrendingUp, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Cá Nhân Hóa",
    description:
      "Thuật toán AI phân tích điểm mạnh, điểm yếu và tạo bài học phù hợp riêng cho bạn.",
  },
  {
    icon: Clock,
    title: "Học Mọi Lúc, Mọi Nơi",
    description:
      "Không cần đặt lịch, không cần chờ đợi. AI tutor luôn sẵn sàng 24/7.",
  },
  {
    icon: TrendingUp,
    title: "Theo Dõi Tiến Độ",
    description:
      "Dashboard chi tiết giúp bạn thấy rõ sự tiến bộ qua từng ngày, từng tuần.",
  },
  {
    icon: Users,
    title: "Cộng Đồng Học Tập",
    description:
      "Kết nối với hàng nghìn người học khác, chia sẻ kinh nghiệm và động lực.",
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-28 bg-bg-light-blue overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-teal/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark font-[family-name:var(--font-heading)] mb-4">
            Tại sao chọn EasyE AI?
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Công nghệ AI kết hợp phương pháp giảng dạy hiện đại, mang đến trải
            nghiệm học tập hiệu quả nhất.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal
              key={feature.title}
              delay={index * 0.15}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-lg transition-shadow flex gap-5"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                  <feature.icon size={28} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-dark mb-2 font-[family-name:var(--font-body)]">
                    {feature.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
