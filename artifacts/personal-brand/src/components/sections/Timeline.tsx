import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Target, Zap, CheckCircle2 } from 'lucide-react';
import { LOGOS } from '@/data/content';
import SectionHeading from '@/components/shared/SectionHeading';
import { Persona } from '@/data/personas';
import { Language, TRANSLATIONS, StarExperienceItem } from '@/data/translations';

interface TimelineProps {
  selectedPersona: Persona;
  language: Language;
}

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

export default function Timeline({ selectedPersona, language }: TimelineProps) {
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const t = TRANSLATIONS[language];

  const experiences: StarExperienceItem[] = 
    t.timeline.personaExperiences?.[selectedPersona.id] || 
    t.timeline.personaExperiences?.['default'] || 
    [];

  const starBadge = t.timeline.starBadge || {
    situation: 'Situation (S)',
    task: 'Task (T)',
    action: 'Action (A)',
    result: 'Result (R)'
  };

  return (
    <section id="experiences" className="py-24 md:py-32 bg-background overflow-hidden relative border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading badge={t.timeline.badge} title={t.timeline.title} subtitle={t.timeline.subtitle} />

        <div className="relative ml-2 md:ml-6 mt-16">
          {/* Vertical line indicator */}
          <div className="absolute top-0 bottom-0 left-[15px] md:left-[19px] w-0.5 bg-border" aria-hidden="true" />

          <div className="space-y-12">
            {experiences.map((item, idx) => {
              const logoUrl = item.logo ? LOGOS[item.logo] : null;
              const showLogo = logoUrl && !imgErrors[idx];

              return (
                <motion.div 
                  key={`${selectedPersona.id}-${language}-${idx}`}
                  variants={fadeUp} 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true, margin: '-80px' }} 
                  className="pl-12 md:pl-16 relative group"
                >
                  {/* Circle Marker / Logo */}
                  <div 
                    className="absolute left-0 top-1 w-8 h-8 md:w-10 md:h-10 rounded-full bg-card border-2 border-primary/60 shadow-md flex items-center justify-center transition-all duration-300 z-10 group-hover:scale-110 group-hover:border-primary" 
                  >
                    {showLogo ? (
                      <img 
                        src={logoUrl} 
                        alt={item.organization} 
                        className="w-4 h-4 md:w-5 md:h-5 object-contain rounded-sm"
                        onError={() => {
                          setImgErrors(prev => ({ ...prev, [idx]: true }));
                        }}
                      />
                    ) : (
                      <Briefcase className="w-4 h-4 text-primary" />
                    )}
                  </div>

                  {/* Content Container */}
                  <div className="bg-card/40 border border-border/80 rounded-2xl p-6 md:p-8 hover:border-primary/40 transition-all duration-300 shadow-sm space-y-4">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border/60 pb-4">
                      <div>
                        <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 inline-block mb-2">
                          {item.period}
                        </span>
                        <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                          {item.role}
                        </h3>
                        <h4 className="text-sm font-sans font-medium text-muted-foreground mt-0.5">
                          {item.organization}
                        </h4>
                      </div>
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-1 rounded-md shrink-0">
                        {t.timeline.milestoneBadge}
                      </span>
                    </div>

                    {/* STAR Framework Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 font-sans">
                      {/* Situation */}
                      <div className="p-4 rounded-xl bg-background/60 border border-border/60 hover:border-blue-500/30 transition-colors">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Target className="w-3.5 h-3.5 text-blue-500" />
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded">
                            {starBadge.situation}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.situation}
                        </p>
                      </div>

                      {/* Task */}
                      <div className="p-4 rounded-xl bg-background/60 border border-border/60 hover:border-amber-500/30 transition-colors">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                            {starBadge.task}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.task}
                        </p>
                      </div>

                      {/* Action */}
                      <div className="p-4 rounded-xl bg-background/60 border border-border/60 hover:border-emerald-500/30 transition-colors">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                            {starBadge.action}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.action}
                        </p>
                      </div>

                      {/* Result */}
                      <div className="p-4 rounded-xl bg-background/60 border border-border/60 hover:border-purple-500/30 transition-colors">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-500" />
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded">
                            {starBadge.result}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.result}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
