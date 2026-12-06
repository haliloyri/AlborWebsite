import type { Metadata } from "next";
import { LegalBody, LegalFooter, LegalHeader } from "../legal-page";

export const metadata: Metadata = {
  title: "İade ve İptal Politikası | Albor",
  description: "Albor aboneliklerinin iptali ve iade süreçlerine ilişkin bilgiler.",
  alternates: { canonical: "https://alborapp.com/refund" },
};

export default function RefundPage() {
  return (
    <main className="home lp">
      <LegalHeader locale="tr" active="refund" />
      <LegalBody locale="tr" doc={{ eyebrow: "Abonelik bilgileri", title: "İade ve İptal Politikası", intro: "Albor aboneliklerinin satın alma, iptal ve iade süreçleri ilgili uygulama mağazasının kurallarına tabidir.", updatedLabel: "Son güncelleme", updated: "6 Aralık 2026" }}>
          <section className="ls"><h2>Abonelikler nereden satın alınır?</h2><p>Albor abonelikleri Apple App Store veya Google Play üzerinden satın alınır. Ödeme, faturalandırma, iptal ve iade işlemleri satın alımın yapıldığı mağazanın kurallarına ve hesabınıza bağlıdır.</p></section>
          <section className="ls"><h2>Aboneliği iptal etme</h2><p>Aboneliğinizi Apple App Store veya Google Play hesap ayarlarınızdan yönetebilir ve iptal edebilirsiniz. İptal, sonraki yenilemeyi durdurur; mevcut erişiminiz, geçerli abonelik döneminin sonuna kadar devam edebilir.</p></section>
          <section className="ls"><h2>İade başvuruları</h2><p>İade talepleri için satın alımı yaptığınız mağazanın resmî sürecini kullanın. İade kararları ilgili mağaza tarafından verilir; Albor bu kararları veremez veya değiştiremez.</p><ul><li><a className="inline-email" href="https://support.apple.com/en-us/118223">Apple’dan satın alınanlar için iade talebi</a></li><li><a className="inline-email" href="https://support.google.com/googleplay/answer/2479637">Google Play’den satın alınanlar için iade talebi</a></li></ul></section>
          <section className="ls"><h2>Destek</h2><p>Satın alma, abonelik veya erişimle ilgili yardım için <a className="inline-email" href="mailto:info@alborapp.com">info@alborapp.com</a> adresine yazabilirsiniz. Lütfen ödeme kartı bilgisi veya başka hassas kişisel bilgiler göndermeyin.</p><p>Albor, gerçek koşulları belirtilmedikçe deneme süresi, kampanya veya iade garantisi sunmaz.</p></section>
      </LegalBody>
      <LegalFooter locale="tr" />
    </main>
  );
}
