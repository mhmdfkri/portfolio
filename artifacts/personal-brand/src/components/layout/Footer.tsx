import { Linkedin, Mail, Instagram, Github } from 'lucide-react';
import { Language, TRANSLATIONS } from '@/data/translations';

interface FooterProps {
  language: Language;
}

const SOCIAL = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/muhamadfikri27', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/mhmdfkr_', label: 'Instagram' },
  { icon: Github, href: 'https://github.com/mhmdfkri', label: 'GitHub' },
  { icon: Mail, href: 'mailto:muhamadfikri2704@gmail.com', label: 'Email' },
];

export default function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];
  const navLinks = [
    { name: t.footer.navLinks.about, href: '#about' },
    { name: t.footer.navLinks.credentials, href: '#credentials' },
    { name: t.footer.navLinks.expertise, href: '#expertise' },
    { name: t.footer.navLinks.work, href: '#projects' },
    { name: t.footer.navLinks.contact, href: '#contact' },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => { 
    if (href.startsWith('#')) { 
      e.preventDefault(); 
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); 
    } 
  };

  return (
    <footer className="relative py-16 overflow-hidden" style={{ background: 'hsl(var(--background))', borderTop: '1px solid hsl(var(--border))' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 100%, hsl(var(--primary) / 0.06) 0%, transparent 72%)' }} />
      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-foreground font-display font-bold text-base shadow-[0_14px_30px_-18px_hsl(var(--primary)/0.7)]" style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}>M</div>
              <span className="font-display font-semibold text-base" style={{ color: 'hsl(var(--foreground))' }}>Muhamad Fikri</span>
            </div>
            <p className="text-sm max-w-xs whitespace-pre-line" style={{ color: 'hsl(var(--muted-foreground))' }}>{t.footer.bio}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleClick(e, link.href)} className="text-sm transition-colors duration-200 hover:text-foreground" style={{ color: 'hsl(var(--muted-foreground))' }}>{link.name}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" style={{ background: 'hsl(var(--card) / 0.9)', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))', boxShadow: '0 12px 30px -18px hsl(var(--foreground) / 0.35)' }}>
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-12 pt-8" style={{ borderTop: '1px solid hsl(var(--border))' }}>
          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.65)' }}>&copy; {new Date().getFullYear()} Muhamad Fikri. {t.footer.copyright}</p>
          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.45)' }}>{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
