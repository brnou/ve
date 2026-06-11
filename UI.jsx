import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const NAV_LINKS = ['Services', 'Pricing', 'Case Studies', 'Contact']

const SERVICES = [
  { icon: '🤖', name: 'Telegram AI Bot', price: '299', desc: 'Intelligent Telegram bot with GPT-4 backbone. Handles leads, FAQs, bookings 24/7.' },
  { icon: '💬', name: 'WhatsApp Automation', price: '349', desc: 'Automated WhatsApp flows that convert visitors into paying clients instantly.' },
  { icon: '📧', name: 'Autonomous Email Agent', price: '399', desc: 'AI writes, sends, and follows up on emails autonomously. Zero inbox management.' },
  { icon: '🌐', name: 'AI Website Chatbot', price: '249', desc: 'Context-aware chatbot embedded in your site. Turns traffic into revenue.' },
  { icon: '🚀', name: 'Landing Page Creation', price: '599', desc: 'High-converting AI-optimized landing pages built in 48 hours.' },
  { icon: '🎬', name: 'Viral Content Assistant', price: '199', desc: 'AI-generated scripts for TikTok, Instagram Reels & LinkedIn. Go viral fast.' },
  { icon: '☁️', name: 'Cloud Deployment', price: '449', desc: 'Full cloud deployment with auto-scaling, monitoring and 99.9% uptime SLA.' },
  { icon: '🐳', name: 'Docker Local Deployment', price: '349', desc: 'Secure local deployment with Docker. Full data sovereignty on your own servers.' },
]

const SCENES = [
  { index: '01', label: 'Business Chaos' },
  { index: '02', label: 'Automation' },
  { index: '03', label: 'Lead City' },
  { index: '04', label: 'Content Engine' },
  { index: '05', label: 'Cloud Infra' },
  { index: '06', label: 'AI Future' },
]

function Nav({ scrollY }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > 50

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className={`mx-6 md:mx-10 flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500 ${scrolled ? 'glass-dark' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="status-dot" />
          <span className="font-display font-bold text-lg tracking-tight text-white">AI AIRWAYS</span>
          <span className="font-mono text-xs text-white/30 hidden sm:block">v2.0</span>
        </div>

        <ul className="hidden md:flex gap-8">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(' ', '-')}`}
                className="text-xs font-medium uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-300">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <button className="btn-primary px-5 py-2.5 rounded-full hidden md:block">
          Start Now
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-2">
          <div className={`w-5 h-px bg-white mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-px bg-white mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-px bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass-dark mx-6 mt-2 rounded-2xl p-6">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`}
              className="block py-3 text-sm text-white/70 border-b border-white/5 last:border-0">
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function SceneProgress({ activeScene }) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 items-end">
      {SCENES.map((s, i) => (
        <div key={i} className="flex items-center gap-3 group">
          <span className={`text-right font-mono text-xs transition-all duration-500 ${activeScene === i ? 'text-amber-400/80 opacity-100' : 'opacity-0 group-hover:opacity-60 text-white/40'}`}>
            {s.label}
          </span>
          <div className={`rounded-full transition-all duration-500 ${activeScene === i ? 'w-6 h-1.5 bg-amber-400' : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'}`} />
        </div>
      ))}
    </div>
  )
}

function HeroSection() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-start px-8 md:px-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl"
      >
        <div className="scene-label mb-8 flex items-center gap-3">
          <div className="w-8 h-px bg-amber-400/60" />
          SCENE 01 — BUSINESS CHAOS
        </div>

        <h1 className="font-display text-6xl md:text-8xl xl:text-9xl font-bold leading-none tracking-tight mb-8">
          <span className="gradient-white block">Your Business</span>
          <span className="gradient-gold block">Is Bleeding.</span>
        </h1>

        <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed mb-12 max-w-xl">
          Missed leads. Unanswered messages. Overloaded teams. 
          Every minute without AI costs you clients, revenue, and growth.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary px-8 py-4 rounded-full"
          >
            Start Your AI Transformation
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            className="px-8 py-4 rounded-full border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-widest hover:border-white/30 transition-all"
          >
            Watch Demo
          </motion.button>
        </div>
      </motion.div>

      <div className="absolute bottom-12 left-8 md:left-20 flex items-center gap-4">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        <span className="font-mono text-xs text-white/30 tracking-widest">SCROLL TO ENTER</span>
      </div>
    </section>
  )
}

