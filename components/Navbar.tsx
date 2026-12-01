import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur">
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-orange-600 to-blue-800" />
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-blue-800 text-sm font-extrabold text-white shadow-md transition group-hover:scale-105">
            TY
          </span>
          <span className="bg-gradient-to-r from-orange-600 to-blue-800 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
            Trend Yol
          </span>
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Link
            className="rounded-xl bg-orange-600 px-5 py-2 text-white shadow-md transition hover:bg-orange-700"
            href="/products"
          >
            Products
          </Link>
          <Link
            className="rounded-xl border border-gray-200 bg-white px-5 py-2 text-gray-700 shadow-sm transition hover:border-orange-500 hover:text-orange-600"
            href="/about"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
