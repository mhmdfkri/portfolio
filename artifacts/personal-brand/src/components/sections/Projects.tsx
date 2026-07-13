import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '@/data/content';
import { ArrowUpRight, X, Clock, User } from 'lucide-react';

export default function Projects() {
  const [selected, setSelected] = useState<typeof PROJECTS[0] | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="py-28 md:py-36 relative overflow-hidden" ref={ref}
      style={{ background: '#0A0F1E' }}>
      {/* Subtle ambient */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.06) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--accent))' }}
          >
            Selected Work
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
            Work that proves the point.
          </motion.h2>
        </div>

        {/* Projects */}
        <div className="space-y-5">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-0 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: '1px solid hsl(var(--foreground) / 0.07)',
                background: 'hsl(var(--foreground) / 0.025)',
              }}
              onClick={() => setSelected(project)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'hsl(var(--primary) / 0.25)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 40px hsl(var(--background) / 0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'hsl(var(--foreground) / 0.07)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              {/* Visual panel */}
              <div
                className="md:col-span-4 aspect-video md:aspect-auto min-h-[180px] relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, hsl(${220 + index * 25}, 50%, 10%) 0%, hsl(${200 + index * 30}, 60%, 7%) 100%)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse 60% 60% at 40% 40%, rgba(${index === 1 ? '20,184,166' : '37,99,235'},0.12) 0%, transparent 70%)`,
                  }}
                />
                {/* Project index number */}
                <div
                  className="absolute top-6 left-6 font-display font-bold text-5xl md:text-6xl select-none"
                  style={{ color: 'hsl(var(--foreground) / 0.06)', lineHeight: 1 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </div>
                {/* Category badge */}
                <div className="absolute bottom-5 left-5">
                  <span
                    className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest rounded-full"
                    style={{
                      background: 'hsl(var(--foreground) / 0.07)',
                      border: '1px solid hsl(var(--foreground) / 0.1)',
                      color: 'hsl(var(--foreground) / 0.5)',
                    }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-8 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3
                      className="font-display font-bold text-xl md:text-2xl group-hover:text-primary transition-colors"
                      style={{ color: 'hsl(var(--foreground))' }}
                    >
                      {project.title}
                    </h3>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:bg-primary"
                      style={{ border: '1px solid hsl(var(--foreground) / 0.1)' }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'hsl(var(--muted-foreground))' }} />
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {project.challenge}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-6" style={{ borderTop: '1px solid hsl(var(--foreground) / 0.06)' }}>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <User className="w-3 h-3" style={{ color: 'hsl(var(--primary))' }} />
                    {project.role}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <Clock className="w-3 h-3" style={{ color: 'hsl(var(--primary))' }} />
                    {project.timeline}
                  </div>
                  <div className="flex flex-wrap gap-1.5 ml-auto">
                    {project.results.slice(0, 2).map((r, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'hsl(var(--primary) / 0.1)',
                          border: '1px solid hsl(var(--primary) / 0.2)',
                          color: 'hsl(var(--primary))',
                        }}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case study modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            style={{ background: 'hsl(var(--background) / 0.85)', backdropFilter: 'blur(16px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-8 md:p-10"
              style={{
                background: '#111827',
                border: '1px solid hsl(var(--foreground) / 0.1)',
                boxShadow: '0 40px 80px hsl(var(--background) / 0.6)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{ background: 'hsl(var(--foreground) / 0.06)', border: '1px solid hsl(var(--foreground) / 0.08)' }}
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5" style={{ color: 'hsl(var(--muted-foreground))' }} />
              </button>

              <span
                className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full mb-4"
                style={{ background: 'hsl(var(--primary) / 0.1)', border: '1px solid hsl(var(--primary) / 0.2)', color: 'hsl(var(--primary))' }}
              >
                {selected.category}
              </span>
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-6" style={{ color: 'hsl(var(--foreground))' }}>
                {selected.title}
              </h3>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>The Challenge</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{selected.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>The Approach</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{selected.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>Outcomes</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.results.map((r, i) => (
                      <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                        style={{ background: 'hsl(var(--accent) / 0.1)', border: '1px solid hsl(var(--accent) / 0.2)', color: 'hsl(var(--accent))' }}>
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-5" style={{ borderTop: '1px solid hsl(var(--foreground) / 0.06)' }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>Key Learning</p>
                  <p className="text-sm italic leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>"{selected.lessons}"</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.technologies.map((t, i) => (
                    <span key={i} className="chip">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
