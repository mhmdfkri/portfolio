import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, BrainCircuit, Bot, FileText, LineChart, ExternalLink } from 'lucide-react';
import { CERT_CATEGORIES, FEATURED_CERTIFICATIONS, COMPREHENSIVE_ARCHIVE, LOGOS } from '@/data/content';
import SectionHeading from '@/components/shared/SectionHeading';
import { Persona } from '@/data/personas';
import { Language, TRANSLATIONS } from '@/data/translations';

interface CertificationsProps {
  selectedPersona: Persona;
  language: Language;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = { Award, Briefcase, LineChart, BrainCircuit, Bot, FileText };
const springTransition = { type: 'spring', stiffness: 100, damping: 20 };

export default function Certifications({ selectedPersona, language }: CertificationsProps) {
  const [activeCertCategory, setActiveCertCategory] = useState('All');
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);
  const [certImgErrors, setCertImgErrors] = useState<Record<string, boolean>>({});
  const [logoImgErrors, setLogoImgErrors] = useState<Record<string, boolean>>({});

  const t = TRANSLATIONS[language];

  useEffect(() => {
    switch (selectedPersona.id) {
      case 'digital-marketing':
      case 'creative-designer':
      case 'business-development':
        setActiveCertCategory('Marketing');
        break;
      case 'ai-prompt-engineer':
      case 'data-analyst':
      case 'technical-writer':
        setActiveCertCategory('AI & Tech');
        break;
      case 'project-manager':
      case 'event-manager':
      case 'executive-assistant':
        setActiveCertCategory('Administration & Management');
        break;
      default:
        setActiveCertCategory('All');
        break;
    }
  }, [selectedPersona]);

  const filteredCerts = activeCertCategory === 'All' ? FEATURED_CERTIFICATIONS : FEATURED_CERTIFICATIONS.filter((cert) => cert.category === activeCertCategory);

