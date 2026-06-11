import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bot, MessageCircle, Mail, Globe, Layout, TrendingUp, Cloud, Server, ArrowRight, CheckCircle2 } from 'lucide-react';

const SOLUTIONS = [
  {
    id: 'telegram',
    icon: <Bot size={24} strokeWidth={1} />,
    title: 'Bot Telegram Intelligent',
    desc: 'Support client 24/7, qualification de leads, envoi de fichiers/médias automatisé et gestion de communauté.',
    priceEur: '300',
    priceDzd: '46 500',
  },
  {
    id: 'whatsapp',
    icon: <MessageCircle size={24} strokeWidth={1} />,
    title: 'Automation WhatsApp',
    desc: 'Interaction directe sur WhatsApp Business : gestion de catalogue, relances automatisées et réponses instantanées.',
    priceEur: '500',
    priceDzd: '77 500',
  },
  {
    id: 'email',
    icon: <Mail size={24} strokeWidth={1} />,
    title: 'Agent Email Autonome',
    desc: 'Triage de boîte mail, analyse de sentiment, génération automatique de réponses (factures, rendez-vous, support N1).',
    priceEur: '400',
    priceDzd: '62 000',
  },
  {
    id: 'chatbot',
    icon: <Globe size={24} strokeWidth={1} />,
    title: 'Chatbot pour Site Web',
    desc: 'Widget IA conversationnel connecté à une base de connaissances pour guider et capturer les informations des visiteurs.',
    priceEur: '350',
    priceDzd: '54 250',
  },
  {
    id: 'landing',
    icon: <Layout size={24} strokeWidth={1} />,
    title: 'Création de Landing Page',
    desc: 'Conception et développement d\'une page de capture ou de vente optimisée pour la conversion, UI/UX moderne et responsive.',
    priceEur: '250',
    priceDzd: '38 750',
  },
  {
    id: 'viral',
    icon: <TrendingUp size={24} strokeWidth={1} />,
    title: 'Assistant Contenu Viral',
    desc: 'Générateur automatique de scripts (TikTok, Reels), briefs de contenu, posts LinkedIn/Instagram basés sur les tendances IA.',
    priceEur: '300',
    priceDzd: '46 500',
  }
];

const INFRASTRUCTURE = [
  {
    icon: <Cloud size={32} strokeWidth={1} />,
    title: 'Déploiement Cloud (Hostinger)',
    desc: 'Configuration et mise en ligne complète pour une disponibilité à 99.9%. Idéal pour un accès distant global.',
    priceEur: '100 € - 150 €',
    priceDzd: '15 500 DA - 23 250 DA',
    note: 'Abonnement Hostinger à la charge du client : ~5€ à 15€/mois'
  },
  {
    icon: <Server size={32} strokeWidth={1} />,
    title: 'Déploiement Local (Docker)',
    desc: 'Installation sécurisée directement sur l\'infrastructure ou les machines du client. Confidentialité maximale.',
    priceEur: '150 € - 300 €',
    priceDzd: '23 250 DA - 46 500 DA',
    note: 'Aucun coût d\'abonnement cloud mensuel (Hébergement 100% gratuit).'
  }
];

const PACKS = [
  {
    title: 'Pack Visibilité & Trafic',
    desc: 'La combinaison parfaite pour attirer des prospects et automatiser la première prise de contact.',
    items: ['Landing Page', 'Assistant Contenu Viral', 'Bot Telegram'],
    priceEur: '750',
    priceDzd: '116 250',
    featured: false
  },
  {
    title: 'Pack Omnicanal Entreprise',
    desc: 'Un écosystème IA complet pour gérer chaque point de contact client avec une efficacité redoutable.',
    items: ['Landing Page', 'WhatsApp Business', 'Agent Email', 'Assistant Contenu'],
    priceEur: '1 300',
    priceDzd: '201 500',
    featured: true
  }
];

// Cinematic slow animations
const cinematicFadeIn = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

const cinematicStagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

