import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, Sunset, X, ChevronUp, Languages } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';
import { Language, TRANSLATIONS } from '@/data/translations';

const springTransition = { type: 'spring', stiffness: 100, damping: 20 };

export type ThemeMode = 'light' | 'sunset' | 'dark';

interface NavigationProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Navigation({ language, setLanguage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(NAV_LINKS[0].name);
  const [showTop, setShowTop] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const t = TRANSLATIONS[language];

  const localNavLinks = useMemo(() => [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.credentials, href: '#credentials' },
    { name: t.nav.expertise, href: '#expertise' },
    { name: t.nav.work, href: '#projects' },
  ], [t]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.theme-dropdown-container')) {
        setIsThemeOpen(false);
      }
      if (!target.closest('.lang-dropdown-container')) {
        setIsLangOpen(false);
      }
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      if (document.documentElement.classList.contains('sunset')) {
        setThemeMode('sunset');
      } else if (document.documentElement.classList.contains('dark')) {
        setThemeMode('dark');
      } else {
        setThemeMode('light');
      }
    };
    syncTheme();
    const onStorage = () => syncTheme();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);
      setShowTop(currentScrollY > 500);

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      lastScrollY = currentScrollY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const applyTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeMode(nextTheme);
    document.documentElement.classList.remove('dark', 'sunset');
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else if (nextTheme === 'sunset') {
      document.documentElement.classList.add('sunset');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.style.colorScheme = 'light';
    }
    try { localStorage.setItem('theme', nextTheme); } catch {}
  }, []);

  const scrollToTop = useCallback(() => window.scrollTo({ top: 0, behavior: 'smooth' }), []);
  const handleNavClick = useCallback((href: string) => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setIsOpen(false); }, []);
  const logoHref = useMemo(() => '#', []);

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[60]" style={{ scaleX }} aria-hidden="true" />
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-6 md:px-12 max-w-7xl mx-auto pointer-events-none">
        <nav 
          className={`pointer-events-auto flex items-center justify-between rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrollDirection === 'down'
              ? 'max-w-[260px] mx-auto px-4 py-1.5 bg-background/90 dark:bg-card/95 border-border/80 shadow-2xl shadow-black/20'
              : scrolled 
                ? 'w-full px-5 md:px-7 bg-background/85 dark:bg-card/90 backdrop-blur-xl border-border/80 shadow-2xl shadow-black/15 py-2.5' 
                : 'w-full px-5 md:px-7 bg-background/70 dark:bg-card/75 backdrop-blur-md border-border/50 shadow-lg shadow-black/10 py-3'
          }`} 
          aria-label="Main Navigation"
        >
          <a href={logoHref} aria-label="Home" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="text-2xl font-heading font-bold tracking-tighter text-foreground transition-colors hover:text-primary rounded-full px-2 py-1 shrink-0">MF<span className="text-primary">.</span></a>
          
          {scrollDirection === 'down' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5"
            >
              {/* 3-Way Theme Switcher (Light / Sunset / Dark) */}
              <div 
                className="relative theme-dropdown-container"
                onMouseEnter={() => setIsThemeOpen(true)}
                onMouseLeave={() => setIsThemeOpen(false)}
              >
                <button 
                  onClick={() => setIsThemeOpen(!isThemeOpen)}
                  className="flex items-center justify-center p-1.5 rounded-full bg-muted/65 border border-border/30 shadow-sm hover:bg-muted transition-all text-muted-foreground hover:text-foreground" 
                  aria-label="Select Theme Mode"
                >
                  {themeMode === 'light' && <Sun size={15} className="text-amber-500" />}
                  {themeMode === 'sunset' && <Sunset size={15} className="text-orange-500 animate-pulse" />}
                  {themeMode === 'dark' && <Moon size={15} className="text-indigo-400" />}
                </button>
                <div className={`absolute right-0 mt-2 w-44 rounded-2xl bg-card border border-border shadow-xl transition-all duration-200 z-50 flex flex-col p-2 gap-1 bg-card/95 backdrop-blur-md ${isThemeOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                  <button 
                    onClick={() => { applyTheme('light'); setIsThemeOpen(false); }} 
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'light' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
                  >
                    <Sun size={14} className="text-amber-500" />
                    <span>{language === 'id' ? 'Siang (Light)' : language === 'ja' ? '昼 (Light)' : 'Light (Day)'}</span>
                  </button>
                  <button 
                    onClick={() => { applyTheme('sunset'); setIsThemeOpen(false); }} 
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'sunset' ? 'text-orange-500 bg-orange-500/10' : 'text-muted-foreground'}`}
                  >
                    <Sunset size={14} className="text-orange-500" />
                    <span>{language === 'id' ? 'Sore (Sunset)' : language === 'ja' ? '夕方 (Sunset)' : 'Sunset (Warm)'}</span>
                  </button>
                  <button 
                    onClick={() => { applyTheme('dark'); setIsThemeOpen(false); }} 
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'dark' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
                  >
                    <Moon size={14} className="text-indigo-400" />
                    <span>{language === 'id' ? 'Malam (Dark)' : language === 'ja' ? '夜 (Dark)' : 'Dark (Night)'}</span>
                  </button>
                </div>
              </div>

              {/* Language Switcher */}
              <div 
                className="relative lang-dropdown-container"
                onMouseEnter={() => setIsLangOpen(true)}
                onMouseLeave={() => setIsLangOpen(false)}
              >
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center justify-center p-1 rounded-full bg-muted/65 border border-border/30 shadow-sm hover:bg-muted transition-all text-muted-foreground hover:text-foreground text-[10px] font-sans font-bold uppercase px-2.5 py-1" 
                  aria-label="Select Language"
                >
                  <span>{language}</span>
                </button>
                <div className={`absolute right-0 mt-2 w-36 rounded-2xl bg-card border border-border shadow-xl transition-all duration-200 z-50 flex flex-col p-2 gap-1 bg-card/95 backdrop-blur-md ${isLangOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                  <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'en' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇬🇧 English</button>
                  <button onClick={() => { setLanguage('id'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'id' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇮🇩 Indonesia</button>
                  <button onClick={() => { setLanguage('ja'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'ja' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇯🇵 日本語</button>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="hidden md:flex items-center gap-6 lg:gap-8">
                <ul className="flex gap-1 lg:gap-2">
                  {localNavLinks.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} onClick={() => setActiveTab(link.name)} className={`relative px-4 py-2 text-sm font-medium font-sans transition-all duration-200 rounded-full ${activeTab === link.name ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'}`}>
                        {activeTab === link.name && <motion.div layoutId="activeTab" className="absolute inset-0 bg-muted/70 rounded-full -z-10" transition={springTransition} />}
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-3 lg:gap-4 border-l border-border/60 pl-6 lg:pl-8">
                  <a href="#contact" className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-sm font-medium font-sans rounded-full bg-foreground text-background shadow-[0_8px_20px_-8px_hsl(var(--foreground)/0.45)] hover:translate-y-[-1px] hover:shadow-xl transition-all">{t.nav.talk}</a>
                  
                  {/* 3-Way Theme Switcher (Light / Sunset / Dark) */}
                  <div 
                    className="relative theme-dropdown-container"
                    onMouseEnter={() => setIsThemeOpen(true)}
                    onMouseLeave={() => setIsThemeOpen(false)}
                  >
                    <button 
                      onClick={() => setIsThemeOpen(!isThemeOpen)}
                      className="flex items-center gap-1.5 p-2 rounded-full bg-muted/50 border border-border/40 shadow-sm hover:bg-muted transition-all text-muted-foreground hover:text-foreground" 
                      aria-label="Select Theme Mode"
                    >
                      {themeMode === 'light' && <Sun size={18} className="text-amber-500" />}
                      {themeMode === 'sunset' && <Sunset size={18} className="text-orange-500 animate-pulse" />}
                      {themeMode === 'dark' && <Moon size={18} className="text-indigo-400" />}
                    </button>
                    <div className={`absolute right-0 mt-2 w-44 rounded-2xl bg-card border border-border shadow-xl transition-all duration-200 z-50 flex flex-col p-2 gap-1 bg-card/95 backdrop-blur-md ${isThemeOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                      <button 
                        onClick={() => { applyTheme('light'); setIsThemeOpen(false); }} 
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'light' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
                      >
                        <Sun size={15} className="text-amber-500" />
                        <span>{language === 'id' ? 'Siang (Light)' : language === 'ja' ? '昼 (Light)' : 'Light (Day)'}</span>
                      </button>
                      <button 
                        onClick={() => { applyTheme('sunset'); setIsThemeOpen(false); }} 
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'sunset' ? 'text-orange-500 bg-orange-500/10' : 'text-muted-foreground'}`}
                      >
                        <Sunset size={15} className="text-orange-500" />
                        <span>{language === 'id' ? 'Sore (Sunset)' : language === 'ja' ? '夕方 (Sunset)' : 'Sunset (Warm)'}</span>
                      </button>
                      <button 
                        onClick={() => { applyTheme('dark'); setIsThemeOpen(false); }} 
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${themeMode === 'dark' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
                      >
                        <Moon size={15} className="text-indigo-400" />
                        <span>{language === 'id' ? 'Malam (Dark)' : language === 'ja' ? '夜 (Dark)' : 'Dark (Night)'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Language Switcher */}
                  <div 
                    className="relative lang-dropdown-container"
                    onMouseEnter={() => setIsLangOpen(true)}
                    onMouseLeave={() => setIsLangOpen(false)}
                  >
                    <button 
                      onClick={() => setIsLangOpen(!isLangOpen)}
                      className="flex items-center gap-1.5 p-2 rounded-full bg-muted/50 border border-border/40 shadow-sm hover:bg-muted transition-all text-muted-foreground hover:text-foreground text-xs font-sans font-semibold uppercase px-3" 
                      aria-label="Select Language"
                    >
                      <Languages size={16} />
                      <span>{language}</span>
                    </button>
                    <div className={`absolute right-0 mt-2 w-36 rounded-2xl bg-card border border-border shadow-xl transition-all duration-200 z-50 flex flex-col p-2 gap-1 bg-card/95 backdrop-blur-md ${isLangOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                      <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'en' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇬🇧 English</button>
                      <button onClick={() => { setLanguage('id'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'id' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇮🇩 Indonesia</button>
                      <button onClick={() => { setLanguage('ja'); setIsLangOpen(false); }} className={`px-3 py-2 rounded-xl text-left text-xs font-sans font-semibold hover:bg-muted transition-colors ${language === 'ja' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}>🇯🇵 日本語</button>
                    </div>
                  </div>
                </div>
              </div>
              <button className="md:hidden p-2 text-foreground rounded-full hover:bg-muted transition-colors flex items-center gap-2" onClick={() => setIsOpen((v) => !v)} aria-label="Toggle mobile menu" aria-expanded={isOpen}>{isOpen ? <X size={22} /> : <Menu size={22} />}</button>
            </>
          )}
        </nav>
      </header>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-28 px-6 md:hidden flex flex-col">
            <nav className="flex flex-col gap-6 font-heading text-3xl font-semibold">
              {localNavLinks.map((link) => (<a key={link.name} href={link.href} onClick={() => { setActiveTab(link.name); handleNavClick(link.href); }} className="text-foreground border-b border-border pb-4">{link.name}</a>))}
              <a href="#contact" onClick={() => { setIsOpen(false); handleNavClick('#contact'); }} className="text-primary mt-4">{t.nav.talk} →</a>
            </nav>
            
            {/* Mobile Controls: Theme & Language */}
            <div className="mt-auto mb-12 flex flex-col gap-6 border-t border-border pt-6">
              {/* Mobile Theme Switcher */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Select Theme:</span>
                <div className="flex gap-2">
                  <button onClick={() => { applyTheme('light'); setIsOpen(false); }} className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${themeMode === 'light' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'}`}>
                    <Sun size={14} /> Siang
                  </button>
                  <button onClick={() => { applyTheme('sunset'); setIsOpen(false); }} className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${themeMode === 'sunset' ? 'bg-orange-500 text-white border-orange-500' : 'bg-card border-border text-muted-foreground'}`}>
                    <Sunset size={14} /> Sore
                  </button>
                  <button onClick={() => { applyTheme('dark'); setIsOpen(false); }} className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${themeMode === 'dark' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'}`}>
                    <Moon size={14} /> Malam
                  </button>
                </div>
              </div>

              {/* Mobile Language Switcher */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Select Language:</span>
                <div className="flex gap-2.5">
                  <button onClick={() => { setLanguage('en'); setIsOpen(false); }} className={`flex-1 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${language === 'en' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'}`}>🇬🇧 English</button>
                  <button onClick={() => { setLanguage('id'); setIsOpen(false); }} className={`flex-1 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${language === 'id' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'}`}>🇮🇩 Indonesia</button>
                  <button onClick={() => { setLanguage('ja'); setIsOpen(false); }} className={`flex-1 py-2.5 rounded-xl text-xs font-sans font-semibold border transition-all ${language === 'ja' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'}`}>🇯🇵 日本語</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTop && (
          <motion.button initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 10 }} onClick={scrollToTop} className="fixed bottom-8 right-8 w-10 h-10 rounded-full glass border border-foreground/12 flex items-center justify-center text-foreground/70 hover:text-foreground hover:border-white/20 transition-all z-40 shadow-xl" aria-label="Back to top"><ChevronUp className="w-4 h-4" /></motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
