import { motion } from 'framer-motion';
import { BrainCircuit, Briefcase, FileText, GraduationCap, LineChart, CheckCircle2, Languages } from 'lucide-react';
import { EXPERTISE_PILLARS } from '@/data/content';
import SectionHeading from '@/components/shared/SectionHeading';
import { Persona } from '@/data/personas';
import { Language, TRANSLATIONS } from '@/data/translations';

interface ExpertiseProps {
  selectedPersona: Persona;
  language: Language;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = { BrainCircuit, LineChart, Briefcase, FileText, GraduationCap, Languages };
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

const PERSONA_PILLAR_MAP: Record<string, string> = {
  'digital-marketing': 'digital-marketing',
  'creative-designer': 'digital-marketing',
  'business-development': 'digital-marketing',
  'ai-prompt-engineer': 'ai-tech',
  'data-analyst': 'ai-tech',
  'content-writer': 'technical-writing',
  'executive-assistant': 'technical-writing',
  'public-relations': 'technical-writing',
  'technical-writer': 'technical-writing',
  'project-manager': 'project-management',
  'event-manager': 'project-management',
  'community-manager': 'education',
  'educator': 'education'
};

export default function Expertise({ selectedPersona, language }: ExpertiseProps) {
  const t = TRANSLATIONS[language];
  const matchedPillarId = PERSONA_PILLAR_MAP[selectedPersona.id] || '';
  
  const sortedPillars = [...EXPERTISE_PILLARS].sort((a, b) => {
    if (a.id === matchedPillarId) return -1;
    if (b.id === matchedPillarId) return 1;
    return 0;
  });

  return (
    <section id="expertise" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading badge={t.expertise.badge} title={t.expertise.title} subtitle={t.expertise.subtitle} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPillars.map((pillar) => { 
          const Icon = ICONS[pillar.icon] ?? BrainCircuit; 
          const isHighlighted = pillar.id === matchedPillarId;
          const trans = t.expertise.pillars[pillar.id] || { title: pillar.title, description: pillar.description, skills: pillar.skills };
          
          return (
            <motion.article 
              key={pillar.id} 
              layout
              variants={fadeUp} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: '-50px' }} 
              className={`group relative p-6 md:p-8 rounded-[24px] glass-panel border hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col justify-between col-span-1 ${
                isHighlighted 
                  ? 'border-primary/60 shadow-[0_20px_50px_rgba(var(--primary-rgb),0.12)] bg-primary/[0.02]' 
                  : 'border-border'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent transition-opacity duration-500 pointer-events-none ${
                isHighlighted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`} />
              
              {isHighlighted && (
                <div className="absolute top-6 right-6 px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-wider rounded-full bg-primary/20 text-primary border border-primary/30 z-20 animate-pulse">
                  {t.expertise.focusBadge}
                </div>
              )}

              <div className="relative z-10 flex flex-col gap-6 h-full justify-between">
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground pr-16">
                    {trans.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-[1.6]">{trans.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/60 mt-auto">
                  {trans.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-card/50 border border-border/80 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="font-sans text-[11px] font-medium text-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ); 
        })}
      </div>
    </section>
  );
}
