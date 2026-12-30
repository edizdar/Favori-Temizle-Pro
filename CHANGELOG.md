# Changelog

All notable changes to **Favori Temizle Pro** are documented in this file.

## [v2.5.3] - 2026-12-30

### Hata Düzeltmeleri / Bug Fixes
- **TR:** Subdomain adresleri (`desktop.captions.ai/projects` vb.) açılmadığında önce subdomain ana sayfası, o da açılmazsa veya `NXDOMAIN`/ağ hatası alırsa ana domain (`https://captions.ai/`) kontrol edilerek **`Ana Sayfa Çalışıyor`** olarak gösteriliyor.
- **TR:** `.com.tr`, `.org.tr`, `.co.uk` vb. çok parçalı uzantıları destekleyen `getRootDomain()` ve `getRootHomepageUrl()` yardımcıları eklendi; `checkUrl()` içinde `NXDOMAIN` erken `return` akışı düzeltildi.
- **TR:** Kart üzerinde `Çalışan Ana Sayfa: <url>` satırı gösterilip **`Ana Sayfaya Çevir`** butonunun doğrudan doğru ana sayfayı (subdomain veya ana domain) yazması sağlandı.
- **EN:** Added subdomain-to-apex homepage fallback (`desktop.captions.ai/projects` → `https://captions.ai/`) with multi-part TLD support (`getRootDomain`, `getRootHomepageUrl`).
- **EN:** Removed the early `return` on `NXDOMAIN` in `checkUrl()` so unreachable subdomains still test their apex domain.
- **EN:** Displayed the resolved live homepage URL directly on affected bookmark cards and linked the **`Switch to Homepage`** button to it.

---

## [v2.5.2] - 2026-12-30

### Hata Düzeltmeleri / Bug Fixes
- **TR:** `retrySingleItem`, `addHostToWhitelist`, `quarantineSelected`, `deleteSelected`, `switchBookmarkToHomepage`, `updateSingleRedirect` ve `updateSelectedRedirects` sonrasında `saveScanSession()` çağrısı eklendi; sayfa yenilenince eski kayıtların geri gelmesi önlendi.
- **TR:** Ardışık `Tekrar Dene` ve şüpheli yeniden tarama sırasında `state.redirects` içinde yinelenen kayıt oluşması engellendi.
- **TR:** `rescanSuspectItems()` kalan sayacı `errors.length + restricted.length` olarak düzeltildi ve canlı ilerleme güncellemesi eklendi.
- **TR:** `<title>` ve `<h1>` Soft-404 kontrolünde rehber/makale başlıklarının (`How to fix 404...`, `404 hatası nasıl çözülür?`) yanlışlıkla işaretlenmesi önlendi.
- **TR:** JS regex `\b` sınırının Türkçe `ı` karakteriyle çalışmaması sorunu `toLocaleLowerCase("tr-TR")` tabanlı Unicode güvenli kontrolle düzeltildi.
- **EN:** Persisted `saveScanSession()` after all post-scan bookmark mutations so resolved items do not reappear on reload.
- **EN:** Prevented duplicate entries in `state.redirects` during repeated retries or suspect re-scans.
- **EN:** Fixed `rescanSuspectItems()` remaining count (`errors.length + restricted.length`) and added throttled live UI progress updates.
- **EN:** Added `isLikely404Heading()` to avoid false-positive Soft-404 flags on tutorial/article headings and fixed Unicode word-boundary matching for Turkish `ı`.

---

## [v2.5.1] - 2026-12-30

### Hata Düzeltmeleri / Bug Fixes
- **TR:** Next.js / SPA sitelerinde `<script>` etiketleri içinde gömülü `"page could not be found"` metninin yanlışlıkla `Soft-404` üretmesi düzeltildi (`extractVisibleBodyText` ile `<script>`, `<style>`, `<noscript>`, `<template>`, `<svg>` temizliği).
- **TR:** Gövde içi Soft-404 ifadeleri yalnızca alt sayfalarda ve kısa (`< 4000` karakter) görünür içerikte taranacak şekilde sınırlandırıldı.
- **EN:** Stripped `<script>`, `<style>`, `<noscript>`, `<template>`, and `<svg>` blocks (including truncated boundary scripts) before checking parked/Soft-404 signatures to eliminate Next.js/SPA false positives.

