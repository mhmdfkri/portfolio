import { motion } from 'framer-motion';
import { Linkedin, Mail, MapPin, Instagram, Github } from 'lucide-react';
import { CONTACT_LINKS } from '@/data/content';
import SectionHeading from '@/components/shared/SectionHeading';
import { Language, TRANSLATIONS } from '@/data/translations';

interface ContactProps {
  language: Language;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = { Mail, MapPin, Linkedin, Instagram, Github };
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

export default function Contact({ language }: ContactProps) {
  const t = TRANSLATIONS[language];

  const getColSpanClass = (label: string) => {
    // Email and Location span 3 columns (50% width on md/lg), others span 2 (33% width on md/lg)
    if (label === 'Email' || label === 'Location') {
      return 'md:col-span-3';
    }
    return 'md:col-span-2';
  };
  
  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent/12 rounded-full blur-[120px] pointer-events-none" />
      </div>
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-20">
          <SectionHeading badge={t.contact.badge} title={t.contact.title} subtitle={t.contact.subtitle} />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {CONTACT_LINKS.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Mail;
            const isLink = Boolean(item.href);
            const localizedLabel = t.contact.labels[item.label] ?? item.label;
            const colSpan = getColSpanClass(item.label);
            
            const card = (
              <div className="flex items-center gap-4 md:gap-5 min-w-0 w-full">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs md:text-sm font-sans font-medium text-muted-foreground mb-0.5">{localizedLabel}</h4>
                  <p className="text-sm md:text-base text-foreground font-sans font-semibold truncate select-all" title={item.value}>
                    {item.value}
                  </p>
                </div>
              </div>
            );
            return isLink ? (
              <motion.a 
                key={i} 
                href={item.href} 
                target={item.href?.startsWith('http') ? '_blank' : undefined} 
                rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined} 
                whileHover={{ y: -4, scale: 1.01 }} 
                transition={{ duration: 0.2 }} 
                className={`group flex items-center p-6 md:p-8 rounded-[24px] bg-card/80 hover:bg-muted/60 shadow-[0_20px_45px_-30px_hsl(var(--foreground)/0.3)] backdrop-blur-md border border-border transition-all min-w-0 ${colSpan}`}
              >
                {card}
              </motion.a>
            ) : (
              <div 
                key={i} 
                className={`group flex items-center p-6 md:p-8 rounded-[24px] bg-card/80 backdrop-blur-md border border-border shadow-[0_20px_45px_-30px_hsl(var(--foreground)/0.3)] transition-all min-w-0 ${colSpan}`}
              >
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
