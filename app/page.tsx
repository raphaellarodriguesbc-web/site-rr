"use client"

const servicos = [
  {
    titulo: "Imposto de Renda PF",
    descricao:
      "Declaração completa para pessoas físicas com segurança, rapidez e acompanhamento especializado.",
  },
  {
    titulo: "Carnê Leão",
    descricao:
      "Controle mensal e emissão do Carnê Leão para profissionais autônomos.",
  },
  {
    titulo: "Abertura de MEI",
    descricao:
      "Formalização rápida do seu MEI com orientação completa.",
  },
  {
    titulo: "Regularização de MEI",
    descricao:
      "Regularizamos débitos, DAS atrasados e pendências do MEI.",
  },
  {
    titulo: "Abertura de Empresa",
    descricao:
      "Abertura empresarial com suporte completo e enquadramento correto.",
  },
  {
    titulo: "Assessoria Contábil",
    descricao:
      "Suporte mensal completo para empresas e MEIs.",
  },
]

export default function Home() {
  return (
    <main className="bg-[#030712] text-white min-h-screen">

      {/* TOPO */}

      <div className="bg-[#c8a45d] text-black py-3 text-sm font-semibold">

        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center flex-wrap gap-3">

          <div className="flex gap-6 flex-wrap">

            <span>
              Atendimento Online • Garanhuns - PE
            </span>

            <span>
              Segunda à Sexta • 08h às 18h
            </span>

          </div>

          <span>
            (87) 99204-2383
          </span>

        </div>

      </div>

      {/* HEADER */}

      <header className="sticky top-0 z-50 bg-[#030712]/95 backdrop-blur border-b border-white/5">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}

          <div className="flex items-center gap-4">

            <img
              src="/logo-rr.png"
              alt="Logo"
              className="w-40 h-40 object-contain"
            />

            <div>

              <h1 className="text-3xl font-black">
                 CONTABILIDADE
              </h1>

              <p className="text-[#c8a45d] text-sm mt-1">
                CRC PE-034583/O-0 • Atendimento Premium
              </p>

            </div>

          </div>

          {/* MENU */}

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold">

            <a href="#inicio" className="hover:text-[#c8a45d] transition">
              INÍCIO
            </a>

            <a href="#servicos" className="hover:text-[#c8a45d] transition">
              SERVIÇOS
            </a>

            <a href="#diferenciais" className="hover:text-[#c8a45d] transition">
              DIFERENCIAIS
            </a>

            <a href="#simulador" className="hover:text-[#c8a45d] transition">
              ORÇAMENTO
            </a>

            <a href="#contato" className="hover:text-[#c8a45d] transition">
              CONTATO
            </a>

          </nav>

          {/* BOTÃO */}

          <a
            href="https://wa.me/5587992042383"
            className="bg-[#c8a45d] text-black px-7 py-4 rounded-2xl font-bold hover:scale-105 transition whitespace-nowrap"
          >
            WhatsApp
          </a>

        </div>

      </header>

      {/* HERO */}

      <section
        id="inicio"
        className="py-32"
      >

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

          <div>

            <span className="text-[#c8a45d] tracking-[6px] text-sm font-semibold">
              CONTABILIDADE MODERNA
            </span>

            <h2 className="text-7xl font-black leading-[85px] mt-8">

              Mais segurança,
              menos burocracia
              e crescimento
              para sua empresa.

            </h2>

            <p className="text-gray-400 text-2xl leading-10 mt-10">

              Especialistas em MEI, empresas,
              imposto de renda, regularização fiscal
              e assessoria contábil em Garanhuns.

            </p>

            <div className="flex gap-5 mt-12 flex-wrap">

              <a
                href="#servicos"
                className="bg-[#c8a45d] text-black px-10 py-5 rounded-2xl font-bold"
              >
                VER SERVIÇOS
              </a>

              <a
                href="#contato"
                className="border border-[#c8a45d]/30 px-10 py-5 rounded-2xl font-bold"
              >
                FALE CONOSCO
              </a>

            </div>

          </div>

          <div className="bg-gradient-to-br from-[#111827] to-[#071326] border border-[#c8a45d]/10 rounded-[40px] p-10 shadow-2xl">

            <div className="space-y-6">

              <div className="bg-[#020617] rounded-3xl p-6">

                <h3 className="text-2xl font-bold">
                  Segurança Fiscal
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Regularização completa da sua empresa com suporte especializado.
                </p>

              </div>

              <div className="bg-[#020617] rounded-3xl p-6">

                <h3 className="text-2xl font-bold">
                  Planejamento Tributário
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Estratégias inteligentes para reduzir custos e organizar seu negócio.
                </p>

              </div>

              <div className="bg-[#020617] rounded-3xl p-6">

                <h3 className="text-2xl font-bold">
                  Atendimento Premium
                </h3>

                <p className="text-gray-400 mt-3 leading-8">
                  Atendimento online rápido e humanizado para MEIs e empresas.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SERVIÇOS */}

      <section
        id="servicos"
        className="py-28 border-t border-white/5"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-16">

            <span className="text-[#c8a45d] tracking-[5px] text-sm font-semibold">
              SERVIÇOS
            </span>

            <h2 className="text-5xl font-black mt-5">
              Soluções completas para você e sua empresa.
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {servicos.map((servico, index) => (
              <div
                key={index}
                className="bg-[#071326] border border-white/5 rounded-3xl p-8 hover:border-[#c8a45d]/40 transition"
              >

                <h3 className="text-2xl font-bold">
                  {servico.titulo}
                </h3>

                <p className="text-gray-400 mt-5 leading-8">
                  {servico.descricao}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* DIFERENCIAIS */}

      <section
        id="diferenciais"
        className="py-28 border-t border-white/5"
      >

        <div className="max-w-7xl mx-auto px-6">

          <span className="text-[#c8a45d] tracking-[5px] text-sm font-semibold">
            DIFERENCIAIS
          </span>

          <h2 className="text-5xl font-black mt-5">
            Por que escolher a R&R Contabilidade?
          </h2>

          <p className="text-gray-400 text-xl leading-9 mt-8 max-w-4xl">
            Atendimento especializado para empresários, MEIs e profissionais
            autônomos de Garanhuns e região, com suporte moderno,
            rápido e totalmente online.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Atendimento Humanizado
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Suporte próximo e personalizado para cada cliente.
              </p>
            </div>

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Especialistas em MEI
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Abertura, regularização e assessoria completa para MEIs.
              </p>
            </div>

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Atendimento Online
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Resolva tudo sem sair de casa com envio digital de documentos.
              </p>
            </div>

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Regularização Fiscal
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Organização de pendências fiscais, DAS atrasados e CPF/CNPJ.
              </p>
            </div>

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Atendimento Presencial
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Para empresas em Garanhuns, também realizamos atendimento presencial diretamente no seu negócio.
              </p>
            </div>

            <div className="bg-[#071326] rounded-3xl p-10 border border-white/5">
              <h3 className="text-2xl font-bold">
                Transparência e Confiança
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                Atendimento claro, suporte contínuo e acompanhamento completo.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SIMULADOR */}

      <section
        id="simulador"
        className="py-28 border-t border-white/5"
      >

        <div className="max-w-5xl mx-auto px-6 text-center">

          <span className="text-[#c8a45d] tracking-[5px] text-sm font-semibold">
            ORÇAMENTO
          </span>

          <h2 className="text-5xl font-black mt-5">
            Solicite um orçamento rápido.
          </h2>

          <p className="text-gray-400 text-xl leading-9 mt-8">
            Informe o serviço desejado e nossa equipe entrará em contato
            com um orçamento personalizado para você ou sua empresa.
          </p>

          <div className="bg-[#071326] rounded-[40px] p-12 border border-white/5 mt-16 text-left">

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Seu nome"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 outline-none"
              />

              <input
                type="text"
                placeholder="WhatsApp"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 outline-none"
              />

              <select
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 outline-none"
              >
                <option>
                  Escolha o serviço
                </option>

                <option>
                  Imposto de Renda
                </option>

                <option>
                  Abertura de MEI
                </option>

                <option>
                  Regularização de MEI
                </option>

                <option>
                  Abertura de Empresa
                </option>

                <option>
                  Assessoria Contábil
                </option>

              </select>

              <textarea
                placeholder="Descreva sua necessidade"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 h-40 outline-none"
              />

              <button className="bg-[#c8a45d] text-black px-10 py-5 rounded-2xl font-bold w-full">
                SOLICITAR ORÇAMENTO
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* CONTATO */}

      <section
        id="contato"
        className="py-28 border-t border-white/5"
      >

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <span className="text-[#c8a45d] tracking-[5px] text-sm font-semibold">
              CONTATO
            </span>

            <h2 className="text-6xl font-black mt-5 leading-[75px]">
              Vamos cuidar da sua empresa.
            </h2>

            <p className="text-gray-400 text-xl leading-9 mt-8">
              Atendimento online e personalizado para empresas,
              MEIs e profissionais autônomos em Garanhuns e região.
            </p>

            <div className="mt-12 space-y-8">

              <div>

                <p className="text-[#c8a45d] text-sm">
                  WhatsApp
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  (87) 99204-2383
                </h3>

              </div>

              <div>

                <p className="text-[#c8a45d] text-sm">
                  E-mail
                </p>

                <h3 className="text-2xl font-bold mt-2 break-all">
                  rrconttabilidade2026@gmail.com
                </h3>

              </div>

              <div>

                <p className="text-[#c8a45d] text-sm">
                  Atendimento Presencial
                </p>

                <p className="text-gray-300 text-lg mt-2 leading-8">
                  Para empresas localizadas em Garanhuns,
                  também disponibilizamos atendimento presencial
                  diretamente no seu negócio, trazendo mais praticidade,
                  suporte e acompanhamento personalizado.
                </p>

              </div>

            </div>

          </div>

          <div className="bg-[#071326] rounded-[40px] p-12 border border-white/5">

            <h3 className="text-3xl font-black">
              Envie sua dúvida
            </h3>

            <p className="text-gray-400 leading-8 mt-4">
              Fale conosco e receba um atendimento rápido
              e personalizado para sua empresa.
            </p>

            <div className="space-y-5 mt-10">

              <input
                type="text"
                placeholder="Seu nome"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 outline-none"
              />

              <input
                type="text"
                placeholder="WhatsApp"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 outline-none"
              />

              <textarea
                placeholder="Digite sua dúvida"
                className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-5 h-40 outline-none"
              />

              <button className="bg-[#c8a45d] text-black px-10 py-5 rounded-2xl font-bold w-full">
                ENVIAR MENSAGEM
              </button>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}