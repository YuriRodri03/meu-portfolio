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
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start text-balance">
        
        {/* Lado Esquerdo: Info */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">{title}</h3>
          <p className="text-slate-400 leading-relaxed mb-10 text-lg">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-3">
            {tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold px-3 py-1 bg-slate-800 text-slate-300 rounded-full uppercase tracking-widest border border-slate-700">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Lado Direito: Container Tablet + Controles integrados */}
        <div className="lg:col-span-3 order-1 lg:order-2 flex flex-col items-center">
          
          {/* Tablet Mockup */}
          <div className="relative flex justify-center items-center bg-slate-800/10 rounded-[3rem] p-4 md:p-10 border border-slate-800/30 w-full">
            <div className="w-full max-w-[440px] aspect-[3/4] bg-slate-950 rounded-[2.8rem] shadow-2xl border-[12px] border-slate-900 overflow-hidden relative">
              <img 
                src={images[currentImageIndex]} 
                className="w-full h-full object-cover transition-opacity duration-500"
                onError={(e) => { e.target.src = "https://via.placeholder.com/600x800/0f172a/38bdf8?text=Imagem+Indisponível" }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute inset-0 bg-sky-500/5 blur-[100px] rounded-full pointer-events-none"></div>
          </div>

          {/* Navegação do Carrossel (Agora colada na imagem) */}
          {totalImages > 1 && (
            <div className="flex items-center gap-6 mt-8">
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
    images: ["/elos/elostab-login.png", "/elos/elostab-dash.png", "/elos/elostab-venda.png", "/elos/elostab-despesa.png", "/elos/elostab-clientes.png", "/elos/elostab-cadastro.png", "/elos/elostab-cobrança.png"]
  },
  {
    title: "Gestor Financeiro Analítico",
    description: "Plataforma de BI financeiro desenvolvida para converter dados brutos de consumo em inteligência estratégica. O sistema realiza conciliação automática de dívidas líquidas e gestão de saldos credores. Projetado com foco em UX responsiva.",
    tags: ["React", "SQL", "Supabase", "Financial Modules"],
    images: ["/gastos/gastos-login.jpg", "/gastos/gastos-dash.jpg", "/gastos/gastos-lançamentos.jpg", "/gastos/gastos-carrinho.jpg", "/gastos/gastos-preços.jpg", "/gastos/gastos-produtos.jpg", "/gastos/gastos-pagamento.jpg"]
  }
];

// --- APP PRINCIPAL ---
const MainApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sky-500/10 blur-[120px] pointer-events-none z-0"></div>
      
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <span className="text-white font-bold text-lg tracking-tight group cursor-pointer uppercase">
            <span className="block md:hidden">Y<span className="text-sky-500 italic">.R</span></span>
            <span className="hidden md:block">Yuri<span className="text-sky-500 group-hover:text-sky-400 transition-colors italic">.Rodrigues</span></span>
          </span>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#projects" className="hover:text-sky-400 transition-colors">Projetos</a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">Habilidades</a>
            <a href="#education" className="hover:text-white transition-colors">Formação</a>
            <a href="#contact" className="hover:text-white transition-colors">Contato</a>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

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
        
        <section className="mb-48 relative z-10">
          <span className="text-sky-400 font-mono text-sm mb-6 block tracking-[0.4em] uppercase">Developer & Economist</span>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-10 tracking-tighter">Yuri Rodrigues</h1>
          <div className="max-w-4xl">
            <p className="text-2xl md:text-3xl text-slate-300 leading-relaxed font-medium">
              Desenvolvedor Front-end especializado em <span className="text-white">React</span>, unindo o rigor analítico do mestrado em <span className="text-white">Economia</span> ao desenvolvimento de interfaces de alta fidelidade. 
            </p>
          </div>
        </section>

        <section id="projects" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-20">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Projetos em Destaque</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          {myProjects.map((project, index) => (
            <ProjectShowcase key={index} {...project} />
          ))}
        </section>

        <section id="skills" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Habilidades</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Front-end</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Criação de SPAs robustas com React & Vite, garantindo interfaces responsivas com Tailwind CSS.</p>
            </div>
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Backend & Cloud</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Arquiteturas escaláveis com Node.js e Supabase, integrando PostgreSQL e MongoDB.</p>
            </div>
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-sky-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-white mb-4">Analytics</h3>
              <p className="text-slate-400 leading-relaxed text-sm">Modelagem estatística com Econometria e Stata para extração de KPIs estratégicos e visualização de dados complexos.</p>
            </div>
          </div>
        </section>

        <section id="education" className="mb-48 scroll-mt-24">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Formação</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          <div className="space-y-12 max-w-3xl">
            <div className="group relative">
              <span className="text-sky-500 font-mono text-sm tracking-widest uppercase">2026 — PRESENTE</span>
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

        <footer id="contact" className="py-24 border-t border-slate-800 text-center scroll-mt-24">
          <h2 className="text-4xl font-bold text-white mb-10 tracking-tight">Vamos construir algo juntos?</h2>
          <div className="flex flex-col items-center gap-12">
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:yurirodriguesp.lc10@gmail.com" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-sky-500 hover:text-white transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest">Enviar E-mail</a>
              <a href="/Curriculo_Yuri_Rodrigues.pdf" download className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold border border-slate-700 hover:border-sky-500 transition-all transform hover:-translate-y-1 uppercase text-xs tracking-widest text-center">Download CV</a>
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