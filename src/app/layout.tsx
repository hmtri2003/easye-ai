import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { ConditionalLayout } from "@/components/layout/ConditionalLayout";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EasyE AI - Học Tiếng Anh Thông Minh Với AI",
  description:
    "Nền tảng học tiếng Anh thông minh dành cho người Việt. Luyện hội thoại, viết, ngữ pháp, từ vựng và IELTS với trí tuệ nhân tạo.",
  keywords: [
    "học tiếng anh",
    "AI",
    "IELTS",
    "luyện nói tiếng anh",
    "học tiếng anh online",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <AuthProvider>
          <ConditionalLayout>{children}</ConditionalLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
