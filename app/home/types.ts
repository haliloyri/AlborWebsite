export type StoryCopy = { title: string; book: string; summary: string; message: string; lesson: string };

export type CategoryCopy = { name: string; desc: string; stories: StoryCopy[] };

export type HomeCopy = {
  strip: { text: string; link: string };
  nav: { topics: string; cards: string; app: string; day: string; cta: string };
  hero: {
    /* Sabit başlık ve ürünü anlatan tek cümle. Başlıkta ~~kelime~~ üstü çizili yazılır; sekme başlığına girmez (plainTitle). */
    title: string;
    /* Başlık Albor'un ağzından söylenen bir cümleyse tırnak içinde yazılır */
    quoted?: boolean;
    lead: string;
    /* Her açılışta biri rastgele seçilir, başlığın altında durur */
    slogans: string[];
    primary: string;
    secondary: string;
    /* İlk ekranın altında, sayfanın devam ettiğini söyleyen işaret */
    scroll: string;
  };
  toc: { title: string; sub: string };
  /* imageAlt içinde {title} hikâye başlığıyla değişir */
  cat: { message: string; lesson: string; imageAlt: string };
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
  app: { title: string; sub: string; screens: { title: string; body: string; alt: string }[] };
  day: {
    title: string;
    sub: string;
    storyLabel: string;
    lessonLabel: string;
    moments: { time: string; title: string; body: string }[];
    /* 14.30'da söylenen cümle */
    said: string;
  };
  footer: { tagline: string; topics: string; page: string };
};

export type HomeLocale = { ui: HomeCopy; categories: CategoryCopy[] };
