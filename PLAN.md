# kamilunal.com — Yeni Tasarım Planı

Bu dosya, sitenin yeniden tasarımı için alınan tüm kararları ve hazır metinleri içerir.
Bu dalda (`yeni-tasarim`) çalışılır; canlı site `main` dalındadır ve bitene kadar ona dokunulmaz.

---

## 1. Durum

- [x] **index.html** — Yeni ana sayfa taslağı hazır (Kamil beğendi). Tasarımın referansı budur.
- [x] **hakkimda.html** — Hazır. Fotoğraflar bekleniyor: `img/hakkimda-bogaz.jpg` (ana) ve `img/hakkimda-vapur.jpg` (ikinci). Dosya yokken yerine "Fotoğraf eklenecek" kutusu görünür.
- [x] **cv.html** — Hazır. Bekleyenler: `img/vesikalik.jpg` (yoksa "KÜ" baş harfleri görünür), kök dizinde `KamilUnalCV.pdf`, "Hacktirgit" yazımının kontrolü.
- [x] **projeler.html** — Hazır, 12 proje, filtreli. "İhtiyaç" satırı sadece ana sayfada metni olan 4 projede var; diğer 8 proje için Kamil metin verirse eklenecek.
- [x] **blog.html** ve `bilgisayar-bilgileri/` altındaki yazılar — Yeni tasarıma uyarlandı, metin birebir aynı. Kökteki eski kopyalar (`donanim-ariza-tespiti.html` vb.) artık `bilgisayar-bilgileri/` sürümüne yönlendiriyor.
- [ ] **QR/index.html** — Kartvizitteki QR buraya yönlendiriyor olabilir; çalışır durumda kalmalı, adresi değişmemeli
- [ ] **CNAME** — Dokunma (GitHub Pages alan adı ayarı)
- [x] Ortak CSS'i `assets/style.css` dosyasına ayır, tüm sayfalar bunu kullansın. Ortak JS (yıl, mobil menü, tema) `assets/site.js` içinde.
- [ ] Son kontrol: tüm linkler, mobil görünüm, açık/koyu tema, menü

---

## 2. Tasarım kuralları

Görsel referans: **https://www.kamil.ch/** (renkler ve hava bu siteden alındı; kod, metin veya görsel kopyalanmayacak).
Özellik referansı: **https://www.redginger.art/** (paketler, süreç adımları, "ihtiyaç / yapılan" proje kartları fikri).

- **Zemin:** siyah `#000` (açık temada `#f7f5f2`)
- **Metin:** beyaz `#fff`, ikincil metin `#a9a9a9`, çizgiler `#2a2a2a`
- **Vurgu (turuncu):** `#de5c36` — başlıklarda tek kelime/ifade, numaralar, linkler
- **Mint:** `#a4d2d0`, üzerindeki yazı `#006a64` — ana buton ve küçük üst başlıklar (kicker)
- **Yazı tipi:** Inter (Google Fonts). Başlıklar 900 kalınlık, BÜYÜK HARF, sıkı satır aralığı
- `<html lang="tr">` kalmalı (büyük harfte i → İ doğru çevrilsin diye)
- Köşeler keskin (border-radius yok), kartlar ince çizgili
- Koyu/Açık tema düğmesi ve TR/EN düğmesi üst menüde (EN şimdilik pasif, "yakında")
- **Ana sayfada fotoğraf YOK.** Fotoğraf sadece Hakkımda sayfasında.
- Tüm sayfalarda aynı üst menü: Hizmetler · Projeler · Hakkımda · CV · Blog · İletişim
- Alt bilgide yıl otomatik (`new Date().getFullYear()`)
- Harici kütüphane yok (Bootstrap/AOS kaldırıldı), sade HTML + CSS + biraz JS

---

## 3. Fotoğraflar

Kamil fotoğrafları `img/` klasörüne koyacak:

- **Vesikalık** (siyah polo, beyaz arka plan) → CV sayfası. Yuvarlak kesilecek. Beyaz arka plan koyu temada sırıtırsa kenarına ince çerçeve ya da koyu bir halka eklenebilir.
- **Boğaz'da siyah ceketli fotoğraf** (2026) → Hakkımda sayfasının ana görseli
- **Vapurda yeşil tişörtlü fotoğraf** (Galata arkada) → Hakkımda sayfasında ikinci görsel (isteğe bağlı)
- Fotoğraflar web için küçültülmeli (en uzun kenar ~1200px, JPG kalite ~80)

---

## 4. İletişim bilgileri

- WhatsApp: sadece buton olarak (wa.me linki). Numara sayfada metin olarak gösterilmez, "Ara" butonu yok.
- E-posta: **kamilunal129@gmail.com**
- GitHub: https://github.com/kamilunall
- Sosyal medya (tüm sayfaların alt bilgisinde): LinkedIn, Instagram, X, Threads, Facebook — kullanıcı adı `kaamilderler`
- Konum: Mersin / Adana

