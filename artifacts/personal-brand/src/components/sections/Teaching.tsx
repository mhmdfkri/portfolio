import { motion } from 'framer-motion';
import { BookOpen, Users, Lightbulb } from 'lucide-react';

export default function Teaching() {
  return (
    <section className="py-24 relative bg-background overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-muted/20 skew-x-[-15deg] translate-x-32 hidden lg:block" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1280px] relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">Education & Mentoring</h2>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
                Knowledge is only valuable when shared.
              </h3>
              
              <p className="text-lg text-muted-foreground mb-8 font-light leading-relaxed">
                I dedicate a significant portion of my time to teaching, mentoring, and speaking. From university guest lectures to corporate training sessions and 1-on-1 mentorship, I believe in democratizing high-level strategic knowledge.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Users className="w-5 h-5"/>, title: "Corporate Workshops", desc: "Custom training for teams on AI workflows and agile methodologies." },
                  { icon: <BookOpen className="w-5 h-5"/>, title: "University Guest Lectures", desc: "Bridging the gap between academic theory and industry practice." },
                  { icon: <Lightbulb className="w-5 h-5"/>, title: "1-on-1 Mentorship", desc: "Guiding mid-level professionals into strategic leadership roles." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-xl bg-card border border-border flex items-center justify-center p-8"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
              
              <div className="relative z-10 text-center space-y-6">
                <div className="text-6xl font-serif text-primary/40 leading-none">"</div>
                <h4 className="text-2xl md:text-3xl font-display font-medium leading-relaxed italic">
                  The best way to solidify your own understanding of a complex system is to teach it to someone else.
                </h4>
                <div>
                  <div className="w-12 h-1 bg-primary mx-auto mb-4" />
                  <p className="font-semibold uppercase tracking-wider text-sm">Teaching Philosophy</p>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}