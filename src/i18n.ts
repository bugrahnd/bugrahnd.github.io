export type Lang = 'en' | 'tr';
/** A string in both languages. */
export type L = {tr: string; en: string};

/** English lives at /, Turkish at /tr/. */
export const path = (lang: Lang, rest = '') => `${lang === 'tr' ? '/tr' : ''}/${rest}`;

/** Interface copy. Project and experience content lives in data.ts. */
export const UI = {
  metaTitle: {tr: 'Buğrahan Deveci — Unity Oyun Geliştirici', en: 'Buğrahan Deveci — Unity Game Developer'},
  metaDescription: {
    tr: 'Buğrahan Deveci’nin portfolyosu: Bet Shop Simulator, Tidy Paws ve Unity ile yapılan oyunlar, oynanış sistemleri.',
    en: 'Portfolio of Buğrahan Deveci: Bet Shop Simulator, Tidy Paws and other Unity games and gameplay systems.',
  },
  skip: {tr: 'İçeriğe geç', en: 'Skip to content'},
  work: {tr: 'İşler', en: 'Work'},
  about: {tr: 'Hakkımda', en: 'About'},
  contact: {tr: 'İletişim', en: 'Contact'},
  talk: {tr: 'Konuşalım', en: "Let's talk"},
  mainNav: {tr: 'Ana menü', en: 'Main'},
  heroLine1: {tr: 'Oyunlar ve', en: 'I build games'},
  heroLine2: {tr: 'etkileşimli', en: 'and interactive'},
  heroLine3: {tr: 'deneyimler yapıyorum.', en: 'experiences.'},
  heroRoles: {tr: 'Unity Oyun Geliştirici · Oynanış Sistemleri · Teknik Tasarım', en: 'Unity Game Developer · Gameplay Systems · Technical Design'},
  heroPlace: {tr: 'Türkiye · Yeni fırsatlara açık', en: 'Based in Türkiye · Open to opportunities'},
  featured: {tr: 'Öne çıkan proje / 01', en: 'Featured project / 01'},
  explore: {tr: 'Projeyi incele', en: 'Explore project'},
  selected: {tr: 'Seçilmiş işler', en: 'Selected work'},
  carousel: {tr: 'Projeler', en: 'Projects'},
  prev: {tr: 'Önceki projeler', en: 'Previous projects'},
  next: {tr: 'Sonraki projeler', en: 'Next projects'},
  page: {tr: 'Sayfa', en: 'Page'},
  whatIDo: {tr: 'Ne yapıyorum', en: 'What I do'},
  do1Title: {tr: 'Oynanış ve Sistemler', en: 'Gameplay & Systems'},
  do1Body: {tr: 'Sürükleyici oynanış ve sağlam oyun sistemleri tasarlıyorum.', en: 'Designing engaging gameplay and robust game systems.'},
  do2Title: {tr: 'Unity Geliştirme', en: 'Unity Development'},
  do2Body: {tr: 'Unity ile performanslı ve ölçeklenebilir oyunlar yapıyorum.', en: 'Building performant and scalable games with Unity.'},
  do3Title: {tr: 'Prototip ve İterasyon', en: 'Prototyping & Iteration'},
  do3Body: {tr: 'Fikirleri cilalı, oynanabilir deneyimlere dönüştürüyorum.', en: 'Turning ideas into polished playable experiences.'},
  aboutTitle: {tr: 'Kısaca ben', en: 'A little about me'},
  about1: {
    tr: 'Ben Buğrahan Deveci, Türkiye’de yaşayan bir oyun geliştiriciyim. Oyun mekaniklerinden eksiksiz oyuncu sistemlerine kadar cilalı ve sürükleyici deneyimler üretmeye odaklanıyorum.',
    en: "I'm Buğrahan Deveci, a game developer based in Türkiye. I focus on creating polished and engaging interactive experiences, from game mechanics to complete player systems.",
  },
  about2: {
    tr: 'Şu an iki kişilik bir ekip olan fourKland’deyim. Unity ve C# ile çalışıyor, yeni teknolojiler öğrenmeyi ve iddialı projelerde yer almayı seviyorum.',
    en: "I'm currently at fourKland, a two-person team. I work with Unity and C#, and I enjoy ambitious projects and learning new technologies.",
  },
  skills: {tr: 'Yetenekler', en: 'Skills'},
  skillList: {tr: 'Unity · C# · Oynanış Programlama · Oyun Tasarımı · Prototipleme', en: 'Unity · C# · Gameplay Programming · Game Design · Prototyping'},
  portraitAlt: {tr: 'Buğrahan Deveci', en: 'Buğrahan Deveci'},
  experience: {tr: 'Deneyim ve belgeler', en: 'Experience & documents'},
  ctaTitle: {tr: 'Aklında bir proje mi var?', en: 'Have a project in mind?'},
  ctaBody: {tr: 'Akılda kalacak bir şey yapalım.', en: "Let's build something memorable."},
  getInTouch: {tr: 'İletişime geç', en: 'Get in touch'},
  back: {tr: 'Tüm işler', en: 'All work'},
  overview: {tr: 'Proje hakkında', en: 'Overview'},
  role: {tr: 'Katkım', en: 'My role'},
  tech: {tr: 'Teknolojiler', en: 'Tech'},
  studio: {tr: 'Stüdyo', en: 'Studio'},
  year: {tr: 'Yıl', en: 'Year'},
  media: {tr: 'Görüntüler', en: 'Media'},
  gameplay: {tr: 'oynanış videosu', en: 'gameplay clip'},
  screenshot: {tr: 'ekran görüntüsü', en: 'screenshot'},
  play: {tr: 'Tarayıcıda oyna', en: 'Play in browser'},
  nextProject: {tr: 'Sonraki proje', en: 'Next project'},
  otherLang: {tr: 'English', en: 'Türkçe'},
} satisfies Record<string, L>;
