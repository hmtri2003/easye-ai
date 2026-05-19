import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-bg-light-blue pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-text-dark font-[family-name:var(--font-heading)] mb-6">
          Liên Hệ
        </h1>
        <p className="text-text-muted text-lg mb-8">
          Trang liên hệ đang được hoàn thiện. Trong thời gian chờ đợi, bạn có thể
          liên hệ qua email: contact@easye.ai
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors"
        >
          Quay về trang chủ
        </Link>
      </div>
    </section>
  );
}
