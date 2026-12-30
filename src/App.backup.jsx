import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Menu,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";

const articles = [
  {
    title: "Kaderisasi PMII dalam Menghadapi Transformasi Sosial dan Digital",
    author: "Tim Penulis",
    category: "Kaderisasi",
    abstract:
      "Kajian mengenai penguatan sistem kaderisasi mahasiswa Islam dalam merespons perubahan sosial, teknologi, dan dinamika gerakan.",
    keywords: ["Kaderisasi", "PMII", "Transformasi Digital"],
  },
  {
    title: "Pendidikan Kritis dan Pembentukan Karakter Kader Pergerakan",
    author: "Tim Penulis",
    category: "Pendidikan",
    abstract:
      "Pembahasan tentang pendidikan kritis sebagai instrumen pembentukan karakter, nalar intelektual, dan keberpihakan sosial kader.",
    keywords: ["Pendidikan", "Kader", "Gerakan Mahasiswa"],
  },
  {
    title: "Tradisi Intelektual dalam Gerakan Mahasiswa Islam",
    author: "Tim Penulis",
    category: "Intelektual",
    abstract:
      "Analisis peran tradisi membaca, berdiskusi, menulis, dan riset dalam membangun kultur intelektual organisasi mahasiswa.",
    keywords: ["Intelektual", "Mahasiswa", "Gerakan"],
  },
];

