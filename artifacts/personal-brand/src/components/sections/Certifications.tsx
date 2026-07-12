import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '@/data/content';
import { Award, Cloud, Users, Megaphone, BarChart } from 'lucide-react';

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Cloud': return <Cloud className="w-6 h-6" />;
    case 'Users': return <Users className="w-6 h-6" />;
    case 'Megaphone': return <Megaphone className="w-6 h-6" />;
    case 'BarChart': return <BarChart className="w-6 h-6" />;
    default: return <Award className="w-6 h-6" />;
  }
};

export default function Certifications() {
  return (
    <section className="py-16 relative bg-muted/10 border-y border-border">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1280px]">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-display font-bold text-foreground">Certifications & Credentials</h3>
            <p className="text-muted-foreground text-sm mt-1">Continuous learning and professional validation.</p>
          </div>
          <a href="#" className="hidden md:inline-flex text-sm text-primary font-medium hover:underline mt-4 md:mt-0">
            View all on LinkedIn
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-card border border-border p-5 rounded-xl hover:shadow-md transition-shadow group flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {getIcon(cert.icon)}
              </div>
              <div>
                <h4 className="font-semibold text-sm leading-snug mb-1">{cert.title}</h4>
                <div className="text-xs text-muted-foreground">{cert.issuer}</div>
                <div className="text-xs text-muted-foreground/60 mt-1">{cert.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}