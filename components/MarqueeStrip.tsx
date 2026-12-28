import { marqueeItems } from "@/data/site";

export function MarqueeStrip() {
  const labels = marqueeItems.map(item => <li key={item}>{item}</li>);

  return (
    <section
      aria-label="Kulüp bilgileri"
      tabIndex={0}
      className="marquee-strip overflow-hidden border-y border-white/10 bg-[#0F131A] py-3 text-white"
    >
      <div className="marquee-track">
        <ul>{labels}</ul>
        <ul aria-hidden="true">{labels}</ul>
      </div>
    </section>
  );
}
