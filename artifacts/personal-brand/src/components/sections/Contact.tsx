import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, MapPin, Mail, Linkedin, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_LINKS } from '@/data/content';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  Email: Mail,
  Location: MapPin,
  LinkedIn: Linkedin,
};

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(4, 'Please enter a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 800));
    console.log('Form data:', data);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative overflow-hidden bg-background" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, hsl(var(--primary) / 0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.18) 50%, transparent 100%)' }}
      />

      <div className="container mx-auto px-5 md:px-8 max-w-[1280px] relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ color: 'hsl(var(--primary))' }}
          >
            Contact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'hsl(var(--foreground))',
            }}
          >
            Let's connect.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-base"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            If you are interested in collaborating, discussing ideas, or just want to say hello,
            feel free to reach out.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10 xl:gap-16 max-w-5xl mx-auto">

          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Quick info */}
            <div
              className="p-6 rounded-2xl space-y-5"
              style={{
                background: 'hsl(var(--foreground) / 0.03)',
                border: '1px solid hsl(var(--foreground) / 0.07)',
              }}
            >
              {CONTACT_LINKS.map((link, i) => {
                const Icon = ICONS[link.label] ?? Mail;
                const isLink = link.href && link.href !== '#';
                const Wrapper = isLink ? 'a' : 'div';
                const wrapperProps = isLink
                  ? { href: link.href, target: link.href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' }
                  : {};
                return (
                  <Wrapper
                    key={i}
                    {...wrapperProps}
                    className={`flex items-center gap-4 group ${isLink ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-primary"
                      style={{
                        background: 'hsl(var(--primary) / 0.08)',
                        border: '1px solid hsl(var(--primary) / 0.15)',
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: 'hsl(var(--primary))' }} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest font-medium mb-0.5" style={{ color: 'hsl(var(--foreground) / 0.3)' }}>
                        {link.label}
                      </p>
                      <p className="text-sm font-medium group-hover:text-primary transition-colors" style={{ color: 'hsl(var(--foreground))' }}>
                        {link.value}
                      </p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Status */}
            <div
              className="p-5 rounded-2xl"
              style={{
                background: 'hsl(var(--success) / 0.06)',
                border: '1px solid hsl(var(--success) / 0.15)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
                <p className="text-sm font-semibold" style={{ color: 'hsl(var(--success))' }}>
                  Available for opportunities
                </p>
              </div>
              <p className="text-xs pl-4" style={{ color: 'hsl(var(--success) / 0.7)' }}>
                Open to roles in technology, AI, education, and digital transformation.
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center p-10 rounded-2xl text-center"
                style={{
                  background: 'hsl(var(--foreground) / 0.03)',
                  border: '1px solid hsl(var(--foreground) / 0.07)',
                }}
              >
                <CheckCircle className="w-12 h-12 mb-4" style={{ color: 'hsl(var(--success))' }} />
                <h3 className="font-display font-bold text-xl mb-2" style={{ color: 'hsl(var(--foreground))' }}>Message sent</h3>
                <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  I will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-7 md:p-10 rounded-2xl space-y-5"
                style={{
                  background: 'hsl(var(--foreground) / 0.03)',
                  border: '1px solid hsl(var(--foreground) / 0.07)',
                }}
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'hsl(var(--foreground) / 0.4)' }}>
                      Name
                    </label>
                    <input
                      {...register('name')}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder:text-foreground/20 focus:border-primary/50"
                      style={{
                        background: 'hsl(var(--foreground) / 0.04)',
                        border: errors.name ? '1px solid hsl(var(--destructive) / 0.5)' : '1px solid hsl(var(--foreground) / 0.08)',
                        color: 'hsl(var(--foreground))',
                      }}
                    />
                    {errors.name && <p className="text-xs mt-1.5" style={{ color: 'hsl(var(--destructive))' }}>{errors.name.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'hsl(var(--foreground) / 0.4)' }}>
                      Email
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder:text-foreground/20 focus:border-primary/50"
                      style={{
                        background: 'hsl(var(--foreground) / 0.04)',
                        border: errors.email ? '1px solid hsl(var(--destructive) / 0.5)' : '1px solid hsl(var(--foreground) / 0.08)',
                        color: 'hsl(var(--foreground))',
                      }}
                    />
                    {errors.email && <p className="text-xs mt-1.5" style={{ color: 'hsl(var(--destructive))' }}>{errors.email.message}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'hsl(var(--foreground) / 0.4)' }}>
                    Subject
                  </label>
                  <input
                    {...register('subject')}
                    placeholder="What are you working on?"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 placeholder:text-foreground/20"
                    style={{
                      background: 'hsl(var(--foreground) / 0.04)',
                      border: errors.subject ? '1px solid hsl(var(--destructive) / 0.5)' : '1px solid hsl(var(--foreground) / 0.08)',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  {errors.subject && <p className="text-xs mt-1.5" style={{ color: 'hsl(var(--destructive))' }}>{errors.subject.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'hsl(var(--foreground) / 0.4)' }}>
                    Message
                  </label>
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder="Tell me about your goals, timeline, or questions..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none placeholder:text-foreground/20"
                    style={{
                      background: 'hsl(var(--foreground) / 0.04)',
                      border: errors.message ? '1px solid hsl(var(--destructive) / 0.5)' : '1px solid hsl(var(--foreground) / 0.08)',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  {errors.message && <p className="text-xs mt-1.5" style={{ color: 'hsl(var(--destructive))' }}>{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-foreground transition-all duration-200 disabled:opacity-60 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    background: 'hsl(var(--primary))',
                    boxShadow: '0 0 0 1px hsl(var(--primary) / 0.4), 0 4px 20px hsl(var(--primary) / 0.2)',
                  }}
                >
                  {isSubmitting ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
