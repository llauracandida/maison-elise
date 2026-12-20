
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

type FavoriteProduct = {
  name: string;
  category: string;
  price: string;
  image?: string;
};

const productImages: Record<string, string> = {
  "Essential Tailored Blazer": "/images/blazer.jpg",
  "Minimal Structure Bag": "/images/bag.jpg",
  "Modern Leather Shoes": "/images/shoes.jpg",
  "Signature Silver Necklace": "/images/necklace.jpg",
  "Classic Oversized Shirt": "/images/blazer.jpg",
  "Elegant Shoulder Bag": "/images/bag.jpg",
};

const categoryLabels: Record<string, string> = {
  CLOTHING: "ROUPAS",
  SHOES: "SAPATOS",
  BAGS: "BOLSAS",
  ACCESSORIES: "ACESSÓRIOS",
};

export default function FavoritosPage() {
  const [favorites, setFavorites] = useState<FavoriteProduct[]>([]);

  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem("maisonFavorites");

      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch {
      setFavorites([]);
    }
  }, []);

  function removeFavorite(name: string) {
    const updatedFavorites = favorites.filter(
      (product) => product.name !== name
    );

    setFavorites(updatedFavorites);
    localStorage.setItem("maisonFavorites", JSON.stringify(updatedFavorites));
  }

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <section className="mx-auto min-h-[65vh] max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16 lg:px-16">
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-4 text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[4px]">
            SUA SELEÇÃO PESSOAL
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Meus favoritos
          </h1>

          <p className="mt-4 text-sm leading-6 text-[#777]">
            As peças que você ama, reunidas em um só lugar.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="py-16 text-center sm:py-20">
            <span className="font-serif text-5xl">♡</span>

            <h2 className="mt-6 font-serif text-2xl sm:text-3xl">
              Sua seleção está esperando
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#777]">
              Você ainda não salvou nenhuma peça.
            </p>

            <a
              href="/catalogo"
              className="mt-8 inline-block bg-[#292B2E] px-8 py-4 text-center text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:text-[10px]"
            >
              EXPLORAR COLEÇÃO
            </a>
          </div>
        ) : (
          <>
            <div className="mb-7 border-b border-[#292B2E]/10 pb-4">
              <p className="text-[10px] tracking-[2px] text-[#777]">
                {favorites.length} {favorites.length === 1 ? "PEÇA SALVA" : "PEÇAS SALVAS"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">
              {favorites.map((product) => (
                <article
                  key={product.name}
                  className="min-w-0"
                >
                  <div className="group relative aspect-[3/4] overflow-hidden bg-[#EAE9E6]">
                    <img
                      src={
                        product.image ||
                        productImages[product.name] ||
                        "/images/blazer.jpg"
                      }
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-4 sm:pt-5">
                    <p className="text-[8px] tracking-[1px] text-[#8995A1] sm:text-[9px] sm:tracking-[2px]">
                      {categoryLabels[product.category] || product.category}
                    </p>

                    <h2 className="mt-2 break-words font-serif text-base sm:text-xl">
                      {product.name}
                    </h2>

                    <p className="mt-2 text-xs sm:mt-3 sm:text-sm">
                      {product.price}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFavorite(product.name)}
                      className="mt-4 border-b border-[#292B2E] pb-1 text-[8px] tracking-[1px] transition hover:text-[#8995A1] sm:mt-5 sm:text-[9px] sm:tracking-[2px]"
                    >
                      REMOVER DOS FAVORITOS
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}
