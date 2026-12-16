import { motion } from 'framer-motion';

interface StaggeredTextProps {
  text: string;
  className?: string;
}

export default function StaggeredText({ text, className }: StaggeredTextProps) {
  const words = text.split(' ');
  return (
    <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] pb-1">
          <motion.span className="inline-block" variants={{ hidden: { y: '100%', opacity: 0 }, visible: { y: 0, opacity: 1 } }} transition={{ duration: 0.5, delay: i * 0.02, ease: [0.33, 1, 0.68, 1] }}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}
