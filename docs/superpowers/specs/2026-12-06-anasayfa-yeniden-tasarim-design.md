# Ana sayfa yeniden tasarımı: kısa tasarım notu

Tarih: 2026-12-06
Kaynak taslak: `taslak/albor-anasayfa.html` (+ `taslak/data.js`, `taslak/img/`)

## Amaç

Ana sayfa bugün uygulamayı özellik listesiyle anlatıyor. Yeni sayfa uygulamanın içeriğini gösterir: on konu, otuz örnek hikâye, her hikâyede mesaj ve ders. Ziyaretçi listeye yazılmadan önce Albor'da ne okuyacağını görür.

## Kapsam

Yeni sayfanın bölümleri, sırasıyla:

1. Üst şerit ve başlık (logo, bölüm bağlantıları, dil seçici, "Listeye yazıl")
2. Hero: başlık, kısa açıklama, sırayla dönen beş örnek hikâye ve "Hikâyenin sana sorusu" kutusu
3. On konu kartı (içindekiler)
4. Yapışkan konu çubuğu ve on konu bölümü, her birinde üç hikâye (görsel, özet, mesaj, ders)
5. "Her hikâye dört kartla biter" (Ders, Düşün, Sohbette kullan, Cebinde tut)
6. Uygulamadan beş ekran
7. Albor'la bir gün
8. SSS (bugünkü içerik, yeni görünüm)
9. Topluluk (bugünkü içerik, yeni görünüm)
10. Erken erişim kutusu: bugünkü `WaitlistForm` (Turnstile dahil) ve mağaza rozetleri
11. Footer: konu bağlantıları, sayfa bağlantıları, yasal bağlantılar, mağaza rozetleri

Kaldırılan bölümler: "değer" kartları, üç adım, sekmeli özellik vitrini, kategori bulutu, alışkanlık bölümü (365 / 1 / ∞ sayaçları), tam hikâye demosu, mobil yapışkan düğme.

Kapsam dışı: yasal sayfalar, `/api/waitlist`, sayfa başlığı ve açıklama meta verisi, OG görseli, varsayılan dil (`en` kalır).

## Kullanıcının verdiği kararlar

- Yeni tasarım dört dilde birden çıkar (EN, DE, ES, TR).
- SSS, Topluluk ve mağaza rozetleri kalır. Tam hikâye demosu kalkar.
- Otuz özet şimdiki hâliyle yayınlanır. Yirmisi kaynak kitaptan doğrulanmadı.

## Yaklaşımlar

**A. React bileşenleri olarak yeniden yazmak (seçilen).** `app/page.tsx` küçük bir kabuk olur, bölümler `app/home/` altında ayrı bileşenlere bölünür. Stil taslaktaki elle yazılmış CSS'ten gelir ve `main.home` altında kapsanır. Metinler bugünkü `translations.ts` düzenine girer. Dört dil, tip denetimi ve mevcut form aynı yapıda çalışır.

**B. Taslağın HTML ve JS'ini olduğu gibi gömmek.** En hızlısı. Dört dil, form ve dil seçici bu yapıya oturmaz, sonraki her değişiklik iki yerde yapılır.

**C. Stili Tailwind sınıflarına çevirmek.** Taslağın CSS'i `color-mix`, konu rengi değişkeni ve özel animasyonlara dayanıyor. Çeviri görünümü bozma riski taşır, karşılığında bir kazanç yok.

## Nasıl kurulacak

- **Veri:** `app/home/stories.ts`. On konu (anahtar, renk), her konuda üç hikâye. Dilden bağımsız alanlar (görsel yolu, yazar) bir kez, dile bağlı alanlar (başlık, kitap adı, özet, mesaj, ders, konu adı, konu açıklaması) dört dilde tutulur.
- **Görseller:** `taslak/img/01–30.webp` → `public/stories/`. Uygulama ekranları bugünkü `public/screenshots/` dosyalarından gelir.
- **Dört kart bölümü:** içerik `app/demo-stories.ts` içindeki "Alışveriş merkezindeki gülümseme" hikâyesinden (id 1410) okunur, dört dilde zaten var. Türkçede "siz" yerine "sen" kullanılır. `demo-stories-section.tsx` silinir.
- **Stil:** yeni `app/home.css`, tüm kurallar `main.home` altında. `globals.css` içindeki eski ana sayfa kuralları, yasal sayfaların kullandıkları ayrıldıktan sonra silinir.
- **Etkileşim:** hero slayt gösterisi, konu çubuğunda etkin konu, kaydırınca beliren öğeler, dört kartın sırayla öne çıkması, durum sekmeleri. `prefers-reduced-motion` açıkken hareket kapanır.
- **Çeviri:** EN, DE, ES metinlerini ben yazarım. Başlıktaki üstü çizili kelime oyunu her dilde ayrı kurulur. Kitap adları o dildeki yayımlanmış adıyla geçer; emin olamadığım adı işaretlerim.

## Açık riskler

- EN, DE, ES metinlerini ana dili konuşan biri okumadı.
- Yirmi özet doğrulanmadı (kullanıcı kararı).
- Heroda dönen beş soru uygulamadaki sorular değil, bu sayfa için yazıldı.
- Uygulama ekranları dile göre `public/screenshots/<ad>_<dil>.png` dosyasından okunur (kullanıcı kararı). 2026-12-06 itibarıyla dört dilin dosyaları bayt bayt aynı ve İngilizce; dosyalar değişince her dil kendi görüntüsünü gösterir.
- `tests/rendered-html.test.mjs` başlangıç şablonundan kalma, bugünkü sayfayla da uyuşmuyor. Bu işte dokunulmaz.

## Bitti sayılması için

- `npm run build` ve `npm run lint` hatasız.
- `/en`, `/de`, `/es`, `/tr` 1280 ve 390 genişlikte: yatay taşma yok, kırık görsel yok, konsolda hata yok.
- Dil seçici, bekleme listesi formu, durum sekmeleri ve SSS akordeonu çalışıyor.
- Yasal sayfalar (`/privacy/tr`, `/support/tr`) eskisi gibi görünüyor.
- Hiçbir şey commit edilmez ve yayına alınmaz; bunlar ayrı onayla yapılır.
