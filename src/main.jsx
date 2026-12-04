import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// --- COMPONENTE DE PROJETOS (LIVE TABLET PREVIEW) ---
const ProjectShowcase = ({
  category,
  title,
  description,
  highlights = [],
  tags = [],
  liveUrl,
  displayLabel = "sistema-demonstracao.app",
  readOnly = false
}) => {
  const [isLoading, setIsLoading] = useState(Boolean(liveUrl));
  const [reloadKey, setReloadKey] = useState(0);

  const handleReload = () => {
    if (!liveUrl) return;
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="mb-32 group last:mb-0">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center text-balance">
        
        {/* Lado Esquerdo: Proposta de Valor */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          {category && (
            <span className="inline-block bg-[#E0ECFF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
              {category}
            </span>
          )}

          <h3 className="text-3xl font-extrabold text-[#0F172A] mb-4 tracking-tight leading-tight">
            {title}
          </h3>

          <p className="text-slate-600 leading-relaxed mb-6 text-base md:text-lg">
            {description}
          </p>

          {/* Card de benefícios no estilo dos slides do Instagram */}
          {highlights.length > 0 && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 mb-7 shadow-sm">
              <ul className="space-y-3.5">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#0F172A] font-medium leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map(tag => (
              <span
                key={tag}
                className="text-[11px] font-semibold px-3 py-1 bg-white text-slate-600 rounded-full border border-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA de Conversão (sem expor link externo) */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1D4ED8] transition-all shadow-sm hover:shadow-md"
            >
              Solicitar Demonstração
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Lado Direito: Tablet com Site ao Vivo */}
        <div className="lg:col-span-3 order-1 lg:order-2 flex flex-col items-center">
          <div className="relative flex justify-center items-center bg-white rounded-[2.5rem] p-4 md:p-9 border border-slate-200/90 shadow-sm w-full overflow-hidden">
            {/* Brilho sutil azul atrás do tablet */}
            <div className="absolute inset-0 bg-[#2563EB]/5 blur-[90px] rounded-full pointer-events-none"></div>

            <div className="w-full max-w-[460px] aspect-[3/4] bg-[#0B1120] rounded-[2.4rem] shadow-2xl border-[11px] border-[#0B1120] overflow-hidden relative flex flex-col z-10">
              
              {/* Barra superior do navegador no tablet (URL mascarada) */}
              <div className="bg-[#111A2E] px-4 py-2.5 flex items-center justify-between border-b border-slate-800 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
                </div>

                <div className="flex items-center gap-1.5 bg-[#1B2640] px-3 py-1 rounded-full max-w-[65%]">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#10B981]"></span>
                  <span className="text-[10px] font-mono text-slate-300 truncate">
                    {displayLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleReload}
                  disabled={!liveUrl}
                  aria-label={`Recarregar visualização de ${title}`}
                  className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors p-1"
                  title="Recarregar prévia"
                >
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>

              {/* Conteúdo do Tablet */}
              <div className="relative flex-1 bg-[#0B1120] w-full h-full">
                {liveUrl ? (
                  <>
                    {isLoading && (
                      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0B1120]/95 text-center px-6">
                        <div className="w-8 h-8 border-2 border-[#38BDF8] border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-xs font-mono uppercase tracking-widest text-slate-300">
                          Carregando prévia...
                        </p>
                      </div>
                    )}

                    <iframe
                      key={reloadKey}
                      src={liveUrl}
                      title={`Prévia visual de ${title}`}
                      tabIndex={readOnly ? -1 : 0}
                      className={`w-full h-full border-0 bg-white ${readOnly ? 'pointer-events-none select-none' : ''}`}
                      loading="lazy"
                      onLoad={() => setIsLoading(false)}
                      sandbox={readOnly ? "allow-scripts allow-same-origin" : "allow-scripts allow-same-origin allow-forms"}
                    />

                    {/* Película ativa apenas se readOnly: true for definido no projeto */}
                    {readOnly && (
                      <div
                        className="absolute inset-0 z-20 bg-transparent cursor-default"
                        aria-hidden="true"
                      />
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-b from-[#111A2E] to-[#0B1120]">
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#38BDF8] mb-2">
                      Sistema em Produção
                    </span>
                    <p className="text-white font-semibold text-base">
                      Demonstração disponível sob consulta
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {liveUrl && (
            <p className="text-[11px] font-mono text-slate-400 mt-4 tracking-wide text-center">
              {readOnly
                ? "Prévia visual (somente leitura) — solicite uma demonstração para testar."
                : "Prévia interativa — role e navegue diretamente dentro da tela acima."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// --- DADOS DOS PROJETOS ---
const myProjects = [
  {
    category: "Sistema Giro • Gestão para PMEs",
    title: "Giro — Saia do caderninho com gestão completa e acessível",
    description: "Sistema pensado para pequenos e médios empreendedores que querem profissionalizar o controle da empresa sem pagar caro. Todos os dados ficam salvos direto no Google Drive do cliente, reduzindo custos de infraestrutura.",
    highlights: [
      "Controle integrado de estoque, clientes, receitas, despesas e inadimplência",
      "Geração automática de carnês de pagamento com QR Code de Pix",
      "Dashboard financeiro completo com armazenamento seguro no Google Drive"
    ],
    tags: ["React", "Google Drive", "Carnês com Pix", "Dashboard Financeiro", "PMEs"],
    displayLabel: "giro-gestao.preview",
    liveUrl: "https://girosystem.vercel.app/"
  },
  {
    category: "Varejo • Aplicação Instalável (PWA)",
    title: "Ótica Luz — Gestão Ágil para Operação de Loja",
    description: "Aplicativo web progressivo (PWA) desenhado sob medida para dar velocidade ao atendimento, organizar o histórico de clientes e acompanhar a rotina comercial sem travamentos.",
    highlights: [
      "Instalável direto no celular ou tablet sem passar por loja de apps",
      "Interface limpa e intuitiva para uso rápido da equipe no balcão",
      "Sincronização segura com banco de dados em nuvem"
    ],
    tags: ["React", "Vite", "PWA", "Tailwind CSS", "Cloud"],
    displayLabel: "otica-luz.preview",
    liveUrl: "https://otica-luz.vercel.app/"
  },
  {
    category: "SaaS • Gestão Comercial & BI",
    title: "Ótica Elos — Controle Financeiro e PDV sob Medida",
    description: "Sistema completo criado para substituir controles manuais e dar visibilidade total do caixa. Do registro da venda até o fechamento gerencial, tudo em um único painel.",
    highlights: [
      "PDV ágil com controle de parcelamentos e cobranças",
      "Emissão instantânea de recibos e documentos em PDF",
      "Dashboard financeiro com indicadores reais de faturamento e despesas"
    ],
    tags: ["React", "Node.js", "MongoDB", "Geração de PDF", "BI"],
    displayLabel: "otica-elos.preview",
    liveUrl: "https://lojaelos.vercel.app/"
  },
  {
    category: "E-commerce • Loja & Gestão",
    title: "Lua de Pijama — Loja Virtual e Sistema de Gestão",
    description: "Solução completa que une vitrine digital para vendas online e painel administrativo sob medida. Facilita a jornada de compra do cliente enquanto centraliza catálogo, pedidos e operação em um só lugar.",
    highlights: [
      "Vitrine online responsiva pensada para conversão no celular e computador",
      "Gestão integrada de catálogo, produtos e acompanhamento de pedidos",
      "Operação centralizada para agilizar o atendimento e evitar retrabalho manual"
    ],
    tags: ["React", "E-commerce", "Sistema de Gestão", "Tailwind CSS", "Vercel"],
    displayLabel: "lua-de-pijama.preview",
    liveUrl: "https://lua-de-pijama.vercel.app/"
  },
  {
    category: "Finanças • Conciliação Inteligente",
    title: "Dividae — Rateio e Controle de Despesas Compartilhadas",
    description: "Ferramenta criada para eliminar confusões em gastos divididos e transformar registros soltos em clareza financeira, calculando automaticamente quem deve quanto em tempo real.",
    highlights: [
      "Conciliação automática de saldos credores e dívidas líquidas",
      "Histórico organizado de lançamentos, itens e variação de preços",
      "Experiência pensada para uso rápido no celular"
    ],
    tags: ["React", "Supabase", "SQL", "Inteligência Financeira"],
    displayLabel: "dividae-app.preview",
    liveUrl: "https://dividae.vercel.app/"
  }
];

// --- SOLUÇÕES (NO ESTILO DOS CARDS NUMERADOS DO INSTAGRAM) ---
const solutions = [
  {
    number: "1",
    title: "Sistemas Web & PWAs",
    description: "Substituo caderninhos e planilhas por sistemas sob medida rápidos, responsivos e instaláveis no celular para a rotina da sua empresa."
  },
  {
    number: "2",
    title: "Automação & Integrações",
    description: "Conecto sua operação a carnês com Pix, emissão de PDFs, WhatsApp, Google Drive e bancos em nuvem escaláveis."
  },
  {
    number: "3",
    title: "BI & Inteligência Financeira",
    description: "Transformo dados de vendas e despesas em dashboards claros de lucro líquido real para você decidir com base em dados, não em achismo."
  }
];

// --- APP PRINCIPAL ---
const MainApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#F4F7FB] min-h-screen text-[#0F172A] font-sans selection:bg-blue-200 selection:text-blue-950 overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#F4F7FB]/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <a href="#" className="text-[#0F172A] font-extrabold text-lg tracking-tight group cursor-pointer flex items-center gap-2">
            <span>
              Yuri<span className="text-[#2563EB]">.Rodrigues</span>
            </span>
            <span className="hidden sm:inline-block text-xs font-medium text-slate-400 font-mono">
              @yurirodev
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#projects" className="hover:text-[#2563EB] transition-colors">Projetos</a>
            <a href="#skills" className="hover:text-[#2563EB] transition-colors">Soluções</a>
            <a href="#education" className="hover:text-[#2563EB] transition-colors">Formação</a>
            <a
              href="#contact"
              className="bg-[#2563EB] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1D4ED8] transition-colors shadow-sm"
            >
              Orçamento
            </a>
          </div>

          <button 
            type="button"
            aria-label={isMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="md:hidden text-[#0F172A] p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-8 flex flex-col gap-5 shadow-lg">
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-base font-semibold text-slate-700 hover:text-[#2563EB] transition-colors">Projetos</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-base font-semibold text-slate-700 hover:text-[#2563EB] transition-colors">Soluções</a>
            <a href="#education" onClick={() => setIsMenuOpen(false)} className="text-base font-semibold text-slate-700 hover:text-[#2563EB] transition-colors">Formação</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-[#2563EB] text-white text-center py-3 rounded-full text-sm font-bold uppercase tracking-wider mt-2">
              Solicitar Orçamento
            </a>
          </div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-36 md:pt-44 relative z-10 text-balance">
        
        {/* Hero (Identidade Clara do Carrossel) */}
        <section className="mb-36 md:mb-44 relative z-10">
          <span className="inline-block bg-[#E0ECFF] text-[#2563EB] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-7">
            Sistemas Sob Medida • Gestão Financeira • Automação
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold text-[#0F172A] mb-8 tracking-tight leading-[1.06] max-w-5xl">
            Clareza no seu caixa e <span className="text-[#2563EB]">escala para suas vendas</span> em uma tela só.
          </h1>

          <div className="max-w-3xl mb-11">
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-normal">
              Sou <span className="text-[#0F172A] font-bold">Yuri Rodrigues</span> — Desenvolvedor Full-Stack e Mestrando em Economia. Crio sistemas web, PWAs e dashboards financeiros feitos sob medida para pequenas e médias empresas decidirem com base em dados.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-[#2563EB] text-white px-8 py-4 rounded-full font-bold hover:bg-[#1D4ED8] transition-all transform hover:-translate-y-0.5 text-sm tracking-wide shadow-sm"
            >
              Tirar meu projeto do papel
            </a>
            <a
              href="#projects"
              className="bg-white text-[#0F172A] px-8 py-4 rounded-full font-bold border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] transition-all text-sm tracking-wide"
            >
              Ver projetos ao vivo →
            </a>
          </div>
        </section>

        {/* Projetos */}
        <section id="projects" className="mb-36 md:mb-44 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-16 pb-6 border-b border-slate-200">
            <div>
              <span className="inline-block bg-[#E0ECFF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                01 / Portfólio
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Sistemas em Produção
              </h2>
            </div>
            <span className="text-sm font-mono text-slate-400">@yurirodev</span>
          </div>

          {myProjects.map((project, index) => (
            <ProjectShowcase key={index} {...project} />
          ))}
        </section>

        {/* Soluções (Cards numerados idênticos ao Slide 3) */}
        <section id="skills" className="mb-36 md:mb-44 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-14 pb-6 border-b border-slate-200">
            <div>
              <span className="inline-block bg-[#E0ECFF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                02 / A Solução
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Como posso destravar sua operação
              </h2>
            </div>
            <span className="text-sm font-mono text-slate-400">@yurirodev</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((item) => (
              <div
                key={item.number}
                className="bg-white border border-slate-200/90 rounded-2xl p-7 hover:border-[#2563EB] transition-all shadow-sm flex flex-col gap-5"
              >
                <div className="w-10 h-10 rounded-full bg-[#2563EB] text-white font-bold text-base flex items-center justify-center shrink-0">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Formação (Com destaque azul no card principal como no Slide 4) */}
        <section id="education" className="mb-36 md:mb-44 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-14 pb-6 border-b border-slate-200">
            <div>
              <span className="inline-block bg-[#E0ECFF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
                03 / Base Técnica & Econômica
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Formação Acadêmica
              </h2>
            </div>
            <span className="text-sm font-mono text-slate-400">@yurirodev</span>
          </div>

          <div className="space-y-5 max-w-3xl">
            <div className="bg-white border-2 border-[#2563EB] rounded-2xl p-6 shadow-sm">
              <span className="text-[#2563EB] font-mono text-xs font-bold tracking-widest uppercase">
                2026 — PRESENTE
              </span>
              <h3 className="text-xl font-extrabold text-[#0F172A] mt-1.5">
                Mestrado em Economia
              </h3>
              <p className="text-slate-600 mt-1">
                CAEN / Universidade Federal do Ceará
              </p>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
              <span className="text-slate-400 font-mono text-xs font-bold tracking-widest uppercase">
                2021 — 2025
              </span>
              <h3 className="text-xl font-bold text-[#0F172A] mt-1.5">
                Bacharelado em Ciências Econômicas
              </h3>
              <p className="text-slate-600 mt-1">
                Universidade Federal do Ceará
              </p>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
              <span className="text-slate-400 font-mono text-xs font-bold tracking-widest uppercase">
                2018 — 2020
              </span>
              <h3 className="text-xl font-bold text-[#0F172A] mt-1.5">
                Técnico em Administração
              </h3>
              <p className="text-slate-600 mt-1">
                EEEP Professor Emmanuel Oliveira de Arruda Coelho
              </p>
            </div>
          </div>
        </section>

        {/* Bloco Final Escuro de Conversão (Identidade da Capa GIRO e Slide 6) */}
        <footer id="contact" className="pb-16 scroll-mt-24">
          <div className="relative bg-[#0B1120] text-white rounded-[2.5rem] px-8 py-16 md:px-16 md:py-20 overflow-hidden shadow-2xl border border-slate-800">
            {/* Glow radial azul característico dos seus posts escuros */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#2563EB]/25 blur-[130px] pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-8">
                <span className="inline-block bg-[#172542] text-[#38BDF8] border border-blue-500/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Diagnóstico & Orçamento
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6">
                Quer tirar o controle da sua empresa <span className="text-[#38BDF8]">do papel?</span>
              </h2>

              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
                Desenvolvo sistemas sob medida para pequenas e médias empresas organizarem o caixa, automatizarem cobranças e venderem melhor.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <a
                  href="mailto:yurirodriguesp.lc10@gmail.com?subject=Or%C3%A7amento%20de%20Sistema%20Sob%20Medida"
                  className="bg-[#2563EB] text-white px-9 py-4 rounded-full font-bold hover:bg-[#1D4ED8] transition-all transform hover:-translate-y-0.5 text-sm tracking-wide shadow-lg shadow-blue-600/20"
                >
                  Solicitar Orçamento por E-mail
                </a>
                <a
                  href="/Curriculo_Yuri_Rodrigues.pdf"
                  download
                  className="bg-[#131C31] text-white px-8 py-4 rounded-full font-bold border border-slate-700 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all text-sm tracking-wide"
                >
                  Baixar Currículo (PDF)
                </a>
              </div>

              {/* Sociais */}
              <div className="pt-8 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-6">
                <span className="text-xs font-mono text-slate-400 tracking-wider">
                  Yuri Rodrigues © 2026 • @yurirodev
                </span>

                <div className="flex items-center gap-7">
                  <a href="https://github.com/YuriRodri03" target="_blank" rel="noreferrer" aria-label="GitHub de Yuri Rodrigues" className="text-slate-400 hover:text-white transition-colors">
                    <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                  <a href="https://linkedin.com/in/yurirodri03" target="_blank" rel="noreferrer" aria-label="LinkedIn de Yuri Rodrigues" className="text-slate-400 hover:text-[#38BDF8] transition-colors">
                    <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                  <a href="https://www.instagram.com/yurirodev/" target="_blank" rel="noreferrer" aria-label="Instagram @yurirodev" className="text-slate-400 hover:text-[#E4405F] transition-colors">
                    <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
)