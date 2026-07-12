import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const METRICS = [
  { value: 50, suffix: '+', label: 'Projects delivered', desc: 'Across 12 industries' },
  { value: 30, suffix: '+', label: 'Organizations served', desc: 'From startups to enterprise' },
  { value: 200, suffix: '+', label: 'Students mentored', desc: 'In 8 countries' },
  { value: 8, suffix: 'yr', label: 'Years of practice', desc: 'Always learning' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    const duration = 1600;

    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * value));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(value);
    };

    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      <span style={{ color: '#2563EB' }}>{suffix}</span>
    </span>
  );
}

export default function Metrics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-background" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(37,99,235,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {METRICS.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="text-center md:text-left md:px-8 relative"
            >
              {index > 0 && (
                <div
                  className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                />
              )}
              <div
                className="font-display font-bold tabular-nums mb-1.5"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  color: '#F8FAFC',
                }}
              >
                <Counter value={metric.value} suffix={metric.suffix} />
              </div>
              <p className="font-semibold text-sm mb-1" style={{ color: '#F8FAFC' }}>
                {metric.label}
              </p>
              <p className="text-xs" style={{ color: '#94A3B8' }}>
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
