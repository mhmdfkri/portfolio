import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, badge, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-8 md:mb-12 max-w-3xl ${className}`}>
      {badge && (
        <motion.span variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="inline-block px-3 py-1 mb-3 md:mb-4 text-xs font-mono font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
          {badge}
        </motion.span>
      )}
      <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-foreground mb-3 md:mb-4">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-base md:text-lg font-sans text-muted-foreground leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
