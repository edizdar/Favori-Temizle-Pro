<p align="center">
  <img src="icon128.png" width="96" height="96" alt="Favori Temizle Pro Logo" />
</p>

<h1 align="center">Favori Temizle Pro</h1>

<p align="center">
  <strong>Ölü link, erişim engeli, yönlendirme, yinelenen favori ve boş klasör temizleyici Chromium uzantısı (MV3)</strong><br />
  <em>Fast, offline-first Chromium Manifest V3 extension to scan and clean dead links, blocked sites, redirects, duplicates, and empty folders</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v2.5.2-blue?style=flat-square" alt="Version v2.5.2" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/manifest-v3-orange?style=flat-square" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-0d9488?style=flat-square" alt="Chromium Browsers" />
  <img src="https://img.shields.io/badge/language-TR%20%7C%20EN-7c3aed?style=flat-square" alt="TR | EN" />
</p>

---

[Türkçe](#-türkçe) • [English](#-english) • [Wiki / Kullanım Rehberi](https://github.com/edizdar/Favori-Temizle-Pro/wiki) • [Changelog](CHANGELOG.md) • [Releases](https://github.com/edizdar/Favori-Temizle-Pro/releases)

---

## Ekran Görüntüleri / Screenshots

| Açık Tema (TR) — Ölü & Ana Sayfa Çalışıyor | Koyu Tema (EN) — Engelli / DNS Aktif |
| :---: | :---: |
| ![Favori Temizle Pro Light TR](https://raw.githubusercontent.com/edizdar/Favori-Temizle-Pro/main/screenshots/01-main-light-tr.png) | ![Favori Temizle Pro Dark EN](https://raw.githubusercontent.com/edizdar/Favori-Temizle-Pro/main/screenshots/02-restricted-dark-en.png) |

| Hakkında / About |
| :---: |
| ![Favori Temizle Pro About](https://raw.githubusercontent.com/edizdar/Favori-Temizle-Pro/main/screenshots/03-about-tr.png) |

---

## 🇹🇷 Türkçe

**Favori Temizle Pro**, Chrome, Edge, Brave ve diğer Chromium tabanlı tarayıcılardaki yer işaretlerini (favorileri) yüksek hızla ve güvenli biçimde tarayan, bozuk/ölü linkleri, erişim engelli siteleri, yönlendirmeleri, yinelenen favorileri ve boş klasörleri ayıran açık kaynaklı **Manifest V3** eklentisidir.

### Temel Özellikler

- **Paralel Tarama Motoru**: `4 / 8 / 12 / 16` eşzamanlı istek, `5 / 10 / 15 / 20 sn` zaman aşımı, 1 kez otomatik tekrar deneme, **Duraklat / Devam Et / Durdur**, canlı ilerleme çubuğu ve tahmini kalan süre.
- **DNS (DoH) ile Ölü / Erişim Engeli Ayrımı**: Ağ veya zaman aşımı hatalarında `dns.google` (yedek: `cloudflare-dns.com`) üzerinden `A`/`AAAA` sorgusu yapılır. Kayıt yoksa **Kesin Ölü (`NXDOMAIN`)**, kayıt aktifse ayrı **`Engelli / DNS Aktif`** sekmesine ayrılır.
- **TR / BTK Engel Sayfası Tespiti**: `internet.btk.gov.tr`, `tib.gov.tr` ve `5651` / BTK / Sulh Ceza engel kalıpları tespit edilir.
- **Kaldırılan Alt Sayfa & Ana Sayfa Kontrolü**: Alt sayfa ölü çıktığında veya ana sayfaya yönlendiğinde domain'in ana sayfası kontrol edilir; çalışıyorsa **`Ana Sayfa Çalışıyor`** rozeti ve tek tıkla **`Ana Sayfaya Çevir`** butonu sunulur.
- **Soft-404 ve Park / Satılık Domain Tespiti**: `<script>`/`<style>` etiketleri temizlendikten sonra görünür içerik taranır (Next.js ve SPA sitelerinde yanlış pozitif önlenir).
- **Giriş (`/login`) Yönlendirme Koruması & HTTPS Yükseltme**: `http://` → `https://` geçişleri ayrılır; `/login` yönlendirmeleri `Tümünü Seç` dışında tutulur.
- **VPN Sonrası Hızlı Yeniden Tarama**: Tek tıkla yalnızca engelli/zaman aşımı/bot korumalı kayıtları tekrar kontrol eder.
- **Yinelenenler & Boş Klasörler**: Takip parametrelerini (`utm_*`, `fbclid`, `gclid` vb.) ve normal `#hash` bölümlerini yok sayar, SPA `#/` ve `#!` rotalarını korur. `Kopyaları Otomatik Seç` ve kök klasör korumalı boş klasör temizliği içerir.
- **Yedekleme, Karantina & Geri Alma**: Tam **Netscape HTML / JSON** yedek, seçili öğeler için **JSON / CSV** dışa aktarma, `_Favori Temizle Karantina` klasörüne taşıma ve son işlemi **Geri Al** desteği.
- **Çift Dil (TR/EN), Tema ve Uygulamalarım**: Kalıcı açık/koyu tema, `TR`/`EN` dil seçici, uygulama içi **Yardım** rehberi ve `github.com/edizdar` uygulama listesi (**Uygulamalarım**).

### Kurulum

1. [Releases](https://github.com/edizdar/Favori-Temizle-Pro/releases) sayfasından `Favori-Temizle-Pro-v2.5.2-browser-extension.zip` dosyasını indirin ve bir klasöre çıkarın.
2. Tarayıcınızda `chrome://extensions` (Edge için `edge://extensions`) adresini açın.
3. Sağ üstteki **Geliştirici modu** anahtarını etkinleştirin.
4. **Paketlenmemiş öğe yükle** butonuna tıklayıp çıkardığınız klasörü seçin.

### Adım Adım Kullanım

1. Tarayıcı araç çubuğundaki **Favori Temizle Pro** simgesine tıklayın.
2. İsterseniz önce **HTML Yedek** veya **JSON Yedek** ile tüm favorilerinizi yedekleyin.
3. Klasör kapsamı, eşzamanlı istek ve zaman aşımı ayarlarını seçip **Taramayı Başlat** butonuna basın.
4. Sonuçları **Ölü & Hatalı**, **Engelli / DNS Aktif**, **Yönlendirmeler**, **Yinelenenler** ve **Boş Klasörler** sekmelerinde inceleyin.
5. Silmek yerine **Karantinaya Taşı** kullanabilir, yanlışlıkla silinen/taşınan/güncellenen kayıtları **Geri Al** ile kurtarabilirsiniz.

Detaylı rehber için [GitHub Wiki (Kullanım Rehberi TR)](https://github.com/edizdar/Favori-Temizle-Pro/wiki/Kullanim-Rehberi-TR) sayfasına göz atın.

---

## 🌍 English

**Favori Temizle Pro** is an open-source **Chromium Manifest V3** extension that scans bookmarks in parallel and safely separates dead links, bot-protected sites, DNS-active blocked domains, redirects, duplicates, and empty folders.

### Key Features

- **Parallel Scan Engine**: `4 / 8 / 12 / 16` concurrent workers, `5 / 10 / 15 / 20 s` timeout, optional 1-time retry, **Pause / Resume / Stop**, live progress bar, and ETA.
- **DNS (DoH) Dead vs. Blocked Separation**: Queries `dns.google` (fallback: `cloudflare-dns.com`) for `A`/`AAAA` records on connection failures. Missing domains (`NXDOMAIN`) are marked dead; active DNS domains move to the dedicated **`Blocked / DNS Active`** tab.
- **Removed Sub-page & Homepage Verification**: Checks whether the root homepage is still alive when a sub-page returns 404/Soft-404 or redirects to `/`, showing a **`Homepage Alive`** badge and one-click **`Switch to Homepage`** action.
- **Clean Soft-404 & Parked Domain Detection**: Strips `<script>`, `<style>`, `<noscript>`, `<template>`, and `<svg>` blocks before scanning visible content so Next.js/SPA sites do not trigger false positives.
- **Login Redirect Guard & HTTPS Upgrades**: Separates `http://` → `https://` upgrades and excludes `/login` redirects from `Select All`.
- **Re-scan Suspects After VPN**: Quickly re-checks only blocked, timed-out, network-error, or bot-protected items.
- **Duplicate & Empty Folder Tools**: Ignores tracking params (`utm_*`, `fbclid`, `gclid`, etc.) and fragment anchors while preserving SPA `#/` and `#!` routes; protects root folders during cleanup.
- **Backup, Quarantine & Undo**: Full **Netscape HTML / JSON** backup, selected **JSON / CSV** export, quarantine folder, and **Undo** support.
- **Bilingual TR/EN, Dark Mode & My Apps**: Persistent theme and language switcher, built-in **Help** modal, and **My Apps** browser for `github.com/edizdar` releases.

### Installation

1. Download `Favori-Temizle-Pro-v2.5.2-browser-extension.zip` from [Releases](https://github.com/edizdar/Favori-Temizle-Pro/releases) and extract it.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder.

See the [User Guide (EN)](https://github.com/edizdar/Favori-Temizle-Pro/wiki/User-Guide-EN) on the Wiki for full details.

---

## Geliştirici ve Lisans / Developer & License

- **Geliştirici / Developer:** Erol Dizdar
- **Web:** https://www.eroldizdar.tr
- **GitHub:** https://github.com/edizdar
- **Lisans / License:** [MIT License](LICENSE)
