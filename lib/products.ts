export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  description: string;
}

const CDN = "https://cdn.dummyjson.com/product-images";

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 13 Pro",
    brand: "Apple",
    price: 1899,
    oldPrice: 2199,
    image: `${CDN}/smartphones/iphone-13-pro/1.webp`,
    category: "Phones",
    rating: 4.8,
    description: "6.1-inch Super Retina XDR display, A15 Bionic chip and triple-camera Pro system.",
  },
  {
    id: 2,
    name: 'MacBook Pro 14"',
    brand: "Apple",
    price: 3499,
    image: `${CDN}/laptops/apple-macbook-pro-14-inch-space-grey/1.webp`,
    category: "Laptops",
    rating: 4.9,
    description: "Liquid Retina XDR display, powerful M-series chip and long battery life.",
  },
  {
    id: 3,
    name: "Air Jordan 1 Red & Black",
    brand: "Nike",
    price: 289,
    oldPrice: 349,
    image: `${CDN}/mens-shoes/nike-air-jordan-1-red-and-black/1.webp`,
    category: "Shoes",
    rating: 4.7,
    description: "Premium leather in a classic basketball silhouette, ideal for everyday wear.",
  },
  {
    id: 4,
    name: "Qadın dəri çanta",
    brand: "Heshe",
    price: 159,
    oldPrice: 199,
    image: `${CDN}/womens-bags/heshe-women%27s-leather-bag/1.webp`,
    category: "Bags",
    rating: 4.5,
    description: "Elegant genuine leather bag with a spacious interior.",
  },
  {
    id: 5,
    name: "Submariner saat",
    brand: "Rolex",
    price: 24999,
    image: `${CDN}/mens-watches/rolex-submariner-watch/1.webp`,
    category: "Watches",
    rating: 5,
    description: "Stainless steel case, water resistant to 300 m, automatic movement.",
  },
  {
    id: 6,
    name: "Coco Noir Eau de Parfum",
    brand: "Chanel",
    price: 329,
    image: `${CDN}/fragrances/chanel-coco-noir-eau-de/1.webp`,
    category: "Fragrances",
    rating: 4.8,
    description: "An elegant, mysterious scent with notes of grapefruit, rose and patchouli.",
  },
  {
    id: 7,
    name: "Qara günəş eynəyi",
    brand: "Trend Yol",
    price: 39,
    oldPrice: 59,
    image: `${CDN}/sunglasses/black-sun-glasses/1.webp`,
    category: "Accessories",
    rating: 4.2,
    description: "Lightweight, durable frame with UV400 protection.",
  },
  {
    id: 8,
    name: "Kişi qısaqol köynək",
    brand: "Trend Yol",
    price: 45,
    oldPrice: 69,
    image: `${CDN}/mens-shirts/man-short-sleeve-shirt/1.webp`,
    category: "Clothing",
    rating: 4.3,
    description: "100% cotton — comfortable, breathable fabric for summer.",
  },
  {
    id: 9,
    name: "Dəri korset və yubka",
    brand: "Trend Yol",
    price: 119,
    image: `${CDN}/womens-dresses/corset-leather-with-skirt/1.webp`,
    category: "Clothing",
    rating: 4.4,
    description: "Modern-cut leather corset with a matching skirt.",
  },
  {
    id: 10,
    name: "AirPods Max",
    brand: "Apple",
    price: 1099,
    oldPrice: 1249,
    image: `${CDN}/mobile-accessories/apple-airpods-max-silver/1.webp`,
    category: "Headphones",
    rating: 4.7,
    description: "High-fidelity headphones with active noise cancellation and spatial audio.",
  },
  {
    id: 11,
    name: "Qırmızı dodaq boyası",
    brand: "Trend Yol Beauty",
    price: 19,
    image: `${CDN}/beauty/red-lipstick/1.webp`,
    category: "Beauty",
    rating: 4.1,
    description: "A bold red shade in a long-lasting, moisturizing formula.",
  },
  {
    id: 12,
    name: "iPad mini Starlight",
    brand: "Apple",
    price: 999,
    image: `${CDN}/tablets/ipad-mini-2021-starlight/1.webp`,
    category: "Tablets",
    rating: 4.6,
    description: "8.3-inch display, A15 Bionic chip and Apple Pencil support.",
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("az-AZ")} ₼`;
}
