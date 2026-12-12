import type { Metadata } from "next";
import type { Locale } from "./translations";

export type LegalPageKind = "privacy" | "support" | "terms" | "deletion";

type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalDocument = {
  eyebrow: string;
  title: string;
  intro: string;
  updatedLabel: string;
  updated: string;
  sections: LegalSection[];
};

type LegalLocaleCopy = {
  back: string;
  language: string;
  contactLabel: string;
  contactPrompt: string;
  operatorLabel: string;
  operator: string;
  country: string;
  nav: Record<LegalPageKind, string>;
  documents: Record<LegalPageKind, LegalDocument>;
};

const email = "info@alborapp.com";

const en: LegalLocaleCopy = {
  back: "Back to Albor",
  language: "Language",
  contactLabel: "Public support email",
  contactPrompt: "Questions about Albor or your data?",
  operatorLabel: "Developer and data controller",
  operator: "Esra Oyri",
  country: "Türkiye",
  nav: { privacy: "Privacy", support: "Support", terms: "Terms", deletion: "Data deletion" },
  documents: {
    privacy: {
      eyebrow: "Your privacy",
      title: "Privacy Policy",
      intro: "This policy explains what the Albor app and website collect, where the information is kept, why it is used, and how you can delete it.",
      updatedLabel: "Last updated",
      updated: "December 6, 2026",
      sections: [
        { title: "1. Who is responsible", paragraphs: [`Albor is operated by Esra Oyri in Türkiye. For privacy questions or requests, contact ${email}.`] },
        { title: "2. Information kept only on your device", paragraphs: ["The Albor app does not create an account and does not send the information below to Albor or to any cloud database. Reminders are scheduled locally on your device."], bullets: ["Profile name: optional, entered by you.", "Reading activity: stories you read, favorites, collections, badges, streaks, and reading-path progress.", "Preferences: language, theme, categories, and reminder settings.", "Audio recordings: if you record yourself reading, the recording stays on your device.", "Share cards: saved to your photo library only when you choose to. Albor asks for add-only access and cannot see your photos."] },
        { title: "3. Information handled by third-party services", bullets: ["Google AdMob (advertising): Albor shows ads through Google AdMob, except when your device region is in the European Economic Area or the United Kingdom, where no ads are shown. Before ads load, Albor shows Google’s consent message where required and then Apple’s App Tracking Transparency prompt. Your advertising identifier (IDFA) is used only if you allow tracking; otherwise ads are not personalized. AdMob may also process your IP address (approximate location), device and app information, ad interactions, and crash and performance data.", "RevenueCat and Apple (purchases): Premium subscriptions are sold through Apple In-App Purchase and managed with RevenueCat. RevenueCat receives a random app user ID, your purchase and subscription history, and basic device and app information. Apple processes payment; Albor never sees your payment details.", "Narration (Supabase and Cloudflare R2): when you open a story, the app asks Albor’s Supabase server whether a narration exists, sending only the story number and language. If you press Listen, the audio streams from Cloudflare R2. Both services see your IP address as part of the request; no account, name, or user identifier is sent.", "Website: if you join the early-access list on alborapp.com, your normalized email address, chosen language, consent version, verification result, and submission time are stored in Cloudflare D1. Cloudflare also provides hosting and bot protection."], paragraphs: ["Google’s privacy policy: https://policies.google.com/privacy · RevenueCat’s privacy policy: https://www.revenuecat.com/privacy"] },
        { title: "4. How information is used", bullets: ["To provide Albor’s features on your device.", "To show ads and measure them (Google AdMob).", "To process, validate, and restore purchases (Apple and RevenueCat).", "To manage the early-access list and send the invitation or essential updates you requested.", "To respond to support, privacy, and deletion requests.", "To protect the service and comply with legal obligations."] },
        { title: "5. Tracking", paragraphs: ["Albor uses your advertising identifier for tracking only if you allow it in the App Tracking Transparency prompt. You can change this at any time in iOS Settings → Privacy & Security → Tracking. Albor does not use a separate analytics or crash-reporting service."] },
        { title: "6. Sharing and selling", paragraphs: ["Albor does not sell your personal information. Information is shared only with the providers above for the purposes described, or when required by law."] },
        { title: "7. Retention and security", paragraphs: ["Information on your device stays there until you delete it. Profile → Delete account erases all Albor data on the device; uninstalling the app also removes it, subject to your device backup settings. Google, RevenueCat, Apple, Supabase, and Cloudflare keep data, such as request logs, under their own policies. Early-access records are kept until the process ends or you ask for deletion.", "Reasonable technical and organizational safeguards are used, but no storage or transmission method can be guaranteed to be completely secure."] },
        { title: "8. Your choices and rights", paragraphs: ["You can erase all app data at any time with Profile → Delete account. You can decline the consent and tracking prompts, or turn tracking off later in iOS Settings.", `To ask for access to or deletion of the purchase record held by RevenueCat, or of your early-access submission, email ${email}.`, "Deleting data does not cancel a subscription. Manage subscriptions in your Apple ID settings."] },
        { title: "9. Children", paragraphs: ["Albor is not directed to children who are below the minimum age at which they may consent to personal-data processing in their country. If you believe a child has provided information, contact us so it can be reviewed and deleted where appropriate."] },
        { title: "10. Changes to this policy", paragraphs: ["This policy may be updated when Albor’s features, providers, or legal obligations change. If a future version adds an account or cloud sync, this policy and the App Store privacy details will be updated before that version is released."] },
      ],
    },
    support: {
      eyebrow: "We’re here to help",
      title: "Albor Support",
      intro: "Get help with the app, privacy questions, or your stored information through Albor’s public support channel.",
      updatedLabel: "Support information updated",
      updated: "December 6, 2026",
      sections: [
        {
          title: "Contact support",
          paragraphs: [`Email ${email}. This is Albor’s public support address for product, accessibility, privacy, and data-related questions.`],
        },
        {
          title: "What to include",
          bullets: [
            "A short description of the issue.",
            "Your device model and operating-system version, when relevant.",
            "The app screen or feature where the issue occurred.",
            "Any details that help us identify the app data involved in your request.",
          ],
        },
        {
          title: "Protect sensitive information",
          paragraphs: ["Do not email passwords, payment information, or audio recordings. Albor does not require a password-based account and audio recordings remain on your device."],
        },
        {
          title: "Privacy and deletion requests",
          paragraphs: [`Albor keeps your app data on your device. Delete it any time with Profile → Delete account; the Data Deletion page explains the details. For other privacy questions, email ${email}.`],
        },
        {
          title: "Developer",
          paragraphs: ["Esra Oyri — Türkiye"],
        },
      ],
    },
    terms: {
      eyebrow: "Using Albor",
      title: "Terms of Use",
      intro: "These terms govern your use of the Albor mobile app and its related website and services.",
      updatedLabel: "Last updated",
      updated: "December 6, 2026",
      sections: [
        { title: "1. Agreement", paragraphs: ["By accessing or using Albor, you agree to these terms. If you do not agree, do not use the service."] },
        { title: "2. Operator", paragraphs: [`Albor is provided by Esra Oyri in Türkiye. Questions may be sent to ${email}.`] },
        { title: "3. Service and content", paragraphs: ["Albor provides short educational stories and summaries inspired by books and fields of knowledge. Content is provided for general information and learning; it is not medical, legal, financial, or other professional advice."] },
        { title: "4. Your information", paragraphs: ["You are responsible for the accuracy of the details you enter. Your name, surname, and email address stay locally on your device. Albor does not provide a password-based login account. The handling of your information is described in the Privacy Policy."] },
        { title: "5. Acceptable use", bullets: ["Do not misuse, disrupt, reverse engineer, or attempt unauthorized access to Albor.", "Do not copy, redistribute, sell, or exploit Albor content except where applicable law permits it.", "Do not use Albor in a way that violates law or the rights of others."] },
        { title: "6. Intellectual property", paragraphs: ["Albor’s branding, interface, original text, design, and software are protected by applicable intellectual-property laws. References to third-party works remain the property of their respective owners."] },
        { title: "7. Availability and changes", paragraphs: ["Features and content may be updated, suspended, or discontinued. Albor aims to keep the service available but does not promise uninterrupted or error-free operation."] },
        { title: "8. Third-party services", paragraphs: ["Albor relies on third-party services such as Apple In-App Purchase, RevenueCat, and Google AdMob. Use of those services may be subject to their applicable terms and privacy commitments."] },
        { title: "9. Disclaimer and liability", paragraphs: ["To the extent permitted by applicable law, Albor is provided on an “as available” basis. Esra Oyri is not liable for indirect or consequential losses resulting from use of the service. Nothing in these terms limits rights or liability that cannot legally be limited."] },
        { title: "10. Governing law", paragraphs: ["These terms are governed by the laws of Türkiye, without limiting any mandatory consumer rights you may have under the law of your country of residence."] },
        { title: "11. Changes and contact", paragraphs: [`These terms may be updated as Albor evolves. The current version will be published here. Contact ${email} with questions.`] },
      ],
    },
    deletion: {
      eyebrow: "Your data choices",
      title: "Data Deletion",
      intro: "The Albor app does not create an account or keep your app data on a server. You can delete everything from inside the app.",
      updatedLabel: "Last updated",
      updated: "December 6, 2026",
      sections: [
        { title: "Delete in the app", paragraphs: ["Open Profile → Delete account and confirm. Albor erases your profile name, reading history, favorites, badges, progress, settings, and recordings from this device. This cannot be undone."] },
        { title: "Uninstalling", paragraphs: ["Uninstalling the app also removes its local data, subject to your device and backup settings."] },
        { title: "Data held by third parties", paragraphs: [`Purchase records are kept by Apple and RevenueCat. To request deletion of the RevenueCat record, email ${email} with the subject “Albor Data Deletion Request.” Advertising data is handled by Google; you can limit tracking in iOS Settings → Privacy & Security → Tracking.`] },
        { title: "Early-access list", paragraphs: [`To remove your website early-access submission, email ${email}.`] },
        { title: "No subscription cancellation", paragraphs: ["Deleting data does not automatically cancel an App Store subscription or purchase. Manage subscriptions separately in your Apple ID subscription settings."] },
      ],
    },
  },
};

