document.addEventListener("DOMContentLoaded", () => {
    const APP_NAME = "Favori Temizle Pro";
    const APP_VERSION = "v2.5.3";
    const QUARANTINE_FOLDER_NAME = "_Favori Temizle Karantina";
    const DEFAULT_WHITELIST = ["localhost", "127.0.0.1", "192.168.", "10.0.", "172.16."];
    const APPS_CACHE_KEY = "myAppsCacheV2";
    const SCAN_SESSION_KEY = "lastScanSession";
    const APPS_CACHE_TTL_MS = 3 * 60 * 60 * 1000;
    const GITHUB_USER = "edizdar";

    const DEFAULT_SETTINGS = {
        lang: "tr",
        theme: "light",
        whitelist: [...DEFAULT_WHITELIST],
        concurrency: 8,
        timeoutSec: 10,
        retryOnce: true,
        dohCheck: true,
        deepHtmlCheck: true,
        dupOptions: {
            ignoreTrailingSlash: true,
            ignoreHash: true,
            ignoreScheme: false,
            stripTracking: true
        }
    };

    const I18N = {
        tr: {
            pageTitle: "Favori Temizle Pro",
            subtitle: "Ölü link, yönlendirme, yinelenen favori ve boş klasör temizleyici",
            btnExportHtml: "HTML Yedek",
            btnExportHtmlTitle: "Tüm yer işaretlerini Netscape HTML olarak yedekle",
            btnExportJson: "JSON Yedek",
            btnExportJsonTitle: "Tüm yer işaretlerini JSON olarak yedekle",
            btnThemeToggleTitle: "Tema değiştir",
            themeLight: "Açık Tema",
            themeDark: "Koyu Tema",
            statTotal: "Toplam Favori",
            statDead: "Kesin Ölü",
            statBlocked: "Bot / Şüpheli",
            statRestricted: "Engelli / DNS Aktif",
            statRedirects: "Yönlendirme",
            statDuplicates: "Yinelenenler",
            statEmpty: "Boş Klasörler",
            labelFolder: "Klasör Kapsamı",
            allFoldersOpt: "Tüm Klasörler ({count} web linki)",
            unnamedFolder: "Adsız Klasör",
            rootFolder: "Kök",
            labelConcurrency: "Eşzamanlı İstek",
            optConc4: "4 (Yavaş)",
            optConc8: "8 (Önerilen)",
            optConc12: "12 (Hızlı)",
            optConc16: "16 (Çok Hızlı)",
            labelTimeout: "Zaman Aşımı",
            optTime5: "5 sn",
            optTime10: "10 sn",
            optTime15: "15 sn",
            optTime20: "20 sn",
            labelRetryOnce: "Hatalı linki 1 kez tekrar dene",
            labelDohCheck: "DNS (DoH) ile ölü / engel ayrımı yap",
            labelDeepHtmlCheck: "Soft-404 / Park Domain tespiti",
            btnHelp: "Yardım",
            btnScanStart: "Taramayı Başlat",
            btnPause: "Duraklat",
            btnResume: "Devam Et",
            btnScanStop: "Durdur",
            btnRescanSuspect: "Engelli / Zaman Aşımını Yeniden Tara",
            btnQuickAnalyze: "Hızlı Analiz (Yineleme + Boş Klasör)",
            statusReady: "Hazır. Tarama başlatabilir veya hızlı analiz yapabilirsiniz.",
            statusRestoredSession: "Son tarama yüklendi ({time}): {errors} hatalı, {redirects} yönlendirme.",
            statusNoTargets: "Taranacak link bulunamadı ({skipped} link beyaz liste nedeniyle atlandı).",
            statusNoSuspects: "Yeniden taranacak şüpheli / engelli kayıt yok.",
            statusRescanDone: "Şüpheli tarama bitti: {fixed} site düzeldi, {remaining} hatalı kaldı ({elapsed}).",
            statusScanning: "Taranıyor: {done} / {total} | Hatalı: {errors} | Yönlendirme: {redirects} | Atlanan: {skipped} | Geçen: {elapsed} | Kalan: ~{eta}",
            statusStopped: "Tarama durduruldu. {done} / {total} link kontrol edildi ({errors} hatalı, {redirects} yönlendirme, {elapsed}).",
            statusDone: "Tarama tamamlandı! {total} link kontrol edildi: {errors} hatalı, {redirects} yönlendirme, {dups} yinelenen, {empty} boş klasör ({elapsed}, {skipped} atlandı).",
            statusPaused: "Tarama duraklatıldı ({done} / {total}).",
            statusQuickDone: "Hızlı analiz tamamlandı: {dups} yinelenen favori, {empty} boş klasör bulundu.",
            btnUndo: "Geri Al",
            btnClose: "Kapat",
            tabErrors: "Ölü & Hatalı",
            tabRestricted: "Engelli / DNS Aktif",
            tabRedirects: "Yönlendirmeler",
            tabDuplicates: "Yinelenenler",
            tabEmptyFolders: "Boş Klasörler",
            tabSettings: "Ayarlar",
            tabApps: "Uygulamalarım",
            tabAbout: "Hakkında",
            pillAll: "Tümü",
            pillDead: "Kesin Ölü",
            pillBlocked: "Bot Koruması (403/429)",
            pillSoft: "Soft-404 / Park",
            pillTimeout: "Zaman Aşımı",
            pillNetwork: "Ağ / DNS",
            searchPlaceholder: "Başlık, URL, klasör yolu veya durum ara...",
            btnToggleAll: "Tümünü Seç / Kaldır",
            btnSelectDupCopies: "Kopyaları Otomatik Seç",
            btnOpenSelectedTabs: "Seçilenleri Sekmede Aç (Maks 10)",
            btnExportSelected: "Seçilenleri Yedekle (JSON)",
            btnExportCsv: "CSV İndir",
            btnQuarantine: "Karantinaya Taşı",
            btnUpdateRedirects: "Seçilenleri Yeni URL'ye Güncelle",
            btnDeleteSelected: "Seçilenleri Kalıcı Sil",
            btnDeleteEmptyFolders: "Seçilen Boş Klasörleri Sil",
            selectionSummary: "{shown} öğe gösteriliyor, {selected} seçili",
            emptyState: "Gösterilecek öğe yok.",
            dupGroupHeader: "Grup ({count} kopya): {key}",
            badgeOriginal: "İlk Kayıt",
            badgeCopy: "Kopya",
            badgeEmptyFolder: "Boş Klasör",
            badgeHomepageAlive: "Ana Sayfa Çalışıyor",
            newUrlLabel: "Yeni URL: {url}",
            homepageAliveUrl: "Çalışan Ana Sayfa: {url}",
            metaFolder: "Klasör: {path}",
            metaFolderDate: "Klasör: {path} | Eklenme: {date}",
            actOpenTab: "Sekmede Aç",
            actRetry: "Tekrar Dene",
            actMarkWorking: "Çalışıyor (Beyaz Liste)",
            actUpdate: "Güncelle",
            actSwitchHomepage: "Ana Sayfaya Çevir",
            stRedirect: "Yönlendirme ({status})",
            stRemovedRootRedirect: "Sayfa Kaldırılmış (Ana Sayfaya Yönlendi)",
            stHttpsUpgrade: "HTTPS Yükseltme ({status})",
            stLoginRedirect: "Giriş Sayfasına Yönlendirme ({status})",
            stParked: "Park / Satılık Domain",
            stSoft404: "Soft-404 (Sayfa Yok)",
            st429: "429 Çok Fazla İstek",
            stBlocked: "{status} Bot / Erişim Kısıtı",
            st404: "404 Bulunamadı",
            st410: "410 Kalıcı Silinmiş",
            stServerErr: "{status} Sunucu Hatası",
            stHttpErr: "{status} HTTP Hatası",
            stTimeout: "Zaman Aşımı",
            stNetwork: "Ağ / DNS Hatası",
            stTrBlocked: "Erişim Engelli (TR / BTK)",
            stNxdomain: "Domain Yok (NXDOMAIN)",
            stDnsTimeout: "DNS Aktif / Zaman Aşımı (Engel?)",
            stDnsBlocked: "DNS Aktif / Erişim Engelli?",
            statusRetrying: "Tekrar deneniyor: {url}",
            statusRetryOk: "Başarılı! Link çalışıyor ve listeden kaldırıldı: {url}",
            statusRetryRedirect: "Yönlendirme bulundu ve Yönlendirmeler sekmesine taşındı: {url}",
            statusRetryFail: "Hala hatalı ({statusText}): {url}",
            statusWhitelistAdded: "\"{host}\" beyaz listeye eklendi ve eşleşen kayıtlar listeden çıkarıldı.",
            statusRestoredDeleted: "{count} silinen favori geri yüklendi.",
            statusRestoredMoved: "{count} favori eski klasörüne taşındı.",
            statusRestoredUrls: "{count} yönlendirme güncellemesi geri alındı.",
            statusUndoError: "Geri alma sırasında hata: {error}",
            errNoRootFolder: "Uygun kök klasör bulunamadı.",
            alertSelectQuarantine: "Karantinaya taşımak için en az bir öğe seçin.",
            undoQuarantine: "{count} favori \"{folder}\" klasörüne taşındı.",
            statusQuarantined: "{count} favori karantinaya taşındı.",
            statusQuarantineErr: "Karantina hatası: {error}",
            alertSelectDelete: "Silmek için en az bir öğe seçin.",
            confirmDeleteFolders: "{count} adet boş klasörü silmek istediğinize emin misiniz?",
            statusDeletedFolders: "{count} boş klasör silindi.",
            confirmDeleteBookmarks: "{count} adet favoriyi kalıcı olarak silmek istediğinize emin misiniz? (İşlem sonrasında Geri Al ile kurtarabilirsiniz.)",
            undoDeletedBookmarks: "{count} favori silindi.",
            statusDeletedBookmarks: "{count} favori kalıcı olarak silindi.",
            undoUpdatedOne: "1 yönlendirme güncellendi: {title}",
            undoSwitchedHomepage: "1 favori ana sayfaya çevrildi: {title}",
            statusSwitchedHomepage: "Favori ana sayfa adresine güncellendi: {url}",
            statusUpdatedOne: "Favori yeni URL'ye güncellendi: {url}",
            statusUpdateErr: "Güncelleme hatası: {error}",
            alertSelectRedirect: "Güncellemek için en az bir yönlendirme seçin.",
            confirmLoginRedirect: "Seçilenler arasında {count} adet giriş sayfasına (/login) yönlendirme var. Yine de güncellemek istiyor musunuz?",
            undoUpdatedMany: "{count} yönlendirme yeni URL'ye güncellendi.",
            statusUpdatedMany: "{count} favori yeni URL'ye güncellendi.",
            statusExportedCsv: "{count} seçili öğe CSV olarak dışa aktarıldı.",
            alertSelectOpenTabs: "Sekmede açmak için en az bir öğe seçin.",
            alertOpenTabsLimit: "Performans için en fazla {limit} sekme açılır. İlk {limit} öğe arka planda açılacak.",
            statusOpenedTabs: "{count} seçili site doğrulama için arka plan sekmesinde açıldı.",
            statusExportedHtml: "Tüm favoriler Netscape HTML olarak dışa aktarıldı.",
            statusExportedJson: "Tüm favoriler JSON olarak dışa aktarıldı.",
            alertSelectExport: "Dışa aktarmak için en az bir öğe seçin.",
            statusExportedSelected: "{count} seçili öğe JSON olarak dışa aktarıldı.",
            whitelistTitle: "Beyaz Liste (Taranmayacak Alan Adları / Önekler)",
            whitelistDesc: "Her satıra bir alan adı veya IP öneki yazın (örnek: localhost, 127.0.0.1, 192.168.). Eşleşen favoriler tarama sırasında atlanır.",
            dupOptionsTitle: "Yineleme Karşılaştırma Ayarları",
            chkDupTrailingSlash: "Sondaki eğik çizgiyi (/) yok say",
            chkDupIgnoreHash: "URL sonundaki #hash kısmını yok say",
            chkDupIgnoreScheme: "http:// ve https:// farkını yok say",
            chkDupStripTracking: "Takip parametrelerini (utm_*, fbclid, gclid) yok say",
            btnSaveSettings: "Ayarları Kaydet",
            helpTitle: "Kullanım Rehberi",
            helpCatsTitle: "Tarama Kategorileri:",
            helpCatsText: "Kesin Ölü (404/410/5xx/NXDOMAIN), Bot Koruması (403/429), Engelli / DNS Aktif (TR BTK veya aktif DNS), Soft-404 / Park Domain, Zaman Aşımı ve Ağ / DNS.",
            helpDohTitle: "DNS (DoH) Ayrımı:",
            helpDohText: "Bağlantı hatasında Google/Cloudflare DoH üzerinden domain sorgulanır. Kayıt yoksa kesin ölü, kayıt varsa olası erişim engeli olarak işaretlenir.",
            helpLoginTitle: "Giriş (/login) Yönlendirme Koruması:",
            helpLoginText: "Oturum isteyen sayfalar /login adresine yönlenebilir. \"Tümünü Seç\" bu kayıtları atlar; güncellemeden önce mutlaka kontrol edin.",
            helpSoftTitle: "Soft-404 ve Park Domain:",
            helpSoftText: "HTTP 200 dönse bile başlığında 404/Bulunamadı yazan veya satılık/park edilmiş alan adları ayrı kategoride yakalanır.",
            helpSafeTitle: "Karantina ve Geri Alma:",
            helpSafeText: "Kalıcı silmek yerine Karantinaya Taşı kullanabilir, son silme/taşıma/güncelleme işlemini Geri Al butonuyla kurtarabilirsiniz.",
            helpVpnTitle: "VPN Sonrası Hızlı Yeniden Tarama:",
            helpVpnText: "VPN veya DNS değiştirdikten sonra \"Engelli / Zaman Aşımını Yeniden Tara\" ile sadece şüpheli kayıtları saniyeler içinde tekrar kontrol edebilirsiniz.",
            settingsSaved: "Ayarlar kaydedildi.",
            appsTitle: "Uygulamalarım",
            appsSubtitle: "Erol Dizdar'ın GitHub üzerindeki tüm uygulamaları (edizdar)",
            btnRefresh: "Yenile",
            platAll: "Tümü",
            platExtension: "Tarayıcı Eklentisi",
            platWindows: "Windows",
            platAndroid: "Android",
            platLinux: "Linux",
            platWeb: "Web",
            appsSearchPlaceholder: "Uygulama adı veya açıklama ara...",
            appsCountSummary: "{shown} / {total} uygulama gösteriliyor",
            appsLoading: "GitHub uygulamaları yükleniyor...",
            appsLoadedFresh: "Güncellendi: {time}",
            appsLoadedCache: "Önbellekten: {time}",
            appsOfflineCache: "Çevrimdışı / limit dolu — önbellek gösteriliyor ({time})",
            appsOfflineNoCache: "GitHub API erişilemiyor veya limit doldu. Daha sonra tekrar deneyin.",
            appsRateLimit: "GitHub API limiti doldu, sonra tekrar deneyin.",
            appsEmpty: "Eşleşen uygulama bulunamadı.",
            appsInstalled: "Yüklü",
            appsCheckDownload: "İndir / Sürüm",
            appsCheckingRelease: "Sürüm kontrol ediliyor...",
            appsNoAsset: "İndirilebilir dosya yok",
            appsCurrentDesc: "Ölü link, yönlendirme, yinelenen favori ve boş klasör temizleyici.",
            appsNoDesc: "Açıklama eklenmemiş.",
            aboutDesc: "Ölü linkleri, bot korumalı ve erişim engelli siteleri, yönlendirmeleri, yinelenen favorileri ve boş klasörleri güvenle tarayıp temizleyen Chromium uzantısı.",
            aboutDeveloper: "Geliştirici",
            aboutWebsite: "Web Sitesi",
            aboutVersion: "Sürüm",
            aboutLicense: "Lisans",
            aboutLicenseText: "MIT Lisansı — Copyright (c) 2026 Erol Dizdar. Bu yazılım ücretsiz olarak kullanılabilir, kopyalanabilir ve değiştirilebilir.",
            durMinSec: "{m}dk {s}sn",
            durSec: "{s}sn"
        },
        en: {
            pageTitle: "Favori Temizle Pro",
            subtitle: "Dead link, redirect, duplicate bookmark and empty folder cleaner",
            btnExportHtml: "HTML Backup",
            btnExportHtmlTitle: "Backup all bookmarks as Netscape HTML",
            btnExportJson: "JSON Backup",
            btnExportJsonTitle: "Backup all bookmarks as JSON",
            btnThemeToggleTitle: "Switch theme",
            themeLight: "Light Theme",
            themeDark: "Dark Theme",
            statTotal: "Total Bookmarks",
            statDead: "Dead Links",
            statBlocked: "Bot / Suspect",
            statRestricted: "Blocked / DNS Active",
            statRedirects: "Redirects",
            statDuplicates: "Duplicates",
            statEmpty: "Empty Folders",
            labelFolder: "Folder Scope",
            allFoldersOpt: "All Folders ({count} web links)",
            unnamedFolder: "Unnamed Folder",
            rootFolder: "Root",
            labelConcurrency: "Concurrency",
            optConc4: "4 (Slow)",
            optConc8: "8 (Recommended)",
            optConc12: "12 (Fast)",
            optConc16: "16 (Very Fast)",
            labelTimeout: "Timeout",
            optTime5: "5 s",
            optTime10: "10 s",
            optTime15: "15 s",
            optTime20: "20 s",
            labelRetryOnce: "Retry failed link once",
            labelDohCheck: "Separate dead vs blocked via DNS (DoH)",
            labelDeepHtmlCheck: "Soft-404 / Parked Domain check",
            btnHelp: "Help",
            btnScanStart: "Start Scan",
            btnPause: "Pause",
            btnResume: "Resume",
            btnScanStop: "Stop",
            btnRescanSuspect: "Re-scan Blocked / Timeout",
            btnQuickAnalyze: "Quick Analyze (Duplicates + Empty Folders)",
            statusReady: "Ready. Start a scan or run quick analysis.",
            statusRestoredSession: "Last scan restored ({time}): {errors} errors, {redirects} redirects.",
            statusNoTargets: "No links to scan ({skipped} skipped via whitelist).",
            statusNoSuspects: "No suspect / blocked items to re-scan.",
            statusRescanDone: "Suspect re-scan finished: {fixed} recovered, {remaining} still failing ({elapsed}).",
            statusScanning: "Scanning: {done} / {total} | Errors: {errors} | Redirects: {redirects} | Skipped: {skipped} | Elapsed: {elapsed} | ETA: ~{eta}",
            statusStopped: "Scan stopped. {done} / {total} checked ({errors} errors, {redirects} redirects, {elapsed}).",
            statusDone: "Scan complete! Checked {total} links: {errors} errors, {redirects} redirects, {dups} duplicates, {empty} empty folders ({elapsed}, {skipped} skipped).",
            statusPaused: "Scan paused ({done} / {total}).",
            statusQuickDone: "Quick analysis complete: {dups} duplicate bookmarks, {empty} empty folders found.",
            btnUndo: "Undo",
            btnClose: "Close",
            tabErrors: "Dead & Errors",
            tabRestricted: "Blocked / DNS Active",
            tabRedirects: "Redirects",
            tabDuplicates: "Duplicates",
            tabEmptyFolders: "Empty Folders",
            tabSettings: "Settings",
            tabApps: "My Apps",
            tabAbout: "About",
            pillAll: "All",
            pillDead: "Dead Links",
            pillBlocked: "Bot Protection (403/429)",
            pillSoft: "Soft-404 / Parked",
            pillTimeout: "Timeout",
            pillNetwork: "Network / DNS",
            searchPlaceholder: "Search title, URL, folder path or status...",
            btnToggleAll: "Select / Deselect All",
            btnSelectDupCopies: "Auto-Select Copies",
            btnOpenSelectedTabs: "Open Selected in Tabs (Max 10)",
            btnExportSelected: "Backup Selected (JSON)",
            btnExportCsv: "Export CSV",
            btnQuarantine: "Move to Quarantine",
            btnUpdateRedirects: "Update Selected to New URL",
            btnDeleteSelected: "Delete Selected Permanently",
            btnDeleteEmptyFolders: "Delete Selected Empty Folders",
            selectionSummary: "{shown} items shown, {selected} selected",
            emptyState: "Nothing to show.",
            dupGroupHeader: "Group ({count} copies): {key}",
            badgeOriginal: "Original",
            badgeCopy: "Copy",
            badgeEmptyFolder: "Empty Folder",
            badgeHomepageAlive: "Homepage Alive",
            newUrlLabel: "New URL: {url}",
            homepageAliveUrl: "Live Homepage: {url}",
            metaFolder: "Folder: {path}",
            metaFolderDate: "Folder: {path} | Added: {date}",
            actOpenTab: "Open Tab",
            actRetry: "Retry",
            actMarkWorking: "Working (Whitelist)",
            actUpdate: "Update",
            actSwitchHomepage: "Switch to Homepage",
            stRedirect: "Redirect ({status})",
            stRemovedRootRedirect: "Page Removed (Redirected to Homepage)",
            stHttpsUpgrade: "HTTPS Upgrade ({status})",
            stLoginRedirect: "Login Page Redirect ({status})",
            stParked: "Parked / For-Sale Domain",
            stSoft404: "Soft-404 (Not Found)",
            st429: "429 Too Many Requests",
            stBlocked: "{status} Bot / Access Restricted",
            st404: "404 Not Found",
            st410: "410 Gone",
            stServerErr: "{status} Server Error",
            stHttpErr: "{status} HTTP Error",
            stTimeout: "Timeout",
            stNetwork: "Network / DNS Error",
            stTrBlocked: "Access Blocked (TR / BTK)",
            stNxdomain: "Domain Not Found (NXDOMAIN)",
            stDnsTimeout: "DNS Active / Timeout (Blocked?)",
            stDnsBlocked: "DNS Active / Possibly Blocked",
            statusRetrying: "Retrying: {url}",
            statusRetryOk: "Success! Link works and removed from list: {url}",
            statusRetryRedirect: "Redirect found and moved to Redirects tab: {url}",
            statusRetryFail: "Still failing ({statusText}): {url}",
            statusWhitelistAdded: "\"{host}\" added to whitelist and matching entries removed.",
            statusRestoredDeleted: "{count} deleted bookmarks restored.",
            statusRestoredMoved: "{count} bookmarks moved back to their folders.",
            statusRestoredUrls: "{count} redirect updates reverted.",
            statusUndoError: "Undo error: {error}",
            errNoRootFolder: "No suitable root folder found.",
            alertSelectQuarantine: "Select at least one item to quarantine.",
            undoQuarantine: "{count} bookmarks moved to \"{folder}\".",
            statusQuarantined: "{count} bookmarks moved to quarantine.",
            statusQuarantineErr: "Quarantine error: {error}",
            alertSelectDelete: "Select at least one item to delete.",
            confirmDeleteFolders: "Are you sure you want to delete {count} empty folders?",
            statusDeletedFolders: "{count} empty folders deleted.",
            confirmDeleteBookmarks: "Permanently delete {count} bookmarks? (You can undo right after.)",
            undoDeletedBookmarks: "{count} bookmarks deleted.",
            statusDeletedBookmarks: "{count} bookmarks permanently deleted.",
            undoUpdatedOne: "1 redirect updated: {title}",
            undoSwitchedHomepage: "1 bookmark switched to homepage: {title}",
            statusSwitchedHomepage: "Bookmark updated to homepage: {url}",
            statusUpdatedOne: "Bookmark updated to new URL: {url}",
            statusUpdateErr: "Update error: {error}",
            alertSelectRedirect: "Select at least one redirect to update.",
            confirmLoginRedirect: "{count} selected items redirect to a login page (/login). Are you sure you want to update them?",
            undoUpdatedMany: "{count} redirects updated to new URL.",
            statusUpdatedMany: "{count} bookmarks updated to new URL.",
            statusExportedCsv: "{count} selected items exported as CSV.",
            alertSelectOpenTabs: "Select at least one item to open in tabs.",
            alertOpenTabsLimit: "At most {limit} tabs open for performance. Opening first {limit} in background.",
            statusOpenedTabs: "{count} selected sites opened in background tabs for verification.",
            statusExportedHtml: "All bookmarks exported as Netscape HTML.",
            statusExportedJson: "All bookmarks exported as JSON.",
            alertSelectExport: "Select at least one item to export.",
            statusExportedSelected: "{count} selected items exported as JSON.",
            whitelistTitle: "Whitelist (Domains / Prefixes to Skip)",
            whitelistDesc: "Enter one domain or IP prefix per line (e.g., localhost, 127.0.0.1, 192.168.). Matching bookmarks are skipped during scans.",
            dupOptionsTitle: "Duplicate Matching Options",
            chkDupTrailingSlash: "Ignore trailing slash (/)",
            chkDupIgnoreHash: "Ignore #hash fragment",
            chkDupIgnoreScheme: "Ignore http:// vs https:// difference",
            chkDupStripTracking: "Ignore tracking parameters (utm_*, fbclid, gclid)",
            btnSaveSettings: "Save Settings",
            helpTitle: "User Guide",
            helpCatsTitle: "Scan Categories:",
            helpCatsText: "Dead Links (404/410/5xx/NXDOMAIN), Bot Protection (403/429), Blocked / DNS Active (TR BTK or active DNS), Soft-404 / Parked Domain, Timeout and Network / DNS.",
            helpDohTitle: "DNS (DoH) Separation:",
            helpDohText: "On connection failure, Google/Cloudflare DoH queries the domain. Missing records mark dead links; active records mark possible blocking.",
            helpLoginTitle: "Login (/login) Redirect Protection:",
            helpLoginText: "Pages requiring sign-in may redirect to /login. \"Select All\" skips these; verify before updating.",
            helpSoftTitle: "Soft-404 and Parked Domains:",
            helpSoftText: "Pages returning HTTP 200 with 404/Not Found titles or for-sale/parked signatures are flagged separately.",
            helpSafeTitle: "Quarantine and Undo:",
            helpSafeText: "Use Move to Quarantine instead of permanent deletion, and restore the last delete/move/update action with Undo.",
            helpVpnTitle: "Quick Re-scan After VPN:",
            helpVpnText: "After toggling VPN or DNS, use \"Re-scan Blocked / Timeout\" to quickly re-check only suspect entries.",
            settingsSaved: "Settings saved.",
            appsTitle: "My Apps",
            appsSubtitle: "All GitHub applications by Erol Dizdar (edizdar)",
            btnRefresh: "Refresh",
            platAll: "All",
            platExtension: "Browser Extension",
            platWindows: "Windows",
            platAndroid: "Android",
            platLinux: "Linux",
            platWeb: "Web",
            appsSearchPlaceholder: "Search app name or description...",
            appsCountSummary: "Showing {shown} / {total} apps",
            appsLoading: "Loading GitHub apps...",
            appsLoadedFresh: "Updated: {time}",
            appsLoadedCache: "From cache: {time}",
            appsOfflineCache: "Offline / rate limited — showing cached list ({time})",
            appsOfflineNoCache: "GitHub API unavailable or rate limited. Please try again later.",
            appsRateLimit: "GitHub API rate limited, try again later.",
            appsEmpty: "No matching applications found.",
            appsInstalled: "Installed",
            appsCheckDownload: "Download / Release",
            appsCheckingRelease: "Checking release...",
            appsNoAsset: "No downloadable asset",
            appsCurrentDesc: "Dead link, redirect, duplicate bookmark and empty folder cleaner.",
            appsNoDesc: "No description provided.",
            aboutDesc: "Chromium extension that safely scans and cleans dead links, bot-protected and blocked sites, redirects, duplicate bookmarks and empty folders.",
            aboutDeveloper: "Developer",
            aboutWebsite: "Website",
            aboutVersion: "Version",
            aboutLicense: "License",
            aboutLicenseText: "MIT License — Copyright (c) 2026 Erol Dizdar. Free to use, copy, and modify.",
            durMinSec: "{m}m {s}s",
            durSec: "{s}s"
        }
    };

    const el = {
        btnLangTr: document.getElementById("btnLangTr"),
        btnLangEn: document.getElementById("btnLangEn"),
        btnExportHtml: document.getElementById("btnExportHtml"),
        btnExportJson: document.getElementById("btnExportJson"),
        btnThemeToggle: document.getElementById("btnThemeToggle"),
        btnHelp: document.getElementById("btnHelp"),
        helpModal: document.getElementById("helpModal"),
        btnHelpClose: document.getElementById("btnHelpClose"),
        statCardTotal: document.getElementById("statCardTotal"),
        statCardDead: document.getElementById("statCardDead"),
        statCardBlocked: document.getElementById("statCardBlocked"),
        statCardRestricted: document.getElementById("statCardRestricted"),
        statCardRedirects: document.getElementById("statCardRedirects"),
        statCardDuplicates: document.getElementById("statCardDuplicates"),
        statCardEmpty: document.getElementById("statCardEmpty"),
        statTotal: document.getElementById("statTotal"),
        statDead: document.getElementById("statDead"),
        statBlocked: document.getElementById("statBlocked"),
        statRestricted: document.getElementById("statRestricted"),
        statRedirects: document.getElementById("statRedirects"),
        statDuplicates: document.getElementById("statDuplicates"),
        statEmpty: document.getElementById("statEmpty"),
        selectFolder: document.getElementById("selectFolder"),
        selectConcurrency: document.getElementById("selectConcurrency"),
        selectTimeout: document.getElementById("selectTimeout"),
        chkRetryOnce: document.getElementById("chkRetryOnce"),
        chkDohCheck: document.getElementById("chkDohCheck"),
        chkDeepHtmlCheck: document.getElementById("chkDeepHtmlCheck"),
        btnScanStart: document.getElementById("btnScanStart"),
        btnScanPause: document.getElementById("btnScanPause"),
        btnScanStop: document.getElementById("btnScanStop"),
        btnRescanSuspect: document.getElementById("btnRescanSuspect"),
        btnQuickAnalyze: document.getElementById("btnQuickAnalyze"),
        progressBar: document.getElementById("progressBar"),
        progressFill: document.getElementById("progressFill"),
        statusMessage: document.getElementById("statusMessage"),
        undoBanner: document.getElementById("undoBanner"),
        undoText: document.getElementById("undoText"),
        btnUndo: document.getElementById("btnUndo"),
        btnUndoClose: document.getElementById("btnUndoClose"),
        tabBtnErrors: document.getElementById("tabBtnErrors"),
        tabBtnRestricted: document.getElementById("tabBtnRestricted"),
        tabBtnRedirects: document.getElementById("tabBtnRedirects"),
        tabBtnDuplicates: document.getElementById("tabBtnDuplicates"),
        tabBtnEmptyFolders: document.getElementById("tabBtnEmptyFolders"),
        tabBtnSettings: document.getElementById("tabBtnSettings"),
        tabBtnApps: document.getElementById("tabBtnApps"),
        tabBtnAbout: document.getElementById("tabBtnAbout"),
        tabCountErrors: document.getElementById("tabCountErrors"),
        tabCountRestricted: document.getElementById("tabCountRestricted"),
        tabCountRedirects: document.getElementById("tabCountRedirects"),
        tabCountDuplicates: document.getElementById("tabCountDuplicates"),
        tabCountEmptyFolders: document.getElementById("tabCountEmptyFolders"),
        listSection: document.getElementById("listSection"),
        settingsSection: document.getElementById("settingsSection"),
        appsSection: document.getElementById("appsSection"),
        aboutSection: document.getElementById("aboutSection"),
        appsStatus: document.getElementById("appsStatus"),
        appsPlatformFilters: document.getElementById("appsPlatformFilters"),
        appPlatAll: document.getElementById("appPlatAll"),
        appPlatExtension: document.getElementById("appPlatExtension"),
        appPlatWindows: document.getElementById("appPlatWindows"),
        appPlatAndroid: document.getElementById("appPlatAndroid"),
        appPlatLinux: document.getElementById("appPlatLinux"),
        appPlatWeb: document.getElementById("appPlatWeb"),
        appsSearchInput: document.getElementById("appsSearchInput"),
        appsCountSummary: document.getElementById("appsCountSummary"),
        appsGrid: document.getElementById("appsGrid"),
        appsEmpty: document.getElementById("appsEmpty"),
        btnRefreshApps: document.getElementById("btnRefreshApps"),
        errorSubFilters: document.getElementById("errorSubFilters"),
        pillAll: document.getElementById("pillAll"),
        pillDead: document.getElementById("pillDead"),
        pillBlocked: document.getElementById("pillBlocked"),
        pillSoft: document.getElementById("pillSoft"),
        pillTimeout: document.getElementById("pillTimeout"),
        pillNetwork: document.getElementById("pillNetwork"),
        searchInput: document.getElementById("searchInput"),
        btnToggleAll: document.getElementById("btnToggleAll"),
        btnSelectDupCopies: document.getElementById("btnSelectDupCopies"),
        btnOpenSelectedTabs: document.getElementById("btnOpenSelectedTabs"),
        btnExportSelected: document.getElementById("btnExportSelected"),
        btnExportCsv: document.getElementById("btnExportCsv"),
        btnQuarantine: document.getElementById("btnQuarantine"),
        btnUpdateRedirects: document.getElementById("btnUpdateRedirects"),
        btnDeleteSelected: document.getElementById("btnDeleteSelected"),
        selectionSummary: document.getElementById("selectionSummary"),
        resultList: document.getElementById("resultList"),
        emptyState: document.getElementById("emptyState"),
        whitelistTextarea: document.getElementById("whitelistTextarea"),
        chkDupTrailingSlash: document.getElementById("chkDupTrailingSlash"),
        chkDupIgnoreHash: document.getElementById("chkDupIgnoreHash"),
        chkDupIgnoreScheme: document.getElementById("chkDupIgnoreScheme"),
        chkDupStripTracking: document.getElementById("chkDupStripTracking"),
        btnSaveSettings: document.getElementById("btnSaveSettings"),
        settingsFeedback: document.getElementById("settingsFeedback")
    };

    const state = {
        settings: structuredClone(DEFAULT_SETTINGS),
        tree: [],
        allBookmarks: [],
        folderMap: new Map(),
        folderOptions: [],
        errors: [],
        restricted: [],
        redirects: [],
        duplicates: [],
        emptyFolders: [],
        activeTab: "errors",
        errorFilter: "all",
        searchQuery: "",
        selectedIds: new Set(),
        scanning: false,
        paused: false,
        stopped: false,
        activeControllers: new Set(),
        pauseWaiters: [],
        dnsCache: new Map(),
        homepageCache: new Map(),
        lastUndo: null,
        appsLoaded: false,
        appsList: [],
        appsPlatform: "all",
        appsSearch: "",
        appsStatusMeta: null,
        statusKey: "statusReady",
        statusParams: {},
        settingsFeedbackTimer: null,
        scanStats: {
            total: 0,
            done: 0,
            skipped: 0,
            startedAt: 0
        }
    };

    function t(key, params = {}) {
        const dict = I18N[state.settings.lang] || I18N.tr;
        let text = dict[key] ?? I18N.tr[key] ?? key;
        for (const [k, v] of Object.entries(params)) {
            text = text.replaceAll(`{${k}}`, String(v));
        }
        return text;
    }

    function setStatusKey(key, params = {}) {
        state.statusKey = key;
        state.statusParams = params;
        el.statusMessage.textContent = t(key, params);
    }

    function getStatusText(item) {
        return t(item.statusKey || "stNetwork", item.statusParams || {});
    }

    function storageGet(keys) {
        return new Promise((resolve) => chrome.storage.local.get(keys, resolve));
    }

    function storageSet(obj) {
        return new Promise((resolve) => chrome.storage.local.set(obj, resolve));
    }

    function bmGetTree() {
        return new Promise((resolve) => chrome.bookmarks.getTree(resolve));
    }

    function bmGet(id) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.get(id, (res) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(res[0]);
                }
            });
        });
    }

    function bmCreate(details) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.create(details, (node) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(node);
                }
            });
        });
    }

    function bmMove(id, dest) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.move(id, dest, (node) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(node);
                }
            });
        });
    }

    function bmUpdate(id, changes) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.update(id, changes, (node) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(node);
                }
            });
        });
    }

    function bmRemove(id) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.remove(id, () => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve();
                }
            });
        });
    }

    function bmGetSubTree(id) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.getSubTree(id, (nodes) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(nodes || []);
                }
            });
        });
    }

    function bmRemoveTree(id) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.removeTree(id, () => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve();
                }
            });
        });
    }

    function bmGetChildren(id) {
        return new Promise((resolve, reject) => {
            chrome.bookmarks.getChildren(id, (nodes) => {
                if (chrome.runtime.lastError) {
                    reject(new Error(chrome.runtime.lastError.message));
                } else {
                    resolve(nodes || []);
                }
            });
        });
    }

    async function loadSettings() {
        const saved = await storageGet(Object.keys(DEFAULT_SETTINGS));
        state.settings = {
            lang: saved.lang === "en" ? "en" : "tr",
            theme: saved.theme === "dark" ? "dark" : "light",
            whitelist: Array.isArray(saved.whitelist) ? saved.whitelist : [...DEFAULT_WHITELIST],
            concurrency: [4, 8, 12, 16].includes(Number(saved.concurrency)) ? Number(saved.concurrency) : 8,
            timeoutSec: [5, 10, 15, 20].includes(Number(saved.timeoutSec)) ? Number(saved.timeoutSec) : 10,
            retryOnce: typeof saved.retryOnce === "boolean" ? saved.retryOnce : true,
            dohCheck: typeof saved.dohCheck === "boolean" ? saved.dohCheck : true,
            deepHtmlCheck: typeof saved.deepHtmlCheck === "boolean" ? saved.deepHtmlCheck : true,
            dupOptions: {
                ignoreTrailingSlash: saved.dupOptions?.ignoreTrailingSlash ?? true,
                ignoreHash: saved.dupOptions?.ignoreHash ?? true,
                ignoreScheme: saved.dupOptions?.ignoreScheme ?? false,
                stripTracking: saved.dupOptions?.stripTracking ?? true
            }
        };

        applyTheme(state.settings.theme);
        applyLanguage(state.settings.lang);
        el.selectConcurrency.value = String(state.settings.concurrency);
        el.selectTimeout.value = String(state.settings.timeoutSec);
        el.chkRetryOnce.checked = state.settings.retryOnce;
        el.chkDohCheck.checked = state.settings.dohCheck;
        el.chkDeepHtmlCheck.checked = state.settings.deepHtmlCheck;
        el.whitelistTextarea.value = state.settings.whitelist.join("\n");
        el.chkDupTrailingSlash.checked = state.settings.dupOptions.ignoreTrailingSlash;
        el.chkDupIgnoreHash.checked = state.settings.dupOptions.ignoreHash;
        el.chkDupIgnoreScheme.checked = state.settings.dupOptions.ignoreScheme;
        el.chkDupStripTracking.checked = state.settings.dupOptions.stripTracking;
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        el.btnThemeToggle.textContent = theme === "dark" ? t("themeLight") : t("themeDark");
    }

    async function toggleTheme() {
        const next = state.settings.theme === "dark" ? "light" : "dark";
        state.settings.theme = next;
        applyTheme(next);
        await storageSet({ theme: next });
    }

    function applyLanguage(lang) {
        state.settings.lang = lang === "en" ? "en" : "tr";
        document.documentElement.lang = state.settings.lang;
        document.title = t("pageTitle");

        el.btnLangTr.classList.toggle("active", state.settings.lang === "tr");
        el.btnLangEn.classList.toggle("active", state.settings.lang === "en");

        document.querySelectorAll("[data-i18n]").forEach((node) => {
            node.textContent = t(node.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-title]").forEach((node) => {
            node.title = t(node.dataset.i18nTitle);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
            node.placeholder = t(node.dataset.i18nPlaceholder);
        });

        el.btnThemeToggle.textContent = state.settings.theme === "dark" ? t("themeLight") : t("themeDark");
        el.btnScanPause.textContent = state.paused ? t("btnResume") : t("btnPause");
        el.btnDeleteSelected.textContent = state.activeTab === "emptyFolders" ? t("btnDeleteEmptyFolders") : t("btnDeleteSelected");

        if (state.statusKey) {
            el.statusMessage.textContent = t(state.statusKey, state.statusParams);
        }

        if (state.appsStatusMeta) {
            el.appsStatus.textContent = t(state.appsStatusMeta.key, state.appsStatusMeta.params);
        }

        if (state.lastUndo && state.lastUndo.messageKey) {
            el.undoText.textContent = t(state.lastUndo.messageKey, state.lastUndo.messageParams);
        }

        populateFolderSelect();
        updateCounts();
        renderActiveView();
        if (state.activeTab === "apps") {
            renderApps();
        }
    }

    async function setLanguage(lang) {
        if (state.settings.lang === lang) return;
        applyLanguage(lang);
        await storageSet({ lang: state.settings.lang });
    }

    function parseWhitelist(text) {
        return text
            .split(/\r?\n/)
            .map((line) => line.trim().toLowerCase())
            .filter(Boolean);
    }

    function isRootPath(pathname) {
        const p = String(pathname || "").toLowerCase();
        return p === "" || p === "/" || p === "/index.html" || p === "/index.htm" || p === "/index.php";
    }

    function isSubPageUrl(urlStr) {
        try {
            const u = new URL(urlStr);
            return !isRootPath(u.pathname) || Boolean(u.search);
        } catch {
            return false;
        }
    }

    function getHomepageUrl(urlStr) {
        try {
            const u = new URL(urlStr);
            return `${u.protocol}//${u.host}/`;
        } catch {
            return null;
        }
    }

    function sameHostname(a, b) {
        try {
            return new URL(a).hostname.toLowerCase() === new URL(b).hostname.toLowerCase();
        } catch {
            return false;
        }
    }

    function getRootDomain(hostname) {
        const host = String(hostname || "").trim().toLowerCase().replace(/\.$/, "");
        if (!host || host === "localhost" || isRawIpAddress(host)) return null;
        const parts = host.split(".").filter(Boolean);
        if (parts.length < 2) return null;
        const multiPartTlds = new Set([
            "com.tr", "org.tr", "net.tr", "gov.tr", "edu.tr", "gen.tr",
            "web.tr", "av.tr", "dr.tr", "bel.tr", "pol.tr", "k12.tr", "biz.tr", "info.tr",
            "co.uk", "org.uk", "ac.uk", "gov.uk", "me.uk", "net.uk",
            "co.jp", "ne.jp", "or.jp", "ac.jp", "go.jp",
            "com.au", "net.au", "org.au", "edu.au", "gov.au",
            "com.br", "net.br", "org.br", "com.mx", "co.in", "com.cn"
        ]);
        const lastTwo = parts.slice(-2).join(".");
        if (multiPartTlds.has(lastTwo) && parts.length >= 3) {
            return parts.slice(-3).join(".");
        }
        return lastTwo;
    }

    function getRootHomepageUrl(urlStr) {
        try {
            const u = new URL(urlStr);
            const host = u.hostname.toLowerCase();
            const root = getRootDomain(host);
            if (!root || host === root) return null;
            return `${u.protocol}//${root}/`;
        } catch {
            return null;
        }
    }

    async function fetchHomepageAliveSingle(homepageUrl, timeoutMs) {
        if (!homepageUrl || isBrowserProtectedUrl(homepageUrl)) return false;
        if (state.homepageCache.has(homepageUrl)) return state.homepageCache.get(homepageUrl);

        const controller = new AbortController();
        state.activeControllers.add(controller);
        const timer = setTimeout(() => controller.abort(), Math.min(timeoutMs, 6000));
        let alive = false;

        try {
            const resp = await fetch(homepageUrl, {
                method: "GET",
                redirect: "follow",
                cache: "no-store",
                headers: { Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
                signal: controller.signal
            });
            const inspected = await inspectHtmlResponse(resp, false);
            alive = Boolean(resp.ok && inspected.kind === "none");
        } catch {
            alive = false;
        } finally {
            clearTimeout(timer);
            state.activeControllers.delete(controller);
        }

        state.homepageCache.set(homepageUrl, alive);
        return alive;
    }

    async function checkHomepageAlive(urlStr, timeoutMs, skipSubdomainRoot = false) {
        const candidates = [];
        if (!skipSubdomainRoot && isSubPageUrl(urlStr)) {
            const subRoot = getHomepageUrl(urlStr);
            if (subRoot) candidates.push(subRoot);
        }
        const rootHome = getRootHomepageUrl(urlStr);
        if (rootHome && !candidates.includes(rootHome)) {
            candidates.push(rootHome);
        }

        for (const candidate of candidates) {
            if (state.stopped) break;
            const alive = await fetchHomepageAliveSingle(candidate, timeoutMs);
            if (alive) {
                return { alive: true, homepageUrl: candidate };
            }
        }
        return { alive: false, homepageUrl: null };
    }

    function isBrowserProtectedUrl(urlStr) {
        try {
            const u = new URL(urlStr);
            const host = u.hostname.toLowerCase();
            const path = u.pathname.toLowerCase();
            if (host === "chromewebstore.google.com" || host === "addons.opera.com") return true;
            if (host === "chrome.google.com" && path.startsWith("/webstore")) return true;
            if (host === "microsoftedge.microsoft.com" && path.startsWith("/addons")) return true;
            return false;
        } catch {
            return false;
        }
    }

    function isWhitelisted(urlStr) {
        let host = "";
        let full = urlStr.toLowerCase();
        try {
            const u = new URL(urlStr);
            host = u.hostname.toLowerCase();
        } catch {
            return false;
        }
        return state.settings.whitelist.some((pattern) => {
            const p = pattern.toLowerCase();
            if (!p) return false;
            if (p.includes("/")) return full.includes(p);
            if (p.endsWith(".")) return host.startsWith(p);
            return host === p || host.endsWith("." + p);
        });
    }

    function normalizeUrl(rawUrl, options = state.settings.dupOptions) {
        try {
            const u = new URL(rawUrl);
            const scheme = options.ignoreScheme ? "" : u.protocol.toLowerCase();
            const host = u.hostname.toLowerCase();
            const port = u.port ? `:${u.port}` : "";
            let pathname = u.pathname;
            if (options.ignoreTrailingSlash && pathname.length > 1 && pathname.endsWith("/")) {
                pathname = pathname.slice(0, -1);
            }
            if (options.stripTracking && u.search) {
                const keep = [];
                for (const [k, v] of u.searchParams.entries()) {
                    const kl = k.toLowerCase();
                    if (kl.startsWith("utm_") || ["fbclid", "gclid", "mc_cid", "mc_eid", "ref", "igshid"].includes(kl)) {
                        continue;
                    }
                    keep.push([k, v]);
                }
                const params = new URLSearchParams(keep);
                const qs = params.toString();
                u.search = qs ? `?${qs}` : "";
            }
            const search = u.search;
            let hash = u.hash;
            if (options.ignoreHash) {
                const isSpaRoute = hash.startsWith("#/") || hash.startsWith("#!");
                if (!isSpaRoute) hash = "";
            }
            return `${scheme}//${host}${port}${pathname}${search}${hash}`;
        } catch {
            return rawUrl.trim().toLowerCase();
        }
    }

    function classifyRedirect(oldUrl, newUrl) {
        try {
            const a = new URL(oldUrl);
            const b = new URL(newUrl);
            if (
                a.protocol === "http:" &&
                b.protocol === "https:" &&
                a.hostname.toLowerCase() === b.hostname.toLowerCase() &&
                a.pathname.replace(/\/$/, "") === b.pathname.replace(/\/$/, "") &&
                a.search === b.search
            ) {
                return "https_upgrade";
            }
            const loginPattern = /(\/login|\/signin|\/sign-in|\/auth|\/oauth|\/sso|\/giris|\/oturum|returnurl=|redirect_uri=)/i;
            const oldStr = `${a.pathname}${a.search}`;
            const newStr = `${b.pathname}${b.search}`;
            if (loginPattern.test(newStr) && !loginPattern.test(oldStr)) {
                return "login";
            }
        } catch {
            // URL ayrıştırılamadıysa normal yönlendirme say
        }
        return "normal";
    }

    function urlsMeaningfullyEqual(a, b) {
        return normalizeUrl(a, { ignoreTrailingSlash: true, ignoreHash: true, ignoreScheme: false }) ===
            normalizeUrl(b, { ignoreTrailingSlash: true, ignoreHash: true, ignoreScheme: false });
    }

    async function refreshBookmarkTree() {
        state.tree = await bmGetTree();
        state.allBookmarks = [];
        state.folderMap = new Map();
        state.folderOptions = [];

        function walk(nodes, pathParts, depth, folderAncestors) {
            for (const node of nodes) {
                if (node.children) {
                    const label = node.title && node.title.trim() ? node.title.trim() : (node.id === "0" ? "" : t("unnamedFolder"));
                    const nextParts = label ? [...pathParts, label] : [...pathParts];
                    const pathStr = nextParts.join(" > ");

                    if (node.id !== "0") {
                        state.folderMap.set(node.id, {
                            id: node.id,
                            parentId: node.parentId,
                            title: label,
                            path: pathStr,
                            depth,
                            isRoot: node.parentId === "0"
                        });
                        state.folderOptions.push({
                            id: node.id,
                            label: `${"\u00A0\u00A0".repeat(Math.max(0, depth - 1))}${label}`
                        });
                    }

                    walk(node.children, nextParts, node.id === "0" ? 0 : depth + 1, node.id === "0" ? [] : [...folderAncestors, node.id]);
                } else if (node.url) {
                    state.allBookmarks.push({
                        id: node.id,
                        parentId: node.parentId,
                        index: node.index,
                        title: node.title || node.url,
                        url: node.url,
                        dateAdded: node.dateAdded || 0,
                        folderPath: pathParts.join(" > "),
                        ancestorIds: folderAncestors
                    });
                }
            }
        }

        walk(state.tree, [], 0, []);
        populateFolderSelect();
        analyzeDuplicatesAndEmptyFolders();
        updateCounts();
        renderActiveView();
    }

    function populateFolderSelect() {
        const currentVal = el.selectFolder.value || "all";
        el.selectFolder.textContent = "";

        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = t("allFoldersOpt", { count: state.allBookmarks.filter((b) => isHttpUrl(b.url)).length });
        el.selectFolder.appendChild(allOpt);

        for (const opt of state.folderOptions) {
            const option = document.createElement("option");
            option.value = opt.id;
            option.textContent = opt.label;
            el.selectFolder.appendChild(option);
        }

        if ([...el.selectFolder.options].some((o) => o.value === currentVal)) {
            el.selectFolder.value = currentVal;
        }
    }

    function isHttpUrl(url) {
        return typeof url === "string" && (url.startsWith("http://") || url.startsWith("https://"));
    }

    function getScopedBookmarks() {
        const folderId = el.selectFolder.value;
        if (!folderId || folderId === "all") {
            return state.allBookmarks;
        }
        return state.allBookmarks.filter((bm) => bm.parentId === folderId || bm.ancestorIds.includes(folderId));
    }

    function analyzeDuplicatesAndEmptyFolders() {
        const scoped = getScopedBookmarks();
        const groups = new Map();

        for (const bm of scoped) {
            if (!isHttpUrl(bm.url)) continue;
            const key = normalizeUrl(bm.url, state.settings.dupOptions);
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(bm);
        }

        const dupItems = [];
        for (const [normKey, items] of groups.entries()) {
            if (items.length > 1) {
                items.sort((a, b) => a.dateAdded - b.dateAdded);
                items.forEach((bm, idx) => {
                    dupItems.push({
                        ...bm,
                        dupGroupKey: normKey,
                        dupGroupSize: items.length,
                        isOriginal: idx === 0
                    });
                });
            }
        }
        state.duplicates = dupItems;

        const emptyList = [];
        const scopeFolderId = el.selectFolder.value;

        function checkEmpty(node, pathParts, depth, insideScope) {
            if (!node.children) return false;
            const label = node.title && node.title.trim() ? node.title.trim() : (node.id === "0" ? "" : t("unnamedFolder"));
            const nextParts = label ? [...pathParts, label] : [...pathParts];
            const nowInScope = insideScope || scopeFolderId === "all" || node.id === scopeFolderId;

            let hasBookmarkDescendant = false;
            for (const child of node.children) {
                if (child.url) {
                    hasBookmarkDescendant = true;
                } else if (child.children) {
                    const childHasBookmark = checkEmpty(child, nextParts, node.id === "0" ? 0 : depth + 1, nowInScope);
                    if (childHasBookmark) hasBookmarkDescendant = true;
                }
            }

            const isProtectedRoot = node.id === "0" || node.parentId === "0";
            if (!isProtectedRoot && !hasBookmarkDescendant && nowInScope) {
                emptyList.push({
                    id: node.id,
                    parentId: node.parentId,
                    title: label,
                    folderPath: nextParts.join(" > "),
                    depth,
                    childFolderCount: node.children.length
                });
            }

            return hasBookmarkDescendant;
        }

        for (const root of state.tree) {
            checkEmpty(root, [], 0, scopeFolderId === "all");
        }

        state.emptyFolders = emptyList.sort((a, b) => b.depth - a.depth);
    }

    function updateCounts() {
        const scopedHttp = getScopedBookmarks().filter((b) => isHttpUrl(b.url)).length;
        const deadCount = state.errors.filter((e) => e.category === "dead").length;
        const blockedCount = state.errors.filter((e) => e.category === "blocked").length;
        const restrictedCount = state.restricted.length;

        el.statTotal.textContent = String(scopedHttp);
        el.statDead.textContent = String(deadCount);
        el.statBlocked.textContent = String(blockedCount);
        el.statRestricted.textContent = String(restrictedCount);
        el.statRedirects.textContent = String(state.redirects.length);
        el.statDuplicates.textContent = String(state.duplicates.length);
        el.statEmpty.textContent = String(state.emptyFolders.length);

        el.tabCountErrors.textContent = String(state.errors.length);
        el.tabCountRestricted.textContent = String(state.restricted.length);
        el.tabCountRedirects.textContent = String(state.redirects.length);
        el.tabCountDuplicates.textContent = String(state.duplicates.length);
        el.tabCountEmptyFolders.textContent = String(state.emptyFolders.length);

        const hasSuspects = state.restricted.length > 0 || state.errors.some((e) => ["timeout", "network", "blocked"].includes(e.category));
        el.btnRescanSuspect.hidden = state.scanning || !hasSuspects;
    }

    function setProgress(done, total) {
        const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
        el.progressFill.style.width = `${pct}%`;
        el.progressBar.setAttribute("aria-valuenow", String(pct));
    }

    function formatDuration(ms) {
        const totalSec = Math.max(0, Math.round(ms / 1000));
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return m > 0 ? t("durMinSec", { m, s }) : t("durSec", { s });
    }

    function waitIfPaused() {
        if (!state.paused || state.stopped) return Promise.resolve();
        return new Promise((resolve) => {
            state.pauseWaiters.push(resolve);
        });
    }

    function resumePauseWaiters() {
        while (state.pauseWaiters.length > 0) {
            const fn = state.pauseWaiters.shift();
            fn();
        }
    }

    function isRawIpAddress(host) {
        if (!host) return false;
        const cleaned = host.replace(/^\[|\]$/g, "");
        if (/^(\d{1,3}\.){3}\d{1,3}$/.test(cleaned)) return true;
        return cleaned.includes(":");
    }

    async function queryDohProvider(url) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        try {
            const resp = await fetch(url, {
                method: "GET",
                headers: { Accept: "application/dns-json" },
                signal: controller.signal
            });
            if (!resp.ok) return null;
            return await resp.json();
        } catch {
            return null;
        } finally {
            clearTimeout(timer);
        }
    }

    async function fetchDohJson(hostname, recordType) {
        const qName = encodeURIComponent(hostname);
        const googleUrl = `https://dns.google/resolve?name=${qName}&type=${recordType}`;
        const googleRes = await queryDohProvider(googleUrl);
        if (googleRes && typeof googleRes.Status === "number") return googleRes;

        const cfUrl = `https://cloudflare-dns.com/dns-query?name=${qName}&type=${recordType}`;
        return queryDohProvider(cfUrl);
    }

    async function checkDnsViaDoh(hostname) {
        const host = String(hostname || "").trim().toLowerCase();
        if (!host || isRawIpAddress(host)) return { state: "unknown" };
        if (state.dnsCache.has(host)) return state.dnsCache.get(host);

        let result = { state: "unknown" };
        const dataA = await fetchDohJson(host, "A");
        if (dataA && typeof dataA.Status === "number") {
            if (dataA.Status === 3) {
                result = { state: "nxdomain" };
            } else if (dataA.Status === 0) {
                if (Array.isArray(dataA.Answer) && dataA.Answer.length > 0) {
                    result = { state: "active" };
                } else {
                    const dataAAAA = await fetchDohJson(host, "AAAA");
                    if (dataAAAA && dataAAAA.Status === 0 && Array.isArray(dataAAAA.Answer) && dataAAAA.Answer.length > 0) {
                        result = { state: "active" };
                    } else if (dataAAAA && dataAAAA.Status === 3) {
                        result = { state: "nxdomain" };
                    } else {
                        result = { state: "no_record" };
                    }
                }
            }
        }

        state.dnsCache.set(host, result);
        return result;
    }

    function isLikely404Heading(rawText) {
        const text = String(rawText || "").replace(/\s+/g, " ").trim();
        if (!text || text.length >= 80) return false;
        const lower = text.toLocaleLowerCase("tr-TR");
        if (/(how to|fix|solve|guide|tutorial|nasıl|nasil|çözüm|cozum|nedir)/.test(lower)) {
            return false;
        }
        return /(\b404\b|\berror 404\b|\bpage not found\b|sayfa bulunamad[ıi]|ürün bulunamad[ıi]|urun bulunamadi)/.test(lower);
    }

    function extractVisibleBodyText(htmlSnippet) {
        let s = String(htmlSnippet || "");
        s = s.replace(/<!--[\s\S]*?-->/g, " ");
        s = s.replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ");
        s = s.replace(/<(script|style|noscript|template|svg)\b[\s\S]*$/gi, " ");
        const bodyMatch = s.match(/<body\b[^>]*>([\s\S]*)$/i);
        if (bodyMatch) {
            s = bodyMatch[1];
        }
        return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }

    async function inspectHtmlResponse(response, deepHtmlCheck = false) {
        const finalUrl = String(response.url || "").toLowerCase();
        const blockedHosts = ["internet.btk.gov.tr", "tib.gov.tr", "bilgi.btk.gov.tr"];
        if (blockedHosts.some((h) => finalUrl.includes(h))) {
            if (response.body && typeof response.body.cancel === "function") {
                response.body.cancel().catch(() => {});
            }
            return { kind: "tr_blocked" };
        }

        const contentType = String(response.headers.get("content-type") || "").toLowerCase();
        const shouldInspectHtml = (response.ok || response.status === 403 || response.status === 451) && contentType.includes("text/html");
        if (shouldInspectHtml && response.body && typeof response.body.getReader === "function") {
            const maxBytes = deepHtmlCheck ? 65536 : 8192;
            const reader = response.body.getReader();
            const decoder = new TextDecoder("utf-8");
            let totalBytes = 0;
            let snippet = "";
            try {
                while (totalBytes < maxBytes) {
                    const { value, done } = await reader.read();
                    if (done || !value) break;
                    const remaining = maxBytes - totalBytes;
                    const chunk = value.length > remaining ? value.subarray(0, remaining) : value;
                    snippet += decoder.decode(chunk, { stream: true });
                    totalBytes += chunk.length;
                }
                snippet += decoder.decode();
            } catch {
                // Akış okuma hatasında HTML incelemeyi atla
            } finally {
                reader.cancel().catch(() => {});
            }

            const cleanHtml = snippet
                .replace(/<!--[\s\S]*?-->/g, " ")
                .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
                .replace(/<(script|style|noscript|template|svg)\b[\s\S]*$/gi, " ");
            const visibleText = extractVisibleBodyText(snippet).toLocaleLowerCase("tr-TR");
            const blockText = visibleText || snippet.toLocaleLowerCase("tr-TR");

            const has5651 = blockText.includes("5651 sayılı kanun") || blockText.includes("5651 sayili kanun");
            const hasBtk = blockText.includes("bilgi teknolojileri ve iletişim kurumu") && (
                blockText.includes("erişime engellenmiştir") ||
                blockText.includes("koruma tedbiri") ||
                blockText.includes("engellenmiştir")
            );
            const hasCourt = blockText.includes("sulh ceza") && blockText.includes("erişime engellenmiştir");
            if (has5651 || hasBtk || hasCourt) {
                return { kind: "tr_blocked" };
            }

            if (response.ok && deepHtmlCheck) {
                const parkedSignatures = [
                    "this domain is for sale",
                    "domain is parked",
                    "buy this domain",
                    "domain may be for sale",
                    "sedoparking",
                    "afternic",
                    "dan.com/buy-domain",
                    "alan adı satılıktır",
                    "alan adi satiliktir"
                ];
                if (visibleText && parkedSignatures.some((sig) => visibleText.includes(sig))) {
                    return { kind: "parked" };
                }

                const titleMatch = cleanHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
                if (titleMatch && isLikely404Heading(titleMatch[1])) {
                    return { kind: "soft404" };
                }

                const h1Matches = [...cleanHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
                for (const hm of h1Matches) {
                    const h1Text = hm[1].replace(/<[^>]+>/g, " ");
                    if (isLikely404Heading(h1Text)) {
                        return { kind: "soft404" };
                    }
                }

                if (isSubPageUrl(response.url || "") && visibleText.length > 0 && visibleText.length < 4000) {
                    const soft404Phrases = [
                        "aradığınız sayfa bulunamadı",
                        "aradiginiz sayfa bulunamadi",
                        "böyle bir sayfa yok",
                        "boyle bir sayfa yok",
                        "içerik kaldırıldı",
                        "icerik kaldirildi",
                        "sayfa kaldırıldı",
                        "sayfa kaldirildi",
                        "ürün bulunamadı",
                        "urun bulunamadi",
                        "ürün mevcut değil",
                        "urun mevcut degil",
                        "page could not be found",
                        "this page doesn't exist",
                        "content has been removed",
                        "no longer available",
                        "item not found"
                    ];
                    if (soft404Phrases.some((phrase) => visibleText.includes(phrase))) {
                        return { kind: "soft404" };
                    }
                }
            }
            return { kind: "none" };
        }

        if (response.body && typeof response.body.cancel === "function") {
            response.body.cancel().catch(() => {});
        }
        return { kind: "none" };
    }

    async function fetchCheckOnce(url, timeoutMs, deepHtmlCheck = false) {
        if (isBrowserProtectedUrl(url)) {
            return { type: "ok", status: 0 };
        }
        const controller = new AbortController();
        state.activeControllers.add(controller);
        const timer = setTimeout(() => controller.abort(), timeoutMs);

        try {
            const response = await fetch(url, {
                method: "GET",
                redirect: "follow",
                cache: "no-store",
                headers: {
                    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
                },
                signal: controller.signal
            });

            const inspected = await inspectHtmlResponse(response, deepHtmlCheck);
            if (inspected.kind === "tr_blocked") {
                return {
                    type: "error",
                    category: "restricted",
                    status: response.status,
                    statusKey: "stTrBlocked",
                    statusParams: {}
                };
            }
            if (inspected.kind === "parked") {
                return {
                    type: "error",
                    category: "soft",
                    status: response.status,
                    statusKey: "stParked",
                    statusParams: {}
                };
            }
            if (inspected.kind === "soft404") {
                return {
                    type: "error",
                    category: "soft",
                    status: response.status,
                    statusKey: "stSoft404",
                    statusParams: {}
                };
            }

            if (response.ok) {
                if (response.redirected && response.url && !urlsMeaningfullyEqual(url, response.url)) {
                    try {
                        const finalU = new URL(response.url);
                        if (isSubPageUrl(url) && sameHostname(url, response.url) && isRootPath(finalU.pathname) && !finalU.search) {
                            return {
                                type: "error",
                                category: "dead",
                                status: response.status,
                                statusKey: "stRemovedRootRedirect",
                                statusParams: {},
                                homepageAlive: true,
                                homepageUrl: response.url
                            };
                        }
                    } catch {
                        // Normal yönlendirme olarak devam et
                    }
                    const redirectKind = classifyRedirect(url, response.url);
                    const statusKey = redirectKind === "https_upgrade"
                        ? "stHttpsUpgrade"
                        : (redirectKind === "login" ? "stLoginRedirect" : "stRedirect");
                    return {
                        type: "redirect",
                        status: response.status,
                        newUrl: response.url,
                        redirectKind,
                        statusKey,
                        statusParams: { status: response.status }
                    };
                }
                return { type: "ok", status: response.status };
            }

            const status = response.status;
            if ([401, 403, 405, 429].includes(status)) {
                return {
                    type: "error",
                    category: "blocked",
                    status,
                    statusKey: status === 429 ? "st429" : "stBlocked",
                    statusParams: { status }
                };
            }
            if ([404, 410, 451].includes(status) || status >= 500) {
                return {
                    type: "error",
                    category: "dead",
                    status,
                    statusKey: status === 404 ? "st404" : (status === 410 ? "st410" : "stServerErr"),
                    statusParams: { status }
                };
            }
            return {
                type: "error",
                category: "dead",
                status,
                statusKey: "stHttpErr",
                statusParams: { status }
            };
        } catch (err) {
            if (state.stopped) {
                return { type: "aborted" };
            }
            if (err && err.name === "AbortError") {
                return {
                    type: "error",
                    category: "timeout",
                    status: 0,
                    statusKey: "stTimeout",
                    statusParams: {}
                };
            }
            return {
                type: "error",
                category: "network",
                status: 0,
                statusKey: "stNetwork",
                statusParams: {}
            };
        } finally {
            clearTimeout(timer);
            state.activeControllers.delete(controller);
        }
    }

    async function checkUrl(url, timeoutMs, retryOnce, useDoh = false, deepHtmlCheck = false) {
        let res = await fetchCheckOnce(url, timeoutMs, deepHtmlCheck);
        if (
            retryOnce &&
            !state.stopped &&
            res.type === "error" &&
            (res.category === "timeout" || res.category === "network")
        ) {
            res = await fetchCheckOnce(url, timeoutMs, deepHtmlCheck);
        }

        if (
            useDoh &&
            !state.stopped &&
            res.type === "error" &&
            (res.category === "network" || res.category === "timeout")
        ) {
            let hostname = "";
            try {
                hostname = new URL(url).hostname;
            } catch {
                hostname = "";
            }
            if (hostname) {
                const dns = await checkDnsViaDoh(hostname);
                if (dns.state === "nxdomain") {
                    res = {
                        ...res,
                        category: "dead",
                        statusKey: "stNxdomain",
                        statusParams: {}
                    };
                } else if (dns.state === "active") {
                    res = {
                        ...res,
                        category: "restricted",
                        statusKey: res.category === "timeout" ? "stDnsTimeout" : "stDnsBlocked",
                        statusParams: {}
                    };
                }
            }
        }

        const hasRootFallback = Boolean(getRootHomepageUrl(url));
        const shouldCheckHomepage =
            !state.stopped &&
            res.type === "error" &&
            !res.homepageAlive &&
            (
                (res.statusKey === "stSoft404" && (isSubPageUrl(url) || hasRootFallback)) ||
                (res.category === "dead" && res.statusKey !== "stNxdomain" && (isSubPageUrl(url) || hasRootFallback)) ||
                (res.statusKey === "stNxdomain" && hasRootFallback) ||
                (res.category === "network" && hasRootFallback)
            );

        if (shouldCheckHomepage) {
            const skipSubRoot = res.statusKey === "stNxdomain" || res.category === "network";
            const hp = await checkHomepageAlive(url, timeoutMs, skipSubRoot);
            if (hp.alive) {
                return {
                    ...res,
                    category: res.category === "restricted" ? "restricted" : "dead",
                    homepageAlive: true,
                    homepageUrl: hp.homepageUrl
                };
            }
        }
        return res;
    }

    async function startScan() {
        if (state.scanning) return;

        await refreshBookmarkTree();
        const scoped = getScopedBookmarks().filter((b) => isHttpUrl(b.url));
        const targets = [];
        let skipped = 0;

        for (const bm of scoped) {
            if (isWhitelisted(bm.url) || isBrowserProtectedUrl(bm.url)) {
                skipped++;
            } else {
                targets.push(bm);
            }
        }

        state.errors = [];
        state.restricted = [];
        state.redirects = [];
        state.selectedIds.clear();
        state.dnsCache.clear();
        state.homepageCache.clear();
        state.scanning = true;
        state.paused = false;
        state.stopped = false;
        state.scanStats = {
            total: targets.length,
            done: 0,
            skipped,
            startedAt: Date.now()
        };

        el.btnScanStart.disabled = true;
        el.btnQuickAnalyze.disabled = true;
        el.selectFolder.disabled = true;
        el.btnScanPause.hidden = false;
        el.btnScanPause.textContent = t("btnPause");
        el.btnScanStop.hidden = false;

        updateCounts();
        renderActiveView();

        if (targets.length === 0) {
            finishScan("statusNoTargets", { skipped });
            return;
        }

        const concurrency = Number(el.selectConcurrency.value) || 8;
        const timeoutMs = (Number(el.selectTimeout.value) || 10) * 1000;
        const retryOnce = el.chkRetryOnce.checked;
        const useDoh = el.chkDohCheck.checked;
        const deepHtmlCheck = el.chkDeepHtmlCheck.checked;
        let cursor = 0;
        let lastRender = 0;

        async function worker() {
            while (!state.stopped) {
                await waitIfPaused();
                if (state.stopped) break;

                const idx = cursor++;
                if (idx >= targets.length) break;

                const bm = targets[idx];
                const result = await checkUrl(bm.url, timeoutMs, retryOnce, useDoh, deepHtmlCheck);

                if (state.stopped || result.type === "aborted") break;

                if (result.type === "error") {
                    const entry = {
                        ...bm,
                        category: result.category,
                        status: result.status,
                        statusKey: result.statusKey,
                        statusParams: result.statusParams,
                        homepageAlive: Boolean(result.homepageAlive),
                        homepageUrl: result.homepageUrl || null
                    };
                    if (result.category === "restricted") {
                        state.restricted.push(entry);
                    } else {
                        state.errors.push(entry);
                    }
                } else if (result.type === "redirect") {
                    state.redirects.push({
                        ...bm,
                        status: result.status,
                        statusKey: result.statusKey,
                        statusParams: result.statusParams,
                        redirectKind: result.redirectKind || "normal",
                        newUrl: result.newUrl
                    });
                }

                state.scanStats.done++;
                const elapsed = Date.now() - state.scanStats.startedAt;
                const avg = elapsed / Math.max(1, state.scanStats.done);
                const eta = avg * (state.scanStats.total - state.scanStats.done);

                setProgress(state.scanStats.done, state.scanStats.total);
                setStatusKey("statusScanning", {
                    done: state.scanStats.done,
                    total: state.scanStats.total,
                    errors: state.errors.length,
                    redirects: state.redirects.length,
                    skipped,
                    elapsed: formatDuration(elapsed),
                    eta: formatDuration(eta)
                });

                const now = Date.now();
                if (now - lastRender > 250 || state.scanStats.done === state.scanStats.total) {
                    lastRender = now;
                    updateCounts();
                    renderActiveView();
                }
            }
        }

        const pool = [];
        for (let i = 0; i < Math.min(concurrency, targets.length); i++) {
            pool.push(worker());
        }
        await Promise.all(pool);

        const elapsed = Date.now() - state.scanStats.startedAt;
        if (state.stopped) {
            finishScan("statusStopped", {
                done: state.scanStats.done,
                total: state.scanStats.total,
                errors: state.errors.length,
                redirects: state.redirects.length,
                elapsed: formatDuration(elapsed)
            });
        } else {
            finishScan("statusDone", {
                total: state.scanStats.total,
                errors: state.errors.length,
                redirects: state.redirects.length,
                dups: state.duplicates.length,
                empty: state.emptyFolders.length,
                elapsed: formatDuration(elapsed),
                skipped
            });
        }
    }

    async function saveScanSession() {
        const cap = 2500;
        await storageSet({
            [SCAN_SESSION_KEY]: {
                savedAt: Date.now(),
                errors: state.errors.slice(0, cap),
                restricted: state.restricted.slice(0, cap),
                redirects: state.redirects.slice(0, cap),
                scanStats: state.scanStats
            }
        });
    }

    async function restoreScanSession() {
        const stored = await storageGet([SCAN_SESSION_KEY]);
        const session = stored[SCAN_SESSION_KEY];
        if (!session || !Array.isArray(session.errors) || !Array.isArray(session.redirects)) return;
        const liveIds = new Set(state.allBookmarks.map((b) => b.id));
        const rawErrors = session.errors.filter((e) => liveIds.has(e.id) && !isBrowserProtectedUrl(e.url));
        const legacyRestricted = rawErrors.filter((e) => e.category === "restricted");
        state.errors = rawErrors.filter((e) => e.category !== "restricted");
        const savedRestricted = Array.isArray(session.restricted)
            ? session.restricted.filter((r) => liveIds.has(r.id) && !isBrowserProtectedUrl(r.url))
            : [];
        const seenRestricted = new Set(savedRestricted.map((r) => r.id));
        state.restricted = [...savedRestricted, ...legacyRestricted.filter((r) => !seenRestricted.has(r.id))];
        state.redirects = session.redirects.filter((r) => liveIds.has(r.id));
        if (session.scanStats) state.scanStats = session.scanStats;
        if (state.errors.length > 0 || state.restricted.length > 0 || state.redirects.length > 0) {
            updateCounts();
            renderActiveView();
            setStatusKey("statusRestoredSession", {
                time: formatTimeShort(session.savedAt || Date.now()),
                errors: state.errors.length + state.restricted.length,
                redirects: state.redirects.length
            });
        }
    }

    async function rescanSuspectItems() {
        if (state.scanning) return;
        const suspects = [
            ...state.restricted,
            ...state.errors.filter((e) => ["timeout", "network", "blocked"].includes(e.category))
        ];
        if (suspects.length === 0) {
            setStatusKey("statusNoSuspects");
            return;
        }

        state.scanning = true;
        state.paused = false;
        state.stopped = false;
        state.dnsCache.clear();
        state.homepageCache.clear();
        state.scanStats = {
            total: suspects.length,
            done: 0,
            skipped: 0,
            startedAt: Date.now()
        };

        el.btnScanStart.disabled = true;
        el.btnQuickAnalyze.disabled = true;
        el.btnRescanSuspect.hidden = true;
        el.selectFolder.disabled = true;
        el.btnScanPause.hidden = false;
        el.btnScanPause.textContent = t("btnPause");
        el.btnScanStop.hidden = false;

        const concurrency = Number(el.selectConcurrency.value) || 8;
        const timeoutMs = (Number(el.selectTimeout.value) || 10) * 1000;
        const retryOnce = el.chkRetryOnce.checked;
        const useDoh = el.chkDohCheck.checked;
        const deepHtmlCheck = el.chkDeepHtmlCheck.checked;
        let cursor = 0;
        let fixed = 0;
        let lastRender = 0;

        async function worker() {
            while (!state.stopped) {
                await waitIfPaused();
                if (state.stopped) break;
                const idx = cursor++;
                if (idx >= suspects.length) break;
                const item = suspects[idx];
                const result = await checkUrl(item.url, timeoutMs, retryOnce, useDoh, deepHtmlCheck);
                if (state.stopped || result.type === "aborted") break;

                if (result.type === "ok") {
                    state.errors = state.errors.filter((e) => e.id !== item.id);
                    state.restricted = state.restricted.filter((r) => r.id !== item.id);
                    state.selectedIds.delete(item.id);
                    fixed++;
                } else if (result.type === "redirect") {
                    state.errors = state.errors.filter((e) => e.id !== item.id);
                    state.restricted = state.restricted.filter((r) => r.id !== item.id);
                    state.redirects = state.redirects.filter((r) => r.id !== item.id);
                    state.selectedIds.delete(item.id);
                    state.redirects.push({
                        ...item,
                        status: result.status,
                        statusKey: result.statusKey,
                        statusParams: result.statusParams,
                        redirectKind: result.redirectKind || "normal",
                        newUrl: result.newUrl
                    });
                    fixed++;
                } else if (result.type === "error") {
                    const updatedEntry = {
                        ...item,
                        category: result.category,
                        status: result.status,
                        statusKey: result.statusKey,
                        statusParams: result.statusParams,
                        homepageAlive: Boolean(result.homepageAlive),
                        homepageUrl: result.homepageUrl || null
                    };
                    state.errors = state.errors.filter((e) => e.id !== item.id);
                    state.restricted = state.restricted.filter((r) => r.id !== item.id);
                    if (result.category === "restricted") {
                        state.restricted.push(updatedEntry);
                    } else {
                        state.errors.push(updatedEntry);
                    }
                }

                state.scanStats.done++;
                const elapsed = Date.now() - state.scanStats.startedAt;
                const avg = elapsed / Math.max(1, state.scanStats.done);
                const eta = avg * (state.scanStats.total - state.scanStats.done);
                setProgress(state.scanStats.done, state.scanStats.total);
                setStatusKey("statusScanning", {
                    done: state.scanStats.done,
                    total: state.scanStats.total,
                    errors: state.errors.length + state.restricted.length,
                    redirects: state.redirects.length,
                    skipped: 0,
                    elapsed: formatDuration(elapsed),
                    eta: formatDuration(eta)
                });
                const now = Date.now();
                if (now - lastRender > 250 || state.scanStats.done === state.scanStats.total) {
                    lastRender = now;
                    updateCounts();
                    renderActiveView();
                }
            }
        }

        const pool = [];
        for (let i = 0; i < Math.min(concurrency, suspects.length); i++) {
            pool.push(worker());
        }
        await Promise.all(pool);

        const elapsed = Date.now() - state.scanStats.startedAt;
        finishScan("statusRescanDone", {
            fixed,
            remaining: state.errors.length + state.restricted.length,
            elapsed: formatDuration(elapsed)
        });
    }

    function finishScan(statusKey, statusParams) {
        state.scanning = false;
        state.paused = false;
        state.stopped = false;
        state.activeControllers.clear();
        resumePauseWaiters();

        el.btnScanStart.disabled = false;
        el.btnQuickAnalyze.disabled = false;
        el.selectFolder.disabled = false;
        el.btnScanPause.hidden = true;
        el.btnScanStop.hidden = true;

        updateCounts();
        renderActiveView();
        setProgress(state.scanStats.done, Math.max(1, state.scanStats.total));
        setStatusKey(statusKey, statusParams);
        saveScanSession();
    }

    function togglePause() {
        if (!state.scanning) return;
        state.paused = !state.paused;
        el.btnScanPause.textContent = state.paused ? t("btnResume") : t("btnPause");
        if (state.paused) {
            setStatusKey("statusPaused", {
                done: state.scanStats.done,
                total: state.scanStats.total
            });
        } else {
            resumePauseWaiters();
        }
    }

    function stopScan() {
        if (!state.scanning) return;
        state.stopped = true;
        state.paused = false;
        resumePauseWaiters();
        for (const ctrl of state.activeControllers) {
            ctrl.abort();
        }
        state.activeControllers.clear();
    }

    function switchTab(tab, subFilter) {
        state.activeTab = tab;
        if (subFilter) {
            state.errorFilter = subFilter;
        }
        state.selectedIds.clear();

        document.querySelectorAll(".tab-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.tab === tab);
        });

        const isListTab = ["errors", "restricted", "redirects", "duplicates", "emptyFolders"].includes(tab);
        el.listSection.hidden = !isListTab;
        el.settingsSection.hidden = tab !== "settings";
        el.appsSection.hidden = tab !== "apps";
        el.aboutSection.hidden = tab !== "about";

        if (isListTab) {
            el.errorSubFilters.hidden = tab !== "errors";
            el.btnSelectDupCopies.hidden = tab !== "duplicates";
            el.btnOpenSelectedTabs.hidden = !(tab === "errors" || tab === "restricted");
            el.btnUpdateRedirects.hidden = tab !== "redirects";
            el.btnQuarantine.hidden = tab === "emptyFolders" || tab === "redirects";
            el.btnDeleteSelected.hidden = tab === "redirects";
            el.btnDeleteSelected.textContent = tab === "emptyFolders" ? t("btnDeleteEmptyFolders") : t("btnDeleteSelected");

            document.querySelectorAll("#errorSubFilters .pill-btn").forEach((p) => {
                p.classList.toggle("active", p.dataset.filter === state.errorFilter);
            });

            renderActiveView();
        } else if (tab === "apps") {
            loadMyApps(false);
        }
    }

    function getFilteredItems() {
        const q = state.searchQuery.trim().toLowerCase();
        const matches = (fields) => !q || fields.some((f) => String(f || "").toLowerCase().includes(q));

        if (state.activeTab === "errors") {
            return state.errors.filter((item) => {
                const catOk = state.errorFilter === "all" || item.category === state.errorFilter;
                const hpLabel = item.homepageAlive ? t("badgeHomepageAlive") : "";
                return catOk && matches([item.title, item.url, item.folderPath, getStatusText(item), hpLabel]);
            });
        }
        if (state.activeTab === "restricted") {
            return state.restricted.filter((item) =>
                matches([item.title, item.url, item.folderPath, getStatusText(item)])
            );
        }
        if (state.activeTab === "redirects") {
            return state.redirects.filter((item) =>
                matches([item.title, item.url, item.newUrl, item.folderPath, getStatusText(item)])
            );
        }
        if (state.activeTab === "duplicates") {
            return state.duplicates.filter((item) =>
                matches([item.title, item.url, item.folderPath, item.dupGroupKey])
            );
        }
        if (state.activeTab === "emptyFolders") {
            return state.emptyFolders.filter((item) =>
                matches([item.title, item.folderPath])
            );
        }
        return [];
    }

    function badgeClassForError(category) {
        if (category === "restricted") return "badge badge-restricted";
        if (category === "soft") return "badge badge-soft";
        if (category === "blocked" || category === "timeout") return "badge badge-warn";
        return "badge badge-dead";
    }

    function createActionBtn(label, cls, onClick) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `btn btn-sm ${cls}`;
        btn.textContent = label;
        btn.addEventListener("click", onClick);
        return btn;
    }

    function renderActiveView() {
        if (!["errors", "restricted", "redirects", "duplicates", "emptyFolders"].includes(state.activeTab)) return;

        const items = getFilteredItems();
        el.resultList.textContent = "";
        el.emptyState.hidden = items.length > 0;

        let lastDupGroup = null;
        for (const item of items) {
            if (state.activeTab === "duplicates" && item.dupGroupKey !== lastDupGroup) {
                lastDupGroup = item.dupGroupKey;
                const header = document.createElement("li");
                header.className = "dup-group-header";
                header.textContent = t("dupGroupHeader", { count: item.dupGroupSize, key: item.dupGroupKey });
                el.resultList.appendChild(header);
            }

            const li = document.createElement("li");
            li.className = "result-item";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "item-checkbox";
            checkbox.checked = state.selectedIds.has(item.id);
            checkbox.addEventListener("change", () => {
                if (checkbox.checked) {
                    state.selectedIds.add(item.id);
                } else {
                    state.selectedIds.delete(item.id);
                }
                updateSelectionSummary(items.length);
            });
            li.appendChild(checkbox);

            const body = document.createElement("div");
            body.className = "item-body";

            const top = document.createElement("div");
            top.className = "item-top";

            const badge = document.createElement("span");
            if (state.activeTab === "errors") {
                badge.className = badgeClassForError(item.category);
                badge.textContent = getStatusText(item);
            } else if (state.activeTab === "restricted") {
                badge.className = "badge badge-restricted";
                badge.textContent = getStatusText(item);
            } else if (state.activeTab === "redirects") {
                if (item.redirectKind === "https_upgrade") {
                    badge.className = "badge badge-installed";
                } else if (item.redirectKind === "login") {
                    badge.className = "badge badge-warn";
                } else {
                    badge.className = "badge badge-info";
                }
                badge.textContent = getStatusText(item);
            } else if (state.activeTab === "duplicates") {
                badge.className = item.isOriginal ? "badge badge-muted" : "badge badge-dup";
                badge.textContent = item.isOriginal ? t("badgeOriginal") : t("badgeCopy");
            } else {
                badge.className = "badge badge-muted";
                badge.textContent = t("badgeEmptyFolder");
            }
            top.appendChild(badge);

            if (state.activeTab === "errors" && item.homepageAlive) {
                const hpBadge = document.createElement("span");
                hpBadge.className = "badge badge-installed";
                hpBadge.textContent = t("badgeHomepageAlive");
                top.appendChild(hpBadge);
            }

            if (state.activeTab === "emptyFolders") {
                const titleSpan = document.createElement("span");
                titleSpan.className = "item-title";
                titleSpan.textContent = item.title;
                top.appendChild(titleSpan);
            } else {
                const link = document.createElement("a");
                link.className = "item-title";
                link.href = item.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = item.title || item.url;
                top.appendChild(link);
            }

            body.appendChild(top);

            if (state.activeTab !== "emptyFolders") {
                const urlDiv = document.createElement("div");
                urlDiv.className = "item-url";
                urlDiv.textContent = item.url;
                body.appendChild(urlDiv);
            }

            if (state.activeTab === "errors" && item.homepageAlive && item.homepageUrl) {
                const hpUrlDiv = document.createElement("div");
                hpUrlDiv.className = "item-redirect-new";
                hpUrlDiv.textContent = t("homepageAliveUrl", { url: item.homepageUrl });
                body.appendChild(hpUrlDiv);
            }

            if (state.activeTab === "redirects") {
                const newUrlDiv = document.createElement("div");
                newUrlDiv.className = "item-redirect-new";
                newUrlDiv.textContent = t("newUrlLabel", { url: item.newUrl });
                body.appendChild(newUrlDiv);
            }

            const metaDiv = document.createElement("div");
            metaDiv.className = "item-meta";
            const folderLabel = item.folderPath || t("rootFolder");
            if (state.activeTab === "duplicates" && item.dateAdded) {
                const dt = new Date(item.dateAdded).toLocaleDateString(state.settings.lang === "en" ? "en-US" : "tr-TR");
                metaDiv.textContent = t("metaFolderDate", { path: folderLabel, date: dt });
            } else {
                metaDiv.textContent = t("metaFolder", { path: folderLabel });
            }
            body.appendChild(metaDiv);

            li.appendChild(body);

            const actions = document.createElement("div");
            actions.className = "item-actions";

            if (state.activeTab === "errors" || state.activeTab === "restricted") {
                if (state.activeTab === "errors" && item.homepageAlive && item.homepageUrl) {
                    const swBtn = createActionBtn(t("actSwitchHomepage"), "btn-primary", () => switchBookmarkToHomepage(item));
                    swBtn.title = item.homepageUrl;
                    actions.appendChild(swBtn);
                }
                actions.appendChild(createActionBtn(t("actOpenTab"), "btn-secondary", () => chrome.tabs.create({ url: item.url, active: true })));
                actions.appendChild(createActionBtn(t("actRetry"), "btn-secondary", () => retrySingleItem(item)));
                actions.appendChild(createActionBtn(t("actMarkWorking"), "btn-secondary", () => addHostToWhitelist(item.url)));
            } else if (state.activeTab === "redirects") {
                actions.appendChild(createActionBtn(t("actUpdate"), "btn-primary", () => updateSingleRedirect(item)));
            }

            if (actions.children.length > 0) {
                li.appendChild(actions);
            }

            el.resultList.appendChild(li);
        }

        updateSelectionSummary(items.length);
    }

    function updateSelectionSummary(shownCount) {
        const shownIds = new Set(getFilteredItems().map((i) => i.id));
        let visibleSelected = 0;
        for (const id of state.selectedIds) {
            if (shownIds.has(id)) visibleSelected++;
        }
        el.selectionSummary.textContent = t("selectionSummary", { shown: shownCount, selected: visibleSelected });
    }

    async function retrySingleItem(item) {
        const timeoutMs = (Number(el.selectTimeout.value) || 10) * 1000;
        const useDoh = el.chkDohCheck.checked;
        const deepHtmlCheck = el.chkDeepHtmlCheck.checked;
        setStatusKey("statusRetrying", { url: item.url });
        const res = await checkUrl(item.url, timeoutMs, false, useDoh, deepHtmlCheck);

        if (res.type === "ok") {
            state.errors = state.errors.filter((e) => e.id !== item.id);
            state.restricted = state.restricted.filter((r) => r.id !== item.id);
            state.selectedIds.delete(item.id);
            setStatusKey("statusRetryOk", { url: item.url });
        } else if (res.type === "redirect") {
            state.errors = state.errors.filter((e) => e.id !== item.id);
            state.restricted = state.restricted.filter((r) => r.id !== item.id);
            state.redirects = state.redirects.filter((r) => r.id !== item.id);
            state.selectedIds.delete(item.id);
            state.redirects.push({
                ...item,
                status: res.status,
                statusKey: res.statusKey,
                statusParams: res.statusParams,
                redirectKind: res.redirectKind || "normal",
                newUrl: res.newUrl
            });
            setStatusKey("statusRetryRedirect", { url: item.url });
        } else if (res.type === "error") {
            const updatedEntry = {
                ...item,
                category: res.category,
                status: res.status,
                statusKey: res.statusKey,
                statusParams: res.statusParams,
                homepageAlive: Boolean(res.homepageAlive),
                homepageUrl: res.homepageUrl || null
            };
            state.errors = state.errors.filter((e) => e.id !== item.id);
            state.restricted = state.restricted.filter((r) => r.id !== item.id);
            if (res.category === "restricted") {
                state.restricted.push(updatedEntry);
            } else {
                state.errors.push(updatedEntry);
            }
            setStatusKey("statusRetryFail", {
                statusText: t(res.statusKey, res.statusParams),
                url: item.url
            });
        }

        updateCounts();
        renderActiveView();
        saveScanSession();
    }

    async function addHostToWhitelist(urlStr) {
        let host = "";
        try {
            host = new URL(urlStr).hostname.toLowerCase();
        } catch {
            return;
        }
        if (!host) return;

        if (!state.settings.whitelist.includes(host)) {
            state.settings.whitelist.push(host);
            el.whitelistTextarea.value = state.settings.whitelist.join("\n");
            await storageSet({ whitelist: state.settings.whitelist });
        }

        state.errors = state.errors.filter((item) => !isWhitelisted(item.url));
        state.restricted = state.restricted.filter((item) => !isWhitelisted(item.url));
        state.selectedIds.clear();
        setStatusKey("statusWhitelistAdded", { host });
        updateCounts();
        renderActiveView();
        saveScanSession();
    }

    function showUndo(messageKey, messageParams, undoAction) {
        state.lastUndo = { ...undoAction, messageKey, messageParams };
        el.undoText.textContent = t(messageKey, messageParams);
        el.undoBanner.hidden = false;
    }

    function hideUndo() {
        state.lastUndo = null;
        el.undoBanner.hidden = true;
    }

    async function performUndo() {
        if (!state.lastUndo) return;
        const action = state.lastUndo;
        hideUndo();

        try {
            if (action.type === "restoreDeleted") {
                const sorted = [...action.items].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
                for (const item of sorted) {
                    try {
                        await bmCreate({
                            parentId: item.parentId,
                            index: item.index,
                            title: item.title,
                            url: item.url
                        });
                    } catch {
                        try {
                            await bmCreate({
                                parentId: item.parentId,
                                title: item.title,
                                url: item.url
                            });
                        } catch {
                            await bmCreate({
                                parentId: "2",
                                title: item.title,
                                url: item.url
                            });
                        }
                    }
                }
                setStatusKey("statusRestoredDeleted", { count: action.items.length });
            } else if (action.type === "restoreMoved") {
                const sorted = [...action.items].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
                for (const item of sorted) {
                    try {
                        await bmMove(item.id, {
                            parentId: item.parentId,
                            index: item.index
                        });
                    } catch {
                        try {
                            await bmMove(item.id, { parentId: item.parentId });
                        } catch {
                            await bmMove(item.id, { parentId: "2" });
                        }
                    }
                }
                setStatusKey("statusRestoredMoved", { count: action.items.length });
            } else if (action.type === "restoreUrls") {
                for (const item of action.items) {
                    await bmUpdate(item.id, { url: item.oldUrl });
                }
                setStatusKey("statusRestoredUrls", { count: action.items.length });
            }
            await refreshBookmarkTree();
        } catch (err) {
            setStatusKey("statusUndoError", { error: err.message });
        }
    }

    async function findOrCreateQuarantineFolder() {
        const roots = state.tree[0]?.children || [];
        for (const root of roots) {
            const children = await bmGetChildren(root.id);
            const found = children.find((c) => !c.url && c.title === QUARANTINE_FOLDER_NAME);
            if (found) return found;
        }
        const preferredParent = roots.find((r) => r.id === "2") || roots[0];
        if (!preferredParent) {
            throw new Error(t("errNoRootFolder"));
        }
        return bmCreate({
            parentId: preferredParent.id,
            title: QUARANTINE_FOLDER_NAME
        });
    }

    function getSelectedVisibleItems() {
        const items = getFilteredItems();
        return items.filter((item) => state.selectedIds.has(item.id));
    }

    async function quarantineSelected() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectQuarantine"));
            return;
        }

        try {
            const qFolder = await findOrCreateQuarantineFolder();
            const snapshots = [];

            for (const item of selected) {
                const current = await bmGet(item.id).catch(() => null);
                if (!current || !current.url || current.parentId === qFolder.id) continue;
                snapshots.push({
                    id: current.id,
                    parentId: current.parentId,
                    index: current.index
                });
                await bmMove(current.id, { parentId: qFolder.id });
            }

            if (snapshots.length === 0) {
                state.selectedIds.clear();
                renderActiveView();
                setStatusKey("statusQuarantined", { count: 0 });
                return;
            }

            const movedIds = new Set(snapshots.map((s) => s.id));
            state.errors = state.errors.filter((e) => !movedIds.has(e.id));
            state.restricted = state.restricted.filter((r) => !movedIds.has(r.id));
            state.selectedIds.clear();
            await refreshBookmarkTree();
            showUndo("undoQuarantine", { count: snapshots.length, folder: QUARANTINE_FOLDER_NAME }, {
                type: "restoreMoved",
                items: snapshots
            });
            setStatusKey("statusQuarantined", { count: snapshots.length });
            saveScanSession();
        } catch (err) {
            setStatusKey("statusQuarantineErr", { error: err.message });
        }
    }

    async function deleteSelected() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectDelete"));
            return;
        }

        if (state.activeTab === "emptyFolders") {
            const confirmed = confirm(t("confirmDeleteFolders", { count: selected.length }));
            if (!confirmed) return;

            function hasAnyBookmark(nodes) {
                for (const n of nodes) {
                    if (n.url) return true;
                    if (n.children && hasAnyBookmark(n.children)) return true;
                }
                return false;
            }

            const sorted = [...selected].sort((a, b) => b.depth - a.depth);
            let removed = 0;
            for (const folder of sorted) {
                if (folder.id === "0" || folder.parentId === "0") continue;
                try {
                    const sub = await bmGetSubTree(folder.id);
                    if (sub.length > 0 && !hasAnyBookmark(sub)) {
                        await bmRemoveTree(folder.id);
                        removed++;
                    }
                } catch {
                    // Üst klasörle birlikte zaten silindiyse veya korunuyorsa atla
                }
            }
            state.selectedIds.clear();
            await refreshBookmarkTree();
            setStatusKey("statusDeletedFolders", { count: removed });
            return;
        }

        const confirmed = confirm(t("confirmDeleteBookmarks", { count: selected.length }));
        if (!confirmed) return;

        const snapshots = [];
        for (const item of selected) {
            const current = await bmGet(item.id).catch(() => null);
            if (!current || !current.url) continue;
            snapshots.push({
                id: current.id,
                parentId: current.parentId,
                index: current.index,
                title: current.title,
                url: current.url
            });
            await bmRemove(current.id);
        }

        const removedIds = new Set(snapshots.map((s) => s.id));
        state.errors = state.errors.filter((e) => !removedIds.has(e.id));
        state.restricted = state.restricted.filter((r) => !removedIds.has(r.id));
        state.redirects = state.redirects.filter((r) => !removedIds.has(r.id));
        state.selectedIds.clear();

        await refreshBookmarkTree();
        showUndo("undoDeletedBookmarks", { count: snapshots.length }, {
            type: "restoreDeleted",
            items: snapshots
        });
        setStatusKey("statusDeletedBookmarks", { count: snapshots.length });
        saveScanSession();
    }

    async function switchBookmarkToHomepage(item) {
        if (!item.homepageUrl) return;
        try {
            await bmUpdate(item.id, { url: item.homepageUrl });
            state.errors = state.errors.filter((e) => e.id !== item.id);
            state.selectedIds.delete(item.id);
            await refreshBookmarkTree();
            showUndo("undoSwitchedHomepage", { title: item.title }, {
                type: "restoreUrls",
                items: [{ id: item.id, oldUrl: item.url }]
            });
            setStatusKey("statusSwitchedHomepage", { url: item.homepageUrl });
            saveScanSession();
        } catch (err) {
            setStatusKey("statusUpdateErr", { error: err.message });
        }
    }

    async function updateSingleRedirect(item) {
        try {
            await bmUpdate(item.id, { url: item.newUrl });
            state.redirects = state.redirects.filter((r) => r.id !== item.id);
            state.selectedIds.delete(item.id);
            await refreshBookmarkTree();
            showUndo("undoUpdatedOne", { title: item.title }, {
                type: "restoreUrls",
                items: [{ id: item.id, oldUrl: item.url }]
            });
            setStatusKey("statusUpdatedOne", { url: item.newUrl });
            saveScanSession();
        } catch (err) {
            setStatusKey("statusUpdateErr", { error: err.message });
        }
    }

    async function updateSelectedRedirects() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectRedirect"));
            return;
        }

        const loginCount = selected.filter((i) => i.redirectKind === "login").length;
        if (loginCount > 0 && !confirm(t("confirmLoginRedirect", { count: loginCount }))) {
            return;
        }

        const snapshots = [];
        for (const item of selected) {
            try {
                await bmUpdate(item.id, { url: item.newUrl });
                snapshots.push({ id: item.id, oldUrl: item.url });
            } catch {
                // Hatalı kayıtları atla
            }
        }

        const updatedIds = new Set(snapshots.map((s) => s.id));
        state.redirects = state.redirects.filter((r) => !updatedIds.has(r.id));
        state.selectedIds.clear();
        await refreshBookmarkTree();
        showUndo("undoUpdatedMany", { count: snapshots.length }, {
            type: "restoreUrls",
            items: snapshots
        });
        setStatusKey("statusUpdatedMany", { count: snapshots.length });
        saveScanSession();
    }

    function selectDuplicateCopies() {
        const items = getFilteredItems();
        state.selectedIds.clear();
        for (const item of items) {
            if (!item.isOriginal) {
                state.selectedIds.add(item.id);
            }
        }
        renderActiveView();
    }

    function openSelectedInTabs() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectOpenTabs"));
            return;
        }
        const limit = 10;
        const toOpen = selected.slice(0, limit);
        if (selected.length > limit) {
            alert(t("alertOpenTabsLimit", { limit }));
        }
        for (const item of toOpen) {
            chrome.tabs.create({ url: item.url, active: false });
        }
        setStatusKey("statusOpenedTabs", { count: toOpen.length });
    }

    function toggleSelectAllVisible() {
        const items = getFilteredItems();
        if (items.length === 0) return;

        const selectable = state.activeTab === "redirects"
            ? items.filter((i) => i.redirectKind !== "login")
            : items;
        if (selectable.length === 0) return;

        const allSelected = selectable.every((i) => state.selectedIds.has(i.id));
        for (const item of selectable) {
            if (allSelected) {
                state.selectedIds.delete(item.id);
            } else {
                state.selectedIds.add(item.id);
            }
        }
        renderActiveView();
    }

    function triggerDownload(filename, content, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function dateStamp() {
        return new Date().toISOString().slice(0, 10);
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function buildNetscapeHtml(tree) {
        const lines = [
            "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
            "<!-- This is an automatically generated file.",
            "     It will be read and overwritten.",
            "     DO NOT EDIT! -->",
            '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
            "<TITLE>Bookmarks</TITLE>",
            "<H1>Bookmarks</H1>",
            "<DL><p>"
        ];

        function dump(nodes, indent) {
            for (const node of nodes) {
                if (node.children) {
                    if (node.id !== "0") {
                        const addDate = Math.floor((node.dateAdded || Date.now()) / 1000);
                        lines.push(`${indent}<DT><H3 ADD_DATE="${addDate}">${escapeHtml(node.title)}</H3>`);
                        lines.push(`${indent}<DL><p>`);
                        dump(node.children, indent + "    ");
                        lines.push(`${indent}</DL><p>`);
                    } else {
                        dump(node.children, indent);
                    }
                } else if (node.url) {
                    const addDate = Math.floor((node.dateAdded || Date.now()) / 1000);
                    lines.push(`${indent}<DT><A HREF="${escapeHtml(node.url)}" ADD_DATE="${addDate}">${escapeHtml(node.title || node.url)}</A>`);
                }
            }
        }

        dump(tree, "    ");
        lines.push("</DL><p>");
        return lines.join("\n");
    }

    async function exportFullHtml() {
        const tree = await bmGetTree();
        triggerDownload(`favori-yedek-${dateStamp()}.html`, buildNetscapeHtml(tree), "text/html;charset=utf-8");
        setStatusKey("statusExportedHtml");
    }

    async function exportFullJson() {
        const tree = await bmGetTree();
        triggerDownload(`favori-yedek-${dateStamp()}.json`, JSON.stringify(tree, null, 2), "application/json;charset=utf-8");
        setStatusKey("statusExportedJson");
    }

    function escapeCsvCell(val) {
        const s = String(val ?? "");
        if (/[",\r\n]/.test(s)) {
            return `"${s.replace(/"/g, '""')}"`;
        }
        return s;
    }

    function exportSelectedCsv() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectExport"));
            return;
        }
        const rows = [["Title", "URL", "NewURL", "Status", "Folder"].join(",")];
        for (const item of selected) {
            const status = item.statusKey ? getStatusText(item) : (state.activeTab === "emptyFolders" ? t("badgeEmptyFolder") : "");
            rows.push([
                escapeCsvCell(item.title),
                escapeCsvCell(item.url || ""),
                escapeCsvCell(item.newUrl || ""),
                escapeCsvCell(status),
                escapeCsvCell(item.folderPath || "")
            ].join(","));
        }
        triggerDownload(
            `favori-secilenler-${state.activeTab}-${dateStamp()}.csv`,
            "\uFEFF" + rows.join("\r\n"),
            "text/csv;charset=utf-8"
        );
        setStatusKey("statusExportedCsv", { count: selected.length });
    }

    function exportSelectedJson() {
        const selected = getSelectedVisibleItems();
        if (selected.length === 0) {
            alert(t("alertSelectExport"));
            return;
        }
        triggerDownload(
            `favori-secilenler-${state.activeTab}-${dateStamp()}.json`,
            JSON.stringify(selected, null, 2),
            "application/json;charset=utf-8"
        );
        setStatusKey("statusExportedSelected", { count: selected.length });
    }

    function detectRepoPlatforms(repo) {
        const topics = Array.isArray(repo.topics) ? repo.topics.join(" ") : "";
        const text = `${repo.name || ""} ${repo.description || ""} ${topics} ${repo.language || ""}`.toLocaleLowerCase("tr-TR");
        const platforms = [];

        if (/(eklentisi|chrome extension|browser extension|manifest v3|firefox|userscript|whatsapp-web-ed-plus|ed-stream-player|favori)/.test(text)) {
            platforms.push("extension");
        }
        if (/(windows|win11|win10|\.net|wpf|winforms|wails|\bexe\b|\bmsi\b)/.test(text)) {
            platforms.push("windows");
        }
        if (/(android|\bapk\b|google tv|d-pad|tv browser|launcher)/.test(text)) {
            platforms.push("android");
        }
        if (/(linux|debian|ubuntu|xfce|appimage|\bdeb\b)/.test(text)) {
            platforms.push("linux");
        }
        if (/(\bweb\b|tarayıcı tabanlı|browser-based|\bpwa\b)/.test(text)) {
            platforms.push("web");
        }

        return platforms;
    }

    function platformLabel(key) {
        if (key === "extension") return t("platExtension");
        if (key === "windows") return t("platWindows");
        if (key === "android") return t("platAndroid");
        if (key === "linux") return t("platLinux");
        if (key === "web") return t("platWeb");
        return key;
    }

    function isCurrentAppName(name) {
        const norm = String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        return norm === "favoritemizlepro";
    }

    function formatTimeShort(ts) {
        return new Date(ts).toLocaleTimeString(state.settings.lang === "en" ? "en-US" : "tr-TR", {
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function formatFileSize(bytes) {
        const num = Number(bytes) || 0;
        if (num <= 0) return "";
        if (num < 1024 * 1024) return `${Math.round(num / 1024)} KB`;
        return `${(num / (1024 * 1024)).toFixed(1)} MB`;
    }

    function buildCurrentAppEntry() {
        return {
            name: APP_NAME,
            version: APP_VERSION,
            description: null,
            platforms: ["extension"],
            stars: 0,
            updatedAt: new Date().toISOString(),
            homepage: "https://www.eroldizdar.tr",
            isCurrent: true,
            releaseLoaded: true,
            assets: []
        };
    }

    function setAppsStatus(key, params = {}) {
        state.appsStatusMeta = { key, params };
        el.appsStatus.textContent = t(key, params);
    }

    function getFilteredApps() {
        const all = state.appsList || [];
        const q = state.appsSearch.trim().toLocaleLowerCase("tr-TR");
        return all.filter((app) => {
            const platOk = state.appsPlatform === "all" || (Array.isArray(app.platforms) && app.platforms.includes(state.appsPlatform));
            if (!platOk) return false;
            if (!q) return true;
            const hay = `${app.name || ""} ${app.isCurrent ? t("appsCurrentDesc") : (app.description || "")}`.toLocaleLowerCase("tr-TR");
            return hay.includes(q);
        });
    }

    async function fetchAppRelease(app) {
        if (app.isCurrent || app.releaseLoading) return;
        app.releaseLoading = true;
        app.releaseError = null;
        renderApps();

        const relRes = await fetchJsonWithTimeout(`https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(app.name)}/releases/latest`, 7000);
        app.releaseLoading = false;

        if (!relRes.ok) {
            if (relRes.status === 403 || relRes.status === 429) {
                app.releaseError = "appsRateLimit";
            } else {
                app.releaseLoaded = true;
                app.assets = [];
            }
            renderApps();
            return;
        }

        const data = relRes.data || {};
        if (data.tag_name) app.version = data.tag_name;
        const assets = Array.isArray(data.assets) ? data.assets : [];
        app.assets = assets
            .filter((a) => a && a.browser_download_url && a.name)
            .map((a) => ({
                name: a.name,
                url: a.browser_download_url,
                size: a.size || 0
            }));
        app.releaseLoaded = true;

        const stored = await storageGet([APPS_CACHE_KEY]);
        if (stored[APPS_CACHE_KEY] && typeof stored[APPS_CACHE_KEY].fetchedAt === "number") {
            const cleanApps = state.appsList.map(({ releaseLoading, releaseError, ...rest }) => rest);
            await storageSet({
                [APPS_CACHE_KEY]: {
                    fetchedAt: stored[APPS_CACHE_KEY].fetchedAt,
                    apps: cleanApps
                }
            });
        }
        renderApps();
    }

    function renderApps() {
        el.appsGrid.textContent = "";
        const total = (state.appsList || []).length;
        const list = getFilteredApps();

        el.appsCountSummary.textContent = t("appsCountSummary", { shown: list.length, total });
        document.querySelectorAll("#appsPlatformFilters .pill-btn").forEach((pill) => {
            pill.classList.toggle("active", pill.dataset.platform === state.appsPlatform);
        });

        el.appsEmpty.hidden = list.length > 0;
        if (list.length === 0) {
            el.appsEmpty.textContent = t("appsEmpty");
            return;
        }

        for (const app of list) {
            const card = document.createElement("article");
            card.className = "app-card";

            const top = document.createElement("div");
            top.className = "app-card-top";

            const title = document.createElement("span");
            title.className = "app-card-title";
            title.textContent = app.name;
            top.appendChild(title);

            const badges = document.createElement("div");
            badges.className = "app-card-badges";

            if (app.version) {
                const verBadge = document.createElement("span");
                verBadge.className = "badge badge-info";
                verBadge.textContent = app.version;
                badges.appendChild(verBadge);
            }

            if (app.isCurrent) {
                const instBadge = document.createElement("span");
                instBadge.className = "badge badge-installed";
                instBadge.textContent = t("appsInstalled");
                badges.appendChild(instBadge);
            }

            top.appendChild(badges);
            card.appendChild(top);

            const desc = document.createElement("p");
            desc.className = "app-card-desc";
            desc.textContent = app.isCurrent ? t("appsCurrentDesc") : (app.description || t("appsNoDesc"));
            card.appendChild(desc);

            const footer = document.createElement("div");
            footer.className = "app-card-footer";

            const platWrap = document.createElement("div");
            platWrap.className = "app-card-platforms";
            const plats = Array.isArray(app.platforms) ? app.platforms : [];
            for (const p of plats) {
                const pb = document.createElement("span");
                pb.className = "badge badge-muted";
                pb.textContent = platformLabel(p);
                platWrap.appendChild(pb);
            }
            if (!app.isCurrent && app.stars > 0) {
                const st = document.createElement("span");
                st.className = "app-card-stars";
                st.textContent = `★ ${app.stars}`;
                platWrap.appendChild(st);
            }
            footer.appendChild(platWrap);

            if (app.isCurrent) {
                const doneBadge = document.createElement("span");
                doneBadge.className = "badge badge-installed";
                doneBadge.textContent = t("appsInstalled");
                footer.appendChild(doneBadge);
            } else if (app.releaseLoading) {
                const loadingSpan = document.createElement("span");
                loadingSpan.className = "badge badge-muted";
                loadingSpan.textContent = t("appsCheckingRelease");
                footer.appendChild(loadingSpan);
            } else if (app.releaseError) {
                const errSpan = document.createElement("span");
                errSpan.className = "badge badge-warn";
                errSpan.textContent = t(app.releaseError);
                footer.appendChild(errSpan);
            } else if (app.releaseLoaded && (!app.assets || app.assets.length === 0)) {
                const noAsset = document.createElement("span");
                noAsset.className = "badge badge-muted";
                noAsset.textContent = t("appsNoAsset");
                footer.appendChild(noAsset);
            } else if (!app.releaseLoaded) {
                const checkBtn = document.createElement("button");
                checkBtn.type = "button";
                checkBtn.className = "btn btn-primary btn-sm";
                checkBtn.textContent = t("appsCheckDownload");
                checkBtn.addEventListener("click", () => fetchAppRelease(app));
                footer.appendChild(checkBtn);
            }

            card.appendChild(footer);

            if (app.releaseLoaded && Array.isArray(app.assets) && app.assets.length > 0) {
                const assetWrap = document.createElement("div");
                assetWrap.className = "app-card-assets";
                for (const asset of app.assets) {
                    const dl = document.createElement("a");
                    dl.className = "btn btn-primary btn-sm app-card-link";
                    dl.href = asset.url;
                    dl.target = "_blank";
                    dl.rel = "noopener noreferrer";
                    const sizeText = formatFileSize(asset.size);
                    dl.textContent = sizeText ? `${asset.name} (${sizeText})` : asset.name;
                    assetWrap.appendChild(dl);
                }
                card.appendChild(assetWrap);
            }

            el.appsGrid.appendChild(card);
        }
    }

    async function fetchJsonWithTimeout(url, timeoutMs = 8000) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const resp = await fetch(url, {
                method: "GET",
                headers: { Accept: "application/vnd.github+json" },
                signal: controller.signal
            });
            if (!resp.ok) return { ok: false, status: resp.status };
            return { ok: true, data: await resp.json() };
        } catch {
            return { ok: false, status: 0 };
        } finally {
            clearTimeout(timer);
        }
    }

    async function loadMyApps(forceRefresh = false) {
        if (state.appsLoaded && !forceRefresh) {
            renderApps();
            return;
        }

        const stored = await storageGet([APPS_CACHE_KEY]);
        const cache = stored[APPS_CACHE_KEY];
        const hasValidCache = cache && Array.isArray(cache.apps) && typeof cache.fetchedAt === "number";
        const isFresh = hasValidCache && (Date.now() - cache.fetchedAt) < APPS_CACHE_TTL_MS;

        if (!forceRefresh && isFresh) {
            state.appsList = cache.apps;
            state.appsLoaded = true;
            setAppsStatus("appsLoadedCache", { time: formatTimeShort(cache.fetchedAt) });
            renderApps();
            return;
        }

        el.btnRefreshApps.disabled = true;
        setAppsStatus("appsLoading");

        const reposRes = await fetchJsonWithTimeout(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
        if (!reposRes.ok || !Array.isArray(reposRes.data)) {
            if (hasValidCache) {
                state.appsList = cache.apps;
                state.appsLoaded = true;
                setAppsStatus("appsOfflineCache", { time: formatTimeShort(cache.fetchedAt) });
            } else {
                state.appsList = [buildCurrentAppEntry()];
                state.appsLoaded = true;
                setAppsStatus("appsOfflineNoCache");
            }
            el.btnRefreshApps.disabled = false;
            renderApps();
            return;
        }

        const apps = [];
        let foundCurrent = false;

        for (const repo of reposRes.data) {
            if (repo.fork || repo.archived) continue;
            const isCurrent = isCurrentAppName(repo.name);
            if (isCurrent) foundCurrent = true;

            apps.push({
                name: isCurrent ? APP_NAME : repo.name,
                version: isCurrent ? APP_VERSION : null,
                description: repo.description || "",
                platforms: isCurrent ? ["extension"] : detectRepoPlatforms(repo),
                stars: Number(repo.stargazers_count) || 0,
                updatedAt: repo.pushed_at || repo.updated_at || "",
                homepage: repo.homepage || "",
                isCurrent,
                releaseLoaded: isCurrent,
                assets: []
            });
        }

        if (!foundCurrent) {
            apps.unshift(buildCurrentAppEntry());
        } else {
            apps.sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent));
        }

        const fetchedAt = Date.now();
        state.appsList = apps;
        state.appsLoaded = true;
        await storageSet({ [APPS_CACHE_KEY]: { fetchedAt, apps } });

        setAppsStatus("appsLoadedFresh", { time: formatTimeShort(fetchedAt) });
        el.btnRefreshApps.disabled = false;
        renderApps();
    }

    async function saveSettings() {
        state.settings.whitelist = parseWhitelist(el.whitelistTextarea.value);
        state.settings.concurrency = Number(el.selectConcurrency.value) || 8;
        state.settings.timeoutSec = Number(el.selectTimeout.value) || 10;
        state.settings.retryOnce = el.chkRetryOnce.checked;
        state.settings.dohCheck = el.chkDohCheck.checked;
        state.settings.deepHtmlCheck = el.chkDeepHtmlCheck.checked;
        state.settings.dupOptions = {
            ignoreTrailingSlash: el.chkDupTrailingSlash.checked,
            ignoreHash: el.chkDupIgnoreHash.checked,
            ignoreScheme: el.chkDupIgnoreScheme.checked,
            stripTracking: el.chkDupStripTracking.checked
        };

        await storageSet({
            whitelist: state.settings.whitelist,
            concurrency: state.settings.concurrency,
            timeoutSec: state.settings.timeoutSec,
            retryOnce: state.settings.retryOnce,
            dohCheck: state.settings.dohCheck,
            deepHtmlCheck: state.settings.deepHtmlCheck,
            dupOptions: state.settings.dupOptions
        });

        analyzeDuplicatesAndEmptyFolders();
        updateCounts();
        renderActiveView();

        el.settingsFeedback.textContent = t("settingsSaved");
        if (state.settingsFeedbackTimer) {
            clearTimeout(state.settingsFeedbackTimer);
        }
        state.settingsFeedbackTimer = setTimeout(() => {
            el.settingsFeedback.textContent = "";
            state.settingsFeedbackTimer = null;
        }, 2500);
    }

    function bindEvents() {
        el.btnLangTr.addEventListener("click", () => setLanguage("tr"));
        el.btnLangEn.addEventListener("click", () => setLanguage("en"));
        el.btnThemeToggle.addEventListener("click", toggleTheme);
        el.btnHelp.addEventListener("click", () => { el.helpModal.hidden = false; });
        el.btnHelpClose.addEventListener("click", () => { el.helpModal.hidden = true; });
        el.helpModal.addEventListener("click", (e) => {
            if (e.target === el.helpModal) el.helpModal.hidden = true;
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !el.helpModal.hidden) el.helpModal.hidden = true;
        });
        el.btnExportHtml.addEventListener("click", exportFullHtml);
        el.btnExportJson.addEventListener("click", exportFullJson);

        el.btnScanStart.addEventListener("click", startScan);
        el.btnScanPause.addEventListener("click", togglePause);
        el.btnScanStop.addEventListener("click", stopScan);
        el.btnRescanSuspect.addEventListener("click", rescanSuspectItems);
        el.btnQuickAnalyze.addEventListener("click", async () => {
            await refreshBookmarkTree();
            setStatusKey("statusQuickDone", {
                dups: state.duplicates.length,
                empty: state.emptyFolders.length
            });
        });

        el.selectFolder.addEventListener("change", () => {
            state.selectedIds.clear();
            analyzeDuplicatesAndEmptyFolders();
            updateCounts();
            renderActiveView();
        });

        el.selectConcurrency.addEventListener("change", () => {
            state.settings.concurrency = Number(el.selectConcurrency.value) || 8;
            storageSet({ concurrency: state.settings.concurrency });
        });
        el.selectTimeout.addEventListener("change", () => {
            state.settings.timeoutSec = Number(el.selectTimeout.value) || 10;
            storageSet({ timeoutSec: state.settings.timeoutSec });
        });
        el.chkRetryOnce.addEventListener("change", () => {
            state.settings.retryOnce = el.chkRetryOnce.checked;
            storageSet({ retryOnce: state.settings.retryOnce });
        });
        el.chkDohCheck.addEventListener("change", () => {
            state.settings.dohCheck = el.chkDohCheck.checked;
            storageSet({ dohCheck: state.settings.dohCheck });
        });
        el.chkDeepHtmlCheck.addEventListener("change", () => {
            state.settings.deepHtmlCheck = el.chkDeepHtmlCheck.checked;
            storageSet({ deepHtmlCheck: state.settings.deepHtmlCheck });
        });

        document.querySelectorAll(".stat-card").forEach((card) => {
            card.addEventListener("click", () => {
                switchTab(card.dataset.tab, card.dataset.filter);
            });
        });

        document.querySelectorAll(".tab-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                switchTab(btn.dataset.tab);
            });
        });

        document.querySelectorAll("#errorSubFilters .pill-btn").forEach((pill) => {
            pill.addEventListener("click", () => {
                state.errorFilter = pill.dataset.filter;
                document.querySelectorAll("#errorSubFilters .pill-btn").forEach((p) => p.classList.toggle("active", p === pill));
                renderActiveView();
            });
        });

        el.searchInput.addEventListener("input", () => {
            state.searchQuery = el.searchInput.value;
            renderActiveView();
        });

        el.btnToggleAll.addEventListener("click", toggleSelectAllVisible);
        el.btnSelectDupCopies.addEventListener("click", selectDuplicateCopies);
        el.btnOpenSelectedTabs.addEventListener("click", openSelectedInTabs);
        el.btnExportSelected.addEventListener("click", exportSelectedJson);
        el.btnExportCsv.addEventListener("click", exportSelectedCsv);
        el.btnQuarantine.addEventListener("click", quarantineSelected);
        el.btnUpdateRedirects.addEventListener("click", updateSelectedRedirects);
        el.btnDeleteSelected.addEventListener("click", deleteSelected);

        el.btnUndo.addEventListener("click", performUndo);
        el.btnUndoClose.addEventListener("click", hideUndo);

        el.btnSaveSettings.addEventListener("click", saveSettings);
        el.btnRefreshApps.addEventListener("click", () => loadMyApps(true));

        document.querySelectorAll("#appsPlatformFilters .pill-btn").forEach((pill) => {
            pill.addEventListener("click", () => {
                state.appsPlatform = pill.dataset.platform;
                renderApps();
            });
        });

        el.appsSearchInput.addEventListener("input", () => {
            state.appsSearch = el.appsSearchInput.value;
            renderApps();
        });
    }

    async function init() {
        await loadSettings();
        bindEvents();
        await refreshBookmarkTree();
        await restoreScanSession();
    }

    init();
});
