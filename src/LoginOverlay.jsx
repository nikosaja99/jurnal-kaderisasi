import { useEffect, useState } from "react";
import { ArrowRight, Lock, LogOut, ShieldCheck, User, X } from "lucide-react";

const OJS_LOGIN_PAGE = "/ojs/index.php/index/en/login";
const OJS_SIGN_IN = "/ojs/index.php/index/en/login/signIn";
const OJS_SIGN_OUT = "/ojs/index.php/index/en/login/signOut";
const OJS_DASHBOARD = "/ojs/index.php/jurnal/en/dashboard";
const OJS_REGISTER = "/ojs/index.php/jurnal/en/user/register";

/**
 * Halaman login (overlay) — gerbang untuk memulai pengiriman naskah.
 * Mengautentikasi langsung ke sesi OJS, lalu mengarahkan ke halaman tujuan.
 *
 * - Belum masuk : menampilkan form login.
 * - Sudah masuk : menampilkan panel konfirmasi (lanjut / keluar),
 *   sehingga klik "Daftar sebagai penulis" tidak direbut auto-redirect.
 *
 * @param {object} props
 * @param {() => void} props.onClose Tutup overlay.
 * @param {string} props.target URL OJS yang dibuka setelah login berhasil.
 */
export default function LoginOverlay({ onClose, target = OJS_DASHBOARD }) {
  // undefined = sedang mengecek sesi; null = belum masuk; string = username aktif
  const [sessionUser, setSessionUser] = useState(undefined);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Cek sesi OJS saat overlay dibuka (tanpa auto-redirect).
  useEffect(() => {
    let active = true;
    fetch(OJS_DASHBOARD, { credentials: "same-origin" })
      .then((res) => res.text())
      .then((html) => {
        if (!active) return;
        const m = html.match(/pkp\.currentUser = \{[^}]*"username":"([^"]+)"/);
        setSessionUser(m ? m[1] : null);
      })
      .catch(() => {
        if (active) setSessionUser(null);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    setLoading(true);
    setError("");
    try {
      await fetch(OJS_SIGN_OUT, {
        credentials: "same-origin",
        redirect: "manual",
      });
      setSessionUser(null);
      setUsername("");
      setPassword("");
    } catch {
      setError("Gagal keluar dari sesi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  // "Daftar sebagai penulis" dari kondisi sudah login:
  // sesi ditutup dulu, baru halaman register OJS dibuka (register
  // hanya ditampilkan untuk pengunjung yang belum masuk).
  async function handleRegisterNew() {
    setLoading(true);
    setError("");
    try {
      await fetch(OJS_SIGN_OUT, {
        credentials: "same-origin",
        redirect: "manual",
      });
      window.location.href = OJS_REGISTER;
    } catch {
      setLoading(false);
      setError("Gagal membuka halaman pendaftaran. Silakan coba lagi.");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      // 1. Ambil CSRF token dari halaman login OJS.
      const page = await fetch(OJS_LOGIN_PAGE, { credentials: "same-origin" });
      const html = await page.text();
      const token =
        (html.match(/name="csrfToken" value="([^"]+)"/) || [])[1] ||
        (html.match(/name="csrf-token" content="([a-zA-Z0-9]+)"/) || [])[1];
      if (!token) throw new Error("csrf-token tidak ditemukan");

      // 2. Kirim kredensial ke OJS (csrfToken wajib di body).
      const body = new URLSearchParams({
        csrfToken: token,
        source: target,
        username: username.trim(),
        password,
        remember: remember ? "1" : "0",
      });
      await fetch(OJS_SIGN_IN, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        redirect: "manual",
      });

      // 3. Verifikasi sesi, lalu arahkan ke tujuan.
      const check = await fetch(OJS_DASHBOARD, {
        credentials: "same-origin",
      });
      const checkHtml = await check.text();
      const m = checkHtml.match(
        /pkp\.currentUser = \{[^}]*"username":"([^"]+)"/
      );
      if (m) {
        window.location.href = target;
        return;
      }
      setError("Username atau password salah. Silakan coba lagi.");
    } catch {
      setError("Gagal terhubung ke server. Periksa koneksi Anda.");
    } finally {
      setLoading(false);
    }
  }

  const targetLabel = target.includes("submission")
    ? "Halaman Pengiriman"
    : "Dashboard";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001f3f]/95 px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Masuk ke akun"
    >
      <div className="relative w-full max-w-md bg-white shadow-2xl">
        {/* Tombol tutup */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup halaman login"
          className="absolute right-4 top-4 z-10 p-1 text-slate-400 transition hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Kepala */}
        <div className="bg-[#001f3f] px-7 py-7 sm:px-9">
          <div className="flex h-11 w-11 items-center justify-center border border-[#ffcc00] text-xs font-black text-[#ffcc00]">
            PMII
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#ffcc00]">
            Jurnal Kaderisasi
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {sessionUser ? "Akun Anda Aktif" : "Masuk untuk Mengirim Naskah"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {sessionUser
              ? "Sesi OJS Anda masih berlaku di perangkat ini."
              : "Gunakan akun OJS Anda. Belum punya akun? Daftarkan diri sebagai penulis."}
          </p>
        </div>

        {/* --- Sedang memeriksa sesi --- */}
        {sessionUser === undefined && (
          <div className="flex items-center gap-3 px-7 py-10 text-sm font-semibold text-slate-500 sm:px-9">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-[#c49b00]" />
            Memeriksa sesi...
          </div>
        )}

        {/* --- Sudah masuk --- */}
        {typeof sessionUser === "string" && (
          <div className="px-7 py-7 sm:px-9">
            <div className="flex items-center gap-3 border border-slate-200 bg-slate-50 px-4 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#001f3f] text-sm font-bold text-[#ffcc00]">
                {sessionUser.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#001f3f]">
                  {sessionUser}
                </p>
                <p className="text-xs text-slate-500">Sesi aktif di OJS</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                window.location.href = target;
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#ffcc00] px-5 py-4 text-sm font-bold text-[#001f3f] transition hover:bg-[#f0bd00]"
            >
              Lanjutkan ke {targetLabel} <ArrowRight size={17} />
            </button>

            <button
              type="button"
              onClick={handleRegisterNew}
              disabled={loading}
              className="mt-3 flex w-full items-center justify-center gap-2 border border-[#001f3f] px-5 py-4 text-sm font-bold text-[#001f3f] transition hover:bg-[#001f3f] hover:text-white disabled:opacity-60"
            >
              Daftar sebagai penulis (akun baru)
              {!loading && <ArrowRight size={16} />}
              {loading && "Membuka..."}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loading}
              className="mt-3 flex w-full items-center justify-center gap-2 border border-slate-300 px-5 py-4 text-sm font-bold text-slate-600 transition hover:border-slate-400 hover:text-[#001f3f] disabled:opacity-60"
            >
              <LogOut size={16} />
              {loading ? "Keluar..." : "Daftar keluar"}
            </button>

            <p className="mt-5 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
              Ingin memakai akun lain? Pilih "Daftar keluar" terlebih dahulu,
              lalu masuk atau daftar sebagai penulis baru.
            </p>

            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <button
                type="button"
                onClick={onClose}
                className="font-semibold text-slate-500 hover:text-[#8a6b00]"
              >
                Batal
              </button>
            </div>
          </div>
        )}

        {/* --- Form login --- */}
        {sessionUser === null && (
          <form onSubmit={handleSubmit} className="px-7 py-7 sm:px-9">
            {error && (
              <p
                role="alert"
                className="mb-5 border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
              >
                {error}
              </p>
            )}

            <label
              htmlFor="login-username"
              className="block text-xs font-bold uppercase tracking-[0.15em] text-[#001f3f]"
            >
              Username atau Email
            </label>
            <div className="mt-2 flex items-center border border-slate-300 bg-white focus-within:border-[#c49b00]">
              <User size={17} className="ml-3 shrink-0 text-slate-400" />
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="mis. author1"
                className="w-full border-0 bg-transparent px-3 py-3 text-sm text-[#001f3f] outline-none placeholder:text-slate-400"
              />
            </div>

            <label
              htmlFor="login-password"
              className="mt-5 block text-xs font-bold uppercase tracking-[0.15em] text-[#001f3f]"
            >
              Password
            </label>
            <div className="mt-2 flex items-center border border-slate-300 bg-white focus-within:border-[#c49b00]">
              <Lock size={17} className="ml-3 shrink-0 text-slate-400" />
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={64}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border-0 bg-transparent px-3 py-3 text-sm text-[#001f3f] outline-none placeholder:text-slate-400"
              />
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 accent-[#ffcc00]"
              />
              Ingat saya di perangkat ini
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#ffcc00] px-5 py-4 text-sm font-bold text-[#001f3f] transition hover:bg-[#f0bd00] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memverifikasi..." : "Masuk & Mulai Pengiriman"}
              {!loading && <ArrowRight size={17} />}
            </button>

            <div className="mt-5 flex items-center justify-between gap-3 text-sm">
              <button
                type="button"
                onClick={onClose}
                className="font-semibold text-slate-500 hover:text-[#8a6b00]"
              >
                Batal
              </button>
              <a
                href={OJS_REGISTER}
                className="font-semibold text-[#001f3f] hover:text-[#8a6b00]"
              >
                Daftar sebagai penulis
              </a>
            </div>

            <p className="mt-6 flex items-start gap-2 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
              <ShieldCheck size={15} className="mt-0.5 shrink-0" />
              Sesi aman melalui Open Journal Systems (OJS) PC PMII Kota Bandung.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
