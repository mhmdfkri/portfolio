import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import StaggeredText from '@/components/shared/StaggeredText';
import { Persona } from '@/data/personas';
import { Language, TRANSLATIONS } from '@/data/translations';

interface AboutProps {
  selectedPersona: Persona;
  language: Language;
}

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

export default function About({ selectedPersona, language }: AboutProps) {
  const t = TRANSLATIONS[language];
  const customBio = t.about.bios[selectedPersona.id] || t.about.bios['default'];

  return (
    <section id="about" className="py-16 md:py-24 bg-background/80 border-y border-border relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading on top - zero empty space below */}
        <SectionHeading badge={t.about.badge} title={t.about.title} className="mb-6 md:mb-8 max-w-4xl" />

        {/* Balanced 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Narrative & Story */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-base md:text-lg font-sans text-muted-foreground leading-relaxed">
            <StaggeredText 
              key={`stagger-${language}-${selectedPersona.id}`}
              className="text-xl md:text-2xl font-heading font-semibold text-foreground leading-snug" 
              text={selectedPersona.id === 'all' 
                ? t.about.defaultStagger
                : `${t.about.customStaggerPrefix}${selectedPersona.name}${t.about.customStaggerSuffix}`
              } 
            />
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className="space-y-4">
              <p className="leading-relaxed">{t.about.para1}</p>
              <p className="leading-relaxed">{t.about.para2}</p>
            </motion.div>
          </div>

          {/* Right Column: Academic Foundation Card */}
          <div className="lg:col-span-5">
            <motion.div 
              variants={fadeUp} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: '-50px' }} 
              className="p-6 rounded-2xl bg-card border border-border/80 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-2.5 pb-3.5 border-b border-border/60">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-heading font-bold text-foreground">
                  {t.about.educationTitle}
                </h3>
              </div>

              <div className="space-y-3.5">
                {/* UNPAD Card */}
                <div className="p-4 rounded-xl bg-muted/40 border border-border/60 hover:border-primary/40 transition-all flex items-start gap-3.5">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-card p-1 border border-border/50 flex items-center justify-center">
                    <img src={t.about.education.unpad.logo} alt="Universitas Padjadjaran Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-heading font-bold text-foreground truncate">{t.about.education.unpad.institution}</h4>
                      {t.about.education.unpad.badge && (
                        <span className="text-[10px] font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 shrink-0">
                          {t.about.education.unpad.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                      {t.about.education.unpad.details}
                    </p>
                  </div>
                </div>

                {/* UGM Card */}
                <div className="p-4 rounded-xl bg-muted/40 border border-border/60 hover:border-primary/40 transition-all flex items-start gap-3.5">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-card p-1 border border-border/50 flex items-center justify-center">
                    <img src={t.about.education.ugm.logo} alt="Universitas Gadjah Mada Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-heading font-bold text-foreground truncate">{t.about.education.ugm.institution}</h4>
                      {t.about.education.ugm.badge && (
                        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 shrink-0">
                          {t.about.education.ugm.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-sans text-muted-foreground leading-relaxed">
                      {t.about.education.ugm.details}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Full-width Personal Quote Banner */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-8 p-5 md:p-6 rounded-2xl bg-card/90 backdrop-blur-md border border-border/80 border-l-4 border-l-primary shadow-sm"
        >
          <p className="text-base md:text-lg italic font-sans text-foreground/95 leading-relaxed">
            "{customBio}"
          </p>
        </motion.div>

      </div>
    </section>
  );
}
