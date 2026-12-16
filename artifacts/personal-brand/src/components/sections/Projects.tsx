import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Target, X, Zap } from 'lucide-react';
import { PROJECTS } from '@/data/content';
import SectionHeading from '@/components/shared/SectionHeading';
import { Persona } from '@/data/personas';
import { Language, TRANSLATIONS } from '@/data/translations';

interface ProjectsProps {
  selectedPersona: Persona;
  language: Language;
}

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

const PERSONA_PROJECT_MAP: Record<string, string> = {
  'digital-marketing': 'Digital Marketing & Analytics',
  'creative-designer': 'Digital Marketing & Analytics',
  'business-development': 'Digital Marketing & Analytics',
  'content-writer': 'Content Strategy',
  'ai-prompt-engineer': 'Digital Marketing & Analytics',
  'data-analyst': 'Digital Marketing & Analytics',
  'educator': 'Educational Management',
  'community-manager': 'Educational Management',
  'project-manager': 'Project Governance',
  'executive-assistant': 'Project Governance',
  'technical-writer': 'Project Governance',
  'public-relations': 'Content Strategy',
  'event-manager': 'Project Governance',
  'ai-engineer': 'Deep Learning & Computer Vision',
  'mlops-engineer': 'Machine Learning & MLOps',
  'data-engineer': 'Data Engineering & ETL',
  'nlp-engineer': 'Natural Language Processing (NLP)',
};

export default function Projects({ selectedPersona, language }: ProjectsProps) {
  const [selected, setSelected] = useState<typeof PROJECTS[0] | null>(null);
  const t = TRANSLATIONS[language];
  const targetCategory = PERSONA_PROJECT_MAP[selectedPersona.id] || '';
  
  // Sort projects so the matched category comes first
  const sortedProjects = [...PROJECTS].sort((a, b) => {
    if (a.category === targetCategory) return -1;
    if (b.category === targetCategory) return 1;
    return 0;
  });

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading badge={t.projects.badge} title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="grid grid-cols-1 gap-16 md:gap-24">
        {sortedProjects.map((project, idx) => {
          const isTarget = project.category === targetCategory;
          const trans = t.projects.items[project.category] || { 
            title: project.title, 
            role: project.role, 
            situation: project.challenge,
            task: 'Execute strategic solution',
            action: project.solution,
            result: project.results
          };

          const situationText = trans.situation || trans.challenge || '';
          const taskText = trans.task || '';
          const actionText = trans.action || trans.solution || '';
          const resultText = trans.result || trans.results || '';
          
          return (
            <motion.article 
              key={project.title} 
              layout
              variants={fadeUp} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: '-100px' }} 
              className={`group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start p-6 md:p-8 rounded-[32px] transition-all duration-300 ${
                isTarget ? 'bg-muted/30 border border-primary/25 shadow-md ring-1 ring-primary/10' : 'bg-card/40 border border-border/60 hover:border-border'
              }`}
            >
              {/* Visual Card / Mockup */}
              <div className={`lg:col-span-5 aspect-[4/3] rounded-[24px] bg-card/80 border border-border shadow-[0_24px_60px_-30px_hsl(var(--foreground)/0.28)] overflow-hidden relative flex items-center justify-center transition-all duration-500 hover:-translate-y-1 lg:sticky lg:top-28 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 group-hover:scale-[1.02] transition-transform duration-700 ease-out" />
                <div className="relative z-10 w-4/5 h-4/5 bg-background/95 rounded-xl border border-border shadow-[0_20px_45px_-25px_hsl(var(--foreground)/0.24)] flex flex-col overflow-hidden">
                  <div className="h-8 border-b border-border flex items-center px-4 gap-2 bg-muted/40">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-2/5 h-3 rounded bg-primary/20" />
                      <div className="w-full h-2 rounded bg-muted/70" />
                      <div className="w-5/6 h-2 rounded bg-muted/60" />
                      <div className="w-4/6 h-2 rounded bg-muted/60" />
                    </div>
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                      <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider mb-1">STAR Verified</div>
                      <div className="w-3/4 h-1.5 rounded bg-primary/30" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content / STAR Breakdown */}
              <div className={`lg:col-span-7 flex flex-col ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-sans font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                    {project.category}
                  </span>
                  {isTarget && (
                    <span className="px-3 py-1 text-xs font-sans font-bold rounded-full bg-accent/20 text-accent border border-accent/30 animate-pulse">
                      {t.projects.spotlightBadge}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3 leading-tight">{trans.title}</h3>
                
                <p className="text-xs md:text-sm font-sans font-semibold text-primary mb-6 flex items-center gap-2">
                  <span className="w-4 h-px bg-primary/60" /> {t.projects.roleLabel}: <span className="text-foreground">{trans.role}</span>
                </p>

                {/* STAR Methodology 2x2 Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6 font-sans">
                  {/* Situation */}
                  <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 hover:border-blue-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 text-blue-500 shrink-0" />
                        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-md">
                          {t.projects.starLabels.situation}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pl-1">{situationText}</p>
                    </div>
                  </div>

                  {/* Task */}
                  <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 hover:border-amber-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
                          {t.projects.starLabels.task}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pl-1">{taskText}</p>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 hover:border-emerald-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                          {t.projects.starLabels.action}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pl-1">{actionText}</p>
                    </div>
                  </div>

                  {/* Result */}
                  <div className="p-3.5 rounded-2xl bg-background/80 border border-border/80 hover:border-purple-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
                        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded-md">
                          {t.projects.starLabels.result}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-foreground font-semibold leading-relaxed pl-1">{resultText}</p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[11px] font-sans font-medium px-3 py-1 rounded-md bg-muted text-muted-foreground border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8" style={{ background: 'hsl(var(--background) / 0.85)', backdropFilter: 'blur(16px)' }} onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-8 md:p-10" style={{ background: '#111827', border: '1px solid hsl(var(--foreground) / 0.1)', boxShadow: '0 40px 80px hsl(var(--background) / 0.6)' }} onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelected(null)} className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: 'hsl(var(--foreground) / 0.06)', border: '1px solid hsl(var(--foreground) / 0.08)' }} aria-label="Close">
                <X className="w-3.5 h-3.5" style={{ color: 'hsl(var(--muted-foreground))' }} />
              </button>
              <span className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full mb-4" style={{ background: 'hsl(var(--primary) / 0.1)', border: '1px solid hsl(var(--primary) / 0.2)', color: 'hsl(var(--primary))' }}>{selected.category}</span>
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-6" style={{ color: 'hsl(var(--foreground))' }}>{selected.title}</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>{t.projects.challengeLabel}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{selected.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>{t.projects.solutionLabel}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{selected.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>{t.projects.impactLabel}</p>
                  <div className="flex flex-wrap gap-2">{selected.results}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
