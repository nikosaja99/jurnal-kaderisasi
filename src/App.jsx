
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  LibraryBig,
  Menu,
  Quote,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import LoginOverlay from "./LoginOverlay";

// Halaman tujuan OJS setelah login berhasil
const OJS_DASHBOARD = "/ojs/index.php/jurnal/en/dashboard";
const OJS_SUBMISSION = "/ojs/index.php/jurnal/en/submission";

const articles = [
  {
    category: "KADERISASI",
    title:
      "Rekonstruksi Sistem Kaderisasi PMII dalam Menghadapi Transformasi Sosial",
    authors: "Tim Penulis",
    date: "2026",
    abstract:
      "Telaah kritis terhadap pengembangan sistem kaderisasi yang adaptif, reflektif, dan relevan dengan perubahan sosial kontemporer.",
    keywords: ["Kaderisasi", "Transformasi Sosial", "PMII"],
  },
  {
    category: "PENDIDIKAN",
    title:
      "Pendidikan Kritis sebagai Fondasi Pembentukan Intelektual Kader",
    authors: "Tim Penulis",
    date: "2026",
    abstract:
      "Eksplorasi pendidikan kritis dalam membangun nalar reflektif, kesadaran sosial, dan tradisi intelektual mahasiswa.",
    keywords: ["Pendidikan Kritis", "Intelektual", "Mahasiswa"],
  },
  {
    category: "GERAKAN SOSIAL",
    title:
      "Gerakan Mahasiswa Islam dan Tantangan Perubahan Masyarakat Digital",
    authors: "Tim Penulis",
    date: "2026",
    abstract:
      "Analisis mengenai posisi gerakan mahasiswa Islam dalam merespons perkembangan teknologi dan dinamika masyarakat.",
    keywords: ["Gerakan Mahasiswa", "Digital", "Masyarakat"],
  },
];

const navigation = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Fokus Kajian", href: "#scope" },
  { label: "Tim Editorial", href: "#editorial" },
  { label: "Edisi Terbit", href: "#current" },
  { label: "Arsip", href: "#archives" },
];

