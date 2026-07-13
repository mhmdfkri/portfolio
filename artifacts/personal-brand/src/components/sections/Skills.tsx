import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { SKILLS } from '@/data/content';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="py-28 md:py-36 bg-background relative overflow-hidden" ref={ref}>
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.18) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px]">
        {/* Header */}
        <div className="mb-14 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--primary))' }}
          >
            Skills &amp; Tools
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
            The toolkit behind the work.
          </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Tab sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-row lg:flex-col gap-1 lg:min-w-[200px]"
          >
            {SKILLS.map((category, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className="group flex items-center gap-3 text-left px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium"
                style={{
                  background: activeTab === i ? 'hsl(var(--primary) / 0.1)' : 'transparent',
                  color: activeTab === i ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                  border: activeTab === i ? '1px solid hsl(var(--primary) / 0.2)' : '1px solid transparent',
                }}
              >
                {activeTab === i && (
                  <span
                    className="w-1 h-4 rounded-full shrink-0"
                    style={{ background: 'hsl(var(--primary))' }}
                  />
                )}
                <span className={activeTab === i ? '' : 'pl-4'}>{category.category}</span>
              </button>
            ))}
          </motion.div>

          {/* Skills panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className="text-base leading-relaxed mb-8 max-w-2xl"
                  style={{ color: 'hsl(var(--muted-foreground))' }}
                >
                  {SKILLS[activeTab].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS[activeTab].items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.03 }}
                      className="chip"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
