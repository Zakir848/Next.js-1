import AddButton from "@/components/AddButton";
import ProductImg from "@/components/ProductImg";
import { formatPrice, getProductById, products } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetail({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  const fullStars = Math.round(product.rating);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6">
      <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-orange-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-orange-600">
          Products
        </Link>
        <span>/</span>
        <span className="text-gray-400">{product.category}</span>
        <span>/</span>
        <span className="truncate font-medium text-gray-800">
          {product.name}
        </span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductImg img={product.image} alt={product.name} />

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 ">
            <span className="w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              {product.category}
            </span>
            <h1 className="text-2xl leading-tight text-gray-900 md:text-3xl">
              <span className="font-extrabold">{product.brand}</span>{" "}
              <span className="font-medium">{product.name}</span>
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex text-lg leading-none">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={
                      i < fullStars ? "text-yellow-400" : "text-gray-300"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <p className="flex flex-wrap">{product.description}</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            {product.oldPrice && (
              <div className="mb-1 flex items-center gap-2">
                <span className="text-base text-gray-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded-full bg-orange-600 px-2 py-0.5 text-xs font-bold text-white">
                  -{discount}%
                </span>
              </div>
            )}
            <div className="text-4xl font-extrabold text-orange-600">
              {formatPrice(product.price)}
            </div>
            {product.oldPrice && (
              <p className="mt-2 text-sm font-semibold text-green-700">
                {formatPrice(product.oldPrice - product.price)} saved
              </p>
            )}
          </div>

          <AddButton />

          <ul className="grid grid-cols-1 gap-2 text-sm text-gray-700 sm:grid-cols-3">
            <li className="flex items-center gap-2 rounded-xl border border-gray-200 p-3">
              <span className="text-lg">🚚</span> Free delivery
            </li>
            <li className="flex items-center gap-2 rounded-xl border border-gray-200 p-3">
              <span className="text-lg">↩️</span> 14-day returns
            </li>
            <li className="flex items-center gap-2 rounded-xl border border-gray-200 p-3">
              <span className="text-lg">🛡️</span> Authentic product
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-gray-200 pt-5 mt-10">
        <h2 className="mb-2 text-lg font-bold text-gray-900">
          About this product
        </h2>
        <p className="leading-7 text-gray-600">{product.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-gray-500">Brand</dt>
          <dd className="font-medium text-gray-800">{product.brand}</dd>
          <dt className="text-gray-500">Category</dt>
          <dd className="font-medium text-gray-800">{product.category}</dd>
          <dt className="text-gray-500">Product code</dt>
          <dd className="font-medium text-gray-800">
            TY-{String(product.id).padStart(5, "0")}
          </dd>
        </dl>
      </div>
    </section>
  );
}
