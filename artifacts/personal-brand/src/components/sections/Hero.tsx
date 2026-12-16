import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  ArrowRight, Download, Target, TrendingUp, Bot, PenTool, FolderKanban, 
  Users, BarChart3, GraduationCap, Briefcase, Palette, Megaphone, 
  Calendar, FileText, Cpu, Workflow, Database, MessageSquareCode, ChevronDown 
} from 'lucide-react';
import PortraitFrame from '@/components/shared/PortraitFrame';
import { PERSONAS, Persona } from '@/data/personas';
import { Language, TRANSLATIONS } from '@/data/translations';

interface HeroProps {
  selectedPersona: Persona;
  setSelectedPersona: (p: Persona) => void;
  language: Language;
}

const PERSONA_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Target, TrendingUp, Bot, PenTool, FolderKanban, Users, BarChart3, 
  GraduationCap, Briefcase, Palette, Megaphone, Calendar, FileText, 
  Cpu, Workflow, Database, MessageSquareCode
};

export default function Hero({ selectedPersona, setSelectedPersona, language }: HeroProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const handleNav = (href: string) => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };
  const t = TRANSLATIONS[language];
  const activeTranslation = selectedPersona.translations[language];

  // Resolve the CV link for the current persona and language
  const cvLink = selectedPersona.cvLinks[language];
  // Show CV button only when link exists and is not a placeholder
  const showCvButton = cvLink && cvLink !== '' && cvLink !== 'LINK_PENDING';

  const SelectedIcon = PERSONA_ICONS[selectedPersona.icon] ?? Target;

  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden px-6 md:px-12 max-w-7xl mx-auto flex items-center min-h-[90vh]">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-8">
        <div className="w-full lg:w-[50%] flex flex-col items-start text-left">
          
          {/* Custom Persona Switcher Dropdown */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-col gap-2 w-full max-w-md z-30"
          >
            <label className="text-xs md:text-sm font-sans font-semibold text-muted-foreground flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {t.hero.tailorLabel}
            </label>
            <div className="relative w-full">
              <button 
                type="button"
                onClick={() => setIsDropdownOpen((v) => !v)}
                className="w-full bg-card/85 backdrop-blur-md border border-border rounded-2xl px-4 py-3 flex items-center justify-between text-sm font-sans font-semibold text-foreground focus:outline-none focus:border-primary shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] hover:bg-card transition-all cursor-pointer"
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="w-7 h-7 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <SelectedIcon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{selectedPersona.name}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${isDropdownOpen ? 'rotate-180 text-primary' : ''}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 top-full mt-2 z-50 max-h-72 overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl backdrop-blur-xl p-1.5 flex flex-col gap-1"
                      role="listbox"
                    >
                      {PERSONAS.map((p) => {
                        const IconComp = PERSONA_ICONS[p.icon] ?? Target;
                        const isSelected = p.id === selectedPersona.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setSelectedPersona(p);
                              setIsDropdownOpen(false);
                            }}
                            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-semibold text-left transition-all cursor-pointer ${
                              isSelected 
                                ? 'bg-primary text-primary-foreground shadow-sm' 
                                : 'text-foreground hover:bg-muted/70'
                            }`}
                          >
                            <div className="flex items-center gap-3 truncate">
                              <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                                <IconComp className="w-3.5 h-3.5" />
                              </div>
                              <span className="truncate">{p.name}</span>
                            </div>
                            {isSelected && <span className="text-xs font-bold shrink-0 ml-2">✓</span>}
                          </button>
                        );
                      })}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.h1 
            key={`title-${selectedPersona.id}-${language}`}
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
            className="text-4xl md:text-5xl lg:text-[3.8rem] font-heading font-bold tracking-tight leading-[1.1] mb-6 text-foreground text-balance"
          >
            {selectedPersona.id === 'all' && language === 'en' ? (
              <>Scaling Brands with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Data, Strategy & AI.</span></>
            ) : selectedPersona.id === 'all' && language === 'id' ? (
              <>Menskalakan Brand dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Data, Strategi & AI.</span></>
            ) : selectedPersona.id === 'all' && language === 'ja' ? (
              <>データ、戦略、そして<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">AIでブランドを拡張する。</span></>
            ) : (
              activeTranslation.title
            )}
          </motion.h1>

          <motion.p 
            key={`summary-${selectedPersona.id}-${language}`}
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} 
            className="text-lg md:text-xl font-sans text-muted-foreground max-w-xl mb-10 leading-[1.7]"
          >
            I am <strong className="text-foreground font-semibold">Muhamad Fikri</strong>. {activeTranslation.summary}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="flex flex-wrap items-center gap-4">
            <a href="#projects" onClick={(e) => { e.preventDefault(); handleNav('#projects'); }} className="px-8 py-4 rounded-full bg-foreground text-background font-sans font-medium hover:translate-y-[-1px] active:scale-95 transition-all shadow-[0_20px_45px_-20px_hsl(var(--foreground)/0.45)] flex items-center gap-2 group">
              {t.hero.exploreWork} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            {showCvButton && (
              <a 
                href={cvLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full glass-panel text-foreground font-sans font-medium hover:bg-muted/70 hover:translate-y-[-1px] transition-all flex items-center gap-2"
              >
                <Download size={18} /> {t.hero.downloadCV}
              </a>
            )}
          </motion.div>
        </div>
        <PortraitFrame language={language} />
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <span className="block w-4 h-4 border-b-2 border-r-2 rotate-45 border-muted-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
