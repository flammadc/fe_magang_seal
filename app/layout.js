import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Berita Kini — Berita Terbaru Indonesia",
    template: "%s — Berita Kini",
  },
  description:
    "Berita terbaru nasional, internasional, ekonomi, olahraga, teknologi, hiburan, dan gaya hidup dari CNN Indonesia, CNBC Indonesia, dan Antara News.",
  applicationName: "Berita Kini",
  authors: [{ name: "Berita Kini" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Berita Kini",
    title: "Berita Kini — Berita Terbaru Indonesia",
    description:
      "Berita terbaru nasional, internasional, ekonomi, olahraga, teknologi, hiburan, dan gaya hidup.",
  },
};

export const viewport = {
  themeColor: "#0090FF",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col bg-white text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
