import CatFishingOnMoon from "@/components/catfishingonmoon";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f6f3ea] to-[#fdfcf8]">
      <div className="grid min-h-screen w-full md:grid-cols-2">

        {/* LEFT SECTION (Animasi + Teks) */}
        <div className="order-1 flex flex-col justify-center bg-[#faf6ea] px-6 py-10 md:order-none md:px-16">
          <CatFishingOnMoon />

          <h1 className="mb-6 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Kelola Tugas <br /> dengan Lebih Teratur
          </h1>

          <p className="mb-8 max-w-md text-base text-gray-700 leading-relaxed">
            Aplikasi pencatatan tugas yang membantu Anda tetap fokus,
            produktif, dan terorganisir setiap hari.
          </p>

          <ul className="space-y-4 text-gray-800">
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black"></span>
              Buat dan kelola daftar tugas pribadi
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black"></span>
              Simpan catatan penting secara aman
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black"></span>
              Akses data kapan saja dan di mana saja
            </li>
          </ul>
        </div>

        {/* RIGHT SECTION (FORM) */}
        <div className="order-2 flex items-center justify-center px-6 py-10 md:order-none md:px-16">
          <div className="w-full max-w-md">

            {/* 🔙 ARROW LEFT (SAMA KAYAK LOGIN) */}
            <Link
              href="/login"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-black"
            >
              <ArrowLeft size={18} />
              Kembali
            </Link>

            <h2 className="mb-2 text-3xl font-semibold text-gray-900">
              Buat Akun
            </h2>
            <p className="mb-8 text-sm text-gray-600">
              Isi data berikut untuk mulai menggunakan aplikasi
            </p>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Nama lengkap"
                className="w-full rounded-xl border px-4 py-3 text-sm"
              />
              <input
                type="email"
                placeholder="Email aktif"
                className="w-full rounded-xl border px-4 py-3 text-sm"
              />
              <input
                type="password"
                placeholder="Minimal 8 karakter"
                className="w-full rounded-xl border px-4 py-3 text-sm"
              />
              <input
                type="password"
                placeholder="Ulangi kata sandi"
                className="w-full rounded-xl border px-4 py-3 text-sm"
              />

              <Link href="/login" className="block">
                <button className="w-full rounded-xl bg-black py-3 text-sm font-semibold text-white">
                  Daftar Sekarang
                </button>
              </Link>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Sudah punya akun?{" "}
              <Link href="/login" className="font-semibold text-black">
                Masuk
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
