import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// --- COMPONENTE DE PROJETOS (TABLET SHOWCASE) ---
const ProjectShowcase = ({ title, description, images, tags }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const totalImages = images.length;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  return (
    <div className="mb-40 group last:mb-0">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center text-balance">
        
        {/* Info do Projeto */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">{title}</h3>
          <p className="text-slate-400 leading-relaxed mb-10 text-lg">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-10">
            {tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold px-3 py-1 bg-slate-800 text-slate-300 rounded-full uppercase tracking-widest border border-slate-700">
                {tag}
              </span>
            ))}
          </div>

          {/* Navegação do Carrossel */}
          {totalImages > 1 && (
            <div className="flex items-center gap-6 pt-8 border-t border-slate-800">
              <button 
                onClick={prevImage} 
                className="group/btn flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="group-hover/btn:-translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Prev
              </button>
              
              <div className="flex gap-2">
                {images.map((_, index) => (
                  <div 
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${currentImageIndex === index ? 'w-8 bg-sky-500' : 'w-2 bg-slate-700'}`}
                  />
                ))}
              </div>

              <button 
                onClick={nextImage} 
                className="group/btn flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors"
              >
                Next
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="group-hover/btn:translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Tablet Mockup (Full Image) */}
        <div className="lg:col-span-3 order-1 lg:order-2 relative flex justify-center items-center bg-slate-800/10 rounded-[3rem] p-4 md:p-10 min-h-[550px] border border-slate-800/30">
          <div className="w-full max-w-[440px] aspect-[3/4] bg-slate-950 rounded-[2.8rem] shadow-2xl border-[12px] border-slate-900 overflow-hidden relative">
            <img 
              src={images[currentImageIndex]} 
              className="w-full h-full object-cover transition-opacity duration-500"
              onError={(e) => { e.target.src = "https://via.placeholder.com/600x800/0f172a/38bdf8?text=Adicione+Foto" }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
          </div>
          <div className="absolute inset-0 bg-sky-500/5 blur-[100px] rounded-full pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

// --- DADOS DOS PROJETOS ---
const myProjects = [
  {
    title: "SaaS de Gestão Comercial e Inteligência Financeira",
    description: "Solução Full Stack robusta desenvolvida para digitalizar a operação física de uma ótica. O sistema integra um PDV dinâmico com carrinho de compras, automação de documentos (PDF) e um dashboard de Business Intelligence que monitora KPIs críticos.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    images: [
        "/elos/elostab-login.png",
        "/elos/elostab-dash.png",
        "/elos/elostab-venda.png",
        "/elos/elostab-despesa.png",
        "/elos/elostab-clientes.png",
        "/elos/elostab-cadastro.png",
        "/elos/elostab-cobrança.png",
    ]
  },
  {
    title: "Gestor Financeiro Analítico",
    description: "Plataforma de BI financeiro desenvolvida para converter dados brutos de consumo em inteligência estratégica. O sistema realiza conciliação automática de dívidas líquidas e gestão de saldos credores. Projetado com foco em UX responsiva.",
    tags: ["React", "SQL", "Supabase", "Financial Modules"],
    images: [
      "/gastos/gastos-login.jpg",
      "/gastos/gastos-dash.jpg",
      "/gastos/gastos-lançamentos.jpg",
      "/gastos/gastos-carrinho.jpg",
      "/gastos/gastos-preços.jpg",
      "/gastos/gastos-produtos.jpg",
      "/gastos/gastos-pagamento.jpg"
    ]
  }
];

// --- APP PRINCIPAL ---
const MainApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sky-500/10 blur-[120px] pointer-events-none z-0"></div>
      
      {/* NAVBAR RESPONSIVA */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          
          {/* Nome Adaptável */}
          <span className="text-white font-bold text-lg tracking-tight group cursor-pointer uppercase">
            <span className="block md:hidden">Y<span className="text-sky-500 italic">.R</span></span>
            <span className="hidden md:block text-balance">Yuri<span className="text-sky-500 group-hover:text-sky-400 transition-colors italic">.Rodrigues</span></span>
          </span>

          {/* Nav Desktop */}
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#projects" className="hover:text-sky-400 transition-colors">Portfólio</a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">Habilidades</a>
            <a href="#education" className="hover:text-white transition-colors">Formação</a>
            <a href="#contact" className="hover:text-white transition-colors">Contato</a>
          </div>

          {/* Botão Menu Mobile */}
          <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile Aberto */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 border-b border-slate-800 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium hover:text-sky-400 transition-colors">Portfólio</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium hover:text-sky-400 transition-colors">Habilidades</a>
            <a href="#education" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium hover:text-sky-400 transition-colors">Formação</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium hover:text-sky-400 transition-colors border-t border-slate-800 pt-4">Contato</a>
          </div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-40 relative z-10 text-balance">
        
        {/* HERO SECTION */}
        <section className="mb-48 relative z-10 text-balance">
          <span className="text-sky-400 font-mono text-sm mb-6 block tracking-[0.4em] uppercase">Developer & Economist</span>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-10 tracking-tighter">Yuri Rodrigues</h1>
          <div className="max-w-4xl">
            <p className="text-2xl md:text-3xl text-slate-300 leading-relaxed font-medium">
              Desenvolvedor Front-end especializado no ecossistema <span className="text-white">React</span>, unindo o rigor analítico do mestrado em <span className="text-white">Economia</span> ao desenvolvimento de interfaces de alta fidelidade. 
            </p>
            <p className="mt-8 text-lg md:text-xl text-slate-400 leading-relaxed">
              Atualmente no CAEN/UFC, foco em transformar modelos complexos em ferramentas escaláveis e dashboards inteligentes que conectam dados à experiência do usuário.
            </p>
            <div className="flex gap-6 mt-12">
              <a href="#projects" className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-lg transition-all font-semibold uppercase text-xs tracking-widest shadow-lg shadow-sky-900/20 text-center">Ver Projetos</a>
              <a href="https://github.com/YuriRodri03" target="_blank" rel="noreferrer" className="border border-slate-700 hover:border-sky-500 px-8 py-4 rounded-lg transition-all uppercase text-xs tracking-widest text-center">GitHub</a>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projects" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-20">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Projetos em Destaque</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          {myProjects.map((project, index) => (
            <ProjectShowcase key={index} {...project} />
          ))}
        </section>

        {/* HABILIDADES */}
        <section id="skills" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Habilidades</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Front-end</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Criação de SPAs robustas com <span className="text-slate-200">React & Vite</span>, garantindo interfaces responsivas com <span className="text-slate-200">Tailwind CSS</span>.</p>
            </div>
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Backend & Cloud</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Arquiteturas escaláveis com <span className="text-slate-200">Node.js e Supabase</span>, integrando fluxos de dados em <span className="text-slate-200">PostgreSQL e MongoDB</span>.</p>
            </div>
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Analytics</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Modelagem estatística com <span className="text-slate-200">Econometria e Stata</span> para extração de KPIs estratégicos e análise de dados complexos.</p>
            </div>
          </div>
        </section>

        {/* FORMAÇÃO */}
        <section id="education" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Formação</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          <div className="space-y-12 max-w-3xl">
            <div className="group relative">
              <span className="text-sky-500 font-mono text-sm tracking-widest">2026 — PRESENTE</span>
              <h3 className="text-xl font-bold text-white mt-2">Mestrado em Economia</h3>
              <p className="text-slate-400 italic">CAEN / Universidade Federal do Ceará</p>
            </div>
            <div className="group relative opacity-70 hover:opacity-100 transition-opacity">
              <span className="text-slate-500 font-mono text-sm tracking-widest uppercase">2021 — 2025</span>
              <h3 className="text-xl font-bold text-white mt-2">Bacharelado em Ciências Econômicas</h3>
              <p className="text-slate-400">Universidade Federal do Ceará</p>
            </div>
            <div className="group relative opacity-70 hover:opacity-100 transition-opacity text-balance">
              <span className="text-slate-500 font-mono text-sm tracking-widest">2018 — 2020</span>
              <h3 className="text-xl font-bold text-white mt-2">Técnico em Administração</h3>
              <p className="text-slate-400 text-balance">EEEP Professor Emmanuel Oliveira de Arruda Coelho</p>
            </div>
          </div>
        </section>

        {/* FOOTER & CONTATO */}
        <footer id="contact" className="py-24 border-t border-slate-800 text-center scroll-mt-24">
          <h2 className="text-4xl font-bold text-white mb-10 tracking-tight">Vamos construir algo juntos?</h2>
          <div className="flex flex-col items-center gap-12">
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:yurirodriguesp.lc10@gmail.com" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-sky-500 hover:text-white transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">Enviar E-mail</a>
              <a href="/Curriculo_Yuri_Rodrigues.pdf" download className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold border border-slate-700 hover:border-sky-500 transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest text-center">Download CV</a>
            </div>
            
            {/* Sociais */}
            <div className="flex justify-center gap-10">
              <a href="https://github.com/YuriRodri03" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://linkedin.com/in/yurirodri03" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#0A66C2] transition-colors">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://www.instagram.com/yurirodev/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#E4405F] transition-colors">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
          <p className="mt-20 text-xs text-slate-600 font-mono tracking-widest uppercase">Yuri Rodrigues © 2026</p>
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