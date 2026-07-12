import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const PILLARS = [
  { label: 'Precision', body: 'Ideas are cheap. Structured, methodical execution that delivers measurable results — that is where I focus.' },
  { label: 'Cross-pollination', body: 'A linguistic framework can improve an AI prompt. A marketing concept can solve a project management bottleneck. I build bridges between silos.' },
  { label: 'Long-term thinking', body: 'I avoid chasing trends. I leverage emerging technology to build scalable systems that compound in value over time.' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-28 md:py-36 relative overflow-hidden bg-background" ref={ref}>
      {/* Subtle side accent */}
      <div
        className="absolute top-0 right-0 w-px h-full pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(37,99,235,0.15) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px]">

        {/* ── Opening statement ─────────────────────────── */}
        <div className="mb-20 md:mb-28">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-6"
            style={{ color: '#2563EB' }}
          >
            About
          </motion.p>

          <motion.h2
            custom={0.08}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="font-display font-bold text-balance max-w-4xl"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#F8FAFC',
            }}
          >
            Connecting the dots between{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #14B8A6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              technology, strategy,
            </span>{' '}
            and human behaviour.
          </motion.h2>
        </div>

        {/* ── Two-column body ───────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 mb-20 md:mb-28">
          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <p className="text-lg md:text-xl font-light leading-relaxed" style={{ color: '#94A3B8' }}>
              I'm a multidisciplinary strategist who thrives where complex domains overlap.
              With a background spanning digital marketing, project management, and linguistics,
              I don't just see one side of a problem — I see the entire system.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#94A3B8' }}>
              My path began in marketing, where I learned how to communicate value.
              It evolved into project management, where I learned how to deliver that value efficiently.
              Today, I leverage AI and automation to scale that delivery across global markets and
              help organizations work at a fundamentally different level of output.
            </p>
          </motion.div>

          <motion.div
            custom={0.22}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <p className="text-base leading-relaxed" style={{ color: '#94A3B8' }}>
              Beyond consulting, I dedicate significant time to teaching — guest lectures,
              corporate workshops, and 1-on-1 mentorship. I believe that the most innovative
              organizations are those that invest as much in growing their people as in
              growing their systems.
            </p>
            {/* Quote */}
            <div
              className="pl-5 py-1"
              style={{ borderLeft: '2px solid rgba(37,99,235,0.5)' }}
            >
              <p className="font-display font-medium text-lg italic" style={{ color: '#F8FAFC' }}>
                "The best way to solidify your own understanding of a complex system
                is to teach it to someone else."
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest font-medium" style={{ color: '#94A3B8' }}>
                Teaching Philosophy
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Three pillars ─────────────────────────────── */}
        <motion.div
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', divideColor: 'rgba(255,255,255,0.06)' }}
          >
            {PILLARS.map((p, i) => (
              <div key={i} className="py-8 md:py-10 md:px-10 first:pl-0 last:pr-0 group">
                <p
                  className="font-display font-semibold text-base mb-3 group-hover:text-primary transition-colors duration-300"
                  style={{ color: '#F8FAFC' }}
                >
                  {p.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
