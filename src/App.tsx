import { useRef, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Code2, Smartphone, Gamepad2, LineChart, ArrowRight, MessageCircle, Rocket, Layers, Zap } from 'lucide-react';

const projects = [
  {
    id: 'alertabetim',
    title: 'Alerta Betim',
    url: 'https://alertabetim.netlify.app',
    description: 'Um aplicativo focado em alertas e notificações para a cidade de Betim, mantendo os cidadãos informados em tempo real.',
    tags: ['Web App', 'Alertas', 'Utilidade Pública'],
    color: 'from-orange-500 to-red-500',
    icon: Smartphone,
    imageUrl: '/alerta.png', // Coloque sua imagem alerta.jpg na pasta public
  },
  {
    id: 'encontrarjogos',
    title: 'Encontrar Jogos',
    url: 'https://encontrarjogos.netlify.app',
    description: 'Plataforma para descobrir e encontrar novos jogos. Explore catálogos, veja detalhes e encontre sua próxima aventura.',
    tags: ['Gaming', 'Catálogo', 'Entretenimento'],
    color: 'from-purple-500 to-indigo-500',
    icon: Gamepad2,
    imageUrl: '/jogos.png', // Coloque sua imagem jogos.jpg na pasta public
  },
  {
    id: 'wstriploxstrategy',
    title: 'Wstriplox Strategy',
    url: 'https://wstriploxstrategy.netlify.app',
    description: 'Ferramenta estratégica e analítica. Otimize suas decisões com dados precisos e uma interface intuitiva.',
    tags: ['Estratégia', 'Analytics', 'Ferramenta'],
    color: 'from-emerald-500 to-teal-500',
    icon: LineChart,
    imageUrl: '/strategy.png', // Coloque sua imagem strategy.jpg na pasta public
  }
];

const services = [
  {
    title: 'Desenvolvimento Web',
    description: 'Criação de sites e aplicações web modernas, rápidas e responsivas utilizando as melhores tecnologias do mercado.',
    icon: Layers,
  },
  {
    title: 'Sistemas Sob Medida',
    description: 'Soluções personalizadas para automatizar processos e resolver problemas específicos do seu negócio.',
    icon: Rocket,
  },
  {
    title: 'Otimização de Performance',
    description: 'Melhoria de velocidade, SEO e experiência do usuário em aplicações já existentes.',
    icon: Zap,
  }
];

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-zinc-900/40 border border-white/10 transition-all hover:border-white/20"
    >
      {/* Spotlight Effect - Tracks mouse position */}
      <div 
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100 z-20"
        style={{ 
          background: 'radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255,255,255,0.06), transparent 40%)' 
        }}
      />

      {/* Card Image Header */}
      <div className="relative h-56 w-full overflow-hidden bg-zinc-800">
        <motion.img 
          src={project.imageUrl}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-50 mix-blend-overlay transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent"></div>
        <div className="absolute bottom-5 left-6 z-10">
           <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${project.color} shadow-lg ring-1 ring-white/20 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3`}>
            <project.icon className="h-7 w-7 text-white" />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6 pt-5 relative z-10">
        <div>
          <h3 className="font-display text-2xl font-semibold mb-3 text-zinc-100 group-hover:text-white transition-colors flex items-center justify-between">
            {project.title}
            <ArrowRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out text-zinc-400" />
          </h3>
          <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, i) => (
              <motion.span 
                key={tag} 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 + i * 0.1 + 0.2 }}
                className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 border border-white/5 transition-colors group-hover:bg-white/10 group-hover:text-white"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
        
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative overflow-hidden inline-flex items-center justify-center w-full rounded-xl bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-white/10 hover:shadow-md active:scale-[0.98] group/btn"
        >
          <span className="relative z-10 flex items-center">
            Visitar App
            <ExternalLink className="ml-2 h-4 w-4 opacity-70 group-hover/btn:opacity-100 transition-opacity" />
          </span>
        </a>
      </div>
    </motion.div>
  );
}

export default function App() {
  const whatsappNumber = "5531973136189";
  const whatsappMessage = encodeURIComponent("Olá Wemerson! Vi o seu portfólio e gostaria de conversar sobre um projeto.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-emerald-500/30 font-sans relative overflow-hidden">
      {/* Minimalist Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none fixed"></div>

      {/* Header / Hero */}
      <header className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5] 
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute inset-0 bg-gradient-to-b from-emerald-500/30 to-transparent blur-3xl rounded-full mix-blend-screen"
          />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-zinc-300 mb-8 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              Desenvolvedor Full Stack
            </div>
          </motion.div>

          <motion.h1 
            className="font-display text-5xl font-bold tracking-tight sm:text-7xl mb-6 flex justify-center gap-3 flex-wrap"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
          >
            <motion.span variants={{ hidden: { opacity: 0, y: 20, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>
              Wemerson
            </motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 20, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Santana
            </motion.span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl text-lg leading-8 text-zinc-400 mb-10"
          >
            Transformo ideias complexas em aplicações web elegantes e funcionais. Especialista em criar experiências digitais que geram resultados reais para o seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Iniciar um Projeto
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all border border-white/10"
            >
              Ver Portfólio
            </a>
          </motion.div>
        </div>
      </header>

      {/* Services Section */}
      <section className="py-24 relative z-10 border-t border-white/5 bg-zinc-900/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl mb-4">Como posso ajudar?</h2>
            <p className="text-zinc-400">
              Ofereço soluções completas de ponta a ponta, desde o planejamento da arquitetura até o deploy final da sua aplicação.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl bg-zinc-900/50 p-8 border border-white/5 hover:border-emerald-500/30 transition-colors"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 mb-6">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-100 mb-3">{service.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="portfolio" className="py-24 relative z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl mb-4">Projetos em Destaque</h2>
            <p className="text-zinc-400">
              Conheça alguns dos aplicativos que desenvolvi e lancei recentemente.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative isolate overflow-hidden bg-zinc-900/80 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16 border border-white/10"
          >
            <div className="absolute -top-24 -right-24 -z-10 transform-gpu blur-3xl" aria-hidden="true">
              <div className="aspect-[1404/767] w-[87.75rem] bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-20"></div>
            </div>
            
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pronto para tirar sua ideia do papel?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-300">
              Vamos conversar sobre o seu projeto. Estou disponível para novos desafios e parcerias estratégicas.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 relative z-10 bg-black/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Wemerson Santana Brigido. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 justify-center">
            <a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">
              <span className="sr-only">GitHub</span>
              <Code2 className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
