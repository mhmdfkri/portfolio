import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RESEARCH_ARTICLES } from '@/data/content';
import { ArrowUpRight } from 'lucide-react';

const CATEGORY_COLORS: Record<string, string> = {
  'AI & Technology': '#2563EB',
  'Marketing & Linguistics': '#14B8A6',
  'Business Strategy': '#F59E0B',
};

export default function Research() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="research" className="py-28 md:py-36 relative overflow-hidden" style={{ background: '#0A0F1E' }} ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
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
              style={{ color: '#14B8A6' }}
            >
              Writing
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
              Ideas worth thinking about.
            </motion.h2>
          </div>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {RESEARCH_ARTICLES.map((article, index) => {
            const color = CATEGORY_COLORS[article.category] ?? '#94A3B8';
            return (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group flex flex-col p-7 rounded-2xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${color}35`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px rgba(0,0,0,0.4)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {/* Category + meta */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                      color,
                    }}
                  >
                    {article.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <span>{article.readTime}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                  </div>
                </div>

                <h3
                  className="font-display font-semibold text-base leading-snug mb-3 group-hover:text-primary transition-colors flex-grow"
                  style={{ color: '#F8FAFC' }}
                >
                  {article.title}
                </h3>

                <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
                  {article.excerpt}
                </p>

                <div
                  className="mt-auto flex items-center gap-1.5 text-sm font-medium transition-colors group-hover:text-primary"
                  style={{ color: '#94A3B8' }}
                >
                  Read article
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
