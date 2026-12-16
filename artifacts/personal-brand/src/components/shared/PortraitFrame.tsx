import { motion, useMotionValue, useTransform } from "framer-motion";
import profile from "@/assets/profile.png";
import { Language } from "@/data/translations";

interface PortraitFrameProps {
  language?: Language;
}

/* Card definitions: en label, ja label, position, delay */
const floatingCards = [
  { en: "AI Engineer",                  ja: "AIエンジニア",             className: "top-8 -right-12",          delay: 0   },
  { en: "ML Engineer",                  ja: "MLエンジニア",             className: "top-[38%] -left-14",       delay: 0.4 },
  { en: "Project Manager",              ja: "プロジェクトマネージャー",   className: "top-[55%] -right-14",      delay: 0.8 },
  { en: "Digital Marketer",             ja: "デジタルマーケター",         className: "top-[22%] -right-14",     delay: 1.2 },
  { en: "Learner & Teacher",            ja: "学び手・教え手",             className: "bottom-20 -right-10",     delay: 1.6 },
  { en: "Linguistics & AI Enthusiast",  ja: "言語学・AI愛好家",          className: "top-[55%] -left-14",      delay: 2.0 },
];

export default function PortraitFrame({ language = 'en' }: PortraitFrameProps) {
/* STREAMING_CHUNK:Initializing motion values for mouse tracking... */
const x = useMotionValue(0);
const y = useMotionValue(0);

const rotateX = useTransform(y, [-100, 100], [7, -7]);
const rotateY = useTransform(x, [-100, 100], [-7, 7]);

const handleMouseMove = (event) => {
const rect = event.currentTarget.getBoundingClientRect();
x.set(event.clientX - (rect.left + rect.width / 2));
y.set(event.clientY - (rect.top + rect.height / 2));
};

/* STREAMING_CHUNK:Rendering the portrait container... */
return (
<motion.div
style={{
  rotateX,
  rotateY,
  transformStyle: "preserve-3d",
}}
onMouseMove={handleMouseMove}
onMouseLeave={() => {
  x.set(0);
  y.set(0);
}}
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.9 }}
className="relative w-full sm:w-4/5 lg:w-[45%] mx-auto lg:mx-0"
>



  {/* Frame */}
  <motion.div
    style={{ transform: "translateZ(40px)" }}
    className="relative rounded-[28px] overflow-hidden glass-panel border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,.35)]"
  >
    <img src={profile} alt="Muhamad Fikri" className="w-full aspect-[4/5] object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
    
    {/* Shine */}
    <motion.div
      animate={{ x: ["-120%", "140%"] }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      className="absolute inset-y-0 w-24 bg-white/10 blur-xl rotate-12"
    />

    <div className="absolute bottom-6 left-6 z-20">
      <p className="text-white text-2xl font-bold">Muhamad Fikri</p>
      <p className="text-white/70 text-sm mt-1">Digital Creator • AI • Marketing</p>
    </div>
  </motion.div>

  {/* STREAMING_CHUNK:Rendering floating cards with Z-index fix... */}
  {floatingCards.map((card) => {
    const label = language === 'ja' ? card.ja : card.en;
    return (
      <motion.div
        key={card.en}
        initial={{ opacity: 0, y: 20, z: 50 }}
        animate={{
          opacity: 1,
          y: [0, -10, 0],
          z: 50,
        }}
        transition={{
          opacity: { delay: card.delay, duration: 0.6 },
          y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: card.delay },
        }}
        className={`absolute ${card.className} px-4 py-2 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl text-sm font-medium whitespace-nowrap z-50`}
      >
        {label}
      </motion.div>
    );
  })}

  {/* Decorative Dots */}
  <motion.div
    animate={{ scale: [1, 1.3, 1], opacity: [0.3, 1, 0.3] }}
    transition={{ repeat: Infinity, duration: 3 }}
    className="absolute -top-5 left-8 w-3 h-3 rounded-full bg-cyan-400"
  />
  <motion.div
    animate={{ scale: [1, 1.4, 1], opacity: [0.2, 1, 0.2] }}
    transition={{ repeat: Infinity, duration: 5 }}
    className="absolute bottom-12 -right-5 w-4 h-4 rounded-full bg-blue-500"
  />
</motion.div>


);
}