const de: LegalLocaleCopy = {
  back: "Zurück zu Albor",
  language: "Sprache",
  contactLabel: "Öffentliche Support-E-Mail",
  contactPrompt: "Fragen zu Albor oder deinen Daten?",
  operatorLabel: "Entwickler und Verantwortlicher",
  operator: "Esra Oyri",
  country: "Türkei",
  nav: { privacy: "Datenschutz", support: "Support", terms: "Bedingungen", deletion: "Datenlöschung" },
  documents: {
    privacy: {
      eyebrow: "Deine Privatsphäre",
      title: "Datenschutzerklärung",
      intro: "Diese Erklärung erläutert, welche Daten die Albor-App und die Website erheben, wo sie gespeichert werden, wofür sie verwendet werden und wie du sie löschen kannst.",
      updatedLabel: "Zuletzt aktualisiert",
      updated: "6. Dezember 2026",
      sections: [
        { title: "1. Verantwortlicher", paragraphs: [`Albor wird von Esra Oyri in der Türkei betrieben. Datenschutzanfragen kannst du an ${email} senden.`] },
        { title: "2. Daten, die nur auf deinem Gerät bleiben", paragraphs: ["Die Albor-App erstellt kein Konto und sendet die folgenden Daten weder an Albor noch an eine Cloud-Datenbank. Erinnerungen werden lokal auf deinem Gerät geplant."], bullets: ["Profilname: freiwillig, von dir eingegeben.", "Leseaktivität: gelesene Geschichten, Favoriten, Sammlungen, Abzeichen, Serien und Fortschritt im Leseweg.", "Einstellungen: Sprache, Design, Kategorien und Erinnerungen.", "Audioaufnahmen: Wenn du dich beim Lesen aufnimmst, bleibt die Aufnahme auf deinem Gerät.", "Teilen-Karten: werden nur auf deinen Wunsch in deiner Fotomediathek gespeichert. Albor fragt nur nach Schreibzugriff und kann deine Fotos nicht sehen."] },
        { title: "3. Daten bei Drittanbietern", bullets: ["Google AdMob (Werbung): Albor zeigt Werbung über Google AdMob, außer wenn die Region deines Geräts im Europäischen Wirtschaftsraum oder im Vereinigten Königreich liegt; dort wird keine Werbung angezeigt. Bevor Werbung lädt, zeigt Albor, wo erforderlich, die Einwilligungsabfrage von Google und danach Apples App-Tracking-Transparenz-Abfrage. Deine Werbe-ID (IDFA) wird nur genutzt, wenn du Tracking erlaubst; sonst ist die Werbung nicht personalisiert. AdMob kann außerdem deine IP-Adresse (ungefährer Standort), Geräte- und App-Informationen, Werbeinteraktionen sowie Absturz- und Leistungsdaten verarbeiten.", "RevenueCat und Apple (Käufe): Premium-Abos werden über Apples In-App-Kauf verkauft und mit RevenueCat verwaltet. RevenueCat erhält eine zufällige App-Nutzer-ID, deinen Kauf- und Abo-Verlauf sowie grundlegende Geräte- und App-Informationen. Apple wickelt die Zahlung ab; Albor sieht deine Zahlungsdaten nie.", "Vertonung (Supabase und Cloudflare R2): Wenn du eine Geschichte öffnest, fragt die App beim Supabase-Server von Albor nach, ob eine Vertonung existiert, und sendet dabei nur die Nummer der Geschichte und die Sprache. Wenn du auf Hören tippst, wird das Audio von Cloudflare R2 gestreamt. Beide Dienste sehen dabei deine IP-Adresse; es werden kein Konto, kein Name und keine Nutzerkennung übermittelt.", "Website: Wenn du dich auf alborapp.com für den Frühzugang anmeldest, werden die normalisierte E-Mail-Adresse, die gewählte Sprache, die Einwilligungsversion, das Prüfergebnis und der Zeitpunkt in Cloudflare D1 gespeichert. Cloudflare stellt außerdem Hosting und Bot-Schutz bereit."], paragraphs: ["Datenschutzerklärung von Google: https://policies.google.com/privacy · Datenschutzerklärung von RevenueCat: https://www.revenuecat.com/privacy"] },
        { title: "4. Verwendungszwecke", bullets: ["Bereitstellung der Albor-Funktionen auf deinem Gerät.", "Anzeige und Messung von Werbung (Google AdMob).", "Abwicklung, Prüfung und Wiederherstellung von Käufen (Apple und RevenueCat).", "Verwaltung der Frühzugangsliste sowie Versand der angeforderten Einladung und notwendiger Informationen.", "Bearbeitung von Support-, Datenschutz- und Löschanfragen.", "Schutz des Dienstes und Erfüllung gesetzlicher Pflichten."] },
        { title: "5. Tracking", paragraphs: ["Albor nutzt deine Werbe-ID nur dann für Tracking, wenn du es in der App-Tracking-Transparenz-Abfrage erlaubst. Du kannst das jederzeit in den iOS-Einstellungen unter Datenschutz & Sicherheit → Tracking ändern. Albor nutzt keinen separaten Analyse- oder Crash-Reporting-Dienst."] },
        { title: "6. Weitergabe und Verkauf", paragraphs: ["Albor verkauft keine personenbezogenen Daten. Daten werden nur an die oben genannten Anbieter für die beschriebenen Zwecke oder aufgrund gesetzlicher Verpflichtungen weitergegeben."] },
        { title: "7. Aufbewahrung und Sicherheit", paragraphs: ["Daten auf deinem Gerät bleiben dort, bis du sie löschst. Profil → Konto löschen entfernt alle Albor-Daten vom Gerät; eine Deinstallation entfernt sie ebenfalls, abhängig von deinen Sicherungseinstellungen. Google, RevenueCat, Apple, Supabase und Cloudflare speichern Daten, etwa Anfrageprotokolle, nach ihren eigenen Richtlinien. Frühzugangsdaten werden bis zum Ende des Frühzugangs oder bis zu deinem Löschwunsch gespeichert.", "Es werden angemessene Schutzmaßnahmen eingesetzt, vollständige Sicherheit kann jedoch bei keiner Speicherung oder Übertragung garantiert werden."] },
        { title: "8. Deine Rechte und Optionen", paragraphs: ["Du kannst alle App-Daten jederzeit über Profil → Konto löschen entfernen. Du kannst die Einwilligungs- und Tracking-Abfragen ablehnen oder Tracking später in den iOS-Einstellungen ausschalten.", `Für Auskunft oder Löschung des Kaufdatensatzes bei RevenueCat oder deiner Frühzugangsanmeldung schreibe an ${email}.`, "Eine Datenlöschung kündigt kein Abo. Abos verwaltest du in deinen Apple-ID-Einstellungen."] },
        { title: "9. Kinder", paragraphs: ["Albor richtet sich nicht an Kinder unter dem im jeweiligen Land geltenden Mindestalter für eine Einwilligung in die Datenverarbeitung. Wenn du glaubst, dass ein Kind Daten bereitgestellt hat, kontaktiere uns."] },
        { title: "10. Änderungen", paragraphs: ["Diese Erklärung kann bei Änderungen an Funktionen, Dienstleistern oder rechtlichen Pflichten aktualisiert werden. Führt eine künftige Version ein Konto oder eine Cloud-Synchronisierung ein, werden diese Erklärung und die App-Store-Datenschutzangaben vor der Veröffentlichung aktualisiert."] },
      ],
    },
    support: {
      eyebrow: "Wir helfen gern",
      title: "Albor Support",
      intro: "Hilfe zur App, zum Datenschutz oder zu gespeicherten Daten erhältst du über den öffentlichen Support-Kanal von Albor.",
      updatedLabel: "Support-Information aktualisiert",
      updated: "6. Dezember 2026",
      sections: [
        { title: "Support kontaktieren", paragraphs: [`Schreibe an ${email}. Diese öffentliche Adresse ist für Produkt-, Barrierefreiheits-, Datenschutz- und Datenfragen bestimmt.`] },
        { title: "Hilfreiche Angaben", bullets: ["Kurze Beschreibung des Problems.", "Gerätemodell und Betriebssystemversion, falls relevant.", "Bildschirm oder Funktion, bei der das Problem auftrat.", "Alle Angaben, die helfen, die betroffenen App-Daten zu identifizieren."] },
        { title: "Sensible Daten schützen", paragraphs: ["Sende keine Passwörter, Zahlungsdaten oder Audioaufnahmen per E-Mail. Albor verwendet kein passwortbasiertes Konto; Audioaufnahmen bleiben auf deinem Gerät."] },
        { title: "Datenschutz und Löschung", paragraphs: [`Albor speichert deine App-Daten auf deinem Gerät. Du kannst sie jederzeit über Profil → Konto löschen entfernen; Details stehen auf der Seite Datenlöschung. Für weitere Datenschutzfragen schreibe an ${email}.`] },
        { title: "Entwickler", paragraphs: ["Esra Oyri — Türkei"] },
      ],
    },
    terms: {
      eyebrow: "Albor verwenden",
      title: "Nutzungsbedingungen",
      intro: "Diese Bedingungen gelten für die Nutzung der mobilen Albor-App und der zugehörigen Website und Dienste.",
      updatedLabel: "Zuletzt aktualisiert",
      updated: "6. Dezember 2026",
      sections: [
        { title: "1. Zustimmung", paragraphs: ["Mit der Nutzung von Albor stimmst du diesen Bedingungen zu. Wenn du nicht zustimmst, nutze den Dienst nicht."] },
        { title: "2. Anbieter", paragraphs: [`Albor wird von Esra Oyri in der Türkei angeboten. Fragen kannst du an ${email} senden.`] },
        { title: "3. Dienst und Inhalte", paragraphs: ["Albor bietet kurze Bildungsgeschichten und Zusammenfassungen zu Büchern und Wissensgebieten. Die Inhalte dienen der allgemeinen Information und Bildung und sind keine medizinische, rechtliche, finanzielle oder sonstige professionelle Beratung."] },
        { title: "4. Deine Angaben", paragraphs: ["Du bist für die Richtigkeit deiner Angaben verantwortlich. Vor- und Nachname sowie E-Mail-Adresse bleiben lokal auf deinem Gerät. Albor bietet kein passwortbasiertes Anmeldekonto. Die Datenverarbeitung ist in der Datenschutzerklärung beschrieben."] },
        { title: "5. Zulässige Nutzung", bullets: ["Albor nicht missbrauchen, stören, zurückentwickeln oder unbefugt darauf zugreifen.", "Albor-Inhalte nicht unerlaubt kopieren, verbreiten, verkaufen oder verwerten.", "Albor nicht rechtswidrig oder unter Verletzung fremder Rechte nutzen."] },
        { title: "6. Geistiges Eigentum", paragraphs: ["Marke, Benutzeroberfläche, Originaltexte, Design und Software von Albor sind geschützt. Verweise auf Werke Dritter bleiben Eigentum ihrer jeweiligen Rechteinhaber."] },
        { title: "7. Verfügbarkeit und Änderungen", paragraphs: ["Funktionen und Inhalte können geändert, ausgesetzt oder eingestellt werden. Ein unterbrechungs- oder fehlerfreier Betrieb wird nicht garantiert."] },
        { title: "8. Dienste Dritter", paragraphs: ["Albor nutzt Dienste Dritter wie Apples In-App-Kauf, RevenueCat und Google AdMob. Für diese Dienste können deren Bedingungen und Datenschutzbestimmungen gelten."] },
        { title: "9. Haftung", paragraphs: ["Soweit gesetzlich zulässig, wird Albor nach Verfügbarkeit bereitgestellt. Esra Oyri haftet nicht für indirekte oder Folgeschäden. Unabdingbare gesetzliche Rechte und Haftung bleiben unberührt."] },
        { title: "10. Anwendbares Recht", paragraphs: ["Es gilt das Recht der Türkei, ohne zwingende Verbraucherrechte im Wohnsitzland einzuschränken."] },
        { title: "11. Änderungen und Kontakt", paragraphs: [`Die Bedingungen können mit Albor aktualisiert werden. Die aktuelle Fassung erscheint hier. Kontakt: ${email}.`] },
      ],
    },
    deletion: {
      eyebrow: "Deine Datenoptionen",
      title: "Datenlöschung",
      intro: "Die Albor-App erstellt kein Konto und speichert deine App-Daten nicht auf einem Server. Du kannst alles direkt in der App löschen.",
      updatedLabel: "Zuletzt aktualisiert",
      updated: "6. Dezember 2026",
      sections: [
        { title: "In der App löschen", paragraphs: ["Öffne Profil → Konto löschen und bestätige. Albor löscht Profilname, Leseverlauf, Favoriten, Abzeichen, Fortschritt, Einstellungen und Aufnahmen von diesem Gerät. Das kann nicht rückgängig gemacht werden."] },
        { title: "Deinstallation", paragraphs: ["Eine Deinstallation entfernt ebenfalls die lokalen App-Daten, abhängig von Geräte- und Sicherungseinstellungen."] },
        { title: "Daten bei Drittanbietern", paragraphs: [`Kaufdaten werden von Apple und RevenueCat gespeichert. Für die Löschung des RevenueCat-Datensatzes schreibe an ${email} mit dem Betreff „Albor Data Deletion Request“. Werbedaten verarbeitet Google; Tracking kannst du in den iOS-Einstellungen unter Datenschutz & Sicherheit → Tracking einschränken.`] },
        { title: "Frühzugangsliste", paragraphs: [`Um deine Frühzugangsanmeldung auf der Website zu löschen, schreibe an ${email}.`] },
        { title: "Keine Abo-Kündigung", paragraphs: ["Eine Datenlöschung kündigt kein App-Store-Abonnement. Abonnements müssen separat in den Apple-ID-Einstellungen verwaltet werden."] },
      ],
    },
  },
};

