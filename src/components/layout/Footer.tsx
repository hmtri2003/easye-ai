import Link from "next/link";
import { Globe, Video, Mail, Phone } from "lucide-react";

const footerLinks = {
  "Dịch vụ": [
    { href: "/services#conversation", label: "Luyện hội thoại AI" },
    { href: "/services#writing", label: "Hỗ trợ viết" },
    { href: "/services#ielts", label: "Luyện thi IELTS" },
    { href: "/services#vocabulary", label: "Xây dựng từ vựng" },
  ],
  "Về EasyE AI": [
    { href: "/about", label: "Giới thiệu" },
    { href: "/blog", label: "Blog" },
    { href: "/pricing", label: "Bảng giá" },
    { href: "/contact", label: "Liên hệ" },
  ],
  "Hỗ trợ": [
    { href: "#", label: "Câu hỏi thường gặp" },
    { href: "#", label: "Hướng dẫn sử dụng" },
    { href: "#", label: "Chính sách bảo mật" },
    { href: "#", label: "Điều khoản sử dụng" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                EasyE<span className="text-accent-green"> AI</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Nền tảng học tiếng Anh thông minh dành cho người Việt. Học mọi lúc,
              mọi nơi với trí tuệ nhân tạo.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#"
                className="text-white/60 hover:text-accent-green transition-colors"
                aria-label="Facebook"
              >
                <Globe size={20} />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-accent-green transition-colors"
                aria-label="Youtube"
              >
                <Video size={20} />
              </a>
              <a
                href="mailto:contact@easye.ai"
                className="text-white/60 hover:text-accent-green transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="tel:+84123456789"
                className="text-white/60 hover:text-accent-green transition-colors"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 font-[family-name:var(--font-body)]">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 EasyE AI. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Made with ❤️ for Vietnamese English learners
          </p>
        </div>
      </div>
    </footer>
  );
}
