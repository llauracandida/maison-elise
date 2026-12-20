
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

type CartItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

const productImages: Record<string, string> = {
  "Essential Tailored Blazer": "/images/blazer.jpg",
  "Minimal Structure Bag": "/images/bag.jpg",
  "Modern Leather Shoes": "/images/shoes.jpg",
  "Signature Silver Necklace": "/images/necklace.jpg",
  "Classic Oversized Shirt": "/images/blazer.jpg",
  "Elegant Shoulder Bag": "/images/bag.jpg",
};

const colorSwatches: Record<string, string> = {
  Black: "#292B2E",
  Ivory: "#E8E3D9",
  "Navy Blue": "#202D45",
  "Olive Green": "#66704B",
  "Moss Green": "#46533D",
  "Sage Green": "#A5B09A",
  Beige: "#D8C7A8",
  Brown: "#72503B",
  Nude: "#C6A58B",
  Silver: "#BFC3C7",
  Gold: "#C6A15B",
  White: "#F5F3ED",
  "Light Blue": "#B7C9D8",
  "Emerald Green": "#176B50",
  "Forest Green": "#244735",
};

const colorLabels: Record<string, string> = {
  Black: "Preto",
  Ivory: "Marfim",
  "Navy Blue": "Azul-marinho",
  "Olive Green": "Verde-oliva",
  "Moss Green": "Verde-musgo",
  "Sage Green": "Verde-sálvia",
  Beige: "Bege",
  Brown: "Marrom",
  Nude: "Nude",
  Silver: "Prata",
  Gold: "Dourado",
  White: "Branco",
  "Light Blue": "Azul-claro",
  "Emerald Green": "Verde-esmeralda",
  "Forest Green": "Verde-floresta",
};

const categoryLabels: Record<string, string> = {
  CLOTHING: "ROUPAS",
  SHOES: "SAPATOS",
  BAGS: "BOLSAS",
  ACCESSORIES: "ACESSÓRIOS",
};

