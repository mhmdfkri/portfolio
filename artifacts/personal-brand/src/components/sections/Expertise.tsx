import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EXPERTISE } from '@/data/content';

const ICON_GLYPHS: Record<string, string> = {
  Cpu: '◈',
  Brain: '◎',
  Megaphone: '↗',
  Kanban: '⊞',
  FileText: '¶',
  ClipboardList: '☰',
  GraduationCap: '◉',
  Users: '◐',
  MessageCircle: '∞',
  Languages: '∿',
};

export default function Expertise() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="expertise" className="py-28 md:py-36 bg-background relative overflow-hidden" ref={ref}>
      {/* Faint horizontal rule accent */}
      <div
        className="absolute left-0 right-0 top-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.18) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px]">
        {/* Header */}
        <div className="mb-16 md:mb-20 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--primary))' }}
          >
            Core Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-balance"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'hsl(var(--foreground))',
            }}
          >
            Ten disciplines.
            <br />
            <span style={{ color: 'hsl(var(--muted-foreground))', fontWeight: 400 }}>One integrated approach.</span>
          </motion.h2>
        </div>

        {/* Numbered list */}
        <div>
          {EXPERTISE.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 + 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-12 gap-4 md:gap-8 py-6 md:py-8 cursor-default"
              style={{ borderBottom: '1px solid hsl(var(--foreground) / 0.06)' }}
            >
              {/* Index */}
              <div className="col-span-1 pt-0.5">
                <span
                  className="font-mono text-xs font-medium tabular-nums"
                  style={{ color: 'hsl(var(--foreground) / 0.18)' }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Title + glyph */}
              <div className="col-span-11 md:col-span-3 flex items-start gap-3">
                <span
                  className="text-lg leading-none mt-0.5 select-none"
                  style={{ color: 'hsl(var(--primary) / 0.6)' }}
                  aria-hidden
                >
                  {ICON_GLYPHS[item.icon] ?? '→'}
                </span>
                <h3
                  className="font-display font-semibold text-base md:text-lg transition-colors duration-200 group-hover:text-primary"
                  style={{ color: 'hsl(var(--foreground))', lineHeight: 1.3 }}
                >
                  {item.title}
                </h3>
              </div>

              {/* Description */}
              <div className="col-span-11 md:col-span-4 col-start-2 md:col-start-auto">
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {item.description}
                </p>
              </div>

              {/* Skills */}
              <div className="col-span-11 md:col-span-4 col-start-2 md:col-start-auto">
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill, i) => (
                    <span key={i} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