function AutomationSection() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-end px-8 md:px-20">
      <div className="max-w-xl w-full glass-blue rounded-3xl p-10 pointer-events-auto glow-blue">
        <div className="scene-label mb-6 flex items-center gap-3">
          <div className="w-8 h-px bg-blue-400/60" />
          SCENE 02 — AUTOMATION COMMAND
        </div>
        <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
          <span className="gradient-blue">Omnichannel</span>
          <span className="text-white block">AI Hub</span>
        </h2>
        <p className="text-white/50 text-lg font-light mb-10">
          Three intelligent agents, one unified mission: zero missed conversations, infinite scale.
        </p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: '✈️', label: 'Telegram Bot', val: '24/7' },
            { icon: '💬', label: 'WhatsApp', val: '∞ msgs' },
            { icon: '📧', label: 'Email Agent', val: 'Auto' },
          ].map(item => (
            <div key={item.label} className="glass rounded-2xl p-4 text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-mono text-xs text-blue-300/80 mb-1">{item.val}</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LeadCitySection() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-start px-8 md:px-20">
      <div className="max-w-xl glass rounded-3xl p-10 pointer-events-auto border border-emerald-500/15">
        <div className="scene-label mb-6 flex items-center gap-3">
          <div className="w-8 h-px bg-emerald-400/60" />
          SCENE 03 — LEAD GENERATION CITY
        </div>
        <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
          <span className="text-white">Convert</span>
          <span className="block" style={{background:'linear-gradient(135deg,#34d399,#10b981)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Traffic</span>
          <span className="text-white">Into Revenue.</span>
        </h2>
        <p className="text-white/50 text-lg font-light mb-8">
          AI-optimized landing pages that transform data streams into qualified leads. 300% average conversion increase.
        </p>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="font-display text-4xl font-bold text-emerald-400">300%</div>
            <div className="text-xs text-white/30 uppercase tracking-wider mt-1">Conversions</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className="font-display text-4xl font-bold text-emerald-400">48h</div>
            <div className="text-xs text-white/30 uppercase tracking-wider mt-1">Delivery</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className="font-display text-4xl font-bold text-emerald-400">∞</div>
            <div className="text-xs text-white/30 uppercase tracking-wider mt-1">Scale</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContentSection() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center px-8 md:px-20">
      <div className="max-w-2xl w-full glass rounded-3xl p-12 pointer-events-auto text-center border border-fuchsia-500/15">
        <div className="scene-label mb-6 justify-center flex items-center gap-3">
          <div className="w-8 h-px bg-fuchsia-400/60" />
          SCENE 04 — CONTENT ENGINE
          <div className="w-8 h-px bg-fuchsia-400/60" />
        </div>
        <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
          <span className="text-white">Go</span>
          <span className="mx-3" style={{background:'linear-gradient(135deg,#e879f9,#a855f7)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Viral.</span>
          <span className="text-white">On Demand.</span>
        </h2>
        <p className="text-white/50 text-lg font-light mb-10">
          AI-generated scripts engineered for maximum engagement on every platform.
        </p>
        <div className="flex justify-center gap-6">
          {['TikTok', 'Instagram', 'LinkedIn'].map(p => (
            <div key={p} className="glass px-5 py-3 rounded-full border border-fuchsia-500/20">
              <span className="text-xs font-mono text-fuchsia-300/80 uppercase tracking-widest">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function InfraSection() {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-end px-8 md:px-20">
      <div className="max-w-xl glass-dark rounded-3xl p-10 pointer-events-auto border border-sky-500/15">
        <div className="scene-label mb-6 flex items-center gap-3">
          <div className="w-8 h-px bg-sky-400/60" />
          SCENE 05 — CLOUD INFRASTRUCTURE
        </div>
        <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
          <span className="gradient-blue">Enterprise</span>
          <span className="text-white block">Grade Infra.</span>
        </h2>
        <p className="text-white/50 text-lg font-light mb-10">
          Cloud-native or Docker local. Your AI runs on bulletproof architecture, 99.9% uptime guaranteed.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Cloud Deploy', sub: 'AWS / GCP / Azure', icon: '☁️' },
            { label: 'Docker Local', sub: 'Your own servers', icon: '🐳' },
            { label: 'Auto Scaling', sub: 'Handles any load', icon: '📈' },
            { label: 'Data Security', sub: 'End-to-end encrypted', icon: '🔒' },
          ].map(item => (
            <div key={item.label} className="glass rounded-xl p-4 flex gap-3 items-start">
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="text-sm font-semibold text-white/80">{item.label}</div>
                <div className="text-xs text-white/30 mt-0.5">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FutureSection() {
  return (
    <section id="services" className="h-screen w-full flex flex-col justify-center items-center px-8 md:px-20">
      <div className="max-w-3xl w-full text-center">
        <div className="scene-label mb-8 justify-center flex items-center gap-3">
          <div className="w-8 h-px bg-amber-400/60" />
          SCENE 06 — AI FUTURE CITY
          <div className="w-8 h-px bg-amber-400/60" />
        </div>
        <h2 className="font-display text-6xl md:text-8xl font-bold leading-none mb-8">
          <span className="gradient-gold">Welcome to</span>
          <span className="gradient-white block">The Future.</span>
        </h2>
        <p className="text-white/50 text-xl font-light mb-12 max-w-xl mx-auto">
          All systems unified. Your business runs itself. 
          You focus on vision. AI handles everything else.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary px-12 py-5 rounded-full pointer-events-auto glow-gold"
        >
          Deploy Your AI Agent Now
        </motion.button>
      </div>
    </section>
  )
}

function PricingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" ref={ref} className="min-h-screen w-full py-32 px-8 md:px-20 bg-black/60 backdrop-blur-2xl relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="scene-label mb-4 justify-center flex items-center gap-3">
            <div className="w-8 h-px bg-amber-400/60" />PRICING
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold gradient-gold mb-6">
            Transparent Pricing
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            One-time setup. Instant deployment. Lifetime ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pricing-card glass rounded-2xl p-6 border border-white/6 pointer-events-auto"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-display font-bold text-white text-base mb-2">{s.name}</h3>
              <p className="text-white/40 text-xs leading-relaxed mb-6">{s.desc}</p>
              <div className="mt-auto">
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-xs text-amber-400/60 font-mono">$</span>
                  <span className="font-display text-3xl font-bold gradient-gold">{s.price}</span>
                  <span className="text-xs text-white/30">/mo</span>
                </div>
                <button className="w-full py-2.5 rounded-xl border border-amber-500/20 text-amber-400/80 text-xs font-mono uppercase tracking-widest hover:bg-amber-500/10 transition-all">
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  return (
    <section id="contact" className="min-h-screen w-full py-32 px-8 md:px-20 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <div className="scene-label mb-4 justify-center flex items-center gap-3">
            <div className="w-8 h-px bg-amber-400/60" />CONTACT
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold gradient-gold mb-6">
            Let's Build Together
          </h2>
          <p className="text-white/40 text-lg">
            Ready to automate your business? Let's talk.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 pointer-events-auto">
            <a href="https://wa.me/yourphone" target="_blank" rel="noreferrer"
              className="flex items-center gap-4 glass-dark rounded-2xl p-6 border border-emerald-500/15 hover:border-emerald-500/40 transition-all group">
              <div className="text-3xl">💬</div>
              <div>
                <div className="font-display font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">WhatsApp</div>
                <div className="text-white/40 text-sm">Message us directly</div>
              </div>
            </a>
            <a href="mailto:hello@aiairways.com"
              className="flex items-center gap-4 glass-dark rounded-2xl p-6 border border-blue-500/15 hover:border-blue-500/40 transition-all group">
              <div className="text-3xl">📧</div>
              <div>
                <div className="font-display font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">Email</div>
                <div className="text-white/40 text-sm">hello@aiairways.com</div>
              </div>
            </a>
            <div className="glass-dark rounded-2xl p-6 border border-amber-500/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="status-dot" />
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">System Online</span>
              </div>
              <div className="font-mono text-xs text-white/20 leading-relaxed">
                AI agents active<br />
                Response time: &lt; 5min<br />
                Availability: 24/7/365
              </div>
            </div>
          </div>

          <form className="space-y-4 pointer-events-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="input-luxury w-full rounded-xl px-5 py-4 text-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="input-luxury w-full rounded-xl px-5 py-4 text-sm"
            />
            <textarea
              placeholder="Tell us about your business..."
              rows={5}
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              className="input-luxury w-full rounded-xl px-5 py-4 text-sm resize-none"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="btn-primary w-full py-4 rounded-xl"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </div>

      <div className="text-center mt-24 pt-12 border-t border-white/5">
        <div className="font-display font-bold text-2xl gradient-gold mb-3">AI AIRWAYS</div>
        <div className="text-white/20 text-xs font-mono tracking-widest">
          © 2026 · TRANSFORMING BUSINESS THROUGH ARTIFICIAL INTELLIGENCE
        </div>
      </div>
    </section>
  )
}

export default function UI() {
  const [scrollY, setScrollY] = useState(0)
  const [activeScene, setActiveScene] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      const totalH = document.body.scrollHeight - window.innerHeight
      const progress = y / totalH
      // First 6 sections span 6 pages (scroll controlled by R3F)
      // Active scene based on scroll percentage of the first 6 sections
      setActiveScene(Math.min(5, Math.floor(progress * 6 * 6)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="w-full text-white">
      <Nav scrollY={scrollY} />
      <SceneProgress activeScene={activeScene} />

      {/* Sticky CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
      >
        <button className="btn-primary px-8 py-3.5 rounded-full glow-gold flex items-center gap-3 shadow-2xl">
          <span className="status-dot" />
          START YOUR AI TRANSFORMATION
        </button>
      </motion.div>

      {/* 6 cinematic scroll sections */}
      <HeroSection />
      <AutomationSection />
      <LeadCitySection />
      <ContentSection />
      <InfraSection />
      <FutureSection />

      {/* Below-fold static sections */}
      <PricingSection />
      <ContactSection />
    </div>
  )
}
