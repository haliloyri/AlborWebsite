export const locales = ["en", "de", "es", "tr"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  tr: "Türkçe",
};

const en = {
  nav: { aria: "Main navigation", community: "Community", faq: "FAQ", menu: "Open menu", language: "Language" },
  store: { aria: "App stores", appStoreOverline: "Download on the", googlePlayOverline: "GET IT ON", coming: "Store link coming soon" },
  community: { titleStart: "Ideas grow", titleEm: "when we discuss them.", body: "Leave feedback, suggest a topic and read what others have suggested.", button: "Open the Community", note: "Powered by GitHub Discussions · A free GitHub account is required to post" },
  faq: { titleStart: "Everything", titleEm: "you’re wondering about.", items: [["What is Albor?", "A mobile app that tells short stories from books and real events. Four cards follow each story: a lesson, a question to reflect on, a line to use in conversation and one line to keep."], ["Can I use it for free?", "Yes. The free version opens three new stories a day and shows ads."], ["What does Premium add?", "It removes the daily limit and the ads. The price will be on the store page when the app is released."], ["Can I listen to the stories?", "Yes. You can read a story or listen to its narration."], ["Which languages is it in?", "English, German, Spanish and Turkish."], ["When is it coming out?", "The date is not set yet. If you join the early access list, you get an email the day it is released."]] },
  download: { titleStart: "Be among the first", titleEm: "to try Albor.", body: "Leave your email to receive an invitation when the app is ready. We will only use it for Albor early-access updates." },
  waitlist: { emailLabel: "Email address", emailPlaceholder: "you@example.com", consent: "I consent to my email being processed for Albor early access.", privacy: "Privacy notice", submit: "Join the list", submitting: "Joining…", success: "You’re on the list. We’ll be in touch when Albor is ready.", duplicate: "This email is already on the early-access list.", verification: "The security check is still loading. Please wait a moment or refresh the page.", error: "We couldn’t save your request. Please try again." },
  footer: { coming: "Coming soon to app stores" },
  legal: { privacy: "Privacy Policy", support: "Support", terms: "Terms of Use", refund: "Refunds & Cancellation", deletion: "Data Deletion" },
};

export type Copy = typeof en;

const de: Copy = {
  nav: { aria: "Hauptnavigation", community: "Community", faq: "FAQ", menu: "Menü öffnen", language: "Sprache" },
  store: { aria: "App-Stores", appStoreOverline: "Laden im", googlePlayOverline: "JETZT BEI", coming: "Store-Link folgt in Kürze" },
  community: { titleStart: "Ideen wachsen,", titleEm: "wenn wir sie diskutieren.", body: "Gib Feedback, schlag ein Thema vor und lies, was andere vorschlagen.", button: "Community öffnen", note: "Mit GitHub Discussions · Zum Schreiben ist ein kostenloses GitHub-Konto erforderlich" },
  faq: { titleStart: "Alles,", titleEm: "was du wissen möchtest.", items: [["Was ist Albor?", "Eine App mit kurzen Geschichten aus Büchern und wahren Begebenheiten. Nach jeder Geschichte kommen vier Karten: eine Lektion, eine Frage zum Nachdenken, ein Satz fürs Gespräch und eine Zeile zum Mitnehmen."], ["Kann ich Albor kostenlos nutzen?", "Ja. In der kostenlosen Version öffnest du drei neue Geschichten am Tag, und es wird Werbung angezeigt."], ["Was bringt Premium?", "Premium hebt das Tageslimit auf und entfernt die Werbung. Der Preis steht zum Start der App auf der Store-Seite."], ["Kann ich die Geschichten anhören?", "Ja. Du kannst eine Geschichte lesen oder dir die Audiofassung anhören."], ["In welchen Sprachen gibt es Albor?", "Auf Deutsch, Englisch, Spanisch und Türkisch."], ["Wann erscheint die App?", "Der Termin steht noch nicht fest. Wenn du auf der Frühzugangsliste stehst, bekommst du am Tag des Starts eine E-Mail."]] },
  download: { titleStart: "Teste Albor", titleEm: "als eine der ersten Personen.", body: "Hinterlasse deine E-Mail-Adresse und erhalte eine Einladung, sobald die App bereit ist. Wir verwenden sie nur für Albor-Frühzugangsinformationen." },
  waitlist: { emailLabel: "E-Mail-Adresse", emailPlaceholder: "du@beispiel.de", consent: "Ich stimme der Verarbeitung meiner E-Mail-Adresse für den Albor-Frühzugang zu.", privacy: "Datenschutzhinweis", submit: "Auf die Liste", submitting: "Wird hinzugefügt…", success: "Du bist auf der Liste. Wir melden uns, sobald Albor bereit ist.", duplicate: "Diese E-Mail-Adresse steht bereits auf der Frühzugangsliste.", verification: "Die Sicherheitsprüfung wird noch geladen. Bitte warte einen Moment oder lade die Seite neu.", error: "Deine Anfrage konnte nicht gespeichert werden. Bitte versuche es erneut." },
  footer: { coming: "Bald in den App-Stores" },
  legal: { privacy: "Datenschutzerklärung", support: "Support", terms: "Nutzungsbedingungen", refund: "Erstattung & Kündigung", deletion: "Datenlöschung" },
};

