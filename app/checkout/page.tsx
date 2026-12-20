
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

export default function Checkout() {
  const [payment, setPayment] = useState("credit");
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedBag = localStorage.getItem("maisonBag");

    if (savedBag) {
      try {
        const parsedItems = JSON.parse(savedBag);

        setItems(
          parsedItems.map((item: Omit<CartItem, "id">) => ({
            ...item,
            id: `${item.name}-${item.size}-${item.color}`,
          }))
        );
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

  function handleConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const customer = {
      fullName: String(formData.get("fullName")),
      email: String(formData.get("email")),
      phone: String(formData.get("phone")),
      address: String(formData.get("address")),
      city: String(formData.get("city")),
      state: String(formData.get("state")),
      zip: String(formData.get("zip")),
    };

    const order = {
      number: "ME-2026-001",
      items,
      subtotal,
      totalQuantity,
      payment,
      date: new Date().toLocaleDateString("pt-BR"),
      customer,
    };

    localStorage.setItem("maisonLastOrder", JSON.stringify(order));

    localStorage.removeItem("maisonBag");
    window.dispatchEvent(new Event("maisonBagUpdated"));

    window.location.href = "/pedido";
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-[9px] tracking-[3px] sm:text-[10px]">
            CARREGANDO...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
        <Header />

        <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl">
            Sua sacola está vazia.
          </h1>

          <p className="mt-5 text-xs text-[#777] sm:text-sm">
            Adicione algumas peças à sua sacola antes de continuar.
          </p>

          <a
            href="/catalogo"
            className="mt-8 bg-[#292B2E] px-8 py-4 text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:px-10 sm:py-5 sm:text-[10px] sm:tracking-[3px]"
          >
            EXPLORAR COLEÇÃO
          </a>
        </section>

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
            MAISON ÉLISE — ETAPA FINAL
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl">
            Finalização
          </h1>

          <p className="mt-4 text-xs text-[#777] sm:mt-5 sm:text-sm">
            Preencha seus dados para concluir sua seleção.
          </p>
        </div>

        <form
          onSubmit={handleConfirm}
          className="grid gap-10 sm:gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16"
        >
          <div className="space-y-10 sm:space-y-12">
            <section>
              <div className="mb-6 flex items-center gap-4 sm:mb-7">
                <span className="text-[9px] tracking-[2px] text-[#8995A1]">
                  01
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl">
                  Informações de contato
                </h2>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Nome completo"
                  autoComplete="name"
                  required
                  className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Endereço de e-mail"
                  autoComplete="email"
                  required
                  className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefone"
                  autoComplete="tel"
                  required
                  className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                />
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-4 sm:mb-7">
                <span className="text-[9px] tracking-[2px] text-[#8995A1]">
                  02
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl">
                  Endereço de entrega
                </h2>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <input
                  type="text"
                  name="address"
                  placeholder="Rua, número e complemento"
                  autoComplete="street-address"
                  required
                  className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <input
                    type="text"
                    name="city"
                    placeholder="Cidade"
                    autoComplete="address-level2"
                    required
                    className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                  />

                  <input
                    type="text"
                    name="state"
                    placeholder="Estado"
                    autoComplete="address-level1"
                    required
                    className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                  />
                </div>

                <input
                  type="text"
                  name="zip"
                  placeholder="CEP"
                  autoComplete="postal-code"
                  required
                  className="w-full border-b border-[#292B2E]/20 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#999] focus:border-[#292B2E]"
                />
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-4 sm:mb-7">
                <span className="text-[9px] tracking-[2px] text-[#8995A1]">
                  03
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl">
                  Forma de pagamento
                </h2>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <label className="flex cursor-pointer items-center gap-4 border border-[#292B2E]/20 p-4 transition hover:border-[#292B2E] sm:p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="credit"
                    checked={payment === "credit"}
                    onChange={() => setPayment("credit")}
                  />

                  <span className="text-[10px] tracking-wider sm:text-xs">
                    CARTÃO DE CRÉDITO
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-4 border border-[#292B2E]/20 p-4 transition hover:border-[#292B2E] sm:p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={payment === "pix"}
                    onChange={() => setPayment("pix")}
                  />

                  <span className="text-[10px] tracking-wider sm:text-xs">
                    PIX
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-4 border border-[#292B2E]/20 p-4 transition hover:border-[#292B2E] sm:p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="debit"
                    checked={payment === "debit"}
                    onChange={() => setPayment("debit")}
                  />

                  <span className="text-[10px] tracking-wider sm:text-xs">
                    CARTÃO DE DÉBITO
                  </span>
                </label>
              </div>

              <p className="mt-4 text-[9px] leading-5 text-[#8995A1] sm:text-[10px]">
                As formas de pagamento são ilustrativas. Nenhum dado
                financeiro real será solicitado ou processado.
              </p>
            </section>
          </div>

          <aside className="h-fit bg-[#EAE9E6] p-5 sm:p-8 lg:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl">
              Seu pedido
            </h2>

            <div className="mt-7 space-y-6 border-b border-[#292B2E]/15 pb-7 sm:mt-8">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 sm:gap-4">
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#D8D6D1] sm:h-28 sm:w-24">
                    <img
                      src={productImages[item.name] || "/images/blazer.jpg"}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] leading-5 sm:text-xs">
                        {item.name}
                      </p>

                      <p className="mt-2 text-[9px] text-[#777] sm:text-[10px]">
                        {colorLabels[item.color] || item.color} / {item.size}
                      </p>

                      <p className="mt-1 text-[9px] text-[#777] sm:text-[10px]">
                        Quantidade: {item.quantity}
                      </p>
                    </div>

                    <p className="whitespace-nowrap text-[10px] sm:text-xs">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-5">
              <div className="flex justify-between gap-3 text-xs">
                <span className="text-[#777]">
                  Subtotal ({totalQuantity} {totalQuantity === 1 ? "item" : "itens"})
                </span>

                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-xs">
                <span className="text-[#777]">Entrega</span>
                <span>Grátis</span>
              </div>
            </div>

            <div className="mt-7 flex justify-between border-t border-[#292B2E]/15 pt-7">
              <span className="text-[9px] tracking-[2px] sm:text-[10px]">
                TOTAL
              </span>

              <span className="font-serif text-lg sm:text-xl">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-[#292B2E] px-3 py-4 text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:py-5 sm:text-[10px] sm:tracking-[3px]"
            >
              CONFIRMAR PEDIDO DEMONSTRATIVO
            </button>

            <p className="mt-5 text-center text-[9px] leading-5 text-[#777]">
              Esta é uma demonstração de portfólio. Nenhum pedido ou
              pagamento real será realizado.
            </p>
          </aside>
        </form>
      </section>

      <Footer />
    </main>
  );
}
