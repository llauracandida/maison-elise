
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/footer";

export default function CadastroPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name || !email || !password) {
      setMessage("Preencha todos os campos.");
      return;
    }

    localStorage.setItem("maisonUser", email);
    localStorage.setItem("maisonName", name);

    setMessage("Sua conta foi criada com sucesso!");
  }

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#292B2E]">
      <Header />

      <section className="flex min-h-[75vh] items-center justify-center px-5 py-16 sm:px-8 sm:py-20">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <p className="mb-4 text-[9px] tracking-[3px] text-[#8995A1] sm:text-[10px] sm:tracking-[4px]">
              FAÇA PARTE DO UNIVERSO MAISON ÉLISE
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl">
              Criar conta
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#777]">
              Descubra uma experiência de moda ainda mais pessoal.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="mb-2 block text-[9px] tracking-[2px] sm:text-[10px]">
                NOME COMPLETO
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                autoComplete="name"
                className="w-full border border-[#292B2E]/20 bg-transparent px-4 py-4 text-sm outline-none transition focus:border-[#8995A1]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[9px] tracking-[2px] sm:text-[10px]">
                ENDEREÇO DE E-MAIL
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu endereço de e-mail"
                autoComplete="email"
                className="w-full border border-[#292B2E]/20 bg-transparent px-4 py-4 text-sm outline-none transition focus:border-[#8995A1]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[9px] tracking-[2px] sm:text-[10px]">
                SENHA
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Crie uma senha"
                autoComplete="new-password"
                className="w-full border border-[#292B2E]/20 bg-transparent px-4 py-4 text-sm outline-none transition focus:border-[#8995A1]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#292B2E] px-4 py-4 text-[9px] tracking-[2px] text-white transition hover:bg-[#8995A1] sm:text-[10px] sm:tracking-[3px]"
            >
              CRIAR MINHA CONTA
            </button>

            {message && (
              <p
                role="status"
                className="text-center text-sm text-[#8995A1]"
              >
                {message}
              </p>
            )}
          </form>

          <div className="my-8 border-t border-[#292B2E]/10" />

          <p className="text-center text-sm leading-6 text-[#777]">
            Já possui uma conta?{" "}
            <a
              href="/login"
              className="font-medium text-[#292B2E] underline underline-offset-4 transition hover:text-[#8995A1]"
            >
              Entrar
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