  return (
    <section id="credentials" className="py-24 md:py-32 bg-muted/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <SectionHeading badge={t.certifications.badge} title={t.certifications.title} subtitle={t.certifications.subtitle} />
          <div className="flex flex-wrap gap-2 pb-6 md:pb-0" role="tablist">
            {CERT_CATEGORIES.map((category) => (
              <button 
                key={category} 
                role="tab" 
                aria-selected={activeCertCategory === category} 
                onClick={() => setActiveCertCategory(category)} 
                className={`relative px-5 py-2 text-sm font-sans font-semibold rounded-full transition-colors whitespace-nowrap ${activeCertCategory === category ? 'text-background font-bold' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {activeCertCategory === category && <motion.div layoutId="activeFilter" className="absolute inset-0 bg-foreground rounded-full -z-10" transition={springTransition} />}
                {t.certifications.categories[category] || category}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => {
              const Icon = ICONS[cert.icon] ?? Award;
              const logoUrl = cert.logo ? LOGOS[cert.logo] : null;
              const previewUrl = cert.driveId 
                ? `https://drive.google.com/file/d/${cert.driveId}/view?usp=drivesdk` 
                : 'https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link';
              
              const showThumb = cert.driveId && !certImgErrors[cert.id];
              const showLogo = logoUrl && !logoImgErrors[cert.id];
              
              return (
                <motion.a 
                  key={cert.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }} 
                  transition={{ duration: 0.3 }} 
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col rounded-[20px] bg-card border border-border overflow-hidden group hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer relative"
                >
                  <div className="aspect-[16/9] w-full bg-muted/60 border-b border-border relative overflow-hidden flex items-center justify-center">
                    {showThumb ? (
                      <img 
                        src={`https://drive.google.com/thumbnail?id=${cert.driveId}&sz=w600`}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
                        loading="lazy"
                        onError={() => {
                          setCertImgErrors(prev => ({ ...prev, [cert.id]: true }));
                        }}
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
                        <Icon className="w-10 h-10 text-muted-foreground group-hover:scale-110 transition-transform duration-500" />
                      </>
                    )}
                    {showLogo && (
                      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)] z-20 border border-slate-100">
                        <img 
                          src={logoUrl} 
                          alt={cert.issuer} 
                          className="w-5 h-5 object-contain" 
                          onError={() => {
                            setLogoImgErrors(prev => ({ ...prev, [cert.id]: true }));
                          }}
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <span className="text-white text-sm font-sans font-semibold flex items-center gap-2 px-4 py-2 bg-foreground/75 rounded-full shadow-lg">
                        <ExternalLink size={14} /> {t.certifications.previewOverlay}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start gap-2 mb-4">
                      <span className="text-xs font-sans font-semibold text-muted-foreground uppercase tracking-wider">{t.certifications.categories[cert.category] || cert.category}</span>
                      <span className="text-xs font-sans font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md shrink-0 whitespace-nowrap">{cert.date}</span>
                    </div>
                    <h4 className="font-heading font-bold text-foreground text-lg mb-2 leading-snug group-hover:text-primary transition-colors">{cert.title}</h4>
                    <p className="text-sm font-sans text-primary font-medium mb-1">{cert.issuer}</p>
                    <p className="text-xs font-sans text-muted-foreground font-medium">{cert.credentialId}</p>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} initial="hidden" whileInView="visible" viewport={{ once: true }} className="w-full max-w-7xl mx-auto border border-border rounded-2xl bg-card overflow-hidden shadow-sm">
          <div className="p-6 md:p-8 border-b border-border bg-muted/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-1">{t.certifications.archiveTitle}</h3>
              <p className="text-xs md:text-sm font-sans text-muted-foreground">{t.certifications.archiveSubtitle}</p>
            </div>
            <span className="text-xs font-sans font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 self-start sm:self-auto">
              72+ Credentials
            </span>
          </div>
          <div className="divide-y divide-border">
            {COMPREHENSIVE_ARCHIVE.map((category, idx) => (
              <div key={idx} className="bg-card">
                <button 
                  onClick={() => setExpandedCategory(expandedCategory === idx ? null : idx)} 
                  className="w-full flex items-center justify-between p-5 md:p-6 hover:bg-muted/50 transition-colors focus-visible:outline-none focus-visible:bg-muted group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="font-heading font-semibold text-foreground text-base md:text-lg group-hover:text-primary transition-colors">{category.category}</span>
                    <span className="text-xs font-sans font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {category.items.length}
                    </span>
                  </div>
                  <div className={`w-7 h-7 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-all duration-300 ${expandedCategory === idx ? 'rotate-180 bg-primary/10 text-primary' : ''}`}>
                    <span className="text-xs">▼</span>
                  </div>
                </button>
                <AnimatePresence>
                  {expandedCategory === idx && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="p-4 md:p-6 pt-0 bg-muted/20 border-t border-border/40">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-4">
                          {category.items.map((item, i) => {
                            const logoUrl = item.logo ? LOGOS[item.logo] : null;
                            const previewUrl = item.driveId 
                              ? `https://drive.google.com/file/d/${item.driveId}/view?usp=drivesdk` 
                              : 'https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link';
                            return (
                              <div key={i} className="p-4 rounded-xl bg-card border border-border/80 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between gap-3 group">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-start gap-3 flex-1 min-w-0">
                                    {logoUrl ? (
                                      <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center p-1 shrink-0 shadow-sm border border-slate-100 mt-0.5">
                                        <img src={logoUrl} alt={item.issuer} className="w-full h-full object-contain rounded-sm" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                                      </div>
                                    ) : (
                                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary text-xs font-bold mt-0.5">
                                        ✓
                                      </div>
                                    )}
                                    <span className="text-xs md:text-sm font-sans font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">{item.title}</span>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                                  <div className="flex flex-col text-xs font-sans text-muted-foreground truncate">
                                    <span className="truncate font-medium text-foreground/80">{item.issuer}</span>
                                    <span className="text-[11px] text-muted-foreground/80">{item.date}</span>
                                  </div>
                                  <a 
                                    href={previewUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="px-3 py-1 rounded-md text-[11px] font-sans font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all shrink-0 flex items-center gap-1"
                                  >
                                    Preview <ExternalLink size={10} />
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
