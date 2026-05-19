"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { UserPlus, Target, Rocket, Trophy } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Đăng ký & Kiểm tra trình độ",
    description:
      "Tạo tài khoản miễn phí và làm bài test đánh giá trình độ hiện tại của bạn.",
  },
  {
    icon: Target,
    step: "02",
    title: "AI tạo lộ trình riêng",
    description:
      "Dựa trên kết quả test và mục tiêu, AI thiết kế lộ trình học phù hợp nhất.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Học & Luyện tập mỗi ngày",
    description:
      "Luyện hội thoại, viết, nghe, đọc với AI tutor. Bài học tự động điều chỉnh theo tiến độ.",
  },
  {
    icon: Trophy,
    step: "04",
    title: "Đạt mục tiêu",
    description:
      "Theo dõi tiến bộ, nhận chứng chỉ và đạt được mục tiêu tiếng Anh của bạn.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark font-[family-name:var(--font-heading)] mb-4">
            Bắt đầu dễ dàng
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Chỉ 4 bước đơn giản để bắt đầu hành trình chinh phục tiếng Anh cùng AI.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={step.step} delay={index * 0.15}>
              <div className="relative text-center group">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-primary/20" />
                )}

                <div className="relative z-10 mb-6">
                  <div className="w-24 h-24 mx-auto bg-primary/10 rounded-3xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <step.icon size={36} className="text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-accent-green text-white text-xs font-bold rounded-full flex items-center justify-center left-1/2 translate-x-6">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-dark mb-2 font-[family-name:var(--font-body)]">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
