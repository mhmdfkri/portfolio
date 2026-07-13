import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Upload } from 'lucide-react';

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
      style={{ background: 'hsl(var(--background))' }}
      aria-label="Hero"
    >
      {/* CSS grid texture */}
      <div className="absolute inset-0 bg-grid-faded pointer-events-none" />

      {/* Ambient glow — blue, top-left */}
      <motion.div
        className="absolute -top-[200px] -left-[200px] w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.14) 0%, transparent 65%)',
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ambient glow — teal, bottom-right */}
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, hsl(var(--accent) / 0.10) 0%, transparent 65%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_38%] gap-16 xl:gap-24 items-center">

          {/* ── Left: copy ───────────────────────────────── */}
          <div>
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full mb-8"
              style={{
                background: 'hsl(var(--foreground) / 0.04)',
                border: '1px solid hsl(var(--foreground) / 0.08)',
              }}
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success" />
              </span>
              <span className="text-[11px] font-medium text-foreground/60 tracking-wide uppercase">
                Open to opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm md:text-base font-medium mb-4"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              AI Enthusiast • Digital Marketing • Project Management • Technical Writer • Educator
            </motion.p>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="font-display font-bold tracking-tight leading-[1.08] mb-8"
                style={{ color: 'hsl(var(--foreground))' }}
              >
                <span className="block text-[clamp(2.5rem,6.5vw,5rem)]">Helping People and</span>
                <span
                  className="block text-[clamp(2.5rem,6.5vw,5rem)]"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Organizations Solve Problems Through Strategy,
                </span>
                <span
                  className="block text-[clamp(2.5rem,6.5vw,5rem)]"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Technology, AI, and Communication.
                </span>
              </h1>
            </motion.div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg max-w-[560px] leading-relaxed mb-10"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              I combine expertise in digital marketing, project management, technical documentation,
              artificial intelligence, and education to create practical solutions that bridge
              technology and human communication.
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-foreground group transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'hsl(var(--primary))',
                  boxShadow: '0 0 0 1px hsl(var(--primary) / 0.4), 0 4px 20px hsl(var(--primary) / 0.25)',
                }}
              >
                View Projects
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="/cv-muhamad-fikri.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.01]"
                style={{
                  background: 'hsl(var(--foreground) / 0.04)',
                  border: '1px solid hsl(var(--foreground) / 0.1)',
                  color: 'hsl(var(--foreground) / 0.8)',
                }}
              >
                Download CV
              </a>
            </motion.div>
          </div>

          {/* ── Right: portrait frame ──────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Floating credential — top-left */}
            <motion.div
              variants={floatVariant}
              initial="initial"
              animate="animate"
              className="absolute -left-10 top-10 z-20 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid hsl(var(--foreground) / 0.08)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px hsl(var(--background) / 0.4)',
              }}
            >
              <div className="text-xs font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                Magna Cum Laude
              </div>
              <div className="text-[10px] uppercase tracking-widest font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Linguistics
              </div>
            </motion.div>

            {/* Portrait frame */}
            <motion.div
              variants={{
                initial: { y: 0 },
                animate: {
                  y: [-6, 6, -6],
                  transition: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
                },
              }}
              initial="initial"
              animate="animate"
              className="relative aspect-[4/5] rounded-[20px] overflow-hidden"
              style={{
                background: 'hsl(var(--foreground) / 0.03)',
                border: '1px solid hsl(var(--foreground) / 0.12)',
                boxShadow: '0 0 0 1px hsl(var(--foreground) / 0.04), 0 40px 80px hsl(var(--background) / 0.5), inset 0 0 60px hsl(var(--primary) / 0.04)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Replace the inner placeholder with an <img /> when you have a real portrait */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: 'hsl(var(--primary) / 0.08)',
                    border: '1px solid hsl(var(--primary) / 0.2)',
                  }}
                >
                  <Upload className="w-7 h-7" style={{ color: 'hsl(var(--primary))' }} />
                </div>
                <p className="font-display font-medium text-sm" style={{ color: 'hsl(var(--foreground) / 0.5)' }}>
                  Professional Portrait
                </p>
              </div>

              {/* Inner gradient border accent */}
              <div
                className="absolute inset-0 pointer-events-none rounded-[20px]"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--primary) / 0.08) 0%, transparent 40%, hsl(var(--accent) / 0.06) 100%)',
                }}
              />
            </motion.div>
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
          <ArrowDown className="w-4 h-4" style={{ color: 'hsl(var(--foreground) / 0.2)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
