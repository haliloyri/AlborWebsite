export type StoryCopy = { title: string; book: string; summary: string; message: string; lesson: string };

export type CategoryCopy = { name: string; desc: string; stories: StoryCopy[] };

export type HomeCopy = {
  strip: { text: string; link: string };
  nav: { topics: string; cards: string; app: string; day: string; cta: string };
  hero: {
    kicker: string;
    /* Başlık: titleStart <üstü çizili struck> <vurgulu em> titleEnd */
    titleStart: string;
    struck: string;
    em: string;
    titleEnd: string;
    lead: string;
    primary: string;
    secondary: string;
    /* [kalın kısım, düz kısım] */
    facts: [string, string][];
    sampleLabel: string;
    sampleAria: string;
    questionLabel: string;
    /* Hero'da dönen beş hikâyenin soruları, home/data.ts içindeki heroPicks sırasıyla */
    questions: string[];
  };
  toc: { title: string; sub: string; count: string };
  /* imageAlt içinde {title} hikâye başlığıyla değişir */
  cat: { count: string; message: string; lesson: string; imageAlt: string };
  end: {
    title: string;
    sub: string;
    /* Örnek hikâyenin kendisi home/data.ts içindeki endPick'ten gelir */
    sampleLabel: string;
    then: string;
    lesson: { name: string; note: string; body: string };
    reflect: { name: string; note: string; body: string };
    use: { name: string; note: string; contexts: { tab: string; situation: string; line: string }[] };
    pocket: { name: string; note: string; body: string };
  };
  app: { title: string; sub: string; count: string; screens: { title: string; body: string; alt: string }[] };
  day: {
    title: string;
    sub: string;
    count: string;
    storyLabel: string;
    lessonLabel: string;
    moments: { time: string; title: string; body: string }[];
    /* 14.30'da söylenen cümle */
    said: string;
  };
  footer: { tagline: string; topics: string; page: string };
};

export type HomeLocale = { ui: HomeCopy; categories: CategoryCopy[] };
