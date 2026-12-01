"use client";

import { useState } from "react";

type ProductImg = {
  img: string | undefined;
  alt?: string;
};

const MAX_IMAGES = 4;

function getGallery(img: string | undefined): string[] {
  if (!img) return [];
  const match = img.match(/^(.*\/)1(\.\w+)$/);
  if (!match) return [img];
  return Array.from({ length: MAX_IMAGES }, (_, i) => `${match[1]}${i + 1}${match[2]}`);
}

export default function ProductImg({ img, alt = "" }: ProductImg) {
  const [currentImage, setCurrentImage] = useState(img);
  const [broken, setBroken] = useState<string[]>([]);
  const gallery = getGallery(img).filter((src) => !broken.includes(src));

  if (!img) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
        No image
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col-reverse gap-3 md:flex-row">
      {gallery.length > 1 && (
        <div className="flex gap-2 md:flex-col">
          {gallery.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrentImage(src)}
              className={`h-16 w-16 overflow-hidden rounded-xl border-2 bg-gray-50 p-1 transition md:h-20 md:w-20 ${
                currentImage === src
                  ? "border-orange-500 shadow-md"
                  : "border-gray-200 opacity-70 hover:border-orange-300 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={alt}
                className="h-full w-full object-contain"
                onError={() => setBroken((b) => [...b, src])}
              />
            </button>
          ))}
        </div>
      )}

      <div className="group relative flex-1 overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-gray-100">
        <img
          src={currentImage ?? img}
          alt={alt}
          className="aspect-square w-full object-contain p-8 transition duration-500 group-hover:scale-110"
        />
      </div>
    </div>
  );
}