---

## [v2.5.0] - 2026-12-30

### Yeni Özellikler / New Features
- **TR:** Kaldırılan alt sayfalar için domain ana sayfasını önbellekli kontrol eden `checkHomepageAlive()`, yeşil **`Ana Sayfa Çalışıyor`** rozeti ve tek tıkla **`Ana Sayfaya Çevir`** butonu eklendi (`Geri Al` destekli).
- **TR:** Alt sayfadan aynı domain'in `/` adresine yönlenmeler `Sayfa Kaldırılmış (Ana Sayfaya Yönlendi)` olarak ayrıldı.
- **TR:** Soft-404 HTML tarama penceresi `64 KB`'a çıkarıldı ve `<h1>`/gövde ifadeleri eklendi.
- **EN:** Added cached root homepage verification (`Homepage Alive` badge + one-click `Switch to Homepage` with Undo), sub-page-to-root redirect detection, and 64 KB Soft-404 scanning.

---

## [v2.4.2] - 2026-12-30

### Hata Düzeltmeleri / Bug Fixes
- **TR:** Chrome eklenti mağazaları (`chromewebstore.google.com`, `chrome.google.com/webstore`, `microsoftedge.microsoft.com/addons`, `addons.opera.com`) için `isBrowserProtectedUrl()` koruması eklenerek `chrome://extensions` CORS hataları giderildi.
- **EN:** Added `isBrowserProtectedUrl()` guard to skip browser extension stores before calling `fetch()`, eliminating Chrome CORS console errors.

---

## [v2.4.1] - 2026-12-30

### İyileştirmeler / Improvements
- **TR:** DNS aktif / erişim engelli (`restricted`) kayıtlar `Ölü & Hatalı` listesinden çıkarılıp kendi **`Engelli / DNS Aktif`** sekmesine taşındı.
- **EN:** Separated DNS-active and TR/BTK-blocked entries into their own dedicated **`Blocked / DNS Active`** tab.

---

## [v2.4.0] - 2026-12-30

### Yeni Özellikler / New Features
- **TR:** Soft-404 / Park Domain tespiti, `/login` yönlendirme koruması, HTTPS yükseltme etiketi, SPA `#/` hash koruma, takip parametresi temizliği (`utm_*`, `fbclid`, `gclid`), VPN sonrası şüpheli yeniden tarama, son tarama oturumu kaydetme, CSV dışa aktarma ve TR/EN Yardım modalı eklendi.
- **EN:** Added Soft-404 / parked domain detection, `/login` redirect guard, HTTPS upgrade badge, SPA `#/` hash preservation, tracking parameter stripping, suspect re-scan, session persistence, CSV export, and bilingual Help modal.

---

## [v2.3.2] - 2026-12-30

### Hata Düzeltmeleri / Bug Fixes
- **TR:** `.pill-btn` seçicileri kapsamlandı, `isWhitelisted()` yanlış pozitifleri düzeltildi, `statCardBlocked` sayacı eşitlendi, `performUndo()` dayanıklılığı ve i18n desteği eklendi, karantinaya kendini taşıma ve iç içe boş klasör silme düzeltildi, `detectRepoPlatforms()` sınıflaması iyileştirildi.
- **EN:** Scoped `.pill-btn` selectors, tightened `isWhitelisted()`, aligned `statCardBlocked` count, hardened `performUndo()` with i18n, fixed quarantine self-move and nested empty folder removal, and refined `detectRepoPlatforms()`.

---

## [v2.0.0] - 2026-12-30

### İlk Sürüm / Initial Release
- **TR:** Paralel ölü link tarayıcı, bot koruması ve DoH DNS ayrımı, yönlendirme güncelleyici, yinelenen favori & boş klasör temizleyici, HTML/JSON yedekleme, karantina, geri alma, açık/koyu tema, TR/EN dil desteği, **Uygulamalarım** ve **Hakkında** bölümleriyle oluşturuldu.
- **EN:** Initial MV3 release with parallel dead link scanning, bot-protection & DoH DNS separation, redirect updater, duplicate & empty folder cleaner, HTML/JSON backups, quarantine, undo, dark mode, TR/EN i18n, **My Apps**, and **About**.