---

## 5. HAKKIMDA sayfası metni

**Başlık:** Bilgisayarı söküp takarak başladım, hâlâ aynı merakla devam ediyorum.

İlkokulda teknoloji, ortaokulda bilgisayar dersleri en sevdiğim derslerdi. Hurdalıktan topladığım parçalarla bilgisayar toplar, beş arızalı parçadan bir sağlam çıkarıp satardım. Dolmuşçu abilere şarkı CD'leri, arkadaşlarıma oyun CD'leri yazardım. Nero 6 o yılların en sevdiğim programıydı.

Lisede okulumuz akıllı tahta için pilot okul seçildi ve bilgisayar öğretmenimle Pardus'u tanıdım. Bu beni açık kaynak dünyasına soktu. Korkut Ata Üniversitesi'nde Yönetim Bilişim Sistemleri okurken Linux Kullanıcıları Derneği'nin (TLKD) düzenlediği Mustafa Akgün Özgür Yazılım kış ve yaz kamplarına katıldım. Orada sistem yönetimi, PostgreSQL veritabanı yönetimi ve siber güvenliğe giriş eğitimleri aldım. Okulda da Microsoft tarafını öğrendim: MSSQL, ASP.NET, C# ve Delphi.

İlk web sitemi 2018'de, öğrenciyken aldığım küçük bir hosting paketiyle yaptım. O günden beri restoranlardan otellere, okullardan inşaat firmalarına kadar pek çok işletmenin sitesini kurdum. Öğrenciyken Bionluk'ta tasarım işleri yaptım, Safir Baskı için baskı tasarımları hazırladım. Sahada ise bir bilişim dükkânında bilgisayar onarımı, yazıcı bakımı, ağ kablolaması ve IP kamera kurulumu yaptım.

2021'den beri İsviçre merkezli Apps24 GmbH'de uzaktan çalışıyorum. Ülkenin dört bir yanındaki restoranların sipariş sistemlerini, web sitelerini ve sunucularını yönetiyor, kasalarına uzaktan bağlanıp sorunlarını çözüyorum. Bunun yanında Türkiye'deki işletmelere web sitesi, QR menü ve teknik destek hizmeti veriyorum. Ayrıca SHGM İHA Ticari 1 sertifikalı drone pilotuyum.

Kısacası: bir işletmenin bilgisayarından sitesine, kamerasından sunucusuna kadar teknik ne gerekiyorsa tek muhatabı olmaya çalışıyorum.

**Sayfanın sonunda:** CV'ye ve İletişim'e giden iki buton.

---

## 6. CV sayfası metni

**KAMİL ÜNAL**
Yönetim Bilişim Sistemleri Uzmanı · Saha & Uzaktan BT Desteği · Web Geliştirme

