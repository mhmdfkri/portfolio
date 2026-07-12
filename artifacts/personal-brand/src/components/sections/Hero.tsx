import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';

const floatVariant = {
  initial: { y: 0 },
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function Hero() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      style={{ background: '#020617' }}
      aria-label="Hero"
    >
      {/* CSS grid texture */}
      <div className="absolute inset-0 bg-grid-faded pointer-events-none" />

      {/* Ambient glow — blue, top-left */}
      <motion.div
        className="absolute -top-[200px] -left-[200px] w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(37,99,235,0.14) 0%, transparent 65%)',
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ambient glow — teal, bottom-right */}
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(20,184,166,0.10) 0%, transparent 65%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] gap-16 xl:gap-24 items-center">

          {/* ── Left: copy ───────────────────────────────── */}
          <div>
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full mb-8"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#22C55E]" />
              </span>
              <span className="text-[11px] font-medium text-white/60 tracking-wide uppercase">
                Open to new engagements
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="font-display font-bold tracking-tight leading-[1.04] mb-8"
                style={{ color: '#F8FAFC' }}
              >
                <span className="block text-[clamp(2.8rem,7vw,5.5rem)]">Building</span>
                <span
                  className="block text-[clamp(2.8rem,7vw,5.5rem)]"
                  style={{
                    background: 'linear-gradient(135deg, #2563EB 0%, #14B8A6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Digital Growth
                </span>
                <span className="block text-[clamp(1.5rem,4vw,2.75rem)] font-light mt-2" style={{ color: '#94A3B8' }}>
                  Through Strategy, Technology
                </span>
                <span className="block text-[clamp(1.5rem,4vw,2.75rem)] font-light" style={{ color: '#94A3B8' }}>
                  &amp; Education.
                </span>
              </h1>
            </motion.div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg max-w-[500px] leading-relaxed mb-10"
              style={{ color: '#94A3B8' }}
            >
              I bridge the disciplines others keep separate — marketing, AI, project
              management, and linguistics — to drive outcomes that specialists alone can't reach.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 mb-12"
            >
              <button
                onClick={() => handleNav('#projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white group transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: '#2563EB',
                  boxShadow: '0 0 0 1px rgba(37,99,235,0.4), 0 4px 20px rgba(37,99,235,0.25)',
                }}
              >
                View My Work
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => handleNav('#contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.01]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.8)',
                }}
              >
                Get in touch
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="flex -space-x-2.5">
                {['S', 'D', 'E', 'M'].map((initial, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white/80"
                    style={{
                      background: `hsl(${210 + i * 30}, 60%, 22%)`,
                      border: '2px solid #020617',
                    }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <span className="text-sm" style={{ color: '#94A3B8' }}>
                Trusted by 30+ organizations worldwide
              </span>
            </motion.div>
          </div>

          {/* ── Right: portrait card ──────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Floating stat — top-left */}
            <motion.div
              variants={floatVariant}
              initial="initial"
              animate="animate"
              className="absolute -left-12 top-12 z-20 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <div
                className="text-2xl font-display font-bold leading-none mb-0.5"
                style={{ color: '#F8FAFC' }}
              >
                50<span style={{ color: '#2563EB' }}>+</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest font-medium" style={{ color: '#94A3B8' }}>
                Projects
              </div>
            </motion.div>

            {/* Floating stat — bottom-right */}
            <motion.div
              variants={{ initial: { y: 0 }, animate: { y: [8, -8, 8], transition: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 } } }}
              initial="initial"
              animate="animate"
              className="absolute -right-10 bottom-24 z-20 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <div
                className="text-2xl font-display font-bold leading-none mb-0.5"
                style={{ color: '#F8FAFC' }}
              >
                200<span style={{ color: '#14B8A6' }}>+</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest font-medium" style={{ color: '#94A3B8' }}>
                Students mentored
              </div>
            </motion.div>

            {/* Main card */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/5]"
              style={{
                background: 'linear-gradient(160deg, #111827 0%, #0F172A 50%, #020617 100%)',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.6)',
              }}
            >
              {/* Inner glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 60% 50% at 50% 20%, rgba(37,99,235,0.12) 0%, transparent 70%)',
                }}
              />

              {/* Grid lines inside card */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Abstract figure silhouette */}
              <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
                <div
                  className="w-[60%] h-[75%] rounded-t-full"
                  style={{
                    background: 'linear-gradient(180deg, rgba(37,99,235,0.08) 0%, transparent 60%)',
                    filter: 'blur(32px)',
                  }}
                />
              </div>

              {/* Bottom glass info card */}
              <div className="absolute inset-x-4 bottom-4">
                <div
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className="text-[10px] uppercase tracking-widest font-medium mb-1"
                        style={{ color: 'rgba(255,255,255,0.35)' }}
                      >
                        Current Focus
                      </p>
                      <p
                        className="font-display font-semibold text-sm"
                        style={{ color: '#F8FAFC' }}
                      >
                        AI Workflow Automation
                      </p>
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.25)' }}
                    >
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" style={{ color: 'rgba(255,255,255,0.2)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
