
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

type Customer = {
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
};

type Order = {
  number: string;
  items: CartItem[];
  subtotal: number;
  totalQuantity: number;
  payment: string;
  date: string;
  customer?: Customer;
};

const productImages: Record<string, string> = {
  "Essential Tailored Blazer": "/images/blazer.jpg",
  "Minimal Structure Bag": "/images/bag.jpg",
  "Modern Leather Shoes": "/images/shoes.jpg",
  "Signature Silver Necklace": "/images/necklace.jpg",
  "Classic Oversized Shirt": "/images/blazer.jpg",
  "Elegant Shoulder Bag": "/images/bag.jpg",
};

const paymentNames: Record<string, string> = {
  credit: "Cartão de crédito",
  pix: "PIX",
  debit: "Cartão de débito",
};

const colorLabels: Record<string, string> = {
  Black: "Preto",
  White: "Branco",
  Beige: "Bege",
  Brown: "Marrom",
  Silver: "Prata",
  Gold: "Dourado",
  Blue: "Azul",
  Grey: "Cinza",
};

export default function PedidoPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("maisonLastOrder");

      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      }
    } catch {
      setOrder(null);
    }

    setLoading(false);
  }, []);

  const formatPrice = (price: number) =>
    price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F7F5]">
        <Header />
        <p className="py-32 text-center text-xs tracking-[3px]">
          CARREGANDO...
        </p>
        <Footer />
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
        <Header />

        <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl">
            Nenhum pedido encontrado
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#777]">
            Você ainda não concluiu um pedido demonstrativo.
          </p>

          <a
            href="/catalogo"
            className="mt-8 bg-[#292B2E] px-8 py-5 text-center text-[10px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:px-10 sm:tracking-[3px]"
          >
            EXPLORAR COLEÇÃO
          </a>
        </section>

        <Footer />
      </main>
    );
  }

  const customer = order.customer;

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <section className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 sm:py-20 md:px-10 md:py-24">
        <div className="text-center">
          <p className="text-[9px] tracking-[4px] text-[#8995A1] sm:text-[10px] sm:tracking-[5px]">
            MAISON ÉLISE
          </p>

          <div className="mx-auto mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#8995A1] sm:mt-8 sm:h-16 sm:w-16">
            <span className="text-2xl text-[#8995A1] sm:text-3xl">
              ✓
            </span>
          </div>

          <h1 className="mt-7 font-serif text-4xl sm:mt-8 sm:text-5xl md:text-6xl">
            Pedido confirmado
          </h1>

          <p className="mt-5 text-sm text-[#777]">
            Obrigada por escolher a Maison Élise.
          </p>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-[#8995A1]">
            Seu pedido demonstrativo foi concluído com sucesso.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2 md:gap-8">
          <div className="border border-[#292B2E]/15 p-6 sm:p-8 md:p-10">
            <p className="text-[9px] tracking-[3px] text-[#8995A1]">
              NÚMERO DO PEDIDO
            </p>

            <h2 className="mt-3 break-words font-serif text-2xl sm:text-3xl">
              {order.number}
            </h2>

            <div className="mt-8 border-t border-[#292B2E]/10 pt-6">
              <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                DATA DO PEDIDO
              </p>

              <p className="mt-2 text-sm">{order.date}</p>
            </div>

            <div className="mt-6">
              <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                FORMA DE PAGAMENTO
              </p>

              <p className="mt-2 text-sm">
                {paymentNames[order.payment] || order.payment}
              </p>
            </div>

            {customer && (
              <>
                <div className="mt-8 border-t border-[#292B2E]/10 pt-6">
                  <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                    DADOS DO CLIENTE
                  </p>

                  {customer.fullName && (
                    <p className="mt-3 text-sm">
                      {customer.fullName}
                    </p>
                  )}

                  {customer.email && (
                    <p className="mt-2 break-all text-xs text-[#777]">
                      {customer.email}
                    </p>
                  )}

                  {customer.phone && (
                    <p className="mt-2 text-xs text-[#777]">
                      {customer.phone}
                    </p>
                  )}
                </div>

                {(customer.address || customer.city || customer.zip) && (
                  <div className="mt-6">
                    <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                      ENDEREÇO DE ENTREGA
                    </p>

                    {customer.address && (
                      <p className="mt-3 text-sm">
                        {customer.address}
                      </p>
                    )}

                    {(customer.city || customer.state) && (
                      <p className="mt-2 text-xs text-[#777]">
                        {[customer.city, customer.state]
                          .filter(Boolean)
                          .join(" — ")}
                      </p>
                    )}

                    {customer.zip && (
                      <p className="mt-2 text-xs text-[#777]">
                        CEP: {customer.zip}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="bg-[#EAE9E6] p-6 sm:p-8 md:p-10">
            <p className="text-[9px] tracking-[3px] text-[#8995A1]">
              RESUMO DO PEDIDO
            </p>

            <h2 className="mt-3 font-serif text-2xl sm:text-3xl">
              Sua seleção
            </h2>

            <div className="mt-7 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 border-b border-[#292B2E]/10 pb-4 sm:gap-4"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#D8D6D1]">
                    <img
                      src={productImages[item.name] || "/images/blazer.jpg"}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium">
                      {item.name}
                    </p>

                    <p className="mt-2 text-[10px] text-[#777]">
                      {colorLabels[item.color] || item.color} / {item.size}
                    </p>

                    <p className="mt-1 text-[10px] text-[#777]">
                      Quantidade: {item.quantity}
                    </p>

                    <p className="mt-2 text-xs">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between gap-4 text-xs">
              <span className="text-[#777]">
                Total de peças
              </span>

              <span>{order.totalQuantity}</span>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#292B2E]/15 pt-6">
              <span className="text-[10px] tracking-[2px]">
                TOTAL
              </span>

              <span className="font-serif text-xl">
                {formatPrice(order.subtotal)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-block w-full bg-[#292B2E] px-8 py-5 text-center text-[10px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:w-auto sm:px-12 sm:tracking-[3px]"
          >
            VOLTAR AO INÍCIO
          </a>

          <p className="mt-6 text-[9px] tracking-[2px] text-[#999]">
            WEAR YOUR IDENTITY.
          </p>

          <p className="mx-auto mt-4 max-w-md text-[10px] leading-5 text-[#999]">
            Esta é uma experiência demonstrativa. Nenhuma compra ou
            cobrança real foi realizada.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