const es: LegalLocaleCopy = {
  back: "Volver a Albor",
  language: "Idioma",
  contactLabel: "Correo público de soporte",
  contactPrompt: "¿Preguntas sobre Albor o tus datos?",
  operatorLabel: "Desarrollador y responsable",
  operator: "Esra Oyri",
  country: "Turquía",
  nav: { privacy: "Privacidad", support: "Soporte", terms: "Condiciones", deletion: "Eliminar datos" },
  documents: {
    privacy: {
      eyebrow: "Tu privacidad",
      title: "Política de privacidad",
      intro: "Esta política explica qué recopilan la app y la web de Albor, dónde se guarda la información, para qué se usa y cómo puedes eliminarla.",
      updatedLabel: "Última actualización",
      updated: "6 de diciembre de 2026",
      sections: [
        { title: "1. Responsable", paragraphs: [`Albor está gestionado por Esra Oyri en Turquía. Para consultas de privacidad, escribe a ${email}.`] },
        { title: "2. Información que solo se guarda en tu dispositivo", paragraphs: ["La app de Albor no crea una cuenta y no envía la información siguiente a Albor ni a ninguna base de datos en la nube. Los recordatorios se programan localmente en tu dispositivo."], bullets: ["Nombre de perfil: opcional, lo introduces tú.", "Actividad de lectura: historias leídas, favoritos, colecciones, insignias, rachas y progreso en la ruta de lectura.", "Preferencias: idioma, tema, categorías y recordatorios.", "Grabaciones de audio: si te grabas leyendo, la grabación se queda en tu dispositivo.", "Tarjetas para compartir: se guardan en tu fototeca solo cuando tú lo eliges. Albor pide acceso solo para añadir y no puede ver tus fotos."] },
        { title: "3. Información tratada por servicios de terceros", bullets: ["Google AdMob (publicidad): Albor muestra anuncios mediante Google AdMob, salvo cuando la región de tu dispositivo está en el Espacio Económico Europeo o el Reino Unido, donde no se muestran anuncios. Antes de cargar anuncios, Albor muestra el mensaje de consentimiento de Google cuando es obligatorio y después la solicitud de Transparencia de Seguimiento de Apps de Apple. Tu identificador de publicidad (IDFA) solo se usa si permites el seguimiento; si no, los anuncios no se personalizan. AdMob también puede tratar tu dirección IP (ubicación aproximada), información del dispositivo y de la app, interacciones con anuncios y datos de fallos y rendimiento.", "RevenueCat y Apple (compras): las suscripciones Premium se venden mediante la compra integrada de Apple y se gestionan con RevenueCat. RevenueCat recibe un ID de usuario aleatorio, tu historial de compras y suscripciones e información básica del dispositivo y la app. Apple procesa el pago; Albor nunca ve tus datos de pago.", "Narración (Supabase y Cloudflare R2): al abrir una historia, la app pregunta al servidor Supabase de Albor si existe una narración y solo envía el número de la historia y el idioma. Si pulsas Escuchar, el audio se transmite desde Cloudflare R2. Ambos servicios ven tu dirección IP como parte de la solicitud; no se envía ninguna cuenta, nombre ni identificador de usuario.", "Web: si te apuntas al acceso anticipado en alborapp.com, el correo normalizado, el idioma, la versión del consentimiento, el resultado de verificación y la fecha se guardan en Cloudflare D1. Cloudflare también ofrece alojamiento y protección contra bots."], paragraphs: ["Política de privacidad de Google: https://policies.google.com/privacy · Política de privacidad de RevenueCat: https://www.revenuecat.com/privacy"] },
        { title: "4. Cómo se utiliza", bullets: ["Ofrecer las funciones de Albor en tu dispositivo.", "Mostrar y medir anuncios (Google AdMob).", "Procesar, validar y restaurar compras (Apple y RevenueCat).", "Gestionar la lista de acceso anticipado y enviar la invitación o la información esencial solicitada.", "Responder a solicitudes de soporte, privacidad y eliminación.", "Proteger el servicio y cumplir obligaciones legales."] },
        { title: "5. Seguimiento", paragraphs: ["Albor solo usa tu identificador de publicidad para seguimiento si lo permites en la solicitud de Transparencia de Seguimiento de Apps. Puedes cambiarlo en cualquier momento en Ajustes de iOS → Privacidad y seguridad → Rastreo. Albor no usa un servicio independiente de analítica ni de informes de fallos."] },
        { title: "6. Cesión y venta", paragraphs: ["Albor no vende tus datos personales. Solo se comparten con los proveedores indicados para los fines descritos o cuando la ley lo exige."] },
        { title: "7. Conservación y seguridad", paragraphs: ["La información de tu dispositivo se queda allí hasta que la borras. Perfil → Eliminar cuenta borra todos los datos de Albor del dispositivo; desinstalar la app también los elimina, según tus copias de seguridad. Google, RevenueCat, Apple, Supabase y Cloudflare conservan los datos, como los registros de solicitudes, según sus propias políticas. Los registros de acceso anticipado se guardan hasta que termine el proceso o solicites su eliminación.", "Se aplican medidas razonables de seguridad, aunque ningún método puede garantizar seguridad absoluta."] },
        { title: "8. Tus opciones y derechos", paragraphs: ["Puedes borrar todos los datos de la app en cualquier momento con Perfil → Eliminar cuenta. Puedes rechazar las solicitudes de consentimiento y seguimiento, o desactivar el seguimiento más tarde en Ajustes de iOS.", `Para solicitar acceso o eliminación del registro de compras que guarda RevenueCat, o de tu registro de acceso anticipado, escribe a ${email}.`, "Eliminar datos no cancela una suscripción. Gestiona tus suscripciones en los ajustes de tu Apple ID."] },
        { title: "9. Menores", paragraphs: ["Albor no está dirigido a menores que no alcancen la edad mínima de consentimiento para el tratamiento de datos en su país. Si crees que un menor ha facilitado datos, contáctanos."] },
        { title: "10. Cambios", paragraphs: ["Esta política puede actualizarse cuando cambien las funciones, proveedores u obligaciones legales. Si una versión futura añade una cuenta o sincronización en la nube, esta política y los datos de privacidad de App Store se actualizarán antes de publicarla."] },
      ],
    },
    support: {
      eyebrow: "Estamos para ayudarte",
      title: "Soporte de Albor",
      intro: "Obtén ayuda con la app, la privacidad o tu información almacenada mediante el canal público de soporte de Albor.",
      updatedLabel: "Información actualizada",
      updated: "6 de diciembre de 2026",
      sections: [
        { title: "Contactar con soporte", paragraphs: [`Escribe a ${email}. Es la dirección pública de Albor para consultas de producto, accesibilidad, privacidad y datos.`] },
        { title: "Qué incluir", bullets: ["Descripción breve del problema.", "Modelo del dispositivo y versión del sistema, si es relevante.", "Pantalla o función donde ocurrió.", "Información que ayude a identificar los datos de la app implicados."] },
        { title: "Protege la información sensible", paragraphs: ["No envíes contraseñas, datos de pago ni grabaciones. Albor no usa cuentas con contraseña y las grabaciones permanecen en tu dispositivo."] },
        { title: "Privacidad y eliminación", paragraphs: [`Albor guarda los datos de la app en tu dispositivo. Bórralos cuando quieras con Perfil → Eliminar cuenta; la página de Eliminación de datos explica los detalles. Para otras consultas de privacidad, escribe a ${email}.`] },
        { title: "Desarrollador", paragraphs: ["Esra Oyri — Turquía"] },
      ],
    },
    terms: {
      eyebrow: "Uso de Albor",
      title: "Condiciones de uso",
      intro: "Estas condiciones rigen el uso de la app móvil Albor y de su sitio web y servicios relacionados.",
      updatedLabel: "Última actualización",
      updated: "6 de diciembre de 2026",
      sections: [
        { title: "1. Aceptación", paragraphs: ["Al acceder o usar Albor aceptas estas condiciones. Si no estás de acuerdo, no utilices el servicio."] },
        { title: "2. Operador", paragraphs: [`Albor es prestado por Esra Oyri en Turquía. Contacto: ${email}.`] },
        { title: "3. Servicio y contenido", paragraphs: ["Albor ofrece historias educativas breves y resúmenes inspirados en libros y áreas de conocimiento. El contenido es informativo y educativo; no constituye asesoramiento médico, jurídico, financiero ni profesional."] },
        { title: "4. Tu información", paragraphs: ["Eres responsable de la exactitud de los datos que introduces. El nombre, los apellidos y el correo permanecen localmente en tu dispositivo. Albor no ofrece una cuenta con contraseña. El tratamiento se describe en la Política de privacidad."] },
        { title: "5. Uso aceptable", bullets: ["No usar indebidamente, interrumpir, descompilar ni intentar acceder sin autorización a Albor.", "No copiar, redistribuir, vender ni explotar el contenido salvo permiso legal.", "No usar Albor infringiendo la ley o derechos de terceros."] },
        { title: "6. Propiedad intelectual", paragraphs: ["La marca, interfaz, textos originales, diseño y software de Albor están protegidos. Las obras de terceros pertenecen a sus respectivos titulares."] },
        { title: "7. Disponibilidad y cambios", paragraphs: ["Las funciones y contenidos pueden modificarse, suspenderse o retirarse. No se garantiza un funcionamiento ininterrumpido o sin errores."] },
        { title: "8. Servicios de terceros", paragraphs: ["Albor depende de servicios de terceros como la compra integrada de Apple, RevenueCat y Google AdMob, que pueden estar sujetos a sus propias condiciones y compromisos de privacidad."] },
        { title: "9. Responsabilidad", paragraphs: ["En la medida permitida por la ley, Albor se ofrece según disponibilidad. Esra Oyri no responde de pérdidas indirectas o consecuentes. No se limitan derechos ni responsabilidades que legalmente no puedan limitarse."] },
        { title: "10. Ley aplicable", paragraphs: ["Estas condiciones se rigen por la ley de Turquía, sin limitar derechos imperativos del consumidor en tu país de residencia."] },
        { title: "11. Cambios y contacto", paragraphs: [`Las condiciones pueden actualizarse. La versión vigente se publicará aquí. Contacto: ${email}.`] },
      ],
    },
    deletion: {
      eyebrow: "Tus opciones de datos",
      title: "Eliminación de datos",
      intro: "La app de Albor no crea una cuenta ni guarda tus datos en un servidor. Puedes borrarlo todo desde la propia app.",
      updatedLabel: "Última actualización",
      updated: "6 de diciembre de 2026",
      sections: [
        { title: "Borrar en la app", paragraphs: ["Abre Perfil → Eliminar cuenta y confirma. Albor borra de este dispositivo tu nombre de perfil, historial de lectura, favoritos, insignias, progreso, ajustes y grabaciones. No se puede deshacer."] },
        { title: "Desinstalar", paragraphs: ["Desinstalar la app también elimina sus datos locales, según la configuración del dispositivo y de las copias de seguridad."] },
        { title: "Datos en manos de terceros", paragraphs: [`Los registros de compra los guardan Apple y RevenueCat. Para solicitar la eliminación del registro de RevenueCat, escribe a ${email} con el asunto “Albor Data Deletion Request”. Los datos publicitarios los trata Google; puedes limitar el seguimiento en Ajustes de iOS → Privacidad y seguridad → Rastreo.`] },
        { title: "Lista de acceso anticipado", paragraphs: [`Para borrar tu registro de acceso anticipado en la web, escribe a ${email}.`] },
        { title: "No cancela suscripciones", paragraphs: ["Eliminar datos no cancela automáticamente una suscripción de App Store. Gestiona las suscripciones por separado en los ajustes de tu Apple ID."] },
      ],
    },
  },
};

