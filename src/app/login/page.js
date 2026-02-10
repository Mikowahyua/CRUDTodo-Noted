import Link from "next/link";
import NarutoGreets from "@/components/NarutoGreets";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f6f3ea] to-[#fdfcf8]">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="flex flex-col justify-center bg-[#faf6ea] px-6 py-10 md:px-16">
          <div className="mb-6">
            <NarutoGreets />
          </div>

          <h1 className="mb-6 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Selamat Datang <br /> Kembali
          </h1>

          <p className="mb-8 max-w-md text-sm sm:text-base text-gray-700 leading-relaxed">
            Masuk untuk melanjutkan pengelolaan tugas dan catatan
            Anda secara teratur dan efisien.
          </p>

          <ul className="space-y-3 sm:space-y-4 text-gray-800 text-sm sm:text-base">
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black" />
              Akses daftar tugas pribadi
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black" />
              Kelola catatan penting
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black" />
              Tetap produktif setiap hari
            </li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center px-6 py-10 md:px-16">
          <div className="w-full max-w-md">

            {/* 🔙 ARROW LEFT DI ATAS MASUK */}
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-black"
            >
              <ArrowLeft size={18} />
              Kembali
            </Link>

            <h2 className="mb-2 text-2xl sm:text-3xl font-semibold text-gray-900">
              Masuk
            </h2>
            <p className="mb-8 text-sm text-gray-600">
              Silakan masuk menggunakan akun Anda
            </p>

            <form className="space-y-5">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Alamat Email
                </label>
                <input
                  type="email"
                  placeholder="Email aktif"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" className="rounded border-gray-300" />
                  Ingat saya
                </label>
                <a href="#" className="text-black font-medium hover:underline">
                  Lupa kata sandi?
                </a>
              </div>

              <Link href="/noted" className="block">
                <button
                  type="button"
                  className="mt-2 w-full rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Masuk
                </button>
              </Link>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Belum memiliki akun?{" "}
              <Link
                href="/register"
                className="font-semibold text-black hover:underline"
              >
                Daftar
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