const topics = [
  {
    number: "01",
    title: "Kaderisasi",
    description:
      "Sistem kaderisasi, pengembangan kapasitas, ideologi, dan kepemimpinan.",
  },
  {
    number: "02",
    title: "Pendidikan Islam",
    description:
      "Pemikiran pendidikan, tradisi intelektual, dan pembentukan karakter.",
  },
  {
    number: "03",
    title: "Gerakan Mahasiswa",
    description:
      "Dinamika organisasi, aktivisme, demokrasi, dan gerakan sosial.",
  },
  {
    number: "04",
    title: "Sosial dan Humaniora",
    description:
      "Kajian masyarakat, kebudayaan, politik, dan transformasi digital.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-[#ffcc00]" : "text-[#8a6b00]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#001f3f]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-7 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function ArticleCard({ article, index }) {
  return (
    <article className="group flex h-full flex-col border-t-2 border-slate-200 bg-white pt-6 transition hover:border-[#c49b00]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold tracking-[0.15em] text-[#8a6b00]">
          {article.category}
        </span>
        <span className="text-xs text-slate-400">
          ARTIKEL {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold leading-8 text-[#001f3f] transition group-hover:text-[#8a6b00]">
        {article.title}
      </h3>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <Users size={14} />
          {article.authors}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} />
          {article.date}
        </span>
      </div>

      <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">
        {article.abstract}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {article.keywords.map((keyword) => (
          <span
            key={keyword}
            className="border border-slate-200 px-2.5 py-1 text-xs text-slate-600"
          >
            {keyword}
          </span>
        ))}
      </div>

      <a
        href="#submit"
        className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-bold text-[#001f3f] transition hover:text-[#8a6b00]"
      >
        Baca artikel <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [articleList, setArticleList] = useState(articles);
  // null = halaman login tertutup; berisi URL tujuan OJS saat terbuka
  const [loginTarget, setLoginTarget] = useState(null);

  // Ambil artikel terbit dari OJS; fallback ke data statis bila endpoint tidak tersedia
  useEffect(() => {
    let active = true;
    fetch("/ojs/index.php/jurnal/reactapi/articles")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) setArticleList(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filteredArticles = articleList.filter((article) =>
    `${article.title} ${article.category} ${article.abstract} ${article.keywords.join(" ")}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-[#f7f8fa] font-sans text-slate-800">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
            <a href="#home" onClick={() => setSelectedArticle(null)} className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border border-[#ffcc00] bg-[#001f3f] text-xs font-black text-[#ffcc00]">PMII</div>
              <div>
                <p className="font-bold leading-tight text-[#001f3f]">Jurnal Kaderisasi</p>
                <p className="mt-1 text-xs text-slate-500">PC PMII Kota Bandung</p>
              </div>
            </a>
            <button type="button" onClick={() => setSelectedArticle(null)} className="inline-flex items-center gap-2 border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#001f3f] transition hover:border-[#001f3f]">
              <ArrowRight size={16} className="rotate-180" /> Kembali ke jurnal
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16 lg:px-8">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-500" aria-label="Breadcrumb">
            <button type="button" onClick={() => setSelectedArticle(null)} className="hover:text-[#8a6b00]">Beranda</button>
            <ArrowRight size={12} />
            <span>Edisi Terbit</span>
            <ArrowRight size={12} />
            <span className="text-[#001f3f]">Detail Artikel</span>
          </nav>

          <article className="border border-slate-200 bg-white">
            <div className="border-b border-slate-200 bg-[#001f3f] px-6 py-8 text-white sm:px-10 sm:py-10">
              <span className="inline-flex items-center gap-2 border border-[#ffcc00]/40 px-3 py-2 text-xs font-bold tracking-[0.12em] text-[#ffcc00]">
                <BookOpen size={14} /> {selectedArticle.category}
              </span>
              <h1 className="mt-6 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">{selectedArticle.title}</h1>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2"><Users size={16} /> {selectedArticle.authors}</span>
                <span className="inline-flex items-center gap-2"><CalendarDays size={16} /> {selectedArticle.date}</span>
              </div>
            </div>

            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_250px]">
              <div>
                <section>
                  <h2 className="text-lg font-bold text-[#001f3f]">Abstrak</h2>
                  <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">{selectedArticle.abstract}</p>
                </section>
                <section className="mt-9 border-t border-slate-200 pt-7">
                  <h2 className="text-lg font-bold text-[#001f3f]">Kata kunci</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedArticle.keywords.map((keyword) => <span key={keyword} className="border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">{keyword}</span>)}
                  </div>
                </section>
                <div className="mt-9 border-l-2 border-[#ffcc00] bg-amber-50 p-4 text-sm leading-6 text-slate-600">
                  Konten ini masih merupakan data contoh untuk rancangan antarmuka. Naskah lengkap dan PDF resmi perlu dimasukkan setelah artikel diterbitkan melalui OJS.
                </div>
              </div>

              <aside className="h-fit border border-slate-200 bg-[#f8fafc] p-5">
                <h2 className="font-bold text-[#001f3f]">Informasi artikel</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div><dt className="text-xs text-slate-500">Penerbit</dt><dd className="mt-1 font-medium text-slate-700">PC PMII Kota Bandung</dd></div>
                  <div><dt className="text-xs text-slate-500">Tahun</dt><dd className="mt-1 font-medium text-slate-700">{selectedArticle.date}</dd></div>
                  <div><dt className="text-xs text-slate-500">DOI</dt><dd className="mt-1 text-slate-500">Belum tersedia</dd></div>
                  <div><dt className="text-xs text-slate-500">PDF</dt><dd className="mt-1 text-slate-500">Belum diunggah</dd></div>
                </dl>
                <button type="button" disabled className="mt-6 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 bg-slate-200 px-4 py-3 text-sm font-bold text-slate-500" title="PDF resmi belum tersedia">
                  <Download size={16} /> PDF belum tersedia
                </button>
                <p className="mt-3 text-xs leading-5 text-slate-500">Tautan PDF dan DOI akan diaktifkan setelah data publikasi resmi tersedia di OJS.</p>
              </aside>
            </div>
          </article>
        </main>

        <footer className="bg-[#00152b] px-5 py-6 text-center text-xs text-slate-400">© 2026 Jurnal Kaderisasi · PC PMII Kota Bandung</footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Informasi penerbit */}
      <div className="bg-[#00152b] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="flex items-center gap-2 text-slate-300">
            <Globe2 size={13} className="text-[#ffcc00]" />
            Jurnal ilmiah · PC PMII Kota Bandung
          </p>
          <p className="text-slate-400">
            Publikasi ilmiah dan pengembangan tradisi intelektual
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="#home" className="flex shrink-0 items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-[#ffcc00] bg-[#001f3f] text-xs font-black tracking-tight text-[#ffcc00]">
              PMII
            </div>
            <div>
              <p className="text-base font-bold leading-tight text-[#001f3f]">
                Jurnal Kaderisasi
              </p>
              <p className="mt-1 text-xs text-slate-500">
                PC PMII Kota Bandung
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-semibold text-slate-600 transition hover:text-[#8a6b00]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Buka pencarian artikel"
              className="p-2 text-[#001f3f] transition hover:text-[#8a6b00]"
            >
              <Search size={19} />
            </button>
            <a
              href="#login"
              onClick={(e) => {
                e.preventDefault();
                setLoginTarget(OJS_DASHBOARD);
              }}
              className="px-3 py-2 text-sm font-semibold text-[#001f3f] hover:text-[#8a6b00]"
            >
              Masuk
            </a>
            <a
              href="#login"
              onClick={(e) => {
                e.preventDefault();
                setLoginTarget(OJS_SUBMISSION);
              }}
              className="bg-[#ffcc00] px-4 py-3 text-sm font-bold text-[#001f3f] transition hover:bg-[#f0bd00]"
            >
              Kirim Naskah <ArrowUpRight className="ml-1 inline" size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            className="p-2 text-[#001f3f] lg:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {searchOpen && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="mx-auto flex max-w-3xl items-center gap-3">
              <Search size={19} className="shrink-0 text-slate-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cari judul artikel, topik, atau kata kunci..."
                aria-label="Cari artikel"
                className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  document
                    .getElementById("current")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="shrink-0 text-xs font-bold text-[#001f3f]"
              >
                Lihat hasil
              </button>
            </div>
          </div>
        )}

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-slate-100 py-3 text-sm font-semibold text-slate-700 hover:text-[#8a6b00]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#login"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  setLoginTarget(OJS_SUBMISSION);
                }}
                className="mt-4 bg-[#ffcc00] px-4 py-3 text-center text-sm font-bold text-[#001f3f]"
              >
                Kirim Naskah
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="relative overflow-hidden bg-[#001f3f]">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[440px] w-[440px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[300px] w-[300px] rounded-full border border-[#ffcc00]/15" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 border border-[#ffcc00]/40 px-3 py-2 text-xs font-semibold tracking-wide text-[#ffcc00]">
                <ShieldCheck size={16} />
                RUANG PUBLIKASI ILMIAH
              </div>

              <p className="mb-4 text-sm font-medium tracking-[0.18em] text-slate-300">
                JURNAL ILMIAH PC PMII KOTA BANDUNG
              </p>

              <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Jurnal
                <br />
                <span className="text-[#ffcc00]">Kaderisasi.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Ruang akademik untuk menelaah kaderisasi, pendidikan,
                pemikiran kritis, dan dinamika gerakan mahasiswa melalui
                penelitian serta pertukaran gagasan.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#submit"
                  className="inline-flex items-center justify-center gap-3 bg-[#ffcc00] px-6 py-4 text-sm font-bold text-[#001f3f] transition hover:bg-white"
                >
                  Ajukan Naskah <ArrowRight size={18} />
                </a>
                <a
                  href="#current"
                  className="inline-flex items-center justify-center gap-3 border border-white/30 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#ffcc00] hover:text-[#ffcc00]"
                >
                  Jelajahi Publikasi <ArrowDownRight size={18} />
                </a>
              </div>

              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/15 pt-6">
                <div className="pr-3">
                  <p className="text-2xl font-bold text-white">Open</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Access
                  </p>
                </div>
                <div className="border-l border-white/15 px-4">
                  <p className="text-2xl font-bold text-white">Peer</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Review
                  </p>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <p className="text-2xl font-bold text-white">OJS</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Platform Jurnal
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:pl-8">
              <div className="border border-white/15 bg-[#0b2b4c] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center bg-[#ffcc00] text-[#001f3f]">
                      <BookOpen size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Call for Papers
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Panggilan kontribusi ilmiah
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="text-[#ffcc00]" size={21} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#ffcc00]">
                  Suara, gagasan, perubahan
                </p>
                <h2 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Menulis untuk memahami. Meneliti untuk menggerakkan.
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Kami membuka ruang bagi peneliti, akademisi, kader, dan
                  praktisi untuk menyumbangkan kajian yang relevan dengan
                  ruang lingkup jurnal.
                </p>

                <a
                  href="#submit"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#ffcc00] hover:text-white"
                >
                  Pelajari pengiriman naskah <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-3 flex items-center gap-3 text-xs leading-5 text-slate-400">
                <CheckCircle2 size={16} className="shrink-0 text-[#ffcc00]" />
                Informasi publikasi mengikuti kebijakan editorial jurnal.
              </div>
            </div>
          </div>
        </section>

        {/* Tentang jurnal */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow="Tentang Jurnal"
              title="Membangun tradisi intelektual melalui publikasi ilmiah."
              description="Jurnal Kaderisasi dirancang sebagai ruang pertukaran pengetahuan dan pengembangan pemikiran kritis."
            />

            <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
              <p>
                Jurnal Kaderisasi merupakan platform publikasi ilmiah yang
                diinisiasi oleh PC PMII Kota Bandung untuk mendukung
                pengembangan kajian mengenai kaderisasi, pendidikan, gerakan
                mahasiswa, serta persoalan sosial yang relevan.
              </p>
              <p>
                Melalui publikasi karya ilmiah, jurnal ini diharapkan dapat
                memperluas dialog antarkader, akademisi, peneliti, dan
                masyarakat serta mendorong tumbuhnya tradisi membaca,
                meneliti, dan menulis.
              </p>
              <div className="flex items-start gap-4 border-l-2 border-[#ffcc00] bg-slate-50 p-5">
                <Quote size={25} className="mt-1 shrink-0 text-[#8a6b00]" />
                <p className="font-medium leading-7 text-[#001f3f]">
                  Pengetahuan tidak berhenti pada gagasan; ia tumbuh melalui
                  dialog, penelitian, dan keberanian untuk menguji pemikiran.
                </p>
              </div>
            </div>
          </div>
        </section>

       
        {/* Current issue */}
        <section
          id="current"
          className="scroll-mt-24 border-y border-slate-200 bg-[#f7f8fa]"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Publikasi Ilmiah"
                title="Edisi dan artikel terbaru"
                description="Telusuri artikel ilmiah dalam bidang kaderisasi, pendidikan, gerakan mahasiswa, dan kajian sosial."
              />

              <a
                href="#archives"
                className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[#001f3f] pb-2 text-sm font-bold text-[#001f3f] transition hover:text-[#8a6b00] md:self-auto"
              >
                Lihat semua arsip <ArrowRight size={16} />
              </a>
            </div>

            {/* Informasi edisi */}
            <div className="mt-12 grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex min-h-[280px] flex-col justify-between bg-[#001f3f] p-7 text-white sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 border border-[#ffcc00]/40 px-3 py-2 text-xs font-semibold text-[#ffcc00]">
                    <BookOpen size={15} />
                    INFORMASI EDISI
                  </span>

                  <h3 className="mt-7 text-3xl font-bold leading-tight">
                    Jurnal
                    <br />
                    Kaderisasi
                  </h3>

                  <p className="mt-3 text-sm text-slate-300">
                    PC PMII Kota Bandung
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-xs text-slate-300">
                  <Globe2 size={15} className="text-[#ffcc00]" />
                  Informasi edisi contoh untuk rancangan antarmuka
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8a6b00]">
                  Edisi yang ditampilkan
                </p>

                <h3 className="mt-3 text-2xl font-bold text-[#001f3f]">
                  Volume 1, Nomor 1
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Tahun 2026 · Status publikasi belum dikonfirmasi
                </p>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
                  Edisi ini merupakan contoh tampilan untuk menempatkan
                  informasi terbitan, deskripsi edisi, dan daftar artikel.
                  Data akhir harus disesuaikan dengan edisi resmi yang
                  diterbitkan melalui sistem OJS.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Akses</p>
                    <p className="mt-1 text-sm font-semibold text-[#001f3f]">
                      Direncanakan terbuka
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Platform</p>
                    <p className="mt-1 text-sm font-semibold text-[#001f3f]">
                      Open Journal Systems
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pencarian artikel */}
            <div className="mt-12 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8a6b00]">
                  Daftar Artikel
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#001f3f]">
                  Jelajahi penelitian
                </h3>
              </div>

              <div className="flex w-full items-center gap-3 border border-slate-300 bg-white px-4 py-3 sm:max-w-sm">
                <Search size={18} className="shrink-0 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari artikel atau kata kunci..."
                  aria-label="Cari artikel jurnal"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="text-slate-400 hover:text-[#001f3f]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                {filteredArticles.length} artikel contoh
              </p>

              <span className="text-xs text-slate-400">
                Diurutkan berdasarkan daftar tampilan
              </span>
            </div>

            <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 bg-white">
              {filteredArticles.map((article, index) => (
                <article
                  key={article.title}
                  className="grid gap-5 p-5 transition hover:bg-slate-50 sm:p-7 lg:grid-cols-[64px_1fr_auto] lg:gap-7"
                >
                  <div className="hidden h-14 w-14 items-center justify-center border border-slate-200 text-sm font-bold text-[#8a6b00] lg:flex">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a6b00]">
                        {article.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {article.date}
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold leading-7 text-[#001f3f] sm:text-xl">
                      {article.title}
                    </h4>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} />
                        {article.authors}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText size={14} />
                        Abstrak tersedia pada contoh konten
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                      {article.abstract}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {article.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start lg:justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#001f3f] transition hover:text-[#8a6b00]"
                    >
                      Detail <ArrowUpRight size={16} />
                    </button>
                  </div>
                </article>
              ))}

              {filteredArticles.length === 0 && (
                <div className="px-5 py-12 text-center">
                  <Search
                    size={28}
                    className="mx-auto text-slate-400"
                  />
                  <h4 className="mt-4 font-bold text-[#001f3f]">
                    Artikel tidak ditemukan
                  </h4>
                  <p className="mt-2 text-sm text-slate-500">
                    Coba kata kunci atau judul yang berbeda.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-4 text-sm font-bold text-[#8a6b00]"
                  >
                    Tampilkan semua artikel
                  </button>
                </div>
              )}
            </div>

            <p className="mt-6 text-xs leading-6 text-slate-500">
              Catatan: artikel, penulis, abstrak, volume, dan tahun di atas
              masih merupakan data contoh. Ganti dengan data yang telah
              diverifikasi sebelum publikasi resmi.
            </p>
          </div>
        </section>

        {/* Focus and scope */}
        <section id="scope" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
            <SectionHeading
              eyebrow="Focus & Scope"
              title="Ruang kajian yang terbuka dan multidisipliner."
              description="Fokus jurnal diarahkan pada kajian ilmiah tentang kaderisasi, pendidikan, organisasi, pemikiran, dan perubahan masyarakat."
            />

            <div className="mt-12 grid border-l border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {topics.map((topic) => (
                <article
                  key={topic.number}
                  className="border-b border-r border-slate-200 p-6 transition hover:bg-slate-50 sm:p-7"
                >
                  <p className="text-sm font-bold tracking-widest text-[#a17b00]">
                    {topic.number}
                  </p>
                  <h3 className="mt-6 text-lg font-bold text-[#001f3f]">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {topic.description}
                  </p>
                  <ArrowUpRight
                    className="mt-6 text-[#8a6b00]"
                    size={19}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial */}
        <section
          id="editorial"
          className="scroll-mt-24 border-y border-slate-200 bg-[#f7f8fa]"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
            <div>
              <SectionHeading
                eyebrow="Tim Editorial"
                title="Publikasi dengan tata kelola yang bertanggung jawab."
                description="Pengelolaan jurnal membutuhkan peran editorial, reviewer, dan penulis untuk menjaga proses publikasi."
              />
              <div className="mt-7 flex items-start gap-3 text-sm leading-7 text-slate-600">
                <GraduationCap
                  className="mt-1 shrink-0 text-[#8a6b00]"
                  size={22}
                />
                <p>
                  Nama, afiliasi, dan bidang keahlian tim editorial perlu
                  dilengkapi menggunakan data resmi pengelola jurnal.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["01", "Editor-in-Chief", "Nama editor akan ditambahkan"],
                ["02", "Managing Editor", "Nama editor akan ditambahkan"],
                ["03", "Section Editor", "Nama editor akan ditambahkan"],
                ["04", "Reviewer", "Daftar reviewer akan ditambahkan"],
              ].map(([number, role, name]) => (
                <div
                  key={number}
                  className="border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <Users size={21} className="text-[#8a6b00]" />
                    <span className="text-xs font-bold text-slate-400">
                      {number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-bold text-[#001f3f]">{role}</h3>
                  <p className="mt-2 text-sm text-slate-500">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Archives and journal info */}
        <section id="archives" className="scroll-mt-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1fr_0.8fr] lg:px-8 lg:py-24">
            <div>
              <SectionHeading
                eyebrow="Arsip & Akses"
                title="Pengetahuan yang dapat diakses lebih luas."
                description="Informasi terbitan, metadata, dan akses artikel nantinya dikelola melalui sistem jurnal OJS."
              />

              <div className="mt-8 space-y-3">
                {[
                  ["Arsip terbitan", "Jelajahi artikel berdasarkan edisi."],
                  ["Metadata artikel", "Informasi penulis dan abstrak."],
                  ["Unduhan publikasi", "Akses file artikel yang diterbitkan."],
                ].map(([title, description]) => (
                  <a
                    href="#current"
                    key={title}
                    className="group flex items-center justify-between gap-4 border-b border-slate-200 py-4"
                  >
                    <div>
                      <h3 className="font-semibold text-[#001f3f]">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="shrink-0 text-slate-400 transition group-hover:text-[#8a6b00]"
                      size={19}
                    />
                  </a>
                ))}
              </div>
            </div>

            <aside className="self-start border border-slate-200 bg-white">
              <div className="bg-[#001f3f] p-6 text-white sm:p-8">
                <BookOpen size={27} className="text-[#ffcc00]" />
                <h3 className="mt-5 text-xl font-bold">Informasi Jurnal</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Identitas bibliografis dan kebijakan publikasi.
                </p>
              </div>

              <div className="space-y-0 px-6 sm:px-8">
                {[
                  ["Penerbit", "PC PMII Kota Bandung"],
                  ["ISSN elektronik", "Belum tersedia"],
                  ["ISSN cetak", "Belum tersedia"],
                  ["Frekuensi terbit", "Perlu dikonfirmasi"],
                  ["Akses", "Direncanakan akses terbuka"],
                  ["Platform", "Open Journal Systems"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 border-b border-slate-100 py-4 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-semibold text-[#001f3f] sm:text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-6 sm:px-8">
                <p className="text-xs leading-6 text-slate-500">
                  Data identitas jurnal harus diperbarui setelah informasi
                  resmi tersedia.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Submission CTA */}
        <section id="submit" className="scroll-mt-24 bg-[#ffcc00]">
          <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#594600]">
                Kontribusi Ilmiah
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#001f3f] sm:text-4xl">
                Punya gagasan yang layak dipublikasikan?
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#3f3511]">
                Siapkan naskah dan ikuti panduan pengiriman yang ditetapkan
                oleh pengelola jurnal.
              </p>
            </div>

            <a
              href="#login"
              onClick={(e) => {
                e.preventDefault();
                setLoginTarget(OJS_SUBMISSION);
              }}
              className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#001f3f] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0b355e]"
            >
              Mulai Pengiriman <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#00152b] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr] lg:px-8">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border border-[#ffcc00] text-xs font-black text-[#ffcc00]">
                PMII
              </div>
              <div>
                <p className="font-bold">Jurnal Kaderisasi</p>
                <p className="mt-1 text-xs text-slate-400">
                  PC PMII Kota Bandung
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Ruang publikasi ilmiah untuk pengembangan pemikiran kritis,
              tradisi intelektual, dan kajian kaderisasi.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <div className="mt-5 flex flex-col gap-3">
              {navigation.slice(0, 4).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-slate-400 transition hover:text-[#ffcc00]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Pengelola</h3>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              PC PMII Kota Bandung
              <br />
              Bandung, Jawa Barat
              <br />
              Indonesia
            </p>
            <a
              href="#submit"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ffcc00] hover:text-white"
            >
              Informasi pengiriman <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>© 2026 Jurnal Kaderisasi · PC PMII Kota Bandung</p>
            <p>Rancangan antarmuka · React + Tailwind CSS</p>
          </div>
        </div>
      </footer>

      {/* Halaman login — gerbang memulai pengiriman naskah */}
      {loginTarget && (
        <LoginOverlay
          target={loginTarget}
          onClose={() => setLoginTarget(null)}
        />
      )}
    </div>
  );
}

export default App;