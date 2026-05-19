"use client";

import {
  MessageCircle,
  PenTool,
  CheckCircle,
  BookOpen,
  Mic,
  GraduationCap,
  Route,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Link from "next/link";

const services = [
  {
    icon: MessageCircle,
    title: "Luyện Hội Thoại AI",
    description:
      "Trò chuyện tự nhiên với AI tutor, luyện phản xạ giao tiếp mọi chủ đề.",
    color: "bg-primary/10 text-primary",
    id: "conversation",
  },
  {
    icon: PenTool,
    title: "Hỗ Trợ Viết",
    description:
      "AI giúp bạn viết email, essay, báo cáo chuẩn ngữ pháp và phong cách.",
    color: "bg-accent-teal/10 text-accent-teal",
    id: "writing",
  },
  {
    icon: CheckCircle,
    title: "Kiểm Tra Ngữ Pháp",
    description:
      "Phát hiện và sửa lỗi ngữ pháp tức thì, giải thích chi tiết từng lỗi.",
    color: "bg-accent-green/10 text-accent-green",
    id: "grammar",
  },
  {
    icon: BookOpen,
    title: "Xây Dựng Từ Vựng",
    description:
      "Học từ vựng theo ngữ cảnh, spaced repetition giúp nhớ lâu hơn.",
    color: "bg-accent-yellow/10 text-accent-yellow",
    id: "vocabulary",
  },
  {
    icon: Mic,
    title: "Luyện Phát Âm",
    description:
      "AI phân tích phát âm, chỉ ra lỗi và hướng dẫn cách phát âm chuẩn.",
    color: "bg-purple-100 text-purple-600",
    id: "pronunciation",
  },
  {
    icon: GraduationCap,
    title: "Luyện Thi IELTS",
    description:
      "Luyện đủ 4 kỹ năng Listening, Reading, Writing, Speaking với AI chấm điểm.",
    color: "bg-red-100 text-red-600",
    id: "ielts",
  },
  {
    icon: Route,
    title: "Lộ Trình Cá Nhân Hóa",
    description:
      "AI phân tích trình độ và tạo lộ trình học phù hợp riêng cho bạn.",
    color: "bg-indigo-100 text-indigo-600",
    id: "learning-path",
  },
];

export function ServicesSection() {
  return (
    <section className="relative py-28 bg-bg-blue overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full" />
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/5 rounded-3xl rotate-12" />

      <div className="relative max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-heading)] mb-4">
            Dịch vụ AI của chúng tôi
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Trải nghiệm học tiếng Anh hoàn toàn mới với công nghệ AI tiên tiến,
            được thiết kế riêng cho người Việt.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 0.1}>
              <Link href={`/services#${service.id}`}>
                <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer h-full">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${service.color}`}
                  >
                    <service.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-text-dark mb-2 font-[family-name:var(--font-body)]">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4} className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-all hover:scale-105"
          >
            Xem tất cả dịch vụ
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
