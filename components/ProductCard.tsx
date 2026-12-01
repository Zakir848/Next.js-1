import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

interface ProductProps {
  product: Product;
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-sm leading-none">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < full ? "text-yellow-400" : "text-gray-300"}>
            ★
          </span>
        ))}
      </div>
      <span className="text-xs font-medium text-gray-500">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product }: ProductProps) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-6 transition duration-500 group-hover:scale-110"
        />

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-600 px-2.5 py-1 text-xs font-bold text-white shadow">
            -{discount}%
          </span>
        )}

        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg text-gray-400 shadow transition group-hover:text-orange-600">
          ♡
        </span>

        <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-medium text-gray-600 shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
          {product.brand}
        </p>

        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-5 text-gray-800">
          {product.name}
        </h3>

        <p className="line-clamp-2 text-xs leading-4 text-gray-500">
          {product.description}
        </p>

        <Stars rating={product.rating} />

        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            <span className="text-xl font-extrabold text-orange-600">
              {formatPrice(product.price)}
            </span>
          </div>

          {discount > 0 && (
            <span className="rounded-md bg-green-50 px-2 py-1 text-[11px] font-semibold text-green-700">
              {formatPrice(product.oldPrice! - product.price)} saved
            </span>
          )}
        </div>

        <span className="mt-2 rounded-lg bg-orange-600 py-2 text-center text-sm font-bold text-white transition group-hover:bg-orange-700">
          Add to cart
        </span>
      </div>
    </Link>
  );
}