const tr: LegalLocaleCopy = {
  back: "Albor’a dön",
  language: "Dil",
  contactLabel: "Herkese açık destek e-postası",
  contactPrompt: "Albor veya verileriniz hakkında sorunuz mu var?",
  operatorLabel: "Geliştirici ve veri sorumlusu",
  operator: "Esra Oyri",
  country: "Türkiye",
  nav: { privacy: "Gizlilik", support: "Destek", terms: "Koşullar", deletion: "Veri silme" },
  documents: {
    privacy: {
      eyebrow: "Gizliliğiniz",
      title: "Gizlilik Politikası",
      intro: "Bu politika Albor uygulamasının ve internet sitesinin hangi bilgileri topladığını, nerede tuttuğunu, hangi amaçlarla kullandığını ve bunları nasıl silebileceğinizi açıklar.",
      updatedLabel: "Son güncelleme",
      updated: "6 Aralık 2026",
      sections: [
        { title: "1. Veri sorumlusu", paragraphs: [`Albor, Türkiye’de Esra Oyri tarafından işletilir. Gizlilik soruları ve talepleri için ${email} adresine yazabilirsiniz.`] },
        { title: "2. Yalnızca cihazınızda kalan bilgiler", paragraphs: ["Albor uygulaması hesap oluşturmaz ve aşağıdaki bilgileri Albor’a veya herhangi bir bulut veritabanına göndermez. Hatırlatmalar cihazınızda yerel olarak planlanır."], bullets: ["Profil adı: isteğe bağlıdır, sizin tarafınızdan girilir.", "Okuma etkinliği: okuduğunuz hikâyeler, favoriler, koleksiyonlar, rozetler, seriler ve okuma yolu ilerlemesi.", "Tercihler: dil, tema, kategoriler ve hatırlatma ayarları.", "Ses kayıtları: kendi okumanızı kaydederseniz kayıt cihazınızda kalır.", "Paylaşım kartları: yalnızca siz kaydetmeyi seçtiğinizde fotoğraf arşivinize eklenir. Albor yalnızca ekleme izni ister, fotoğraflarınızı göremez."] },
        { title: "3. Üçüncü taraf hizmetlerin işlediği bilgiler", bullets: ["Google AdMob (reklam): Albor, Google AdMob üzerinden reklam gösterir. Cihaz bölgeniz Avrupa Ekonomik Alanı veya Birleşik Krallık ise reklam gösterilmez. Reklam yüklenmeden önce Albor, gerektiğinde Google’ın onay mesajını, ardından Apple’ın Uygulama Takip Şeffaflığı iznini gösterir. Reklam kimliğiniz (IDFA) yalnızca takibe izin verirseniz kullanılır; izin vermezseniz reklamlar kişiselleştirilmez. AdMob ayrıca IP adresinizi (yaklaşık konum), cihaz ve uygulama bilgilerini, reklam etkileşimlerini, çökme ve performans verilerini işleyebilir.", "RevenueCat ve Apple (satın alma): Premium abonelikler Apple uygulama içi satın alma ile satılır ve RevenueCat ile yönetilir. RevenueCat rastgele bir uygulama kullanıcı kimliği, satın alma ve abonelik geçmişiniz ile temel cihaz ve uygulama bilgilerini alır. Ödemeyi Apple işler; Albor ödeme bilgilerinizi hiçbir zaman görmez.", "Seslendirme (Supabase ve Cloudflare R2): bir hikâyeyi açtığınızda uygulama, seslendirme olup olmadığını Albor’un Supabase sunucusuna sorar ve yalnızca hikâye numarasını ve dili gönderir. Dinle’ye bastığınızda ses Cloudflare R2’den akış olarak çalınır. Bu iki hizmet isteğin parçası olarak IP adresinizi görür; hesap, ad veya kullanıcı kimliği gönderilmez.", "İnternet sitesi: alborapp.com’daki erken erişim formuna katıldığınızda normalleştirilmiş e-posta adresiniz, seçtiğiniz dil, onay metni sürümü, doğrulama sonucu ve başvuru zamanı Cloudflare D1’de saklanır. Cloudflare ayrıca barındırma ve bot koruması sağlar."], paragraphs: ["Google gizlilik politikası: https://policies.google.com/privacy · RevenueCat gizlilik politikası: https://www.revenuecat.com/privacy"] },
        { title: "4. Bilgilerin kullanım amaçları", bullets: ["Albor özelliklerini cihazınızda sunmak.", "Reklam göstermek ve ölçmek (Google AdMob).", "Satın almaları işlemek, doğrulamak ve geri yüklemek (Apple ve RevenueCat).", "Erken erişim listesini yönetmek ve talep ettiğiniz daveti veya zorunlu bilgilendirmeleri göndermek.", "Destek, gizlilik ve silme taleplerini yanıtlamak.", "Hizmeti korumak ve yasal yükümlülüklere uymak."] },
        { title: "5. Takip", paragraphs: ["Albor reklam kimliğinizi yalnızca Uygulama Takip Şeffaflığı izninde izin verirseniz takip için kullanır. Bu tercihi istediğiniz zaman iOS Ayarlar → Gizlilik ve Güvenlik → Takip bölümünden değiştirebilirsiniz. Albor ayrı bir analiz veya çökme raporlama hizmeti kullanmaz."] },
        { title: "6. Paylaşım ve satış", paragraphs: ["Albor kişisel bilgilerinizi satmaz. Bilgiler yalnızca yukarıdaki sağlayıcılarla, açıklanan amaçlar için veya kanunen zorunlu olduğunda paylaşılır."] },
        { title: "7. Saklama, güvenlik ve yurt dışı işleme", paragraphs: ["Cihazınızdaki bilgiler siz silene kadar orada kalır. Profil → Hesabımı sil, cihazdaki tüm Albor verilerini siler; uygulamayı kaldırmak da cihaz yedekleme ayarlarınıza bağlı olarak bu verileri kaldırır. Google, RevenueCat, Apple, Supabase ve Cloudflare, istek kayıtları gibi verileri kendi politikalarına göre saklar. Erken erişim kayıtları süreç sona erene veya silme talebiniz tamamlanana kadar tutulur.", "Google, RevenueCat, Supabase ve Cloudflare altyapısının bulunduğu ülkelerde veri işlenebilir. Makul teknik ve idari önlemler uygulanır; ancak hiçbir saklama veya aktarım yöntemi için mutlak güvenlik garanti edilemez."] },
        { title: "8. Tercihleriniz ve haklarınız", paragraphs: ["Tüm uygulama verilerini istediğiniz zaman Profil → Hesabımı sil ile silebilirsiniz. Onay ve takip izinlerini reddedebilir, takibi daha sonra iOS Ayarlar’dan kapatabilirsiniz.", `RevenueCat’te tutulan satın alma kaydınıza erişim veya bu kaydın silinmesi ya da erken erişim başvurunuzun silinmesi için ${email} adresine yazabilirsiniz.`, "Veri silmek aboneliği iptal etmez. Aboneliklerinizi Apple Kimliği ayarlarından yönetin."] },
        { title: "9. Çocukların gizliliği", paragraphs: ["Albor, bulunduğu ülkede kişisel veri işlenmesine kendi başına onay verebilmek için gereken asgari yaşın altındaki çocuklara yönelik değildir. Bir çocuğun bilgi sağladığını düşünüyorsanız inceleme ve uygun silme için bize ulaşın."] },
        { title: "10. Politika değişiklikleri", paragraphs: ["Albor’un özellikleri, hizmet sağlayıcıları veya yasal yükümlülükleri değiştiğinde bu politika güncellenebilir. Gelecekteki bir sürüm hesap veya bulut eşitleme eklerse bu politika ve App Store gizlilik bilgileri o sürüm yayımlanmadan önce güncellenir."] },
      ],
    },
    support: {
      eyebrow: "Yardım için buradayız",
      title: "Albor Destek",
      intro: "Uygulama, gizlilik veya saklanan bilgileriniz hakkında Albor’un herkese açık destek kanalından yardım alın.",
      updatedLabel: "Destek bilgisi güncellendi",
      updated: "6 Aralık 2026",
      sections: [
        { title: "Destekle iletişim", paragraphs: [`${email} adresine e-posta gönderin. Bu adres ürün, erişilebilirlik, gizlilik ve veri konularında Albor’un herkese açık destek adresidir.`] },
        { title: "E-postaya eklemeniz faydalı olacak bilgiler", bullets: ["Sorunun kısa açıklaması.", "İlgiliyse cihaz modeli ve işletim sistemi sürümü.", "Sorunun yaşandığı ekran veya özellik.", "Talebinizle ilgili uygulama verilerini belirlemeye yardımcı olacak bilgiler."] },
        { title: "Hassas bilgileri koruyun", paragraphs: ["E-posta ile parola, ödeme bilgisi veya ses kaydı göndermeyin. Albor parola tabanlı hesap kullanmaz; ses kayıtları cihazınızda kalır."] },
        { title: "Gizlilik ve veri silme", paragraphs: [`Albor uygulama verilerinizi cihazınızda tutar. Bunları istediğiniz zaman Profil → Hesabımı sil ile silebilirsiniz; ayrıntılar Veri Silme sayfasındadır. Diğer gizlilik soruları için ${email} adresine yazın.`] },
        { title: "Geliştirici", paragraphs: ["Esra Oyri — Türkiye"] },
      ],
    },
    terms: {
      eyebrow: "Albor’u kullanmak",
      title: "Kullanım Koşulları",
      intro: "Bu koşullar Albor mobil uygulamasını, bağlantılı web sitesini ve hizmetleri kullanımınızı düzenler.",
      updatedLabel: "Son güncelleme",
      updated: "6 Aralık 2026",
      sections: [
        { title: "1. Kabul", paragraphs: ["Albor’a erişerek veya kullanarak bu koşulları kabul edersiniz. Kabul etmiyorsanız hizmeti kullanmayın."] },
        { title: "2. Hizmet sağlayıcı", paragraphs: [`Albor, Türkiye’de Esra Oyri tarafından sunulur. Sorularınız için ${email} adresine yazabilirsiniz.`] },
        { title: "3. Hizmet ve içerik", paragraphs: ["Albor, kitaplardan ve bilgi alanlarından esinlenen kısa eğitici hikâyeler ve özetler sunar. İçerik genel bilgi ve öğrenme amaçlıdır; tıbbi, hukuki, finansal veya başka bir profesyonel tavsiye değildir."] },
        { title: "4. Girdiğiniz bilgiler", paragraphs: ["Girdiğiniz bilgilerin doğruluğundan siz sorumlusunuz. Ad, soyad ve e-posta adresi yalnızca cihazınızda tutulur. Albor parola tabanlı bir giriş hesabı sunmaz. Bilgilerinizin işlenmesi Gizlilik Politikası’nda açıklanır."] },
        { title: "5. Kabul edilebilir kullanım", bullets: ["Albor’u kötüye kullanmayın, çalışmasını bozmayın, tersine mühendislik yapmayın veya yetkisiz erişim denemeyin.", "Yürürlükteki hukukun izin verdiği durumlar dışında Albor içeriğini kopyalamayın, yeniden dağıtmayın, satmayın veya ticari olarak kullanmayın.", "Albor’u hukuka veya başkalarının haklarına aykırı biçimde kullanmayın."] },
        { title: "6. Fikri mülkiyet", paragraphs: ["Albor markası, arayüzü, özgün metinleri, tasarımı ve yazılımı ilgili fikri mülkiyet mevzuatıyla korunur. Üçüncü taraf eserlere ilişkin haklar ilgili hak sahiplerine aittir."] },
        { title: "7. Kullanılabilirlik ve değişiklikler", paragraphs: ["Özellikler ve içerikler güncellenebilir, askıya alınabilir veya sona erdirilebilir. Albor kesintisiz ya da hatasız çalışma garantisi vermez."] },
        { title: "8. Üçüncü taraf hizmetleri", paragraphs: ["Albor, Apple uygulama içi satın alma, RevenueCat ve Google AdMob gibi üçüncü taraf hizmetlerden yararlanır. Bu hizmetlerin kendi koşulları ve gizlilik taahhütleri geçerli olabilir."] },
        { title: "9. Sorumluluk sınırı", paragraphs: ["Yürürlükteki hukukun izin verdiği ölçüde Albor mevcut haliyle sunulur. Esra Oyri, hizmet kullanımından doğan dolaylı veya sonuçsal zararlardan sorumlu değildir. Hukuken sınırlandırılamayan hak ve sorumluluklar saklıdır."] },
        { title: "10. Uygulanacak hukuk", paragraphs: ["Bu koşullara Türkiye hukuku uygulanır. İkamet ettiğiniz ülkedeki emredici tüketici haklarınız bu hükümle sınırlandırılmaz."] },
        { title: "11. Değişiklik ve iletişim", paragraphs: [`Albor geliştikçe koşullar güncellenebilir. Güncel sürüm burada yayımlanır. İletişim: ${email}.`] },
      ],
    },
    deletion: {
      eyebrow: "Veri tercihleriniz",
      title: "Veri Silme",
      intro: "Albor uygulaması hesap oluşturmaz ve uygulama verilerinizi bir sunucuda tutmaz. Her şeyi uygulamanın içinden silebilirsiniz.",
      updatedLabel: "Son güncelleme",
      updated: "6 Aralık 2026",
      sections: [
        { title: "Uygulama içinden silme", paragraphs: ["Profil → Hesabımı sil adımını açıp onaylayın. Albor profil adınızı, okuma geçmişinizi, favorilerinizi, rozetlerinizi, ilerlemenizi, ayarlarınızı ve ses kayıtlarınızı bu cihazdan siler. Bu işlem geri alınamaz."] },
        { title: "Uygulamayı kaldırma", paragraphs: ["Uygulamayı kaldırmak da cihaz ve yedekleme ayarlarınıza bağlı olarak yerel verileri siler."] },
        { title: "Üçüncü tarafların tuttuğu veriler", paragraphs: [`Satın alma kayıtlarını Apple ve RevenueCat tutar. RevenueCat kaydının silinmesi için ${email} adresine “Albor Data Deletion Request” konulu bir e-posta gönderin. Reklam verilerini Google işler; takibi iOS Ayarlar → Gizlilik ve Güvenlik → Takip bölümünden sınırlayabilirsiniz.`] },
        { title: "Erken erişim listesi", paragraphs: [`İnternet sitesindeki erken erişim başvurunuzun silinmesi için ${email} adresine yazın.`] },
        { title: "Abonelik iptali değildir", paragraphs: ["Veri silme, App Store aboneliğini veya satın almayı otomatik olarak iptal etmez. Aboneliklerinizi Apple Kimliği abonelik ayarlarından ayrıca yönetin."] },
      ],
    },
  },
};

export const legalCopy: Record<Locale, LegalLocaleCopy> = { en, de, es, tr };

/* Dile göre sekme başlığı ve açıklaması: belgenin kendi başlığı ve giriş cümlesi. path: sayfanın kökü, örneğin "/privacy". */
export function legalMetadata(kind: LegalPageKind, locale: Locale, path: string): Metadata {
  const doc = legalCopy[locale].documents[kind];
  return {
    title: doc.title.includes("Albor") ? doc.title : `${doc.title} | Albor`,
    description: doc.intro,
    alternates: { canonical: `https://alborapp.com${path}/${locale}` },
  };
}
