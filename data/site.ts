const district = "Seyhan";
const city = "Adana";
const building = "Güney İş Hanı";
const floor = "Zemin Kat";
const street = `Kuruköprü Mah. 33036 Sokak, ${building} ${floor}`;
const postalCode = "01060";
const phone = "0535 326 67 11";
const international = "+9" + phone.replaceAll(" ", "");

// TODO: Resmi kulüp logosu varsa eklenecek.
export const club = {
  name: "Erciyes Spor Kulübü",
  category: "Spor Kulübü",
  district, city, building, floor, street, postalCode,
  address: `${street}, ${postalCode} ${district} / ${city}`,
  phone, international,
  tel: `tel:${international}`,
  // TODO: 0535 326 67 11 hattında WhatsApp aktif mi teyit edilecek.
  whatsapp: `https://wa.me/${international.slice(1)}`,
  // TODO: Doğrudan maps.app.goo.gl linkiyle değiştirilecek.
  maps: "https://www.google.com/maps/search/?api=1&query=Erciyes+Spor+Kul%C3%BCb%C3%BC+Kuruk%C3%B6pr%C3%BC+33036+Seyhan+Adana",
  rating: "5,0",
  // TODO: İstenirse canlı yorum sayısı arttığında tekrar görünür yapılabilir
  reviewCount: 5,
  timeZone: "Europe/Istanbul",
  holidayNote: "Resmî tatillerde saatler değişebilir.",
  // TODO: İş hanı içindeki kapı tarifini doğrula.
  directionsNote: "İş hanı içi kapı tarifi teyit sonrası eklenecek.",
};

export const navigation = [
  ["branslar", "Branşlar"],
  ["program", "Program"],
  ["galeri", "Galeri"],
  ["ulasim", "Ulaşım"],
  ["sss", "SSS"],
] as const;

export const hours = [
  {
    label: "Pazartesi–Cuma", short: "Pzt–Cum",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "16:00", closes: "22:00", closeSuffix: "ye",
  },
  { label: "Cumartesi", short: "Cmt", days: ["Saturday"], opens: "16:00", closes: "18:30", closeSuffix: "a" },
  { label: "Pazar", short: "Pazar", days: ["Sunday"], opens: null, closes: null },
];

export function timeRange(slot: (typeof hours)[number]) {
  return slot.opens ? `${slot.opens}–${slot.closes}` : "Kapalı";
}

export const branches = [
  {
    name: "Muay Thai",
    description: "Muay Thai, yumruk ve tekmelerin yanı sıra diz ve dirsek vuruşlarını da içeren bir dövüş sporudur. Yakın mesafede dengeyi korumak ve doğru anda savunmaya geçmek önemlidir.",
    focus: ["Vuruş tekniği", "Kondisyon", "Denge"],
  },
  {
    name: "Kickboks",
    description: "Kickboks, boksun yumruk tekniklerini tekmelerle birleştirir. Ayak hareketleriyle mesafeyi ayarlamak, vuruşları birbirine bağlamayı ve savunmaya dönmeyi kolaylaştırır.",
    focus: ["Kombinasyonlar", "Ayak çalışması", "Koordinasyon"],
  },
  {
    name: "Taekwondo",
    description: "Taekwondo, özellikle hızlı ve kontrollü tekme teknikleriyle öne çıkan bir dövüş sanatıdır. Dönüşlerde dengeyi korumak için esneklik ve koordinasyon birlikte çalışılır.",
    focus: ["Tekme tekniği", "Esneklik", "Denge"],
  },
];

// TODO: Dayıdan onaylı kuruluş yılı/madalya sayısı gelince Antrenör & Başarılar bölümüne sabit istatistik kartı eklenecek; şerit kısa ritmik etiketlerle kalabilir
export const marqueeItems = [
  ...branches.map(({ name }) => name.toUpperCase()),
  `${club.district}, ${club.city}`.toLocaleUpperCase("tr-TR"),
  club.building.toLocaleUpperCase("tr-TR"),
  `GOOGLE ${club.rating}`,
];

export function whatsappLink(branch?: string) {
  const message = branch
    ? `Merhaba, ${branch} dersleri ve grup seçenekleri hakkında bilgi alabilir miyim?`
    : "Merhaba, deneme dersi için bilgi alabilir miyim?";
  return `${club.whatsapp}?text=${encodeURIComponent(message)}`;
}

// TODO: Yaş gruplarını ve her dersin gün ve saatlerini teyit et.
export const groupNote = "Çocuk / genç / yetişkin grup bilgisi teyit edilecek";
export const lessons = [...branches.map(({ name }) => name), "Birebir Özel Ders"];
export const lessonNote = "Gün ve saat bilgisi teyit sonrası eklenecek";

// TODO: Kuruluş yılı, madalya sayısı ve antrenörlük geçmişini doğrula.
export const historyNote = "Kuruluş yılı, toplam madalya sayısı ve antrenörlük geçmişi eklenecek.";
export const portraitNote = "Madalya duvarı ve antrenör portresi eklenecek";

// TODO: Çekim planını gerçek kulüp fotoğraflarıyla güncelle.
export const galleryNote = "Önizleme alanı: Gerçek kulüp fotoğrafları eklendiğinde bu kutular yüksek çözünürlüklü karelerle güncellenecektir.";
export const gallery = [
  ["trophy", "Madalya ve kupa duvarı"],
  ["target", "Antrenman ve lapa çalışması"],
  ["gym", "Kum torbası ve salon geneli"],
  ["gear", "Eldiven, bandaj ve ekipman detayı"],
  ["coach", "Antrenör portresi"],
  ["entrance", `${building} dış giriş ve tabela`],
] as const;

export const faq = [
  ["İlk kez başlayacağım, ekipman gerekiyor mu?",
    "Ekipman ihtiyacı seçtiğiniz branşa göre değişebilir. Bir şey satın almadan önce ilk ders için yanınızda ne getirmeniz gerektiğini telefon veya WhatsApp üzerinden teyit edin."],
  ["Çocuk ve yetişkin grupları ayrı mı?",
    "Yaş grupları henüz teyit edilmedi. Yaşınızı ve ilgilendiğiniz branşı telefon veya WhatsApp üzerinden paylaşarak uygun grubu sorabilirsiniz."],
  ["Salon nerede, girişi nasıl bulurum?",
    `Salonun adresi ${club.address}. İş hanı içindeki kapı tarifi için kulübü arayabilirsiniz.`],
  ["Deneme dersi için ne yapmalıyım?",
    "İlgilendiğiniz branşı ve uygun olduğunuz günleri WhatsApp üzerinden yazın veya kulübü arayın. Gelmeden önce deneme dersinin gününü ve saatini teyit edin."],
];

export const previewNote = "Önizleme taslağıdır; ders saatleri, antrenör bilgileri ve fotoğraflar teyit sonrası güncellenecektir.";
export const description = `${club.city} ${club.district}'da ${branches.map(b => b.name).join(", ")}. ${club.name} salon saatleri, deneme dersi, ulaşım ve iletişim bilgileri.`;
