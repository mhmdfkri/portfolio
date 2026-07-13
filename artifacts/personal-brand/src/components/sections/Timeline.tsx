import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TIMELINE } from '@/data/content';

const CATEGORY_COLORS: Record<string, string> = {
  Work: 'hsl(var(--primary))',
  Teaching: 'hsl(var(--accent))',
  Education: '#F59E0B',
  Certification: '#8B5CF6',
  Learning: '#EC4899',
  Experience: '#10B981',
};

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="timeline" className="py-28 md:py-36 relative overflow-hidden bg-background" ref={ref}>
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.18) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px]">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--primary))' }}
          >
            Timeline
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="font-display font-bold"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'hsl(var(--foreground))',
            }}
          >
            The journey so far.
          </motion.h2>
        </div>

        {/* Timeline items */}
        <div className="relative max-w-2xl">
          {/* Vertical line */}
          <div
            className="absolute left-[11px] top-2 bottom-2 w-px pointer-events-none"
            style={{ background: 'hsl(var(--foreground) / 0.06)' }}
          />

          <div className="space-y-10">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-9 group"
              >
                {/* Dot */}
                <div
                  className="absolute left-0 top-1.5 w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'hsl(var(--background))', border: `2px solid ${CATEGORY_COLORS[item.category] ?? 'hsl(var(--muted-foreground))'}` }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: CATEGORY_COLORS[item.category] ?? 'hsl(var(--muted-foreground))' }}
                  />
                </div>

                {/* Content */}
                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span
                      className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                      style={{
                        background: `${CATEGORY_COLORS[item.category] ?? 'hsl(var(--muted-foreground))'}18`,
                        border: `1px solid ${CATEGORY_COLORS[item.category] ?? 'hsl(var(--muted-foreground))'}30`,
                        color: CATEGORY_COLORS[item.category] ?? 'hsl(var(--muted-foreground))',
                      }}
                    >
                      {item.category}
                    </span>
                    <span className="font-mono text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {item.year}
                    </span>
                  </div>
                  <h3
                    className="font-display font-semibold text-base mb-0.5 transition-colors group-hover:text-primary"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {item.organization}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground) / 0.75)' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
