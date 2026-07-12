import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const SOCIAL = [
  { icon: Linkedin, href: 'https://linkedin.com/in/muhamadfikri', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/muhamadfikri', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com/muhamadfikri', label: 'X / Twitter' },
  { icon: Mail, href: 'mailto:hello@muhamadfikri.dev', label: 'Email' },
];

const NAV = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#projects' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative py-16 overflow-hidden"
      style={{ background: '#020617', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(37,99,235,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-display font-bold text-base"
                style={{ background: 'linear-gradient(135deg, #2563EB, #14B8A6)' }}
              >
                M
              </div>
              <span className="font-display font-semibold text-base" style={{ color: '#F8FAFC' }}>
                Muhamad Fikri
              </span>
            </div>
            <p className="text-sm max-w-xs" style={{ color: '#94A3B8' }}>
              AI, Digital Marketing, Project Management, Technical Writing & Education.
              <br />
              Bridging technology and human communication.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            {NAV.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="text-sm transition-colors duration-200 hover:text-foreground"
                style={{ color: '#94A3B8' }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-2">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: '#94A3B8',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(37,99,235,0.12)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(37,99,235,0.25)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#F8FAFC';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#94A3B8';
                }}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-12 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(148,163,184,0.5)' }}>
            &copy; {new Date().getFullYear()} Muhamad Fikri. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(148,163,184,0.35)' }}>
            Designed with precision. Built to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