function App() {
  const [open, setOpen] = useState(false);

  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Focus & Scope", "#scope"],
    ["Editorial Team", "#editorial"],
    ["Current Issue", "#current"],
    ["Archives", "#archives"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#001f3f] text-sm font-black text-[#ffcc00]">
              PMII
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-[#001f3f]">Jurnal Kaderisasi</p>
              <p className="text-xs text-slate-500">PC PMII Kota Bandung</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-medium text-slate-600 transition hover:text-[#001f3f]">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a href="#archives" className="rounded-lg px-4 py-2 text-sm font-semibold text-[#001f3f] hover:bg-slate-100">
              Login
            </a>
            <a href="#submit" className="rounded-lg bg-[#ffcc00] px-4 py-2 text-sm font-bold text-[#001f3f] shadow-sm hover:brightness-95">
              Submit Paper
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-[#001f3f] lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {nav.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {label}
                </a>
              ))}
              <a href="#submit" className="mt-2 rounded-lg bg-[#ffcc00] px-4 py-3 text-center text-sm font-bold text-[#001f3f]">
                Submit Paper
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-[#001f3f]">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#ffcc00]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffcc00]/30 bg-[#ffcc00]/10 px-3 py-1.5 text-xs font-semibold text-[#ffcc00]">
                <ShieldCheck size={14} />
                Jurnal Ilmiah PC PMII Kota Bandung
              </div>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Jurnal Kaderisasi
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Ruang ilmiah untuk mengembangkan gagasan, penelitian, dan refleksi kritis mengenai kaderisasi,
                pendidikan, gerakan mahasiswa, dan kehidupan sosial.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ffcc00] px-5 py-3.5 font-bold text-[#001f3f]">
                  Submit Paper <ArrowRight size={18} />
                </a>
                <a href="#current" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 font-semibold text-white hover:bg-white/10">
                  Current Issue
                </a>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-7">
                <Stat value="01" label="Volume Aktif" />
                <Stat value="02" label="Issue / Tahun" />
                <Stat value="Open" label="Access" />
              </div>
            </div>

            <div className="flex items-center lg:justify-end">
              <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffcc00]">Call for Papers</p>
                <h2 className="mt-3 text-2xl font-bold text-white">Mari menulis, meneliti, dan menggerakkan gagasan.</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Jurnal Kaderisasi membuka ruang bagi kader, akademisi, praktisi, dan peneliti untuk berkontribusi
                  dalam kajian yang relevan dengan fokus jurnal.
                </p>
                <a href="#submit" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#ffcc00]">
                  Panduan Pengiriman <ChevronRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#001f3f]">About the Journal</p>
              <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">Membangun tradisi ilmiah dalam kaderisasi.</h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                Jurnal Kaderisasi merupakan media publikasi ilmiah PC PMII Kota Bandung yang diarahkan menjadi ruang
                pertukaran pengetahuan mengenai kaderisasi dan dinamika gerakan mahasiswa Islam.
              </p>
              <p>
                Publikasi dikelola melalui proses editorial dan peer review untuk menjaga kualitas akademik,
                transparansi, dan integritas publikasi.
              </p>
            </div>
          </div>
        </section>

        <section id="current" className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-[#001f3f]">Current Issue</p>
                <h2 className="mt-2 text-3xl font-black text-slate-900">Volume 1, Nomor 1 · 2026</h2>
              </div>
              <a href="#archives" className="inline-flex items-center gap-1 text-sm font-bold text-[#001f3f]">
                Lihat arsip <ArrowRight size={16} />
              </a>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {articles.map((article, index) => (
                <ArticleCard key={article.title} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="scope" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="rounded-3xl bg-[#001f3f] p-7 sm:p-10">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-widest text-[#ffcc00]">Focus & Scope</p>
              <h2 className="mt-3 text-3xl font-black text-white">Kajian kaderisasi, gerakan, dan masyarakat.</h2>
              <p className="mt-4 leading-8 text-slate-300">
                Ruang lingkup jurnal mencakup studi kaderisasi, pendidikan Islam, gerakan mahasiswa, pemikiran
                sosial-politik, organisasi kemahasiswaan, transformasi digital, serta isu masyarakat yang relevan.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {["Kaderisasi", "Pendidikan", "Gerakan Mahasiswa", "Pemikiran Sosial"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-semibold text-white">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="editorial" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-[#001f3f]">Editorial Team</p>
                <h2 className="mt-3 text-3xl font-black">Dikelola secara kolektif dan profesional.</h2>
              </div>
              <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
                <TeamCard role="Editor-in-Chief" name="Nama Editor" />
                <TeamCard role="Managing Editor" name="Nama Editor" />
                <TeamCard role="Section Editor" name="Nama Editor" />
                <TeamCard role="Reviewer Coordinator" name="Nama Pengelola" />
              </div>
            </div>
          </div>
        </section>

        <section id="archives" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_.7fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#001f3f]">Indexing & Access</p>
              <h2 className="mt-3 text-3xl font-black">Terbuka untuk pembaca dan komunitas ilmiah.</h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Google Scholar", "GARUDA", "Crossref / DOI", "ORCID"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
                    <div className="rounded-xl bg-[#001f3f] p-2 text-[#ffcc00]"><ExternalLink size={16} /></div>
                    <span className="font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div id="submit" className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <BookOpen className="text-[#001f3f]" size={28} />
              <h3 className="mt-4 text-xl font-black">Informasi Jurnal</h3>
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-900">e-ISSN:</span> Akan ditambahkan</p>
                <p><span className="font-semibold text-slate-900">p-ISSN:</span> Akan ditambahkan</p>
                <p><span className="font-semibold text-slate-900">Frekuensi:</span> 2 edisi per tahun</p>
                <p><span className="font-semibold text-slate-900">Publisher:</span> PC PMII Kota Bandung</p>
              </div>
              <a href="#contact" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#ffcc00] px-5 py-3 font-bold text-[#001f3f]">
                <FileText size={17} /> Submit Paper
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#001f3f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <p className="text-lg font-black text-white">Jurnal Kaderisasi</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
              Platform publikasi ilmiah PC PMII Kota Bandung untuk memperkuat tradisi riset, kaderisasi, dan pertukaran gagasan.
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Quick Links</p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#scope" className="hover:text-white">Focus & Scope</a>
              <a href="#editorial" className="hover:text-white">Editorial Team</a>
              <a href="#archives" className="hover:text-white">Archives</a>
            </div>
          </div>
          <div>
            <p className="font-bold text-white">Contact</p>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              PC PMII Kota Bandung<br />
              Bandung, Jawa Barat<br />
              Indonesia
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">
          © 2026 Jurnal Kaderisasi · PC PMII Kota Bandung
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-xl font-black text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
    </div>
  );
}

function ArticleCard({ article, index }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-[#001f3f]/5 px-3 py-1 text-xs font-bold text-[#001f3f]">{article.category}</span>
        <span className="text-xs font-medium text-slate-400">Article {String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold leading-8 text-slate-900 group-hover:text-[#001f3f]">{article.title}</h3>
      <p className="mt-3 text-sm font-medium text-slate-500">{article.author}</p>
      <p className="mt-4 text-sm leading-7 text-slate-600">{article.abstract}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {article.keywords.map((keyword) => (
          <span key={keyword} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{keyword}</span>
        ))}
      </div>
      <button className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#001f3f]">
        Read Article <ArrowRight size={16} />
      </button>
    </article>
  );
}

function TeamCard({ role, name }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{role}</p>
      <p className="mt-2 font-bold text-slate-900">{name}</p>
    </div>
  );
}

export default App;