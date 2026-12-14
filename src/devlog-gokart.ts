// Go-kart devlog, newest first. Written by hand from the game's commit history.
import type {Project} from './data';

export const GOKART_DEVLOG: NonNullable<Project['chapters']> = [
  {
    date: {tr: "13–14 Aralık", en: "13–14 December"},
    title: {tr: "Açık dünya: Whiskey Flats", en: "Open world: Whiskey Flats"},
    text: {
      tr: "Kasaba büyüyor. Yeni haritada kıyı, nehir, orman, toprak yollar ve parseller var; yürüyebiliyor ya da arabaya atlayıp dolaşabiliyorsun.",
      en: "The town is getting bigger. The new map has a coast, a river, woods, dirt roads and building plots; you can walk it or jump in a car.",
    },
    shots: [
      {src: '/assets/images/gokart/map.webp', w: 1600, h: 900, caption: {tr: "Whiskey Flats yukarıdan", en: "Whiskey Flats from above"}},
      {src: '/assets/images/gokart/coast.webp', w: 1600, h: 900, caption: {tr: "Sahil yolu", en: "The coast road"}},
    ],
  },
  {
    date: {tr: "4–12 Aralık", en: "4–12 December"},
    title: {tr: "Daha gerçek", en: "Closer to the real thing"},
    text: {
      tr: "Gece-gündüz döngüsü ve pist aydınlatması geldi. Kaporta artık çarpınca göçüyor ve kırılıyor, lastikler aşınıyor; sürüş fiziği de baştan elden geçti.",
      en: "A day and night cycle and track floodlights arrived. Bodywork now dents and breaks on impact, tyres wear out, and the driving physics got another full pass.",
    },
    shots: [
      {src: '/assets/images/gokart/night.webp', w: 1600, h: 900, caption: {tr: "Gece ışıkları altında start düzlüğü", en: "The start straight under floodlights"}},
    ],
  },
  {
    date: {tr: "30 Kasım – 3 Aralık", en: "30 November – 3 December"},
    title: {tr: "Atölye ve hurdalık", en: "Workshop and scrapyard"},
    text: {
      tr: "Garaj baştan kuruldu, gövde kitleri Blender’da modellendi, direksiyon ekranı yenilendi. Hurdalıkta parça arayıp satıcıyla pazarlık edebiliyorsun.",
      en: "The garage was rebuilt, body kits were modelled in Blender and the steering wheel display was redone. At the scrapyard you dig for parts and haggle with the vendor.",
    },
    shots: [
      {src: '/assets/images/gokart/garage.webp', w: 1600, h: 900, caption: {tr: "Takımın garajı", en: "The team garage"}},
      {src: '/assets/images/gokart/bodykit.webp', w: 1600, h: 900, caption: {tr: "Blender’da bir gövde kiti denemesi", en: "A body kit study in Blender"}},
      {src: '/assets/images/gokart/booth.webp', w: 1600, h: 1000, caption: {tr: "Hurdacının kulübesi", en: "The scrap dealer’s booth"}},
    ],
  },
  {
    date: {tr: "27–29 Kasım", en: "27–29 November"},
    title: {tr: "Yarış günü", en: "Race day"},
    text: {
      tr: "Rakip yapay zekâ sollamayı, yol vermeyi ve rüzgâr gölgesini öğrendi. Yedi yarış tipi, hakem cezaları ve dört parça seviyesi eklendi.",
      en: "AI rivals learned to overtake, give way and use the slipstream. Seven race types, steward penalties and four tiers of parts were added.",
    },
    shots: [
      {src: '/assets/images/gokart/track.webp', w: 1600, h: 900, caption: {tr: "Lastik bariyerli viraj", en: "A corner lined with tyre barriers"}},
      {src: '/assets/images/gokart/layout.webp', w: 1600, h: 1600, caption: {tr: "Pistin kuşbakışı görünümü", en: "The track layout from above"}},
    ],
  },
  {
    date: {tr: "24–26 Kasım", en: "24–26 November"},
    title: {tr: "Yön değişimi: co-op kariyer", en: "A new direction: co-op career"},
    text: {
      tr: "Oyunu 1–4 kişilik co-op kariyere çevirdik. Önce küçük bir prototiple Steam üzerinden birlikte oynamayı denedik; test başarılı olunca ana oyuna geçtik. Aynı günlerde kartın kendi fizik çekirdeğini yazdık.",
      en: "We turned the game into a co-op career for one to four players. A small prototype proved that playing together over Steam worked, so we moved the main game over. In the same days we wrote our own physics core for the kart.",
    },
    shots: [],
  },
  {
    date: {tr: "5–6 Kasım", en: "5–6 November"},
    title: {tr: "Elle tamir", en: "Repairs by hand"},
    text: {
      tr: "Kart artık parça parça sökülüp takılıyor: 54 servis parçası, cıvatalar, tork ve her alete kendi el hareketi. Arıza ve teşhis sistemi de geldi.",
      en: "The kart now comes apart piece by piece: 54 service parts, bolts, torque and a hand motion for every tool. Faults and diagnosis arrived too.",
    },
    shots: [
      {src: '/assets/images/gokart/engine.webp', w: 760, h: 665, caption: {tr: "Kiralık kartın motoru ve koltuğu", en: "Engine and seat of the rental kart"}},
    ],
  },
  {
    date: {tr: "22–26 Ekim", en: "22–26 October"},
    title: {tr: "İlk tur", en: "First lap"},
    text: {
      tr: "Proje bir karting tesisi işletme fikriyle başladı: kart sürüşü, tur sayma, dükkân, tablet ve satın aldıkça büyüyen bir pist.",
      en: "The project began as a karting facility you run: driving, lap timing, a shop, a tablet and a track that grows as you buy.",
    },
    shots: [],
  },
];
