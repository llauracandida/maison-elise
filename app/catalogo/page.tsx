
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

const categories = [
  { value: "ALL PRODUCTS", label: "TODOS OS PRODUTOS" },
  { value: "CLOTHING", label: "ROUPAS" },
  { value: "SHOES", label: "SAPATOS" },
  { value: "BAGS", label: "BOLSAS" },
  { value: "ACCESSORIES", label: "ACESSÓRIOS" },
];

const products = [
  {
    name: "Essential Tailored Blazer",
    category: "CLOTHING",
    price: "R$ 890,00",
    image: "/images/blazer.jpg",
  },
  {
    name: "Minimal Structure Bag",
    category: "BAGS",
    price: "R$ 650,00",
    image: "/images/bag.jpg",
  },
  {
    name: "Modern Leather Shoes",
    category: "SHOES",
    price: "R$ 720,00",
    image: "/images/shoes.jpg",
  },
  {
    name: "Signature Silver Necklace",
    category: "ACCESSORIES",
    price: "R$ 290,00",
    image: "/images/necklace.jpg",
  },
  {
    name: "Classic Oversized Shirt",
    category: "CLOTHING",
    price: "R$ 420,00",
    image: "/images/blazer.jpg",
  },
  {
    name: "Elegant Shoulder Bag",
    category: "BAGS",
    price: "R$ 580,00",
    image: "/images/bag.jpg",
  },
];

const categoryLabels: Record<string, string> = {
  CLOTHING: "ROUPAS",
  SHOES: "SAPATOS",
  BAGS: "BOLSAS",
  ACCESSORIES: "ACESSÓRIOS",
};

export default function Catalogo() {
  const [selectedCategory, setSelectedCategory] = useState("ALL PRODUCTS");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("categoria")?.toUpperCase();

    if (category && categories.some((item) => item.value === category)) {
      setSelectedCategory(category);
    }

    const saved = localStorage.getItem("maisonFavorites");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFavorites(
          parsed.map((product: { name: string }) => product.name)
        );
      } catch {
        setFavorites([]);
      }
    }

    setLoaded(true);
  }, []);

  function toggleFavorite(product: typeof products[number]) {
    const saved = localStorage.getItem("maisonFavorites");
    const current = saved ? JSON.parse(saved) : [];

    const alreadyFavorite = current.some(
      (item: { name: string }) => item.name === product.name
    );

    const updated = alreadyFavorite
      ? current.filter(
          (item: { name: string }) => item.name !== product.name
        )
      : [
          ...current,
          {
            name: product.name,
            category: product.category,
            price: product.price,
          },
        ];

    localStorage.setItem("maisonFavorites", JSON.stringify(updated));

    setFavorites(
      updated.map((item: { name: string }) => item.name)
    );
  }

  const filteredProducts =
    selectedCategory === "ALL PRODUCTS"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  const selectedLabel =
    categories.find((item) => item.value === selectedCategory)?.label;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      {/* APRESENTAÇÃO */}
      <section className="px-5 py-16 text-center sm:px-8 sm:py-20 md:py-28">
        <p className="mb-5 text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[5px]">
          MAISON ÉLISE — NOSSA COLEÇÃO
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl">
          A Coleção
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-xs leading-7 text-[#777] sm:mt-6 sm:text-sm">
          Explore peças que celebram a individualidade, o estilo
          e a elegância contemporânea.
        </p>
      </section>

      {/* FILTROS E PRODUTOS */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-16 lg:pb-24">
        <div className="mb-10 overflow-x-auto border-b border-[#292B2E]/10 sm:mb-12">
          <div className="flex min-w-max justify-center gap-6 px-2 sm:gap-8">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                className={`shrink-0 pb-4 text-[9px] tracking-[1.5px] transition sm:text-[10px] sm:tracking-[2px] ${
                  selectedCategory === category.value
                    ? "border-b border-[#292B2E] text-[#292B2E]"
                    : "text-[#8995A1] hover:text-[#292B2E]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-7 flex items-center justify-between sm:mb-8">
          <p className="text-[9px] tracking-[1.5px] text-[#777] sm:text-[10px] sm:tracking-[2px]">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "PRODUTO" : "PRODUTOS"}
          </p>

          <span className="text-[9px] tracking-wider text-[#777] sm:text-[10px]">
            {selectedLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {filteredProducts.map((product) => {
            const isFavorite = favorites.includes(product.name);

            return (
              <article key={product.name} className="group min-w-0">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE9E6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() => toggleFavorite(product)}
                    aria-label={
                      isFavorite
                        ? "Remover dos favoritos"
                        : "Adicionar aos favoritos"
                    }
                    className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center bg-[#F7F7F5]/90 text-xl text-[#292B2E] transition hover:text-[#8995A1] sm:right-4 sm:top-4 sm:h-10 sm:w-10 sm:text-2xl"
                  >
                    {loaded && isFavorite ? "♥" : "♡"}
                  </button>
                </div>

                <a
                  href={`/produto?nome=${encodeURIComponent(product.name)}`}
                  className="block"
                >
                  <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:py-4">
                    <div className="min-w-0">
                      <p className="text-[8px] tracking-[1.5px] text-[#8995A1] sm:text-[9px] sm:tracking-[2px]">
                        {categoryLabels[product.category]}
                      </p>

                      <h2 className="mt-2 text-[10px] leading-5 tracking-wide sm:text-xs">
                        {product.name}
                      </h2>
                    </div>

                    <p className="whitespace-nowrap text-[10px] sm:text-xs">
                      {product.price}
                    </p>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}
