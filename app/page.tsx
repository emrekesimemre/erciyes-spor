import {
  ArrowDown, ArrowUpRight, Building2, Clock3, Shield, Hand, Info, MapPin, Medal,
  MessageSquareText, Navigation, Star, Target, Trophy, UserRound,
} from "lucide-react";
import { CallLink, ChatLink } from "@/components/Actions";
import { BranchShowcase } from "@/components/BranchShowcase";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { FAQ } from "@/components/FAQ";
import { OpeningHours, OpenStatusBadge } from "@/components/OpenStatusBadge";
import { AccentLine, Reveal, SummaryCard } from "@/components/Reveal";
import {
  branches, club, gallery, galleryNote, historyNote, hours, lessonNote,
  lessons, portraitNote, timeRange, whatsappLink,
} from "@/data/site";

const schema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: club.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: club.street,
    addressLocality: club.district,
    addressRegion: club.city,
    postalCode: club.postalCode,
    addressCountry: "TR",
  },
  telephone: club.international,
  openingHoursSpecification: hours.filter(h => h.opens).map(h => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map(day => `https://schema.org/${day}`),
    opens: h.opens,
    closes: h.closes,
  })),
  hasMap: club.maps,
};

function Rating({ summary = false }: { summary?: boolean }) {
  return (
    <span className="rating">
      <span className="stat-label">{summary ? "Google" : "Google Puanı"}</span>
      <span className="flex items-center gap-2 font-bold">
        <span className="sr-only">5 üzerinden </span>{club.rating}
        <span aria-hidden="true" className="flex gap-0.5 text-amber-400">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={16} fill="currentColor" />
          ))}
        </span>
      </span>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero dark-surface">
      <div className="ring-lines" aria-hidden />
      <div className="wrap hero-grid">
        <div>
          <div className="meta">
            <span className="location"><MapPin size={16} aria-hidden />{club.district}, {club.city}</span>
            <OpenStatusBadge />
          </div>
          <div className="disciplines">
            <AccentLine />
            {branches.map(b => <span lang="en" key={b.name}>{b.name}</span>)}
          </div>
          <h1>{club.name.split(" ")[0]}<br /> {club.category}<span aria-hidden className="period" /></h1>
          <p className="intro">Dövüş sporlarına {club.district}&apos;da ilk adımını at. Antrenmanlar ve deneme dersi hakkında bilgi almak için bize ulaş.</p>
          <div className="hero-actions">
            <ChatLink href={whatsappLink()} label="Deneme Dersi İçin Yaz" />
            <CallLink />
          </div>
        </div>
        <SummaryCard>
          <div className="summary-heading">Kulüp Özeti<span className="slashes" aria-hidden /></div>
          <a href={club.maps} className="stat">
            <MessageSquareText aria-hidden />
            <Rating summary />
            <ArrowUpRight size={18} aria-hidden />
          </a>
          <a className="stat" href="#program">
            <Clock3 aria-hidden />
            <div><span className="stat-label">Hafta İçi</span>{timeRange(hours[0])}</div>
            <ArrowDown size={18} aria-hidden />
          </a>
          <a className="stat" href="#ulasim">
            <MapPin aria-hidden />
            <div><span className="stat-label">Konum</span>{club.building}, {club.floor}</div>
            <ArrowDown size={18} aria-hidden />
          </a>
        </SummaryCard>
      </div>
    </section>
  );
}

function Program() {
  return (
    <section id="program" className="section dark-surface">
      <div className="wrap">
        <Reveal><h2>Salon Saatleri &amp; Ders Programı</h2></Reveal>
        <div className="program-grid">
          <Reveal className="dark-card">
            <h3 className="subhead">Salon Açılış Saatleri</h3>
            <OpeningHours />
            <p className="mt-6 flex items-start gap-2 text-sm text-muted"><Info size={16} aria-hidden />{club.holidayNote}</p>
          </Reveal>
          <Reveal index={1} className="dark-card">
            <h3 className="subhead flex items-start justify-between gap-3">
              <span>Haftalık Ders Programı</span>
              <span className="draft shrink-0">Taslak</span>
            </h3>
            <dl>
              {lessons.map(lesson => (
                <div key={lesson} className="schedule-row lesson">
                  <dt>{lesson}</dt>
                  <dd className="text-sm text-muted">{lessonNote}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const icons = { trophy: Trophy, target: Target, gym: Shield, gear: Hand, coach: UserRound, entrance: Building2 };

function Gallery() {
  return (
    <section id="galeri" className="section wrap border-y border-line">
      <Reveal>
        <h2>Saha Galerisi <span className="gallery-title">— Fotoğraf Planı</span></h2>
        <p className="copy mt-5 max-w-2xl">{galleryNote}</p>
      </Reveal>
      <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {gallery.map(([type, caption], i) => {
          const Icon = icons[type];
          return (
            <li key={type}>
              <Reveal index={i % 3}>
                <figure className="paper shot aspect-[4/3]">
                  <span aria-hidden>0{i + 1}</span>
                  <Icon size={42} strokeWidth={1.4} aria-hidden />
                  <figcaption>{caption}</figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section className="section dark-surface" id="ulasim">
      <div className="wrap two-columns">
        <Reveal>
          <h2>Ulaşım &amp; İletişim</h2>
          <a className="phone-number" href={club.tel}>{club.phone}</a>
          <div className="flex flex-wrap gap-3"><CallLink /><ChatLink /></div>
        </Reveal>
        <Reveal className="dark-card" index={1}>
          <address className="flex gap-4 text-lg leading-relaxed font-medium not-italic">
            <MapPin aria-hidden className="mt-1 text-red-500" />{club.address}
          </address>
          <p className="mt-3 text-sm text-muted">{club.directionsNote}</p>
          <a href={club.maps} className="action call my-6 w-full justify-center sm:w-auto"><Navigation size={18} aria-hidden />Yol Tarifi Al</a>
          <a href={club.maps} className="map-rating"><Rating /><ArrowUpRight size={18} aria-hidden /></a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="icerik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Hero />
      <MarqueeStrip />
      <section id="branslar" className="section wrap">
        <Reveal><BranchShowcase /></Reveal>
      </section>
      <Program />
      <section className="section wrap">
        <Reveal className="paper coach">
          <div>
            <h2>Antrenör &amp; Başarılar</h2>
            <p className="copy mt-6 max-w-md">{historyNote}</p>
          </div>
          <div>
            <a className="map-rating" href={club.maps}><Rating /><ArrowUpRight size={18} aria-hidden /></a>
            <div className="portrait"><Medal className="text-amber-700" aria-hidden />{portraitNote}</div>
          </div>
        </Reveal>
      </section>
      <div className="bg-[#EEEDE7]"><Gallery /></div>
      <section className="section wrap two-columns" id="sss">
        <Reveal className="lg:sticky lg:top-28 lg:self-start"><h2>Sıkça Sorulan Sorular</h2></Reveal>
        <Reveal index={1}><FAQ /></Reveal>
      </section>
      <Contact />
    </main>
  );
}
