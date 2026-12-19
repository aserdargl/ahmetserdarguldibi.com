/** Shared Turkish and English text for the site. English remains the default. */
const turkishText = new Map(Object.entries({
  "Latest release": "Son sürüm",
  "Downloads": "İndirmeler",
  "GitHub profile": "GitHub profili",
  "Economic Freedom Map": "Ekonomik Özgürlük Haritası",
  "Child Tasks": "Çocuk Görev Takip",
  "Software downloads, engineering applications, Rust libraries and teaching tools by Ahmet Serdar Güldibi.": "Ahmet Serdar Güldibi’nin yazılımları, indirme bağlantıları, mühendislik uygulamaları, Rust kütüphaneleri ve eğitim araçları.",
  "Mathematics and libraries": "Matematik ve kütüphaneler",
  "Evaluate LaTeX exactly, differentiate formulas and render equations in Rust.": "Rust ile LaTeX ifadelerini tam değerleriyle hesaplayın, türev alın ve denklemleri dizin.",
  "Draw 2D graphs and 3D scenes from scientific data with a Rust plotting engine.": "Rust tabanlı grafik motoruyla bilimsel verilerden 2B grafikler ve 3B sahneler oluşturun.",
  "Combine equations, notes and plots in a workbook and check proofs with Lean.": "Denklem, not ve grafikleri bir çalışma kitabında birleştirin ve ispatları Lean ile denetleyin.",
  "A spreadsheet engine written in Rust, with a desktop editor and a Python bridge.": "Masaüstü düzenleyicisi ve Python bağlantısı bulunan, Rust ile yazılmış bir elektronik tablo motoru.",
  "Explore equations in MathSheet with Maßburg and the Enderun function plotter.": "MathSheet içinde Maßburg ve Enderun fonksiyon çizim araçlarıyla denklemleri inceleyin.",
  "Test mediation and moderation models in a Python statistics application.": "Python tabanlı istatistik uygulamasında aracılık ve düzenleyicilik modellerini sınayın.",
  "Engineering and simulation": "Mühendislik ve simülasyon",
  "Prepare specimens, define loads and review mechanical simulation results.": "Numuneleri hazırlayın, yükleri tanımlayın ve mekanik analiz sonuçlarını inceleyin.",
  "Create and edit finite element meshes within RustMech.": "RustMech içinde sonlu eleman ağları oluşturun ve düzenleyin.",
  "Solve mechanical problems with implicit and explicit methods in RustMech.": "RustMech içinde mekanik problemleri örtük ve açık yöntemlerle çözün.",
  "Transfer simulation files and manage remote Slurm jobs from RustMech.": "RustMech üzerinden analiz dosyalarını aktarın ve uzaktaki Slurm işlerini yönetin.",
  "Run thermal analyses in RustMech.": "RustMech içinde ısıl analizler yapın.",
  "Study fluid flow in RustMech.": "RustMech içinde akışkan hareketini inceleyin.",
  "Teaching and productivity": "Eğitim ve üretkenlik",
  "Experiment with interactive mathematics, physics and chemistry simulations.": "Etkileşimli matematik, fizik ve kimya simülasyonlarıyla deney yapın.",
  "Share a classroom screen, run polls and hold timed exams.": "Sınıfta ekran paylaşın, oylama yapın ve süreli sınavlar düzenleyin.",
  "Record exam answers on a digital answer sheet.": "Sınav yanıtlarını dijital optik forma kaydedin.",
  "Publish lecture notes and slides through the MEE 101 course portal.": "MEE 101 ders portalı üzerinden ders notlarını ve slaytları yayımlayın.",
  "Study words with a browser-based vocabulary library.": "Tarayıcıdaki kelime kütüphanesiyle sözcük çalışın.",
  "Parents assign tasks and children mark them as complete on Android.": "Ebeveynler görev tanımlar, çocuklar tamamladıkları görevleri Android uygulamasında işaretler.",
  "Embed interactive web pages, maps and videos in PowerPoint slides.": "PowerPoint slaytlarına etkileşimli web sayfaları, haritalar ve videolar ekleyin.",
  "Compare country scores on an interactive world map from 1995 to 2026.": "Etkileşimli dünya haritasında 1995–2026 yılları arasındaki ülke puanlarını karşılaştırın.",
  'Home': 'Ana sayfa',
  'Software': 'Yazılımlar',
  'Softwares': 'Yazılımlar',
  'Courses': 'Dersler',
  'Lectures': 'Dersler',
  'About': 'Hakkımda',
  'Contact': 'İletişim',
  'Contact ↗': 'İletişim ↗',
  'Menu': 'Menü',
  'Skip to content': 'İçeriğe geç',
  'Main navigation': 'Ana menü',
  'I am a faculty member in the Department of Mechanical Engineering at Karabük University.': 'Karabük Üniversitesi Makine Mühendisliği Bölümü öğretim üyesiyim.',
  'Here you can find my software, course notes, and academic work.': 'Bu sitede geliştirdiğim yazılımlara, ders notlarıma ve akademik çalışmalarıma ulaşabilirsiniz.',
  'Engineering software': 'Mühendislik yazılımları',
  'All software': 'Tüm yazılımlar',
  'Software for lattice structure design.': 'Kafes yapı tasarımı için bir yazılım.',
  'Software for plotting, data editing, and calculations.': 'Grafik çizimi, veri düzenleme ve hesaplama yazılımı.',
  'Tools for plotting explicit, implicit, and parametric equations.': 'Açık, kapalı ve parametrik denklemler için matematiksel çizim araçları.',
  'Academic resources': 'Akademik kaynaklar',
  'Courses & notes': 'Dersler ve notlar',
  'Course materials and learning resources.': 'Ders içerikleri ve öğrenim materyalleri.',
  'Academic publications': 'Akademik yayınlar',
  'Academic profile and publication details.': 'Akademik profil ve yayın bilgileri.',
  'Writing': 'Yazılar',
  'Writings': 'Yazılar',
  'Articles on social issues.': 'Toplumsal konular üzerine yazılar.',
  'Karabük University · Mechanical Engineering': 'Karabük Üniversitesi · Makine Mühendisliği',
  'Karabuk University': 'Karabük Üniversitesi',
  'Engineering and Natural Science Faculty': 'Mühendislik ve Doğa Bilimleri Fakültesi',
  'Mechanical Engineering': 'Makine Mühendisliği',
  'Change parchment style': 'Parşömen stilini değiştir',
  'Download': 'İndir',
  'Click a card to download the software.': 'Yazılımı indirmek için ilgili karta tıklayabilirsiniz.',
  'Course materials, assignments, and project documents.': 'Ders içerikleri, ödevler ve proje belgeleri.',
  'Introduction to Mechanical Engineering': 'Makine Mühendisliğine Giriş',
  'Course information, assignments, and the design project.': 'Ders bilgileri, ödevler ve tasarım projesi.',
  'Dr. Ahmet Serdar Güldibi | Academia & Software': 'Dr. Ahmet Serdar Güldibi | Akademi ve Yazılım',
  'Software | Dr. Ahmet Serdar Güldibi': 'Yazılımlar | Dr. Ahmet Serdar Güldibi',
  'Courses | Dr. Ahmet Serdar Güldibi': 'Dersler | Dr. Ahmet Serdar Güldibi',
  'Dr. Ahmet Serdar Güldibi — Mechanical Engineering, Karabük University. Engineering software, course notes, and academic work.': 'Dr. Ahmet Serdar Güldibi — Karabük Üniversitesi Makine Mühendisliği. Mühendislik yazılımları, ders notları ve akademik çalışmalar.',
  'Brief descriptions and download links for Gitterburg, Datenburg, and Maßburg.': 'Gitterburg, Datenburg ve Maßburg yazılımları hakkında kısa bilgiler ve indirme bağlantıları.',
  'Course materials, lecture notes, assignments, and project documents.': 'Ders içerikleri, ders notları, ödevler ve proje belgeleri.',
  'MEE101 course page.': 'MEE101 ders sayfası.',
  'Papers': 'Akademik yayınlar',
  'Here is to find my academic papers.': 'Akademik yayınlarım.',
  'Here are the writings related to social problems and possible solutions from an academic perspective.': 'Toplumsal sorunlar ve olası çözümler üzerine yazılar.',
  'Gitterburg is an advanced lattice designer software for engineers and researchers. It has flexible design proporties with advanced features.': 'Gitterburg, mühendisler ve araştırmacılar için kafes yapı tasarımı yazılımıdır.',
  'Datenburg is an advanced plotting and data editing software for engineers and researchers. It is multifunctional with a wide range of tools for calculations.': 'Datenburg, grafik çizimi, veri düzenleme ve hesaplama yazılımıdır.',
  'Maßburg is a mathematical plotting software for explicit, implicit, parametric, and many other type of equations.': 'Maßburg, açık, kapalı ve parametrik denklemler için matematiksel çizim yazılımıdır.'
}));

