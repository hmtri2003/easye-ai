"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, Mail, Calendar, Shield, CreditCard } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  return (
    <section className="min-h-screen bg-bg-light-blue pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="text-text-muted hover:text-text-dark transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-text-dark font-[family-name:var(--font-heading)]">
            Cài đặt tài khoản
          </h1>
        </div>

        <div className="space-y-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow-sm"
          >
            <h2 className="text-lg font-bold text-text-dark mb-6 flex items-center gap-2">
              <User size={20} className="text-primary" />
              Thông tin cá nhân
            </h2>

            <div className="flex items-center gap-6 mb-8">
              {user.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={user.name}
                  className="w-20 h-20 rounded-full border-4 border-primary/20"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl font-[family-name:var(--font-heading)]">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold text-text-dark">{user.name}</h3>
                <p className="text-text-muted text-sm">Thành viên EasyE AI</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Mail size={18} className="text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Email</p>
                  <p className="text-sm font-medium text-text-dark">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Calendar size={18} className="text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">Ngày tham gia</p>
                  <p className="text-sm font-medium text-text-dark">
                    {new Date(user.created_at).toLocaleDateString("vi-VN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Shield size={18} className="text-text-muted" />
                <div>
                  <p className="text-xs text-text-muted">ID tài khoản</p>
                  <p className="text-sm font-medium text-text-dark font-mono">{user.id}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Subscription Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 shadow-sm"
          >
            <h2 className="text-lg font-bold text-text-dark mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-accent-green" />
              Gói dịch vụ
            </h2>

            <div className="p-4 bg-accent-green/5 border border-accent-green/20 rounded-xl mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-text-dark">Gói Miễn Phí</p>
                  <p className="text-sm text-text-muted">Truy cập cơ bản tất cả dịch vụ AI</p>
                </div>
                <span className="px-3 py-1 bg-accent-green/10 text-accent-green text-xs font-bold rounded-full">
                  Đang dùng
                </span>
              </div>
            </div>

            <Link
              href="/pricing"
              className="inline-flex items-center px-5 py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors text-sm"
            >
              Nâng cấp gói
            </Link>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-sm"
          >
            <h2 className="text-lg font-bold text-red-500 mb-4">Vùng nguy hiểm</h2>
            <p className="text-sm text-text-muted mb-4">
              Đăng xuất khỏi tài khoản trên thiết bị này.
            </p>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="px-5 py-2.5 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-colors text-sm"
            >
              Đăng xuất
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
