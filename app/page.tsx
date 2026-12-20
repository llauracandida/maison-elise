
import Header from "@/components/Header";
import Footer from "@/components/footer";
import ProductCard from "@/components/ProductCard";

const collections = [
  {
    name: "Roupas",
    description: "Essenciais contemporâneos",
    href: "/catalogo?categoria=CLOTHING",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
  },
  {
    name: "Sapatos",
    description: "Criados para se destacar",
    href: "/catalogo?categoria=SHOES",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900",
  },
  {
    name: "Acessórios",
    description: "O toque final",
    href: "/catalogo?categoria=ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
  },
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
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      {/* CAMPANHA PRINCIPAL */}
      <section
        className="relative flex min-h-[560px] items-center justify-center bg-cover bg-center px-5 py-20 text-center text-white sm:min-h-[650px] md:min-h-[750px] md:px-8"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,22,24,0.35),rgba(20,22,24,0.45)), url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=2000')",
        }}
      >
        <div className="w-full max-w-3xl">
          <p className="mb-6 text-[9px] tracking-[3px] sm:text-[10px] sm:tracking-[5px]">
            MAISON ÉLISE — NOVA TEMPORADA
          </p>

          <h1 className="font-serif text-5xl font-normal leading-tight sm:text-6xl md:text-8xl">
            Vista sua
            <br />
            identidade.
          </h1>

          <p className="mx-auto mt-6 max-w-md text-xs leading-7 tracking-wide text-white/85 sm:mt-7 sm:text-sm">
            Além das tendências. Além das expectativas.
            Descubra uma nova expressão da moda contemporânea.
          </p>

          <a
            href="#colecoes"
            className="mt-8 inline-block border border-white px-7 py-4 text-[9px] tracking-[2px] transition duration-300 hover:bg-white hover:text-[#292B2E] sm:mt-10 sm:px-10 sm:text-[10px] sm:tracking-[3px]"
          >
            DESCUBRA A COLEÇÃO
          </a>
        </div>

        <div className="absolute bottom-7 left-0 w-full text-center text-[8px] tracking-[3px] text-white/80 sm:bottom-8 sm:text-[9px] sm:tracking-[4px]">
          ROLE PARA DESCOBRIR
        </div>
      </section>

      {/* COLEÇÕES */}
      <section
        id="colecoes"
        className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-4 text-[9px] tracking-[3px] text-[#8995A1] sm:tracking-[4px]">
            A SELEÇÃO MAISON ÉLISE
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
            Explore nosso universo
          </h2>

          <p className="mt-4 text-xs leading-6 tracking-wide text-[#777]">
            Peças que falam sem precisar dizer uma palavra.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {collections.map((item) => (
            <a
              href={item.href}
              key={item.name}
              className="group block"
            >
              <div className="overflow-hidden bg-[#E8E7E3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[400px] lg:h-[420px]"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#292B2E]/20 py-5">
                <div>
                  <h3 className="font-serif text-2xl">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[10px] tracking-wider text-[#777]">
                    {item.description}
                  </p>
                </div>

                <span className="shrink-0 text-[9px] tracking-[2px] transition-colors group-hover:text-[#8995A1]">
                  EXPLORAR
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* PRODUTOS EM DESTAQUE */}
      <section
        id="novidades"
        className="bg-[#F7F7F5] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px]">
                ESCOLHIDOS PARA VOCÊ
              </p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Peças selecionadas
              </h2>
            </div>

            <a
              href="/catalogo"
              className="w-fit border-b border-[#292B2E] pb-2 text-[9px] tracking-[2px] transition hover:text-[#8995A1] sm:text-[10px]"
            >
              VER TODAS AS PEÇAS
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.name}
                {...product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO DA MARCA */}
      <section
        id="about"
        className="bg-[#292B2E] px-5 py-20 text-center text-[#F7F7F5] sm:px-8 sm:py-24 md:py-28"
      >
        <p className="mb-7 text-[9px] tracking-[4px] text-[#8995A1] sm:tracking-[5px]">
          NOSSA FILOSOFIA
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
          A moda não é sobre se encaixar.
          É sobre ser você mesma.
        </h2>

        <p className="mx-auto mt-7 max-w-lg text-xs leading-7 text-white/60 sm:mt-8 sm:text-sm">
          A Maison Élise celebra a individualidade por meio do
          design contemporâneo, de silhuetas atemporais e da
          liberdade de expressar quem você é.
        </p>

        <a
          href="#colecoes"
          className="mt-9 inline-block border border-[#8995A1] px-7 py-4 text-[9px] tracking-[2px] transition hover:bg-[#8995A1] hover:text-[#292B2E] sm:mt-10 sm:px-9 sm:tracking-[3px]"
        >
          DESCUBRA A MAISON ÉLISE
        </a>
      </section>

      <Footer />
    </main>
  );
}
