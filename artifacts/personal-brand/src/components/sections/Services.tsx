import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SERVICES } from '@/data/content';
import { ArrowRight } from 'lucide-react';

const ACCENT_COLORS = [
  'rgba(37,99,235,0.08)',
  'rgba(20,184,166,0.08)',
  'rgba(37,99,235,0.08)',
  'rgba(20,184,166,0.08)',
  'rgba(37,99,235,0.08)',
  'rgba(20,184,166,0.08)',
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-28 md:py-36 relative overflow-hidden" ref={ref}
      style={{ background: '#0A0F1E' }}>
      {/* Grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
              style={{ color: '#2563EB' }}
            >
              Services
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
              How I help you grow.
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium group transition-colors"
            style={{ color: '#94A3B8' }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Discuss a project
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" style={{ color: '#2563EB' }} />
          </motion.a>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="group flex flex-col p-7 rounded-2xl transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: ACCENT_COLORS[index % ACCENT_COLORS.length],
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(37,99,235,0.2)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              <h3
                className="font-display font-semibold text-base mb-3 group-hover:text-primary transition-colors"
                style={{ color: '#F8FAFC' }}
              >
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed mb-6 flex-grow" style={{ color: '#94A3B8' }}>
                {service.description}
              </p>

              <div className="space-y-4 mb-6">
                <p
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.35)' }}
                >
                  Deliverables
                </p>
                <ul className="space-y-1.5">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: '#94A3B8' }}>
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                        style={{ background: '#2563EB' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-auto" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>Best for: </span>
                  {service.idealClients}
                </p>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium group/cta transition-colors"
                  style={{ color: '#2563EB' }}
                >
                  Start a conversation
                  <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
