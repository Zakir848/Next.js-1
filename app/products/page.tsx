import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

type QueryValue = string | string[] | undefined;

interface PageProps {
  searchParams: Promise<{
    category?: QueryValue;
    search?: QueryValue;
    sort?: QueryValue;
  }>;
}

function getValue(value: QueryValue) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  );
  const query = await searchParams;
  console.log(query);

  const category = getValue(query.category);
  const search = getValue(query.search);
  const sort = getValue(query.sort);

  const handleSubmit = async (query: PageProps) => {
    (await query.searchParams).category;
    (await query.searchParams).search;
    (await query.searchParams).sort;
  };

  let filteredProducts = products
    .filter((f) => {
      const name = f.name.toLocaleLowerCase().trim();

      const matchesCategory = !category || category.includes(f.category.trim());
      const matchesName = name.includes(search.toLocaleLowerCase().trim());

      return matchesName && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.id - a.id;
    });

  const countOf = (category: string) =>
    products.filter((p) => p.category === category).length;

  return (
    <main className="mx-auto w-screen max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Trending products
        </h1>
        <p className="mt-2 text-slate-500">Explore our latest products.</p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full shrink-0 lg:w-64">
          <h2 className="mb-3 text-lg font-bold text-gray-900">Categories</h2>
          <form
            action="/products"
            method="GET"
            className="flex flex-wrap gap-x-4 gap-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:flex-col"
          >
            <Link
              href={{
                pathname: "/products",
                query: {
                  ...(search && { search }),
                  ...(sort && { sort }),
                },
              }}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
            >
              <span className="font-medium">All Products</span>
              <span className="text-gray-400">({products.length})</span>
            </Link>
            {categories.map((category) => (
              <Link
                key={category}
                href={{
                  pathname: "/products",
                  query: {
                    category,
                    ...(search && { search }),
                    ...(sort && { sort }),
                  },
                }}
                className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
              >
                <span className="font-medium">{category}</span>
                <span className="text-gray-400">({countOf(category)})</span>
              </Link>
            ))}
          </form>
        </div>

        <section className="flex min-w-0 flex-1 flex-col gap-5">
          <form
            action="/products"
            method="GET"
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            {category && (
              <input type="hidden" name="category" value={category} />
            )}
            <div className="relative w-full sm:max-w-xs">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-800 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>
            <div className="flex gap-2">
              <label className="flex w-full items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm sm:w-auto">
                <span className="whitespace-nowrap text-gray-500">
                  Sort by:
                </span>
                <select
                  name="sort"
                  defaultValue={sort}
                  className="flex-1 cursor-pointer bg-transparent font-semibold text-gray-800 outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
              <button className="border rounded-xl px-5 py-2 border-slate-200 cursor-pointer">
                Apply
              </button>
            </div>
          </form>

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
