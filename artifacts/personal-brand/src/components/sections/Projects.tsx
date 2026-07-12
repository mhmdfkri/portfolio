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
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: '#14B8A6' }}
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
              color: '#F8FAFC',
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
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.025)',
              }}
              onClick={() => setSelected(project)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(37,99,235,0.25)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 40px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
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
                  style={{ color: 'rgba(255,255,255,0.06)', lineHeight: 1 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </div>
                {/* Category badge */}
                <div className="absolute bottom-5 left-5">
                  <span
                    className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.5)',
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
                      style={{ color: '#F8FAFC' }}
                    >
                      {project.title}
                    </h3>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:bg-primary"
                      style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: '#94A3B8' }} />
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
                    {project.challenge}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
                    <User className="w-3 h-3" style={{ color: '#2563EB' }} />
                    {project.role}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
                    <Clock className="w-3 h-3" style={{ color: '#2563EB' }} />
                    {project.timeline}
                  </div>
                  <div className="flex flex-wrap gap-1.5 ml-auto">
                    {project.results.slice(0, 2).map((r, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'rgba(37,99,235,0.1)',
                          border: '1px solid rgba(37,99,235,0.2)',
                          color: '#60A5FA',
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
            style={{ background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(16px)' }}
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
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5" style={{ color: '#94A3B8' }} />
              </button>

              <span
                className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full mb-4"
                style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: '#60A5FA' }}
              >
                {selected.category}
              </span>
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-6" style={{ color: '#F8FAFC' }}>
                {selected.title}
              </h3>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>The Challenge</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>{selected.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>The Approach</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>{selected.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.3)' }}>Outcomes</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.results.map((r, i) => (
                      <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                        style={{ background: 'rgba(20,184,166,0.1)', border: '1px solid rgba(20,184,166,0.2)', color: '#2DD4BF' }}>
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>Key Learning</p>
                  <p className="text-sm italic leading-relaxed" style={{ color: '#94A3B8' }}>"{selected.lessons}"</p>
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