export default function CatalogPage() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="relative min-h-screen bg-[#05070A] text-white selection:bg-[#D4AF6A] selection:text-black overflow-hidden">
      
      {/* CINEMATIC BACKGROUND */}
      <motion.div 
        style={{ y: yBg }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(184,150,62,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(13,17,23,0.8),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </motion.div>
      
      <div className="relative z-10">
        
        {/* HEADER / HERO */}
        <motion.header 
          style={{ opacity: opacityHero, scale: scaleHero }}
          className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6"
        >
          <motion.div initial="hidden" animate="visible" variants={cinematicStagger} className="space-y-8 max-w-5xl mx-auto">
            <motion.div variants={cinematicFadeIn} className="inline-flex items-center gap-3 scene-badge bg-black/40 backdrop-blur-md border border-[#D4AF6A]/20 !text-[#D4AF6A]">
              <span className="dot-live !bg-[#D4AF6A] shadow-[0_0_10px_rgba(212,175,106,0.8)]" />
              <span className="overline text-[10px] tracking-[0.3em]">SYSTÈMES OPÉRATIONNELS</span>
            </motion.div>
            
            <motion.h1 variants={cinematicFadeIn} className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[1.1]">
              <span className="block text-white/90">Catalogue</span>
              <span className="text-gradient-gold block drop-shadow-[0_0_30px_rgba(184,150,62,0.3)]">Solutions IA</span>
            </motion.h1>
            
            <motion.p variants={cinematicFadeIn} className="text-lg md:text-2xl text-white/40 font-light max-w-2xl mx-auto tracking-wide">
              Des agents autonomes sur-mesure pour dominer votre marché.
            </motion.p>

            <motion.div variants={cinematicFadeIn} className="pt-10">
              <div className="w-px h-24 bg-gradient-to-b from-[#D4AF6A]/50 to-transparent mx-auto" />
            </motion.div>
          </motion.div>
        </motion.header>

        <div className="max-w-7xl mx-auto px-6 space-y-40 pb-32">
          
          {/* SOLUTIONS GRID */}
          <section>
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicFadeIn}
              className="flex items-center gap-6 mb-16"
            >
              <div className="w-12 h-px bg-[#D4AF6A]/50" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-[#D4AF6A] uppercase">01 // Modules Analytiques</h2>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicStagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SOLUTIONS.map((s) => (
                <motion.div key={s.id} variants={cinematicFadeIn} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF6A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
                  <div className="panel-dark p-8 rounded-2xl h-full flex flex-col border border-white/5 group-hover:border-[#D4AF6A]/30 transition-all duration-700">
                    <div className="text-[#D4AF6A] mb-8 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 origin-left">
                      {s.icon}
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-white/90">{s.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed flex-grow mb-8 font-light">
                      {s.desc}
                    </p>
                    <div className="pt-6 border-t border-white/5">
                      <div className="flex items-end gap-3 mb-1">
                        <span className="font-serif text-3xl text-white/90">{s.priceEur} <span className="text-[#D4AF6A]">€</span></span>
                      </div>
                      <div className="font-mono text-[10px] tracking-wider text-white/30">
                        ≈ {s.priceDzd} DA
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* INFRASTRUCTURE */}
          <section>
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicFadeIn}
              className="flex items-center gap-6 mb-16"
            >
              <div className="w-12 h-px bg-[#D4AF6A]/50" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-[#D4AF6A] uppercase">02 // Infrastructure</h2>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicStagger}
              className="grid md:grid-cols-2 gap-8"
            >
              {INFRASTRUCTURE.map((inf, i) => (
                <motion.div key={i} variants={cinematicFadeIn} className="panel-dark rounded-3xl p-8 lg:p-10 flex flex-col sm:flex-row gap-8 border border-white/5 hover:border-white/10 transition-colors duration-500">
                  <div className="text-white/20">{inf.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl mb-4 text-white/90">{inf.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed mb-8 font-light">
                      {inf.desc}
                    </p>
                    <div className="bg-black/40 rounded-xl p-5 border border-white/5">
                      <div className="flex flex-col gap-1 mb-4">
                        <span className="font-mono text-[10px] tracking-[0.1em] text-white/30 uppercase">Frais de configuration</span>
                        <div className="font-serif text-xl text-[#D4AF6A]">{inf.priceEur}</div>
                        <div className="font-mono text-[10px] tracking-wider text-white/20">{inf.priceDzd}</div>
                      </div>
                      <div className="text-[11px] text-[#D4AF6A]/50 font-mono">
                        {inf.note}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* PACKS */}
          <section>
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicFadeIn}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-3 scene-badge bg-black/40 backdrop-blur-md border border-[#D4AF6A]/20 !text-[#D4AF6A] mb-8">
                <span className="overline text-[10px] tracking-[0.3em]">RECOMMANDÉ</span>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-white/90">
                Formules <span className="text-gradient-gold">Clés en Main</span>
              </h2>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={cinematicStagger}
              className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
            >
              {PACKS.map((pack, i) => (
                <motion.div key={i} variants={cinematicFadeIn} 
                  className={`relative rounded-3xl p-10 flex flex-col overflow-hidden ${
                    pack.featured ? 'bg-[#0A0D14] border border-[#D4AF6A]/30 shadow-[0_0_50px_rgba(184,150,62,0.1)]' : 'panel-dark border border-white/5'
                  }`}
                >
                  {pack.featured && (
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF6A] opacity-5 blur-[100px] rounded-full" />
                  )}

                  <div className="mb-10 relative z-10">
                    <h3 className="font-serif text-3xl font-bold mb-4 text-white/90">
                      {pack.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/40 font-light">
                      {pack.desc}
                    </p>
                  </div>

                  <div className="flex-grow mb-12 relative z-10">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] mb-6 text-[#D4AF6A]/70">
                      Inclus dans l'architecture
                    </div>
                    <ul className="space-y-4">
                      {pack.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-4">
                          <CheckCircle2 size={16} className="text-[#D4AF6A]/60" />
                          <span className="text-sm font-light text-white/70">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`pt-8 border-t relative z-10 flex flex-col sm:flex-row gap-6 sm:items-end justify-between ${pack.featured ? 'border-[#D4AF6A]/20' : 'border-white/5'}`}>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] font-mono mb-2 text-white/30">Tarif Unique</div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-4xl text-white/90">
                          {pack.priceEur} <span className="text-[#D4AF6A]">€</span>
                        </span>
                      </div>
                      <div className="font-mono text-[10px] tracking-wider mt-2 text-white/20">
                        ≈ {pack.priceDzd} DA
                      </div>
                    </div>
                    <button className={pack.featured ? 'btn-gold' : 'btn-outline border-white/20 text-white hover:border-[#D4AF6A] hover:text-[#D4AF6A]'}>
                      Déployer le système
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

        </div>
        
        {/* FOOTER */}
        <footer className="py-12 border-t border-white/5 text-center px-6 relative z-10">
          <p className="font-mono text-[10px] tracking-wider text-white/20 max-w-2xl mx-auto leading-loose uppercase">
            — Note : Les tarifs en DA sont calculés sur la base du cours officiel moyen. —<br/>
            <span className="mt-4 block">&copy; {new Date().getFullYear()} AI SYSTEM. TOUS DROITS RÉSERVÉS.</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