Sayfada "CV'yi PDF olarak indir" butonu olsun (PDF dosyası Kamil'den gelecek: `img/` değil, kök dizinde `KamilUnalCV.pdf`).

### İş Deneyimi

- **Teknik Destek Uzmanı (Uzaktan)** — Apps24 GmbH, İsviçre · *Kasım 2021 – Günümüz*
  Restoranların POS ve kasa sistemlerine uzaktan bağlanarak online sipariş sistemlerini kurmak ve desteklemek; WordPress/WooCommerce siteleri, Stripe ödeme entegrasyonları, Linux sunucu ve cPanel/WHM yönetimi.
- **Serbest Web Geliştirici** — Türkiye · *2018 – Günümüz*
  2018'den bu yana kendi müşterilerime web siteleri yapıyorum: restoran, otel, inşaat, eğitim ve dernek siteleri, QR menü platformu qr724.com.tr.
- **Ticari Drone Pilotu** — PolFresh, Taşucu · *Aralık 2024 – Haziran 2025*
  SHGM İHA Ticari 1 sertifikasıyla tesis ve üretim sahası güvenliği için operasyonel uçuşlar.
- **Teknik Eleman** — Anadolu Bilişim, Silifke · *Yaz 2021*
  Bilgisayar ve yazıcı bakım-onarımı, network kablolaması, switch/router kurulumu, IP kamera altyapısı.
- **Tasarımcı** — Safir Baskı, İstanbul · *2020 – 2021*
  Canva, GIMP, Inkscape ve Silhouette Studio ile baskı şablonu tasarımı.

### Eğitim

- **Korkut Ata Üniversitesi** — Yönetim Bilişim Sistemleri (Lisans, İngilizce hazırlık dahil) · *2016 – 2021*
- **Anadolu Üniversitesi AÖF** — Web Tasarımı ve Kodlama (Önlisans) · *2020 – 2022*

### Eğitimler & Sertifikalar

| Yıl | Eğitim |
|---|---|
| 2018 | Özgür Yazılım Kış Kampı — Linux 0.5 |
| 2018 | Özgür Yazılım Yaz Kampı — Linux 1.0 |
| 2019 | Özgür Yazılım Kış Kampı — Linux 1.5 |
| 2019 | Özgür Yazılım Yaz Kampı — PostgreSQL Yönetimi |
| 2019 | Siber Güvenlik Kampı (Hacktirgit) — *ismin yazımı sertifikadan kontrol edilecek* |
| 2019 | Google Developer Group (GDG) Adana Buluşması |
| 2019 | MIS (YBS) Buluşması, Adana |
| — | SHGM İHA Ticari 1 Pilot Sertifikası |

(Karar: GDG ve MIS buluşmaları CV sayfasında ayrı "Etkinlikler" başlığında.)

### Teknik Beceriler

Donanım (PC/laptop tamir, RAM/SSD/anakart) · Network (LAN/WAN, switch, Wi-Fi, IP yapılandırma) · IP Kamera/CCTV, NVR/DVR · Linux Server, cPanel/WHM · Windows 10/11 · PostgreSQL, MSSQL, DBeaver · WordPress, WooCommerce, Stripe · HTML/CSS · AnyDesk, TeamViewer, DeskIn · Canva, GIMP, Inkscape

### Diller

İngilizce: Orta (teknik yazışma) · Almanca: Başlangıç

*Referanslar talep üzerine paylaşılır.*

### CV sayfasında GÖSTERİLMEYECEKLER

- Referansların isim ve telefon numaraları (başkalarının kişisel bilgisi; sadece PDF'te kalabilir)
- Ehliyet sınıfları, askerlik, çalışma durumu (sadece PDF'te)
- Kapanmış eski siteler (elifnurdagitim.com, bilisimatlasi.com, ivirzivir.com)

---

## 7. PROJELER sayfası

Kart düzeni ana sayfadakiyle aynı: etiketler (sektör + ülke/şehir), alan adı büyük, "İhtiyaç / Yapılan", "Siteye git →".
Üstte filtre butonları: **Tümü · Restoran · Otel · Kurumsal · Eğitim & Dernek · Platform**

| Site | Sektör | Yer | Açıklama |
|---|---|---|---|
| kaptansuitotel.com | Otel | Mersin · Taşucu | Çok dilli tanıtım sitesi, entegre rezervasyon sistemi |
| sefkursunrestoran.com | Restoran | Türkiye | Online sipariş sitesi |
| qr724.com.tr | Platform | Türkiye | Web sitesi olmayan restoranlar için QR menü ve el ilanı QR yönlendirmeleri |
| goneninsaat.com.tr | Kurumsal | Mersin · Silifke | İnşaat malzemesi showroom'u olan inşaat firması için tanıtım sitesi |
| narcicegianaokulu.net.tr | Eğitim & Dernek | Türkiye | Anaokulu tanıtım sitesi |
| dortyologrenciyurdu.com | Eğitim & Dernek | Türkiye | Öğrencilere yardım derneği tanıtım sitesi |
| vivio.ch | Restoran | İsviçre · Mellingen | İtalyan restoranı; flip menü kartı, masa rezervasyon formu |
| jaegerstuebli-binningen.ch | Restoran | İsviçre · Binningen | Yüz yıllık restoran; flip menü kartı, masa rezervasyon formu |
| loewengasthaus.ch | Restoran | İsviçre | Tanınmış restoran; flip menü kartı, masa rezervasyon formu |
| testarosa.ch | Restoran | İsviçre | Pizzeria için online sipariş sitesi |
| deinpizzeria.de | Restoran | Almanya | Pizza restoranı için sipariş sitesi |
| barbarossa-foodworld.ch | Restoran | İsviçre · Villigen | Pizza restoranı; menü, masa rezervasyon formu, online siparişe yönlendirme |

Not: İsviçre projeleri bilinçli olarak listede (büyük işler yapıldığı görünsün diye).
Proje görselleri: Şimdilik görselsiz, sade kartlar. İleride her sitenin ekran görüntüsü eklenebilir.

---

## 8. Sonra yapılabilecekler (şimdilik değil)

- İngilizce sürüm (EN düğmesi)
- Hizmet paketleri ve fiyatlar (Başlangıç / İşletme / Bakım) — Kamil fiyat göstermek isteyip istemediğine karar verecek
- Ücretsiz "siteni test et" aracı
- Proje ekran görüntüleri
- Bilgisayar Bilgileri (blog) bölümüne yeni yazılar eklenecek. Yeni yazı: `bilgisayar-bilgileri/` altında mevcut yazılardan biri kopyalanıp içerik değiştirilir, `blog.html`e kartı eklenir.
