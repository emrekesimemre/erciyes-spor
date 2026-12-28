import type { Metadata } from "next";
import Script from "next/script";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/Reveal";
import { CallLink, ChatLink } from "@/components/Actions";
import { LogoLink } from "@/components/LogoLink";
import { club, description, navigation, previewNote } from "@/data/site";
import "./globals.css";

const display = Barlow_Condensed({
  weight: ["600", "700", "800"], subsets: ["latin", "latin-ext"], variable: "--display",
});
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--inter" });

export const metadata: Metadata = {
  title: `${club.name} | ${club.district}, ${club.city}`,
  description,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${display.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>
          <a className="skip" href="#icerik">İçeriğe geç</a>
          <Header />
          {children}
          <footer className="dark-surface border-t border-white/10">
            <div className="wrap">
              <div className="footer-main">
                <div>
                  <LogoLink />
                  <p className="mt-5">{club.district}, {club.city} merkezli dövüş sporları kulübü.</p>
                </div>
                <nav aria-label="Alt menü" className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {navigation.map(([id, name]) => <a key={id} href={`/#${id}`}>{name}</a>)}
                </nav>
                <address className="grid content-start gap-2 not-italic">
                  <a href={club.tel} className="font-bold text-white">{club.phone}</a>
                  <a href={club.maps}>{club.address}</a>
                </address>
              </div>
              <div className="flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6">
                <a href="/gizlilik/">Gizlilik ve Çerez Politikası</a>
                <a href="https://github.com/emrekesimemre" target="_blank" rel="noopener noreferrer">
                  Tasarım ve Geliştirme: <strong className="font-medium text-white">Emre Kesim</strong>
                </a>
              </div>
              <p className="mt-5 text-xs">{previewNote}</p>
            </div>
          </footer>
          <nav className="mobile-actions md:hidden" aria-label="Hızlı iletişim"><CallLink /><ChatLink /></nav>
        </MotionProvider>
        {process.env.VERCEL === "1" && (
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
