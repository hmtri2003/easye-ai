"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MessageCircle,
  PenTool,
  CheckCircle,
  BookOpen,
  Mic,
  GraduationCap,
  Route,
  ArrowRight,
  Headphones,
  Eye,
  Edit3,
  Volume2,
} from "lucide-react";

const services = [
  {
    id: "conversation",
    icon: MessageCircle,
    title: "Luyện Hội Thoại AI",
    subtitle: "AI Conversation Practice",
    description:
      "Trò chuyện tự nhiên với AI tutor thông minh, luyện phản xạ giao tiếp tiếng Anh mọi chủ đề từ đời sống đến công việc.",
    features: [
      "Hội thoại tự nhiên như người thật",
      "Sửa lỗi phát âm và ngữ pháp real-time",
      "Đa dạng chủ đề: du lịch, công việc, học thuật",
      "Điều chỉnh độ khó theo trình độ",
      "Lưu lại lịch sử hội thoại để ôn tập",
    ],
    color: "bg-primary",
    lightColor: "bg-primary/10",
    textColor: "text-primary",
  },
  {
    id: "writing",
    icon: PenTool,
    title: "Hỗ Trợ Viết Tiếng Anh",
    subtitle: "AI Writing Assistant",
    description:
      "AI giúp bạn viết email, essay, báo cáo chuẩn ngữ pháp, phong cách tự nhiên và chuyên nghiệp.",
    features: [
      "Sửa lỗi ngữ pháp và chính tả tức thì",
      "Gợi ý cách diễn đạt tự nhiên hơn",
      "Hỗ trợ nhiều thể loại: email, essay, report",
      "Đánh giá và chấm điểm bài viết",
      "Gợi ý từ vựng academic phù hợp",
    ],
    color: "bg-accent-teal",
    lightColor: "bg-accent-teal/10",
    textColor: "text-accent-teal",
  },
  {
    id: "grammar",
    icon: CheckCircle,
    title: "Kiểm Tra Ngữ Pháp",
    subtitle: "AI Grammar Checker",
    description:
      "Phát hiện và sửa lỗi ngữ pháp tức thì, giải thích chi tiết từng lỗi giúp bạn không lặp lại.",
    features: [
      "Phát hiện lỗi ngữ pháp chính xác",
      "Giải thích quy tắc ngữ pháp dễ hiểu",
      "Gợi ý cách sửa với ví dụ minh họa",
      "Theo dõi lỗi thường gặp của bạn",
      "Bài tập luyện tập theo lỗi cá nhân",
    ],
    color: "bg-accent-green",
    lightColor: "bg-accent-green/10",
    textColor: "text-accent-green",
  },
  {
    id: "vocabulary",
    icon: BookOpen,
    title: "Xây Dựng Từ Vựng",
    subtitle: "AI Vocabulary Builder",
    description:
      "Học từ vựng theo ngữ cảnh thực tế, hệ thống spaced repetition giúp nhớ lâu và sử dụng tự nhiên.",
    features: [
      "Học từ vựng theo ngữ cảnh thực tế",
      "Spaced repetition tối ưu trí nhớ",
      "Flashcards thông minh với AI",
      "Từ vựng theo chủ đề và trình độ",
      "Ví dụ sử dụng trong câu thực tế",
    ],
    color: "bg-accent-yellow",
    lightColor: "bg-accent-yellow/10",
    textColor: "text-accent-yellow",
  },
  {
    id: "pronunciation",
    icon: Mic,
    title: "Luyện Phát Âm",
    subtitle: "AI Pronunciation Coach",
    description:
      "AI phân tích phát âm của bạn, chỉ ra lỗi cụ thể và hướng dẫn cách phát âm chuẩn từng âm.",
    features: [
      "Nhận diện và phân tích phát âm real-time",
      "So sánh với phát âm chuẩn native",
      "Hướng dẫn vị trí lưỡi, môi chi tiết",
      "Luyện tập theo cặp âm khó cho người Việt",
      "Đánh giá intonation và stress pattern",
    ],
    color: "bg-purple-600",
    lightColor: "bg-purple-100",
    textColor: "text-purple-600",
  },
  {
    id: "ielts",
    icon: GraduationCap,
    title: "Luyện Thi IELTS",
    subtitle: "AI IELTS Preparation",
    description:
      "Luyện đủ 4 kỹ năng IELTS với AI chấm điểm theo tiêu chí thật, giúp bạn đạt band score mục tiêu.",
    features: [
      "Luyện đủ 4 kỹ năng: Listening, Reading, Writing, Speaking",
      "Đề thi mô phỏng sát format thật",
      "AI chấm điểm theo band descriptor",
      "Phân tích điểm mạnh/yếu chi tiết",
      "Lộ trình ôn thi theo target band",
    ],
    color: "bg-red-600",
    lightColor: "bg-red-100",
    textColor: "text-red-600",
    isHighlighted: true,
    skills: [
      { icon: Headphones, name: "Listening", desc: "Luyện nghe với đa dạng accent" },
      { icon: Eye, name: "Reading", desc: "Kỹ thuật đọc hiểu nhanh và chính xác" },
      { icon: Edit3, name: "Writing", desc: "Task 1 & Task 2 với AI feedback" },
      { icon: Volume2, name: "Speaking", desc: "Mock test với AI examiner" },
    ],
  },
  {
    id: "learning-path",
    icon: Route,
    title: "Lộ Trình Cá Nhân Hóa",
    subtitle: "Personalized Learning Path",
    description:
      "AI phân tích trình độ, mục tiêu và thói quen học của bạn để tạo lộ trình tối ưu nhất.",
    features: [
      "Đánh giá trình độ ban đầu chính xác",
      "Lộ trình tùy chỉnh theo mục tiêu",
      "Tự động điều chỉnh theo tiến độ",
      "Nhắc nhở và động viên học tập",
      "Báo cáo tiến bộ hàng tuần",
    ],
    color: "bg-indigo-600",
    lightColor: "bg-indigo-100",
    textColor: "text-indigo-600",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bg-navy pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-heading)] mb-6">
              Dịch vụ <span className="text-accent-green">AI</span> của chúng tôi
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Khám phá bộ công cụ học tiếng Anh toàn diện được hỗ trợ bởi trí tuệ
              nhân tạo, thiết kế riêng cho người Việt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-bg-light-blue">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {services.map((service, index) => (
            <ScrollReveal key={service.id} delay={0.1}>
              <div
                id={service.id}
                className="scroll-mt-24 bg-white rounded-3xl p-8 md:p-12 shadow-lg"
              >
                <div className="grid md:grid-cols-2 gap-10 items-start">
                  {/* Left - Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.lightColor}`}
                      >
                        <service.icon size={28} className={service.textColor} />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-text-dark font-[family-name:var(--font-heading)]">
                          {service.title}
                        </h2>
                        <p className="text-text-muted text-sm">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-text-muted leading-relaxed mb-6 text-base">
                      {service.description}
                    </p>

                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle
                            size={18}
                            className={`${service.textColor} shrink-0 mt-0.5`}
                          />
                          <span className="text-text-dark text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right - Visual / IELTS skills */}
                  <div>
                    {"skills" in service && service.skills ? (
                      <div className="grid grid-cols-2 gap-4">
                        {service.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className={`${service.lightColor} rounded-2xl p-5 text-center`}
                          >
                            <skill.icon
                              size={32}
                              className={`${service.textColor} mx-auto mb-2`}
                            />
                            <p className="font-bold text-text-dark text-sm">
                              {skill.name}
                            </p>
                            <p className="text-text-muted text-xs mt-1">
                              {skill.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        className={`${service.lightColor} rounded-3xl p-8 flex items-center justify-center min-h-[250px]`}
                      >
                        <service.icon
                          size={80}
                          className={`${service.textColor} opacity-30`}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-heading)] mb-4">
              Bắt đầu học ngay hôm nay
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Đăng ký miễn phí và trải nghiệm sức mạnh của AI trong việc học tiếng Anh.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent-green text-white font-semibold rounded-full hover:bg-accent-green/90 transition-all hover:scale-105"
            >
              Đăng ký miễn phí
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
