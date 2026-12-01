import React from "react";

export default function AddButton() {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className="flex-1 rounded-xl bg-orange-600 py-4 text-base font-bold text-white shadow-md transition hover:bg-orange-700 active:scale-[0.98]"
      >
        Səbətə əlavə et
      </button>
      <button
        type="button"
        aria-label="Seçilmişlərə əlavə et"
        className="flex w-14 items-center justify-center rounded-xl border-2 border-gray-200 text-2xl text-gray-400 transition hover:border-orange-500 hover:text-orange-600"
      >
        ♡
      </button>
    </div>
  );
}
