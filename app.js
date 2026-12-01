(() => {
  const fullHash = '04472AA696A53B5927175283A120F5C275909EF5189106F9376A7316A745A8BD';
  const copyButton = document.querySelector('#copy-hash');
  const year = document.querySelector('#current-year');
  const statusLive = document.querySelector('#status-live');
  const languageSelect = document.querySelector('#language-select');
  const translations = {
    tr: {
      skip: 'İçeriğe geç', brand: 'Cihaz Kumandası', brandSub: 'resmî dağıtım merkezi', brandAria: 'Cihaz Kumandası ana sayfa',
      statusAria: 'Güvenli Android ve Windows sürümleri', safeAndroid: 'güvenli Android sürümü', safeWindows: 'güvenli Windows sürümü', languageLabel: 'Dil',
      heroTitle: 'Cihazlarını tek yerden<br /><em>kumanda et.</em>', heroCopy: 'Cihaz Kumandası’nın güncel Android ve Windows sürümleri hazır. Doğrudan indir, dosya özetini kontrol et ve birkaç adımda kurulumu tamamla.',
      downloadApk: 'APK’yı indir', verifyHash: 'SHA-256’yı doğrula', currentVersion: 'güncel sürüm', apkSize: 'APK boyutu', twoPlatforms: '2 platform', androidWindows: 'Android + Windows',
      networkAria: 'Güvenlik ve imza özeti', signatureVerified: 'İMZA DOĞRULANDI', latestPackage: 'EN GÜNCEL PAKET', signedApk: 'İmzalı Android APK', officialPackage: 'Resmî dağıtım paketi, yayın öncesi imza doğrulamasından geçirilmiştir.', version: 'Sürüm', releaseDate: 'Yayın',
      pcApp: 'PC uygulaması', windowsCopy: 'Güncel Windows üretim uygulaması, kurulum sihirbazı ve taşınabilir ZIP seçeneğiyle sunulur. QR eşleştirme ve bento kontrol merkezi dahildir.', package: 'Paket', contents: 'İçerik', installer: 'Kurulum sihirbazı', requirement: 'Gereksinim', downloadInstaller: 'Windows installer’ını indir', downloadPortable: 'Taşınabilir ZIP sürümünü indir',
      fileIntegrity: 'DOSYA BÜTÜNLÜĞÜ', verificationSummary: 'Doğrulama özeti', verificationCopy: 'İndirdiğiniz dosyanın gerçekten bu sürüm olduğunu SHA-256 ile kontrol edebilirsiniz.', copy: 'Kopyala', copied: 'Kopyalandı', selectCopy: 'Seçip kopyalayın', downloadHashFile: 'Windows SHA-256 metnini indir', signatureStatus: 'İmza durumu: doğrulandı',
      compatibility: 'UYUMLULUK', minimum: 'minimum', target: 'hedef', androidSupport: 'Android 9 (Pie) ve üzeri sürümler desteklenir.', threeSteps: '3 ADIMDA KURULUM', howToInstall: 'Nasıl yüklenir?', stepDownload: 'APK’yı indir', stepDownloadCopy: 'Yukarıdaki indirme düğmesine dokunun.', stepAllow: 'İzin ver', stepAllowCopy: 'İstenirse tarayıcıya “bilinmeyen kaynak” izni verin.', stepOpen: 'Kur ve aç', stepOpenCopy: 'Dosyayı açın, kurulumu onaylayın ve uygulamayı başlatın.', securityNote: 'Güvenlik notu', securityCopy: 'Yalnızca bu sayfadaki resmî bağlantıdan indirdiğiniz APK’yı kurun. Android, mağaza dışı kurulumlarda ek onay isteyebilir.', footer: 'İmzalı paket · açık ve doğrulanabilir dağıtım'
    },
    en: {
      skip: 'Skip to content', brand: 'Device Remote', brandSub: 'official download center', brandAria: 'Device Remote home',
      statusAria: 'Secure Android and Windows releases', safeAndroid: 'secure Android release', safeWindows: 'secure Windows release', languageLabel: 'Language',
      heroTitle: 'Control your devices<br /><em>from one place.</em>', heroCopy: 'The latest Android and Windows releases of Device Remote are ready. Download directly, verify the file hash, and finish setup in a few steps.',
      downloadApk: 'Download APK', verifyHash: 'Verify SHA-256', currentVersion: 'current release', apkSize: 'APK size', twoPlatforms: '2 platforms', androidWindows: 'Android + Windows',
      networkAria: 'Security and signature summary', signatureVerified: 'SIGNATURE VERIFIED', latestPackage: 'LATEST PACKAGE', signedApk: 'Signed Android APK', officialPackage: 'The official distribution package was signature-checked before release.', version: 'Version', releaseDate: 'Released',
      pcApp: 'PC application', windowsCopy: 'The latest Windows production app includes the installer and portable ZIP options, with QR pairing and a bento control center.', package: 'Package', contents: 'Contents', installer: 'Installer', requirement: 'Requirement', downloadInstaller: 'Download Windows installer', downloadPortable: 'Download portable ZIP',
      fileIntegrity: 'FILE INTEGRITY', verificationSummary: 'Verification summary', verificationCopy: 'Use SHA-256 to confirm that the file you downloaded is this exact release.', copy: 'Copy', copied: 'Copied', selectCopy: 'Select and copy', downloadHashFile: 'Download Windows SHA-256 file', signatureStatus: 'Signature status: verified',
      compatibility: 'COMPATIBILITY', minimum: 'minimum', target: 'target', androidSupport: 'Android 9 (Pie) and later releases are supported.', threeSteps: '3-STEP SETUP', howToInstall: 'How to install', stepDownload: 'Download the APK', stepDownloadCopy: 'Tap the download button above.', stepAllow: 'Allow access', stepAllowCopy: 'If prompted, allow your browser to install from unknown sources.', stepOpen: 'Install and open', stepOpenCopy: 'Open the file, confirm installation, and launch the app.', securityNote: 'Security note', securityCopy: 'Only install the APK downloaded from the official links on this page. Android may ask for additional approval for sideloaded apps.', footer: 'Signed package · open and verifiable distribution'
    }
  };

  const metaDescription = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const applyLanguage = (language) => {
    const dict = translations[language] || translations.tr;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = dict[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const value = dict[element.dataset.i18nHtml];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const value = dict[element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute('aria-label', value);
    });
    if (statusLive) statusLive.textContent = dict.safeAndroid;
    if (metaDescription) metaDescription.content = language === 'en' ? 'Official download center for Device Remote Android and Windows apps.' : 'Cihaz Kumandası Android ve Windows uygulamalarının resmi indirme merkezi.';
    if (ogTitle) ogTitle.content = language === 'en' ? 'Device Remote — Download Center' : 'Cihaz Kumandası — İndirme Merkezi';
    if (ogDescription) ogDescription.content = language === 'en' ? 'Download the signed Android APK and the latest Windows package.' : 'İmzalı Android APK ve güncel Windows paketini güvenle indirin.';
    document.title = language === 'en' ? 'Device Remote — Download Center' : 'Cihaz Kumandası — İndirme Merkezi';
    if (languageSelect) languageSelect.value = language;
    localStorage.setItem('remoteon-language', language);
  };

  if (year) year.textContent = new Date().getFullYear();
  const savedLanguage = localStorage.getItem('remoteon-language');
  applyLanguage(savedLanguage === 'en' ? 'en' : 'tr');
  languageSelect?.addEventListener('change', (event) => applyLanguage(event.target.value));

  if (statusLive) {
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % 2;
      const language = languageSelect?.value === 'en' ? 'en' : 'tr';
      statusLive.textContent = translations[language][index ? 'safeWindows' : 'safeAndroid'];
    }, 3000);
  }

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const language = languageSelect?.value === 'en' ? 'en' : 'tr';
      try {
        await navigator.clipboard.writeText(fullHash);
        copyButton.textContent = translations[language].copied;
        window.setTimeout(() => { copyButton.textContent = translations[language].copy; }, 1800);
      } catch {
        copyButton.textContent = translations[language].selectCopy;
        window.setTimeout(() => { copyButton.textContent = translations[language].copy; }, 2200);
      }
    });
  }
})();