const englishText = new Map([...turkishText].map(([english, turkish]) => [turkish, english]));
const languageStorageKey = 'preferredSiteLanguage';
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const languageToggle = document.querySelector('[data-language-toggle]');

function translateValue(value, language) {
  const trimmed = value.trim();
  const english = englishText.get(trimmed) || trimmed;
  const translation = language === 'tr' ? turkishText.get(english) : english;
  return translation ? value.replace(trimmed, translation) : value;
}

function translateText(language) {
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, [data-language-switch]')) continue;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    node.nodeValue = translateValue(originalText.get(node), language);
  }
}

function translateAttributes(language) {
  document.querySelectorAll('[aria-label], meta[name="description"]').forEach((element) => {
    if (element.closest('[data-language-switch]')) return;
    const attribute = element.matches('meta') ? 'content' : 'aria-label';
    if (!originalAttributes.has(element)) originalAttributes.set(element, element.getAttribute(attribute));
    element.setAttribute(attribute, translateValue(originalAttributes.get(element), language));
  });
}

/** Apply a supported language and remember the visitor's selection when storage is available. */
function setSiteLanguage(language) {
  if (language !== 'tr' && language !== 'en') return;
  document.documentElement.lang = language;
  translateText(language);
  translateAttributes(language);
  if (typeof describePaper === "function") describePaper();
  if (languageToggle) {
    const nextLanguageLabel = language === 'tr' ? 'İngilizceye geç' : 'Switch to Turkish';
    const flag = languageToggle.querySelector('img');
    if (flag) flag.src = language === 'tr' ? 'images/flag-tr.svg' : 'images/flag-gb.svg';
    languageToggle.lang = language;
    languageToggle.setAttribute('aria-label', nextLanguageLabel);
    languageToggle.title = nextLanguageLabel;
  }
  try { localStorage.setItem(languageStorageKey, language); } catch { /* Storage can be disabled. */ }
}

if (languageToggle) {
  languageToggle.addEventListener('click', () => {
    setSiteLanguage(document.documentElement.lang === 'tr' ? 'en' : 'tr');
  });
}
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem(languageStorageKey) || 'en'; } catch { /* Use the default. */ }
setSiteLanguage(savedLanguage === 'tr' ? 'tr' : 'en');
