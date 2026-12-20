
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

const products = [
  {
    name: "Essential Tailored Blazer",
    category: "CLOTHING",
    price: "R$ 890,00",
    priceValue: 890,
    image: "/images/blazer.jpg",
    description:
      "Uma peça atemporal que redefine a elegância contemporânea. Com silhueta sofisticada, linhas limpas e detalhes cuidadosamente selecionados.",
    colors: [
      { name: "Black", color: "#292B2E" },
      { name: "Ivory", color: "#E8E3D9" },
      { name: "Navy Blue", color: "#202D45" },
    ],
  },
  {
    name: "Minimal Structure Bag",
    category: "BAGS",
    price: "R$ 650,00",
    priceValue: 650,
    image: "/images/bag.jpg",
    description:
      "Um acessório sofisticado que combina estrutura moderna e design atemporal. Criado para trazer elegância e personalidade a cada composição.",
    colors: [
      { name: "Olive Green", color: "#66704B" },
      { name: "Moss Green", color: "#46533D" },
      { name: "Sage Green", color: "#A5B09A" },
      { name: "Beige", color: "#D8C7A8" },
      { name: "Black", color: "#292B2E" },
    ],
  },
  {
    name: "Modern Leather Shoes",
    category: "SHOES",
    price: "R$ 720,00",
    priceValue: 720,
    image: "/images/shoes.jpg",
    description:
      "Calçado contemporâneo de silhueta refinada. Um design versátil que combina conforto, sofisticação e identidade moderna.",
    colors: [
      { name: "Black", color: "#292B2E" },
      { name: "Brown", color: "#72503B" },
      { name: "Nude", color: "#C6A58B" },
    ],
  },
  {
    name: "Signature Silver Necklace",
    category: "ACCESSORIES",
    price: "R$ 290,00",
    priceValue: 290,
    image: "/images/necklace.jpg",
    description:
      "Uma peça delicada, criada para complementar diferentes estilos. Detalhes minimalistas encontram a sofisticação atemporal.",
    colors: [
      { name: "Silver", color: "#BFC3C7" },
      { name: "Gold", color: "#C6A15B" },
    ],
  },
  {
    name: "Classic Oversized Shirt",
    category: "CLOTHING",
    price: "R$ 420,00",
    priceValue: 420,
    image: "/images/blazer.jpg",
    description:
      "Um essencial do guarda-roupa com caimento descontraído e atitude contemporânea. Perfeito para composições versáteis.",
    colors: [
      { name: "White", color: "#F5F3ED" },
      { name: "Light Blue", color: "#B7C9D8" },
      { name: "Beige", color: "#D8C7A8" },
    ],
  },
  {
    name: "Elegant Shoulder Bag",
    category: "BAGS",
    price: "R$ 580,00",
    priceValue: 580,
    image: "/images/bag.jpg",
    description:
      "Um acessório elegante para o dia a dia, com formato moderno e detalhes refinados. Criado para completar seu estilo pessoal.",
    colors: [
      { name: "Emerald Green", color: "#176B50" },
      { name: "Forest Green", color: "#244735" },
      { name: "Olive Green", color: "#66704B" },
      { name: "Beige", color: "#D8C7A8" },
      { name: "Black", color: "#292B2E" },
    ],
  },
];

const sizes = ["XS", "S", "M", "L", "XL"];

const categoryLabels: Record<string, string> = {
  CLOTHING: "ROUPAS",
  SHOES: "SAPATOS",
  BAGS: "BOLSAS",
  ACCESSORIES: "ACESSÓRIOS",
};

const colorLabels: Record<string, string> = {
  Black: "PRETO",
  Ivory: "MARFIM",
  "Navy Blue": "AZUL-MARINHO",
  "Olive Green": "VERDE-OLIVA",
  "Moss Green": "VERDE-MUSGO",
  "Sage Green": "VERDE-SÁLVIA",
  Beige: "BEGE",
  Brown: "MARROM",
  Nude: "NUDE",
  Silver: "PRATA",
  Gold: "DOURADO",
  White: "BRANCO",
  "Light Blue": "AZUL-CLARO",
  "Emerald Green": "VERDE-ESMERALDA",
  "Forest Green": "VERDE-FLORESTA",
};

