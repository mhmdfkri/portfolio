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
  { label: 'Lifelong learning', body: 'I believe the most valuable skill is the ability to keep learning. Every project is a chance to deepen my understanding of technology, people, and systems.' },
  { label: 'Translation', body: 'I translate complex technical concepts into clear, understandable information — whether in documentation, teaching, or cross-functional collaboration.' },
  { label: 'Systems thinking', body: 'I enjoy building systems, documenting processes, and solving problems that sit at the intersection of strategy, technology, and human communication.' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-28 md:py-36 relative overflow-hidden bg-background" ref={ref}>
      {/* Subtle side accent */}
      <div
        className="absolute top-0 right-0 w-px h-full pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent 0%, hsl(var(--primary) / 0.15) 50%, transparent 100%)' }}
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
            style={{ color: 'hsl(var(--primary))' }}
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
              color: 'hsl(var(--foreground))',
            }}
          >
            A multidisciplinary professional preparing for a career at the intersection of{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              technology, AI, education,
            </span>{' '}
            and digital transformation.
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
            <p className="text-lg md:text-xl font-light leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
              I am a Magna Cum Laude graduate in Linguistics from Universitas Padjadjaran with a
              strong interest in AI, machine learning, digital marketing, project management,
              technical writing, education, and communication.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
              My academic background in language and communication shapes how I approach every
              domain I enter. It helps me translate complex technical concepts into understandable
              information, design clearer documentation, and communicate across disciplines.
            </p>
          </motion.div>

          <motion.div
            custom={0.22}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
              I am passionate about lifelong learning. I enjoy building systems, documenting
              processes, teaching people, and solving problems that bridge technology and human
              communication. Whether I am working on a machine learning project, designing a
              marketing campaign, or standardizing documentation, I focus on creating practical,
              lasting value.
            </p>
            {/* Quote */}
            <div
              className="pl-5 py-1"
              style={{ borderLeft: '2px solid hsl(var(--primary) / 0.5)' }}
            >
              <p className="font-display font-medium text-lg italic" style={{ color: 'hsl(var(--foreground))' }}>
                "The best way to understand something deeply is to explain it simply to someone else."
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Learning Philosophy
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
            style={{ borderTop: '1px solid hsl(var(--foreground) / 0.06)', borderBottom: '1px solid hsl(var(--foreground) / 0.06)', divideColor: 'hsl(var(--foreground) / 0.06)' }}
          >
            {PILLARS.map((p, i) => (
              <div key={i} className="py-8 md:py-10 md:px-10 first:pl-0 last:pr-0 group">
                <p
                  className="font-display font-semibold text-base mb-3 group-hover:text-primary transition-colors duration-300"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {p.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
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
