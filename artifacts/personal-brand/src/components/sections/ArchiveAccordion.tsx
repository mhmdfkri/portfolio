import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPREHENSIVE_ARCHIVE } from '@/data/content';

export default function ArchiveAccordion() {
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);
  return (
    <div className="w-full max-w-7xl mx-auto border border-border rounded-2xl bg-card overflow-hidden shadow-sm">
      <div className="p-6 md:p-8 border-b border-border bg-muted/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-1">Comprehensive Experience Archive</h3>
          <p className="text-xs md:text-sm font-sans text-muted-foreground">View the complete list of 72+ certifications, trainings, and organizational roles.</p>
        </div>
        <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 self-start sm:self-auto">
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
                <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">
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
                      {category.items.map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-card border border-border/80 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between gap-3 group">
                          <div className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary text-xs font-bold mt-0.5">
                              ✓
                            </div>
                            <span className="text-xs md:text-sm font-sans font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">{item.title}</span>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40 text-[11px] font-mono text-muted-foreground">
                            <span className="truncate font-medium">{item.issuer}</span>
                            <span className="text-[10px] text-muted-foreground/75 shrink-0">{item.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
