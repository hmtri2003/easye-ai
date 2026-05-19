"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  MessageCircle,
  PenTool,
  CheckCircle,
  BookOpen,
  Mic,
  GraduationCap,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Headphones,
  Eye,
  Edit3,
  Volume2,
  Menu,
  X,
} from "lucide-react";

const sidebarLinks = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  { type: "divider", label: "Dịch vụ AI" },
  {
    href: "/dashboard/conversation",
    label: "Luyện Hội Thoại",
    icon: MessageCircle,
  },
  {
    href: "/dashboard/writing",
    label: "Hỗ Trợ Viết",
    icon: PenTool,
  },
  {
    href: "/dashboard/grammar",
    label: "Kiểm Tra Ngữ Pháp",
    icon: CheckCircle,
  },
  {
    href: "/dashboard/vocabulary",
    label: "Từ Vựng",
    icon: BookOpen,
  },
  {
    href: "/dashboard/pronunciation",
    label: "Luyện Phát Âm",
    icon: Mic,
  },
  { type: "divider", label: "IELTS" },
  {
    href: "/dashboard/ielts",
    label: "Thi thử 4 kỹ năng",
    icon: GraduationCap,
    children: [
      { href: "/dashboard/ielts?tab=listening", label: "Listening", icon: Headphones },
      { href: "/dashboard/ielts?tab=reading", label: "Reading", icon: Eye },
      { href: "/dashboard/ielts?tab=writing", label: "Writing", icon: Edit3 },
      { href: "/dashboard/ielts?tab=speaking", label: "Speaking", icon: Volume2 },
    ],
  },
  { type: "divider", label: "" },
  {
    href: "/settings",
    label: "Cài đặt",
    icon: Settings,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ieltsOpen, setIeltsOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="px-4 py-5 flex items-center justify-between border-b border-white/10">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-white font-[family-name:var(--font-heading)]">
              EasyE<span className="text-accent-green"> AI</span>
            </span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:block text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
        {/* Mobile close */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-white/60 hover:text-white p-1.5"
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {sidebarLinks.map((item, index) => {
          if ("type" in item && item.type === "divider") {
            return (
              <div key={index} className="pt-4 pb-2">
                {!collapsed && item.label && (
                  <p className="px-3 text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                    {item.label}
                  </p>
                )}
                {collapsed && <div className="border-t border-white/10 mx-2" />}
              </div>
            );
          }

          const link = item as {
            href: string;
            label: string;
            icon: React.ComponentType<{ size?: number; className?: string }>;
            children?: { href: string; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[];
          };
          const isActive = pathname === link.href;
          const hasChildren = link.children && link.children.length > 0;

          return (
            <div key={link.href}>
              <Link
                href={link.href}
                onClick={(e) => {
                  if (hasChildren) {
                    e.preventDefault();
                    setIeltsOpen(!ieltsOpen);
                  }
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? link.label : undefined}
              >
                <link.icon size={18} className="shrink-0" />
                {!collapsed && <span>{link.label}</span>}
              </Link>

              {/* IELTS sub-items */}
              {hasChildren && ieltsOpen && !collapsed && (
                <div className="ml-6 mt-1 space-y-1">
                  {link.children!.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <child.icon size={14} />
                      <span>{child.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom - User */}
      <div className="border-t border-white/10 p-3">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            {user.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium truncate">{user.name}</p>
              <p className="text-[10px] text-white/40 truncate">{user.email}</p>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="text-white/40 hover:text-red-400 transition-colors p-1"
              title="Đăng xuất"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="w-full flex justify-center text-white/40 hover:text-red-400 transition-colors p-2"
            title="Đăng xuất"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0f1117]">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#161b22] border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMobileOpen(true)}
          className="text-white/70 hover:text-white p-1"
        >
          <Menu size={22} />
        </button>
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-bold text-white font-[family-name:var(--font-heading)]">
            EasyE<span className="text-accent-green"> AI</span>
          </span>
        </Link>
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
          {user.name.charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-[#161b22] z-50 flex flex-col transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex fixed top-0 left-0 h-full bg-[#161b22] border-r border-white/10 flex-col z-40 transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 pt-14 lg:pt-0 ${
          collapsed ? "lg:ml-16" : "lg:ml-64"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