const es: Copy = {
  nav: { aria: "Navegación principal", community: "Comunidad", faq: "Preguntas", menu: "Abrir menú", language: "Idioma" },
  store: { aria: "Tiendas de aplicaciones", appStoreOverline: "Descárgala en", googlePlayOverline: "DISPONIBLE EN", coming: "Enlace de la tienda próximamente" },
  community: { titleStart: "Las ideas crecen", titleEm: "cuando las conversamos.", body: "Deja tus comentarios, propón un tema y lee lo que proponen los demás.", button: "Abrir la comunidad", note: "Con GitHub Discussions · Se necesita una cuenta gratuita de GitHub para publicar" },
  faq: { titleStart: "Todo", titleEm: "lo que quieres saber.", items: [["¿Qué es Albor?", "Una app que cuenta historias breves sacadas de libros y de hechos reales. Después de cada historia vienen cuatro tarjetas: una lección, una pregunta para reflexionar, una frase para usar en una conversación y una línea para llevarte."], ["¿Puedo usarla gratis?", "Sí. La versión gratuita abre tres historias nuevas al día y muestra anuncios."], ["¿Qué añade Premium?", "Quita el límite diario y los anuncios. El precio aparecerá en la página de la tienda cuando salga la app."], ["¿Puedo escuchar las historias?", "Sí. Puedes leer una historia o escuchar su narración."], ["¿En qué idiomas está?", "En español, inglés, alemán y turco."], ["¿Cuándo sale?", "Todavía no hay fecha. Si te apuntas a la lista de acceso anticipado, recibirás un correo el día que salga."]] },
  download: { titleStart: "Sé de los primeros", titleEm: "en probar Albor.", body: "Déjanos tu correo para recibir una invitación cuando la app esté lista. Solo lo usaremos para novedades del acceso anticipado de Albor." },
  waitlist: { emailLabel: "Correo electrónico", emailPlaceholder: "tu@ejemplo.com", consent: "Acepto que mi correo sea tratado para el acceso anticipado de Albor.", privacy: "Aviso de privacidad", submit: "Apúntate a la lista", submitting: "Añadiendo…", success: "Ya estás en la lista. Te avisaremos cuando Albor esté listo.", duplicate: "Este correo ya está en la lista de acceso anticipado.", verification: "La comprobación de seguridad aún se está cargando. Espera un momento o recarga la página.", error: "No pudimos guardar tu solicitud. Inténtalo de nuevo." },
  footer: { coming: "Próximamente en las tiendas" },
  legal: { privacy: "Política de privacidad", support: "Soporte", terms: "Condiciones de uso", refund: "Reembolsos y cancelación", deletion: "Eliminación de datos" },
};

const tr: Copy = {
  nav: { aria: "Ana menü", community: "Topluluk", faq: "SSS", menu: "Menüyü aç", language: "Dil" },
  store: { aria: "Uygulama mağazaları", appStoreOverline: "App Store’dan", googlePlayOverline: "Google Play’den", coming: "Mağaza bağlantısı yakında eklenecek" },
  community: { titleStart: "Fikirler konuştukça", titleEm: "büyür.", body: "Geri bildirimini yaz, yeni konu öner, başkalarının önerilerini oku.", button: "Topluluğu aç", note: "GitHub Discussions ile çalışır · Yazmak için ücretsiz GitHub hesabı gerekir" },
  faq: { titleStart: "Aklında", titleEm: "soru kalmasın.", items: [["Albor nedir?", "Kitaplardan ve gerçek olaylardan kısa hikâyeler anlatan bir mobil uygulama. Her hikâyenin sonunda dört kart gelir: ders, düşünme sorusu, sohbette kullanacağın cümle ve cebinde tutacağın tek satır."], ["Ücretsiz kullanabilir miyim?", "Evet. Ücretsiz sürümde günde üç yeni hikâye açarsın ve reklam görürsün."], ["Premium ne ekler?", "Günlük sınırı ve reklamları kaldırır. Fiyat, uygulama çıktığında mağaza sayfasında yazacak."], ["Hikâyeleri dinleyebilir miyim?", "Evet. Hikâyeyi okuyabilir ya da sesli anlatımını dinleyebilirsin."], ["Hangi dillerde var?", "Türkçe, İngilizce, Almanca ve İspanyolca."], ["Ne zaman çıkıyor?", "Tarih henüz belli değil. Erken erişim listesine yazılırsan çıktığı gün e-posta alırsın."]] },
  download: { titleStart: "Albor’u ilk deneyenlerden", titleEm: "biri ol.", body: "Uygulama hazır olduğunda davet almak için e-posta adresini bırak. Adresini yalnızca Albor erken erişim duyuruları için kullanacağız." },
  waitlist: { emailLabel: "E-posta adresi", emailPlaceholder: "sen@ornek.com", consent: "E-posta adresimin Albor erken erişimi amacıyla işlenmesine onay veriyorum.", privacy: "Aydınlatma metni", submit: "Listeye yazıl", submitting: "Kaydediliyor…", success: "Listeye katıldın. Albor hazır olduğunda sana haber vereceğiz.", duplicate: "Bu e-posta adresi erken erişim listesinde zaten bulunuyor.", verification: "Güvenlik doğrulaması hâlâ yükleniyor. Biraz bekleyin veya sayfayı yenileyin.", error: "Başvurunu kaydedemedik. Lütfen tekrar dene." },
  footer: { coming: "Yakında mağazalarda" },
  legal: { privacy: "Gizlilik Politikası", support: "Destek", terms: "Kullanım Koşulları", refund: "İade ve İptal", deletion: "Veri Silme" },
};

export const translations: Record<Locale, Copy> = { en, de, es, tr };
