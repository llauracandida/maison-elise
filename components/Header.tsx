
"use client";

import { useEffect, useState } from "react";

const navigation = [
  { name: "NOVIDADES", href: "/catalogo" },
  { name: "ROUPAS", href: "/catalogo?categoria=CLOTHING" },
  { name: "SAPATOS", href: "/catalogo?categoria=SHOES" },
  { name: "BOLSAS", href: "/catalogo?categoria=BAGS" },
  { name: "ACESSÓRIOS", href: "/catalogo?categoria=ACCESSORIES" },
  { name: "COLEÇÕES", href: "/catalogo" },
  { name: "SOBRE", href: "/#about" },
];

export default function Header() {
  const [bagCount, setBagCount] = useState(0);

  useEffect(() => {
    function updateBagCount() {
      const savedBag = localStorage.getItem("maisonBag");
      const items = savedBag ? JSON.parse(savedBag) : [];

      const total = items.reduce(
        (sum: number, item: { quantity: number }) =>
          sum + item.quantity,
        0
      );

      setBagCount(total);
    }

    updateBagCount();

    window.addEventListener("storage", updateBagCount);
    window.addEventListener("maisonBagUpdated", updateBagCount);

    return () => {
      window.removeEventListener("storage", updateBagCount);
      window.removeEventListener("maisonBagUpdated", updateBagCount);
    };
  }, []);

  return (
    <header className="w-full border-b border-[#292B2E]/10 bg-[#F7F7F5]">
      {/* Faixa superior */}
      <div className="bg-[#292B2E] px-3 py-2 text-center text-[9px] tracking-[2px] text-white sm:text-[10px] sm:tracking-[3px]">
        DESCUBRA A NOVA COLEÇÃO — MAISON ÉLISE
      </div>

      {/* Cabeçalho principal */}
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-7 lg:px-16">
        
        {/* Logo */}
        <a href="/" aria-label="Página inicial Maison Élise" className="shrink-0">
          <span className="font-serif text-2xl tracking-[5px] sm:text-3xl">
            M<span className="font-light">E</span>
          </span>
        </a>

        {/* Menu desktop */}
        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-[9px] tracking-[1.5px] transition-colors duration-300 hover:text-[#8995A1] 2xl:text-[10px]"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Ações */}
        <div className="flex shrink-0 items-center gap-3 text-[9px] tracking-wider sm:gap-5 sm:text-[10px]">
          <a
            href="/catalogo"
            className="transition hover:text-[#8995A1]"
          >
            BUSCAR
          </a>

          <a
            href="/favoritos"
            aria-label="Favoritos"
            className="text-xl transition hover:text-[#8995A1] sm:text-2xl"
          >
            ♡
          </a>

          <a
            href="/sacola"
            className="whitespace-nowrap transition hover:text-[#8995A1]"
          >
            SACOLA ({bagCount})
          </a>
        </div>
      </div>

      {/* Menu mobile */}
      <nav className="flex gap-6 overflow-x-auto border-t border-[#292B2E]/10 px-5 py-4 lg:hidden">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="shrink-0 whitespace-nowrap text-[9px] tracking-[1.5px] text-[#292B2E] transition hover:text-[#8995A1]"
          >
            {item.name}
          </a>
        ))}
      </nav>
    </header>
  );
}
