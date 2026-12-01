"use client";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { useState } from "react";

type SortKey = "newest" | "price-asc" | "price-desc" | "rating";

export default function ProductsPage() {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const [search, setSearch] = useState<string>("");
  const [boxCategories, setBoxCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("newest");

  const filteredProducts = products
    .filter((f) => {
      const name = f.name.toLocaleLowerCase().trim();

      const matchesCategory =
        boxCategories.length === 0 || boxCategories.includes(f.category.trim());
      const matchesName = name.includes(search.toLocaleLowerCase().trim());

      return matchesName && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.id - a.id;
    });

  const toggleCategory = (category: string) => {
    if (!category) return;
    const hasValue = boxCategories.includes(category.trim());

    if (hasValue) {
      setBoxCategories((prev) => prev.filter((f) => f !== category));
      return;
    }
    setBoxCategories((prev) => [...prev, category]);
  };

  const countOf = (category: string) =>
    products.filter((p) => p.category === category).length;

  return (
    <main className="mx-auto w-screen max-w-6xl px-4 py-8">
      {/* Başlıq */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Trending products
        </h1>
        <p className="mt-2 text-slate-500">Explore our latest products.</p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full shrink-0 lg:w-64">
          <h2 className="mb-3 text-lg font-bold text-gray-900">Categories</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:flex-col">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                className="size-5 cursor-pointer rounded accent-orange-600"
                checked={boxCategories.length === 0}
                onChange={() => setBoxCategories([])}
              />
              <span className="font-medium">All Products</span>
              <span className="text-gray-400">({products.length})</span>
            </label>
            {categories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  name={category}
                  className="size-5 cursor-pointer rounded accent-orange-600"
                  checked={boxCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
                <span className="font-medium">{category}</span>
                <span className="text-gray-400">({countOf(category)})</span>
              </label>
            ))}
          </div>
        </div>

        <section className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                value={search}
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-800 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                onChange={(value) => setSearch(value.target.value)}
              />
            </div>

            <label className="flex w-full items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm sm:w-auto">
              <span className="whitespace-nowrap text-gray-500">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="flex-1 cursor-pointer bg-transparent font-semibold text-gray-800 outline-none"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>

          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-800">
              {filteredProducts.length}
            </span>{" "}
            products found
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 bg-white px-6 py-16 text-center">
              <span className="text-5xl">🛍️</span>
              <p className="text-lg font-bold text-gray-800">
                No products found
              </p>
              <p className="max-w-sm text-sm text-gray-500">
                Try a different search term or reset the category selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setBoxCategories([]);
                }}
                className="mt-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-orange-700"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