export default function Sacola() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedBag = localStorage.getItem("maisonBag");

    if (savedBag) {
      try {
        const parsedBag = JSON.parse(savedBag);

        const formattedBag = parsedBag.map(
          (item: Omit<CartItem, "id">) => ({
            ...item,
            id: `${item.name}-${item.size}-${item.color}`,
          })
        );

        setItems(formattedBag);
      } catch {
        setItems([]);
      }
    }

    setLoading(false);
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  function saveBag(updatedItems: CartItem[]) {
    setItems(updatedItems);

    localStorage.setItem(
      "maisonBag",
      JSON.stringify(
        updatedItems.map(({ id, ...item }) => item)
      )
    );
  }

  function changeQuantity(id: string, amount: number) {
    const updatedItems = items.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    );

    saveBag(updatedItems);
    window.dispatchEvent(new Event("maisonBagUpdated"));
  }

  function removeItem(id: string) {
    const updatedItems = items.filter((item) => item.id !== id);

    saveBag(updatedItems);
    window.dispatchEvent(new Event("maisonBagUpdated"));
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F7F5]">
        <Header />
        <p className="py-32 text-center text-sm text-[#777]">
          Carregando sua sacola...
        </p>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <section className="mx-auto max-w-[1300px] px-5 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-4 text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[5px]">
            MAISON ÉLISE — SUA SELEÇÃO
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl">
            Minha sacola
          </h1>

          <p className="mt-4 text-xs text-[#777] sm:mt-5 sm:text-sm">
            Suas escolhas, cuidadosamente selecionadas.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="py-16 text-center sm:py-20">
            <p className="font-serif text-2xl sm:text-3xl">
              Sua sacola está vazia.
            </p>

            <p className="mt-4 text-xs text-[#777] sm:text-sm">
              Descubra peças que expressam sua identidade.
            </p>

            <a
              href="/catalogo"
              className="mt-8 inline-block bg-[#292B2E] px-8 py-4 text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:px-10 sm:text-[10px] sm:tracking-[3px]"
            >
              EXPLORAR COLEÇÃO
            </a>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <div>
              <div className="mb-6 flex justify-between border-b border-[#292B2E]/15 pb-4 text-[9px] tracking-[1.5px] sm:text-[10px] sm:tracking-[2px]">
                <span>PRODUTO</span>
                <span>
                  {totalQuantity} {totalQuantity === 1 ? "ITEM" : "ITENS"}
                </span>
              </div>

              <div className="space-y-7 sm:space-y-8">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-[105px_minmax(0,1fr)] gap-4 border-b border-[#292B2E]/10 pb-7 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6 sm:pb-8"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#EAE9E6]">
                      <img
                        src={productImages[item.name] || "/images/blazer.jpg"}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col justify-between py-1">
                      <div>
                        <p className="text-[8px] tracking-[1.5px] text-[#8995A1] sm:text-[9px] sm:tracking-[2px]">
                          {categoryLabels[item.category] || item.category}
                        </p>

                        <h2 className="mt-2 font-serif text-base leading-snug sm:text-xl">
                          {item.name}
                        </h2>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-[#292B2E]/20"
                            style={{
                              backgroundColor:
                                colorSwatches[item.color] || "#D8C7A8",
                            }}
                          />

                          <p className="text-[10px] text-[#777] sm:text-xs">
                            Cor: {colorLabels[item.color] || item.color}
                          </p>
                        </div>

                        <p className="mt-2 text-[10px] text-[#777] sm:text-xs">
                          Tamanho: {item.size}
                        </p>

                        <p className="mt-3 text-xs sm:text-sm">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center border border-[#292B2E]/20">
                          <button
                            type="button"
                            aria-label="Diminuir quantidade"
                            onClick={() => changeQuantity(item.id, -1)}
                            className="px-3 py-2 text-sm transition hover:bg-[#EAE9E6]"
                          >
                            −
                          </button>

                          <span className="px-2 text-xs sm:px-3">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label="Aumentar quantidade"
                            onClick={() => changeQuantity(item.id, 1)}
                            className="px-3 py-2 text-sm transition hover:bg-[#EAE9E6]"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[8px] tracking-[1px] text-[#8995A1] underline underline-offset-4 transition hover:text-[#292B2E] sm:text-[9px]"
                        >
                          REMOVER
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <a
                href="/catalogo"
                className="mt-8 inline-block text-[9px] tracking-[1.5px] text-[#8995A1] transition hover:text-[#292B2E] sm:text-[10px] sm:tracking-[2px]"
              >
                CONTINUAR COMPRANDO
              </a>
            </div>

            <aside className="h-fit bg-[#EAE9E6] p-6 sm:p-8 lg:p-10">
              <h2 className="font-serif text-2xl sm:text-3xl">
                Resumo do pedido
              </h2>

              <div className="mt-7 space-y-5 border-b border-[#292B2E]/15 pb-6 sm:mt-8">
                <div className="flex justify-between gap-3 text-xs">
                  <span className="text-[#777]">Subtotal</span>
                  <span className="text-right">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-xs">
                  <span className="text-[#777]">Entrega</span>
                  <span className="text-right text-[#777]">
                    Calculada na próxima etapa
                  </span>
                </div>
              </div>

              <div className="flex justify-between gap-3 py-6">
                <span className="text-[9px] tracking-[2px] sm:text-[10px]">
                  TOTAL
                </span>

                <span className="font-serif text-lg sm:text-xl">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <a
                href="/checkout"
                className="block w-full bg-[#292B2E] px-3 py-4 text-center text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:py-5 sm:text-[10px] sm:tracking-[3px]"
              >
                CONTINUAR PARA FINALIZAÇÃO
              </a>

              <p className="mt-5 text-center text-[9px] leading-5 text-[#777]">
                Esta é uma experiência demonstrativa. Nenhum pagamento
                real será realizado.
              </p>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
