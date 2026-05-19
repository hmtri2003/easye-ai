"use client";

import { useAuth } from "@/lib/auth-context";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MessageCircle,
  PenTool,
  CheckCircle,
  BookOpen,
  Mic,
  GraduationCap,
  TrendingUp,
  Clock,
  Target,
  Flame,
} from "lucide-react";

const quickActions = [
  {
    icon: MessageCircle,
    title: "Luyện Hội Thoại",
    description: "Chat với AI tutor",
    href: "/dashboard/conversation",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: PenTool,
    title: "Hỗ Trợ Viết",
    description: "Kiểm tra bài viết",
    href: "/dashboard/writing",
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: CheckCircle,
    title: "Ngữ Pháp",
    description: "Sửa lỗi ngữ pháp",
    href: "/dashboard/grammar",
    color: "from-green-500 to-green-600",
  },
  {
    icon: BookOpen,
    title: "Từ Vựng",
    description: "Học từ mới",
    href: "/dashboard/vocabulary",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Mic,
    title: "Phát Âm",
    description: "Luyện phát âm",
    href: "/dashboard/pronunciation",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: GraduationCap,
    title: "IELTS",
    description: "Luyện thi IELTS",
    href: "/dashboard/ielts",
    color: "from-red-500 to-red-600",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Chào buổi sáng" : currentHour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-[family-name:var(--font-heading)]">
          {greeting}, {user.name}
        </h1>
        <p className="text-white/50 mt-1 text-sm">
          Hôm nay bạn muốn luyện tập gì?
        </p>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {[
          { icon: Flame, label: "Streak", value: "0 ngày", color: "text-orange-400" },
          { icon: Clock, label: "Hôm nay", value: "0 phút", color: "text-blue-400" },
          { icon: Target, label: "Từ đã học", value: "0", color: "text-green-400" },
          { icon: TrendingUp, label: "Tiến bộ", value: "Mới bắt đầu", color: "text-purple-400" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-[#1c2128] border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon size={16} className={stat.color} />
              <span className="text-xs text-white/50">{stat.label}</span>
            </div>
            <p className="text-lg font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">
          Bắt đầu luyện tập
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Link href={action.href}>
                <div className="bg-[#1c2128] border border-white/10 rounded-2xl p-5 hover:border-white/20 hover:bg-[#22272e] transition-all group cursor-pointer">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <action.icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {action.title}
                  </h3>
                  <p className="text-white/40 text-xs">{action.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity & Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1c2128] border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold text-white/70 mb-4">Hoạt động gần đây</h3>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3">
              <Clock size={20} className="text-white/30" />
            </div>
            <p className="text-white/40 text-sm">Chưa có hoạt động nào</p>
            <p className="text-white/30 text-xs mt-1">Bắt đầu luyện tập để xem lịch sử</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#1c2128] border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold text-white/70 mb-4">Mẹo học tập</h3>
          <div className="space-y-3">
            {[
              "Luyện hội thoại 15 phút mỗi ngày để cải thiện phản xạ",
              "Học 5-10 từ vựng mới theo chủ đề mỗi ngày",
              "Viết ít nhất 1 đoạn văn ngắn và để AI kiểm tra",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-white/60 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
