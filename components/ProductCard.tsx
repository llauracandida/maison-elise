
"use client";

import { useEffect, useState } from "react";

type ProductCardProps = {
  name: string;
  category: string;
  price: string;
  image: string;
};

const categoryLabels: Record<string, string> = {
  CLOTHING: "ROUPAS",
  SHOES: "SAPATOS",
  BAGS: "BOLSAS",
  ACCESSORIES: "ACESSÓRIOS",
};

export default function ProductCard({
  name,
  category,
  price,
  image,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem("maisonFavorites");
      const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

      setIsFavorite(
        favorites.some((product: { name: string }) => product.name === name)
      );
    } catch {
      setIsFavorite(false);
    }
  }, [name]);

  function toggleFavorite() {
    try {
      const savedFavorites = localStorage.getItem("maisonFavorites");
      const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

      if (isFavorite) {
        const updatedFavorites = favorites.filter(
          (product: { name: string }) => product.name !== name
        );

        localStorage.setItem(
          "maisonFavorites",
          JSON.stringify(updatedFavorites)
        );

        setIsFavorite(false);
      } else {
        const updatedFavorites = [
          ...favorites,
          { name, category, price },
        ];

        localStorage.setItem(
          "maisonFavorites",
          JSON.stringify(updatedFavorites)
        );

        setIsFavorite(true);
      }
    } catch {
      console.error("Não foi possível atualizar os favoritos.");
    }
  }

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE9E6]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={
            isFavorite
              ? `Remover ${name} dos favoritos`
              : `Adicionar ${name} aos favoritos`
          }
          aria-pressed={isFavorite}
          className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F7F5]/90 text-2xl text-[#292B2E] transition hover:bg-white hover:text-[#8995A1] sm:right-4 sm:top-4"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:py-4">
        <div className="min-w-0">
          <p className="text-[8px] tracking-[2px] text-[#8995A1] sm:text-[9px]">
            {categoryLabels[category] || category}
          </p>

          <h3 className="mt-2 break-words text-[10px] leading-relaxed tracking-[1px] sm:text-xs sm:tracking-widest">
            {name}
          </h3>
        </div>

        <p className="shrink-0 text-[11px] tracking-wide sm:text-xs sm:tracking-wider">
          {price}
        </p>
      </div>
    </article>
  );
}
