
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

type Order = {
  number: string;
  subtotal: number;
  totalQuantity: number;
  date: string;
  payment: string;
};

export default function ContaPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setName(localStorage.getItem("maisonName") || "Cliente Maison");
    setEmail(localStorage.getItem("maisonUser") || "Nenhum e-mail cadastrado");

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

  function handleLogout() {
    localStorage.removeItem("maisonUser");
    localStorage.removeItem("maisonName");
    window.location.href = "/login";
  }

  const formatPrice = (price: number) =>
    price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const paymentNames: Record<string, string> = {
    credit: "Cartão de crédito",
    pix: "PIX",
    debit: "Cartão de débito",
  };

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-20">
        <div className="mb-10 sm:mb-12">
          <p className="mb-3 text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[4px]">
            SEU ESPAÇO PESSOAL
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Minha conta
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#777]">
            Bem-vinda à sua experiência Maison Élise.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[260px_1fr] md:gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <aside className="h-fit border border-[#292B2E]/10 p-6 sm:p-7">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#8995A1]/20 font-serif text-2xl sm:h-20 sm:w-20 sm:text-3xl">
              ME
            </div>

            <h2 className="break-words font-serif text-2xl">
              {loading ? "Carregando..." : name}
            </h2>

            <p className="mt-2 break-all text-xs leading-5 text-[#777]">
              {email}
            </p>

            <div className="my-7 border-t border-[#292B2E]/10" />

            <button
              type="button"
              onClick={handleLogout}
              className="text-[9px] tracking-[2px] text-[#777] transition hover:text-[#8995A1] sm:text-[10px]"
            >
              SAIR DA CONTA
            </button>
          </aside>

          <div className="space-y-6 sm:space-y-8">
            <div className="border border-[#292B2E]/10 p-6 sm:p-8">
              <p className="mb-5 text-[9px] tracking-[2px] text-[#8995A1] sm:text-[10px] sm:tracking-[3px]">
                INFORMAÇÕES PESSOAIS
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl">
                Dados da conta
              </h2>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="mb-2 text-[9px] tracking-[2px] text-[#8995A1]">
                    NOME COMPLETO
                  </p>

                  <p className="break-words text-sm">{name}</p>
                </div>

                <div className="min-w-0">
                  <p className="mb-2 text-[9px] tracking-[2px] text-[#8995A1]">
                    ENDEREÇO DE E-MAIL
                  </p>

                  <p className="break-all text-sm">{email}</p>
                </div>
              </div>
            </div>

            <div className="border border-[#292B2E]/10 p-6 sm:p-8">
              <p className="mb-5 text-[9px] tracking-[2px] text-[#8995A1] sm:text-[10px] sm:tracking-[3px]">
                SUAS COMPRAS
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl">
                Histórico de pedidos
              </h2>

              {order ? (
                <div className="mt-7 border-t border-[#292B2E]/10 pt-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                        PEDIDO MAIS RECENTE
                      </p>

                      <h3 className="mt-2 font-serif text-xl">
                        {order.number}
                      </h3>
                    </div>

                    <span className="w-fit border border-[#8995A1]/50 px-3 py-2 text-[9px] tracking-[1px] text-[#8995A1]">
                      CONCLUÍDO
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 border-t border-[#292B2E]/10 pt-6 sm:grid-cols-3">
                    <div>
                      <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                        DATA
                      </p>

                      <p className="mt-2 text-sm">{order.date}</p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                        ITENS
                      </p>

                      <p className="mt-2 text-sm">
                        {order.totalQuantity} peças
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                        VALOR TOTAL
                      </p>

                      <p className="mt-2 text-sm">
                        {formatPrice(order.subtotal)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[9px] tracking-[2px] text-[#8995A1]">
                      PAGAMENTO
                    </p>

                    <p className="mt-2 text-sm">
                      {paymentNames[order.payment] || order.payment}
                    </p>
                  </div>

                  <a
                    href="/pedido"
                    className="mt-7 inline-block border border-[#292B2E] px-7 py-4 text-center text-[9px] tracking-[2px] transition hover:bg-[#292B2E] hover:text-white sm:text-[10px]"
                  >
                    VER CONFIRMAÇÃO DO PEDIDO
                  </a>
                </div>
              ) : (
                <div className="mt-7 border-t border-[#292B2E]/10 pt-7 text-center">
                  <p className="font-serif text-xl">
                    Nenhum pedido por enquanto
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#777]">
                    Seus futuros pedidos demonstrativos aparecerão aqui.
                  </p>

                  <a
                    href="/catalogo"
                    className="mt-6 inline-block bg-[#292B2E] px-7 py-4 text-center text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:text-[10px]"
                  >
                    EXPLORAR COLEÇÃO
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
