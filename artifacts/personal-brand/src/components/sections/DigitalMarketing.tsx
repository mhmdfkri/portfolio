import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { DIGITAL_MARKETING } from '@/data/content';
import { Megaphone, Search, Share2, TrendingUp, BarChart3, Target } from 'lucide-react';

const ICONS = [Megaphone, Search, Share2, TrendingUp, BarChart3, Target];

export default function DigitalMarketing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="digital-marketing" className="py-28 md:py-36 relative overflow-hidden bg-background" ref={ref}>
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.18) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px]">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--primary))' }}
          >
            Digital Marketing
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
            Audience-first, data-informed.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {DIGITAL_MARKETING.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="group p-7 rounded-2xl transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'hsl(var(--foreground) / 0.03)',
                  border: '1px solid hsl(var(--foreground) / 0.07)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'hsl(var(--primary) / 0.25)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px hsl(var(--background) / 0.3)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'hsl(var(--foreground) / 0.07)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-200 group-hover:scale-110"
                  style={{ background: 'hsl(var(--primary) / 0.08)', border: '1px solid hsl(var(--primary) / 0.15)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: 'hsl(var(--primary))' }} />
                </div>
                <h3 className="font-display font-semibold text-base mb-3 group-hover:text-primary transition-colors" style={{ color: 'hsl(var(--foreground))' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
