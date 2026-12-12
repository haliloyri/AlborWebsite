import type { Locale } from "../translations";

type ContentUi = {
  home: string;
  message: string;
  lesson: string;
  story: string;
  inApp: string;
  lockedReflect: string;
  lockedUse: string;
  lockedListen: string;
  lockedLesson: string;
  join: string;
  moreInTopic: string;
  crumbs: string;
  legalNav: string;
  inAppOnly: string;
};

export const contentUi: Record<Locale, ContentUi> = {
  tr: {
    home: "Ana sayfa",
    message: "Mesaj",
    lesson: "Ders",
    story: "Hikâye",
    inApp: "Uygulamada bu hikâyeyle",
    lockedReflect: "Düşünme sorusu",
    lockedUse: "Sohbette kullan",
    lockedListen: "Sesli dinleme",
    lockedLesson: "Ders",
    join: "Erken erişim listesine yazıl",
    moreInTopic: "Bu konudaki diğer hikâyeler",
    crumbs: "Gezinti yolu",
    legalNav: "Yasal",
    inAppOnly: "Yalnızca uygulamada",
  },
  en: {
    home: "Home",
    message: "Message",
    lesson: "Lesson",
    story: "Story",
    inApp: "In the app with this story",
    lockedReflect: "Reflection question",
    lockedUse: "Use it in conversation",
    lockedListen: "Audio narration",
    lockedLesson: "Lesson",
    join: "Join the early access list",
    moreInTopic: "More stories on this topic",
    crumbs: "Breadcrumb",
    legalNav: "Legal",
    inAppOnly: "Only in the app",
  },
  es: {
    home: "Inicio",
    message: "Mensaje",
    lesson: "Lección",
    story: "Historia",
    inApp: "En la app con esta historia",
    lockedReflect: "Pregunta para reflexionar",
    lockedUse: "Úsala en una conversación",
    lockedListen: "Narración en audio",
    lockedLesson: "Lección",
    join: "Apúntate a la lista de acceso anticipado",
    moreInTopic: "Más historias de este tema",
    crumbs: "Ruta de navegación",
    legalNav: "Legal",
    inAppOnly: "Solo en la app",
  },
  de: {
    home: "Startseite",
    message: "Botschaft",
    lesson: "Lektion",
    story: "Geschichte",
    inApp: "In der App zu dieser Geschichte",
    lockedReflect: "Frage zum Nachdenken",
    lockedUse: "Im Gespräch nutzen",
    lockedListen: "Zum Anhören",
    lockedLesson: "Lektion",
    join: "Auf die Frühzugangsliste",
    moreInTopic: "Weitere Geschichten zu diesem Thema",
    crumbs: "Brotkrümelnavigation",
    legalNav: "Rechtliches",
    inAppOnly: "Nur in der App",
  },
};
