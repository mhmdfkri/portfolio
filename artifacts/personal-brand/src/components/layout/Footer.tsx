import { Linkedin, Mail } from 'lucide-react';

const SOCIAL = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/muhamadfikri27', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:muhamadfikri2704@gmail.com', label: 'Email' },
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
      style={{ background: 'hsl(var(--background))', borderTop: '1px solid hsl(var(--foreground) / 0.06)' }}
    >
      {/* Subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 100% at 50% 100%, hsl(var(--primary) / 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-foreground font-display font-bold text-base"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
              >
                M
              </div>
              <span className="font-display font-semibold text-base" style={{ color: 'hsl(var(--foreground))' }}>
                Muhamad Fikri
              </span>
            </div>
            <p className="text-sm max-w-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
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
                style={{ color: 'hsl(var(--muted-foreground))' }}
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
                  background: 'hsl(var(--foreground) / 0.04)',
                  border: '1px solid hsl(var(--foreground) / 0.07)',
                  color: 'hsl(var(--muted-foreground))',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary) / 0.12)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'hsl(var(--primary) / 0.25)';
                  (e.currentTarget as HTMLAnchorElement).style.color = 'hsl(var(--foreground))';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--foreground) / 0.04)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'hsl(var(--foreground) / 0.07)';
                  (e.currentTarget as HTMLAnchorElement).style.color = 'hsl(var(--muted-foreground))';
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
          style={{ borderTop: '1px solid hsl(var(--foreground) / 0.05)' }}
        >
          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.5)' }}>
            &copy; {new Date().getFullYear()} Muhamad Fikri. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.35)' }}>
            Designed with precision. Built to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
