import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  const discounted = products
    .filter((p) => p.oldPrice)
    .sort((a, b) => b.oldPrice! / b.price - a.oldPrice! / a.price)
    .slice(0, 4);

  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const maxDiscount = Math.max(
    ...discounted.map((p) => Math.round((1 - p.price / p.oldPrice!) * 100)),
  );

  return (
    <div className="flex w-screen max-w-6xl flex-col gap-14 px-4 py-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-orange-600 to-blue-800 px-6 py-14 text-white shadow-xl md:px-12 md:py-20">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-yellow-300/20" />

        <div className="relative flex max-w-xl flex-col gap-5">
          <span className="w-fit rounded-full bg-white/20 px-4 py-1 text-sm font-semibold backdrop-blur">
            🔥 Winter sale has started
          </span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Trending products, <br />
            <span className="text-yellow-300">up to -{maxDiscount}%</span> off
          </h1>
          <p className="text-base text-white/85 md:text-lg">
            From phones to fashion, fragrances to watches — the most loved brands in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-white px-6 py-3 font-bold text-orange-600 shadow-md transition hover:bg-yellow-300 hover:text-blue-900"
            >
              Start shopping
            </Link>
            <Link
              href="/about"
              className="rounded-xl border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              About us
            </Link>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              href="/products"
              className="rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-600"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Deals of the day</h2>
            <p className="text-sm text-gray-500">Products with the biggest discounts</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-orange-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {discounted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { icon: "🚚", title: "Free delivery", text: "On all orders" },
          { icon: "↩️", title: "14-day returns", text: "No questions asked" },
          { icon: "🛡️", title: "Authentic products", text: "From official brands" },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
              {item.icon}
            </span>
            <div>
              <p className="font-bold text-gray-900">{item.title}</p>
              <p className="text-sm text-gray-500">{item.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Most loved</h2>
            <p className="text-sm text-gray-500">Highest rated products</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-orange-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {topRated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
