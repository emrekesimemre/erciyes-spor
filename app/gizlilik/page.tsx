import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { club } from "@/data/site";

export const metadata: Metadata = {
  title: `Gizlilik ve Çerez Politikası | ${club.name}`,
  robots: { index: false, follow: false },
};

export default function Privacy() {
  return (
    <main id="icerik" className="wrap section privacy">
      <Link href="/" className="inline-flex items-center gap-2 font-semibold"><ArrowLeft size={18} />Ana sayfaya dön</Link>
      <h1>Gizlilik ve Çerez Politikası</h1>
      <article className="paper copy">
        <h2>Çerezler ve analiz</h2>
        <p>Bu önizleme sitesi çerez kullanmaz. Sitede analiz aracı, reklam takibi veya kişisel bilgi isteyen bir form bulunmaz. Siteyi sunan altyapı sağlayıcısı, bağlantı sırasında IP adresi gibi teknik verileri işleyebilir.</p>
        <h2>Telefon ve dış bağlantılar</h2>
        <p>Arama bağlantısı telefon uygulamanızı açar. WhatsApp ve Google Haritalar bağlantıları sizi ilgili hizmete yönlendirir. Bu hizmetlerde kendi gizlilik ve çerez politikaları geçerlidir. Hazır bir WhatsApp mesajını göndermeden önce düzenleyebilirsiniz.</p>
        <h2>KVKK kapsamında iletişim</h2>
        <p>Kişisel verilerinizle ilgili sorularınız ve talepleriniz için {club.name} ile <a href={club.tel} className="font-semibold underline">{club.phone}</a> üzerinden iletişime geçebilirsiniz.</p>
      </article>
    </main>
  );
}
