import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "./Icons";

const HELP_LINKS = [
  { label: "Kontak Kami", href: "mailto:redaksi@beritakini.id" },
  {
    label: "Laporan Pembajakan",
    href: "mailto:redaksi@beritakini.id?subject=Laporan%20Pembajakan",
  },
  { label: "Kebijakan", href: "#footer" },
];

const SOCIAL_LINKS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: YoutubeIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: FacebookIcon,
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="mt-24 bg-navy text-white">
      <div className="container-page py-12 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_190px_220px_338px] lg:gap-8">
          <div>
            <Logo light />
            <p className="mt-6 text-sm text-white/85">
              © 2023 Berita Kini. All Rights Reserved.
            </p>

            <p className="mt-8 text-base">Ikuti Kami</p>
            <ul className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-lg bg-white text-navy transition-colors hover:bg-mint-soft"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Telusuri">
            <h2 className="text-[17px] font-medium">Telusuri</h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link href="/" className="text-sm text-white/85 transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>
              {CATEGORIES.filter(({ slug }) => slug !== "terbaru").map(({ slug, label }) => (
                <li key={slug}>
                  <Link
                    href={`/?kategori=${slug}#rekomendasi`}
                    className="text-sm text-white/85 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Bantuan">
            <h2 className="text-[17px] font-medium">Bantuan</h2>
            <ul className="mt-5 space-y-3.5">
              {HELP_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-white/85 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[17px] font-medium">Berlangganan Berita Terbaru</h2>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </footer>
  );
}
