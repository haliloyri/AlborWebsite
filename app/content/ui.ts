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
    join: "Bekleme listesine katıl",
    moreInTopic: "Bu konudaki diğer hikâyeler",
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
    join: "Join the waitlist",
    moreInTopic: "More stories on this topic",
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
    join: "Únete a la lista de espera",
    moreInTopic: "Más historias de este tema",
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
    join: "Auf die Warteliste",
    moreInTopic: "Weitere Geschichten zu diesem Thema",
  },
};
