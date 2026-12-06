import type { LegalIntro } from "../legal-page";
import type { Locale } from "../translations";

export type RefundSection = { title: string; paragraphs: string[]; links?: { label: string; href: string }[] };
export type RefundCopy = { meta: { title: string; description: string }; doc: LegalIntro; sections: RefundSection[] };

const updated: Record<Locale, string> = { en: "December 6, 2026", de: "6. Dezember 2026", es: "6 de diciembre de 2026", tr: "6 Aralık 2026" };

/* İade ve iptal politikası. Metin paragraflarındaki info@alborapp.com otomatik bağlantı olur. */
export const refundCopy: Record<Locale, RefundCopy> = {
  en: {
    meta: { title: "Refund & Cancellation Policy | Albor", description: "How cancelling and refunding Albor subscriptions works." },
    doc: { eyebrow: "Subscription details", title: "Refund & Cancellation Policy", intro: "Buying, cancelling, and refunding Albor subscriptions follow the rules of the app store you bought from.", updatedLabel: "Last updated", updated: updated.en },
    sections: [
      { title: "Where subscriptions are sold", paragraphs: ["Albor subscriptions are sold through the Apple App Store or Google Play. Payment, billing, cancellation, and refunds depend on the rules of the store you bought from and on your account there."] },
      { title: "Cancelling a subscription", paragraphs: ["You can manage and cancel your subscription in your Apple App Store or Google Play account settings. Cancelling stops the next renewal; your current access may continue until the end of the billing period."] },
      {
        title: "Refund requests",
        paragraphs: ["Use the official process of the store you bought from to request a refund. The store makes the refund decision; Albor cannot make or change it."],
        links: [
          { label: "Request a refund for purchases from Apple", href: "https://support.apple.com/en-us/118223" },
          { label: "Request a refund for purchases from Google Play", href: "https://support.google.com/googleplay/answer/2479637?hl=en" },
        ],
      },
      { title: "Support", paragraphs: ["For help with purchases, subscriptions, or access, email info@alborapp.com. Please do not send card details or other sensitive personal information.", "Albor offers no free trial, promotion, or refund guarantee unless its actual terms are stated."] },
    ],
  },
  de: {
    meta: { title: "Erstattung & Kündigung | Albor", description: "So funktionieren Kündigung und Erstattung von Albor-Abos." },
    doc: { eyebrow: "Abo-Informationen", title: "Erstattung & Kündigung", intro: "Kauf, Kündigung und Erstattung von Albor-Abos richten sich nach den Regeln des App Stores, in dem du gekauft hast.", updatedLabel: "Zuletzt aktualisiert", updated: updated.de },
    sections: [
      { title: "Wo Abos verkauft werden", paragraphs: ["Albor-Abos werden über den Apple App Store oder Google Play verkauft. Zahlung, Abrechnung, Kündigung und Erstattung hängen von den Regeln des Stores ab, in dem du gekauft hast, und von deinem Konto dort."] },
      { title: "Abo kündigen", paragraphs: ["Du kannst dein Abo in den Kontoeinstellungen des Apple App Stores oder von Google Play verwalten und kündigen. Die Kündigung beendet die nächste Verlängerung; dein aktueller Zugang kann bis zum Ende des Abrechnungszeitraums bestehen bleiben."] },
      {
        title: "Erstattungsanträge",
        paragraphs: ["Nutze für eine Erstattung den offiziellen Weg des Stores, in dem du gekauft hast. Über die Erstattung entscheidet der Store; Albor kann diese Entscheidung weder treffen noch ändern."],
        links: [
          { label: "Erstattung für Käufe bei Apple beantragen", href: "https://support.apple.com/de-de/118223" },
          { label: "Erstattung für Käufe bei Google Play beantragen", href: "https://support.google.com/googleplay/answer/2479637?hl=de" },
        ],
      },
      { title: "Support", paragraphs: ["Bei Fragen zu Kauf, Abo oder Zugang schreib an info@alborapp.com. Bitte sende keine Kartendaten oder andere sensible persönliche Daten.", "Albor bietet keine Testphase, Aktion oder Erstattungsgarantie an, sofern deren Bedingungen nicht ausdrücklich genannt sind."] },
    ],
  },
  es: {
    meta: { title: "Reembolsos y cancelación | Albor", description: "Cómo funcionan la cancelación y el reembolso de las suscripciones de Albor." },
    doc: { eyebrow: "Información de suscripción", title: "Reembolsos y cancelación", intro: "La compra, la cancelación y el reembolso de las suscripciones de Albor siguen las reglas de la tienda de aplicaciones donde compraste.", updatedLabel: "Última actualización", updated: updated.es },
    sections: [
      { title: "Dónde se venden las suscripciones", paragraphs: ["Las suscripciones de Albor se venden a través de Apple App Store o Google Play. El pago, la facturación, la cancelación y los reembolsos dependen de las reglas de la tienda donde compraste y de tu cuenta en ella."] },
      { title: "Cancelar una suscripción", paragraphs: ["Puedes gestionar y cancelar tu suscripción en los ajustes de tu cuenta de Apple App Store o Google Play. La cancelación detiene la siguiente renovación; tu acceso actual puede seguir hasta el final del periodo de facturación."] },
      {
        title: "Solicitudes de reembolso",
        paragraphs: ["Para pedir un reembolso, usa el proceso oficial de la tienda donde compraste. La tienda decide sobre el reembolso; Albor no puede tomar ni cambiar esa decisión."],
        links: [
          { label: "Pedir un reembolso de compras en Apple", href: "https://support.apple.com/es-es/118223" },
          { label: "Pedir un reembolso de compras en Google Play", href: "https://support.google.com/googleplay/answer/2479637?hl=es" },
        ],
      },
      { title: "Soporte", paragraphs: ["Si necesitas ayuda con compras, suscripciones o acceso, escribe a info@alborapp.com. No envíes datos de tarjeta ni otra información personal sensible.", "Albor no ofrece periodo de prueba, promoción ni garantía de reembolso salvo que se indiquen sus condiciones reales."] },
    ],
  },
  tr: {
    meta: { title: "İade ve İptal Politikası | Albor", description: "Albor aboneliklerinin iptali ve iade süreçlerine ilişkin bilgiler." },
    doc: { eyebrow: "Abonelik bilgileri", title: "İade ve İptal Politikası", intro: "Albor aboneliklerinin satın alma, iptal ve iade süreçleri ilgili uygulama mağazasının kurallarına tabidir.", updatedLabel: "Son güncelleme", updated: updated.tr },
    sections: [
      { title: "Abonelikler nereden satın alınır?", paragraphs: ["Albor abonelikleri Apple App Store veya Google Play üzerinden satın alınır. Ödeme, faturalandırma, iptal ve iade işlemleri satın alımın yapıldığı mağazanın kurallarına ve hesabınıza bağlıdır."] },
      { title: "Aboneliği iptal etme", paragraphs: ["Aboneliğinizi Apple App Store veya Google Play hesap ayarlarınızdan yönetebilir ve iptal edebilirsiniz. İptal, sonraki yenilemeyi durdurur; mevcut erişiminiz, geçerli abonelik döneminin sonuna kadar devam edebilir."] },
      {
        title: "İade başvuruları",
        paragraphs: ["İade talepleri için satın alımı yaptığınız mağazanın resmî sürecini kullanın. İade kararları ilgili mağaza tarafından verilir; Albor bu kararları veremez veya değiştiremez."],
        links: [
          { label: "Apple’dan satın alınanlar için iade talebi", href: "https://support.apple.com/tr-tr/118223" },
          { label: "Google Play’den satın alınanlar için iade talebi", href: "https://support.google.com/googleplay/answer/2479637?hl=tr" },
        ],
      },
      { title: "Destek", paragraphs: ["Satın alma, abonelik veya erişimle ilgili yardım için info@alborapp.com adresine yazabilirsiniz. Lütfen ödeme kartı bilgisi veya başka hassas kişisel bilgiler göndermeyin.", "Albor, gerçek koşulları belirtilmedikçe deneme süresi, kampanya veya iade garantisi sunmaz."] },
    ],
  },
};