export default function Produto() {
  const [product, setProduct] = useState(products[0]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("Black");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const productName = params.get("nome");

    const selectedProduct = products.find(
      (item) => item.name === productName
    );

    if (selectedProduct) {
      setProduct(selectedProduct);
      setSelectedColor(selectedProduct.colors[0].name);
    }
  }, []);

  function addToBag() {
    if (!selectedSize) {
      setAdded(false);
      alert("Selecione um tamanho antes de continuar.");
      return;
    }

    const savedBag = localStorage.getItem("maisonBag");
    const bag = savedBag ? JSON.parse(savedBag) : [];

    const existingProduct = bag.find(
      (item: {
        name: string;
        size: string;
        color: string;
      }) =>
        item.name === product.name &&
        item.size === selectedSize &&
        item.color === selectedColor
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      bag.push({
        name: product.name,
        category: product.category,
        price: product.priceValue,
        size: selectedSize,
        color: selectedColor,
        quantity: 1,
      });
    }

    localStorage.setItem("maisonBag", JSON.stringify(bag));
    window.dispatchEvent(new Event("maisonBagUpdated"));
    setAdded(true);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-16">
        <a
          href="/catalogo"
          className="text-[9px] tracking-[2px] text-[#8995A1] transition hover:text-[#292B2E] sm:text-[10px]"
        >
          VOLTAR À COLEÇÃO
        </a>
      </div>

      <section className="grid grid-cols-1 gap-8 px-5 pb-16 sm:gap-12 sm:px-8 sm:pb-20 md:grid-cols-2 md:gap-12 lg:gap-20 lg:px-16 lg:pb-28">
        <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE9E6]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center py-2 sm:py-6 md:py-10">
          <p className="text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[4px]">
            {categoryLabels[product.category]} — COLEÇÃO 01
          </p>

          <h1 className="mt-4 font-serif text-3xl leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>

          <p className="mt-4 text-sm tracking-wider sm:mt-5">
            {product.price}
          </p>

          <div className="my-6 border-t border-[#292B2E]/10 sm:my-8" />

          <p className="max-w-md text-xs leading-7 text-[#777] sm:text-sm">
            {product.description}
          </p>

          <div className="mt-7 sm:mt-8">
            <p className="mb-4 text-[9px] tracking-[2px] sm:text-[10px]">
              COR — {colorLabels[selectedColor] || selectedColor.toUpperCase()}
            </p>

            <div className="flex flex-wrap gap-3">
              {product.colors.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setSelectedColor(item.name);
                    setAdded(false);
                  }}
                  aria-label={colorLabels[item.name] || item.name}
                  title={colorLabels[item.name] || item.name}
                  className={`h-9 w-9 rounded-full border p-1 transition sm:h-10 sm:w-10 ${
                    selectedColor === item.name
                      ? "border-[#292B2E]"
                      : "border-transparent"
                  }`}
                >
                  <span
                    className="block h-full w-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 sm:mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-[9px] tracking-[2px] sm:text-[10px]">
                SELECIONE O TAMANHO
              </p>

              <span className="text-[8px] tracking-wider text-[#8995A1] sm:text-[9px]">
                GUIA DE TAMANHOS
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    setAdded(false);
                  }}
                  className={`border py-3 text-xs transition ${
                    selectedSize === size
                      ? "border-[#292B2E] bg-[#292B2E] text-white"
                      : "border-[#292B2E]/20 hover:border-[#292B2E]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={addToBag}
            className="mt-7 w-full bg-[#292B2E] py-4 text-[9px] tracking-[2.5px] text-white transition hover:bg-[#8995A1] sm:mt-8 sm:py-5 sm:text-[10px] sm:tracking-[3px]"
          >
            {added ? "ADICIONADO À SACOLA" : "ADICIONAR À SACOLA"}
          </button>

          {added && (
            <div className="mt-4 text-center">
              <p className="text-xs text-[#8995A1]">
                Produto adicionado com sucesso!
              </p>

              <a
                href="/sacola"
                className="mt-3 inline-block text-[9px] tracking-[2px] underline underline-offset-4 sm:text-[10px]"
              >
                VER MINHA SACOLA
              </a>
            </div>
          )}

          <div className="mt-8 border-t border-[#292B2E]/10 sm:mt-10">
            <details className="border-b border-[#292B2E]/10 py-5">
              <summary className="cursor-pointer text-[9px] tracking-[2px] sm:text-[10px]">
                DETALHES DO PRODUTO
              </summary>

              <p className="mt-4 text-xs leading-7 text-[#777]">
                Um design cuidadosamente selecionado da coleção
                Maison Élise, criado para expressar individualidade
                e elegância contemporânea.
              </p>
            </details>

            <details className="border-b border-[#292B2E]/10 py-5">
              <summary className="cursor-pointer text-[9px] tracking-[2px] sm:text-[10px]">
                COMPOSIÇÃO E CUIDADOS
              </summary>

              <p className="mt-4 text-xs leading-7 text-[#777]">
                Materiais cuidadosamente selecionados. Siga as
                recomendações de cuidado para preservar a qualidade
                e a durabilidade da peça.
              </p>
            </details>

            <details className="border-b border-[#292B2E]/10 py-5">
              <summary className="cursor-pointer text-[9px] tracking-[2px] sm:text-[10px]">
                ENTREGA E DEVOLUÇÕES
              </summary>

              <p className="mt-4 text-xs leading-7 text-[#777]">
                As informações de entrega e devolução são
                demonstrativas para este projeto de portfólio.
              </p>
            </details>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
