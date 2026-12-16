import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useSpring, 
  useTransform, 
  useMotionValue,
} from 'framer-motion';
import { 
  Sun, Moon, Menu, X, ArrowRight, ExternalLink, Linkedin, 
  Mail, MapPin, Phone, Download, Briefcase, FileText, 
  Award, GraduationCap, BrainCircuit, LineChart, Code, 
  CheckCircle2, Search, MousePointer2, ChevronUp, ChevronDown, 
  Bot, Send, User, Sparkles
} from 'lucide-react';

const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=JetBrains+Mono:wght@400;500&display=swap');
    
    :root {
      --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", "Inter", "Plus Jakarta Sans", system-ui, sans-serif;
      --font-heading: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "SF Pro", "Inter", "Plus Jakarta Sans", system-ui, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace;
    }
    
    html { 
      scroll-behavior: smooth; 
      font-feature-settings: "cv02", "cv03", "cv04", "cv11", "ss01";
    }
    
    body {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      font-family: var(--font-sans);
      line-height: 1.55;
      letter-spacing: -0.015em;
    }

    h1, h2, h3, h4, h5, h6, .font-heading {
      font-family: var(--font-heading);
      letter-spacing: -0.028em;
    }

    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
    .dark ::-webkit-scrollbar-thumb { background: #334155; }
    ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
    .dark ::-webkit-scrollbar-thumb:hover { background: #475569; }

    .bg-grid-pattern {
      background-image: 
        linear-gradient(to right, rgba(148, 163, 184, 0.1) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148, 163, 184, 0.1) 1px, transparent 1px);
      background-size: 32px 32px;
    }
    .dark .bg-grid-pattern {
      background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    }

    .glass-panel {
      background: rgba(255, 255, 255, 0.6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.3);
    }
    .dark .glass-panel {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .magnetic-button {
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .typing-indicator span {
      animation: blink 1.4s infinite both;
    }
    @keyframes blink { 0%, 80%, 100% { opacity: 0; } 40% { opacity: 1; } }
  `}} />
);

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Work', href: '#projects' },
  { name: 'Credentials', href: '#credentials' },
  { name: 'Timeline', href: '#timeline' },
];

const ICONS = {
  BrainCircuit: <BrainCircuit className="w-5 h-5" />,
  LineChart: <LineChart className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Award: <Award className="w-10 h-10 text-slate-300 dark:text-slate-700 group-hover:scale-110 transition-transform duration-500" />,
};

const EXPERTISE_PILLARS = [
  {
    id: "ai-tech",
    icon: "BrainCircuit",
    title: "AI & Prompt Engineering",
    description: "Leveraging my linguistics background to manipulate Large Language Models (LLMs) with high semantic precision. I automate content workflows, accelerate research, and drive cost-efficiency using Generative AI.",
    skills: ["Prompt Engineering", "LLM Manipulation", "Gen-AI Content", "Python", "Cloud (AWS/Azure)"]
  },
  {
    id: "digital-marketing",
    icon: "LineChart",
    title: "Digital Marketing & Analytics",
    description: "Executing data-driven marketing and content strategies. Proven track record of boosting engagement by 43.28% and acquiring 12,900+ organic cross-platform followers.",
    skills: ["Content Strategy", "SEO", "Looker Studio", "Trend-Jacking", "SMMO"]
  },
  {
    id: "project-management",
    icon: "Briefcase",
    title: "Project Management",
    description: "Google-certified Project Manager adept at Agile methodologies. I ensure complex project lifecycles run on-track and on-budget with uncompromising operational integrity.",
    skills: ["Agile & Scrum", "Risk Management", "Stakeholder Relations", "Crisis Management"]
  },
  {
    id: "technical-writing",
    icon: "FileText",
    title: "Technical Writing & Governance",
    description: "Translating complex metrics and system architectures into clear, standardized documentation. Produced 90+ legal documents and standard operating procedures with 100% procedural accuracy.",
    skills: ["SOP Drafting", "Spec-Driven Development", "Copywriting", "Proofreading"]
  },
  {
    id: "education",
    icon: "GraduationCap",
    title: "Education & Facilitation",
    description: "Empowering teams through structured knowledge sharing. Successfully led national literacy programs and mentored 100+ students, increasing academic performance via empathetic communication.",
    skills: ["Instructional Design", "Academic Mentoring", "Public Speaking", "Community Mgmt"]
  }
];

const SKILLS = [
  { category: "AI & Data Engineering", items: [{ name: "Prompt Engineering", p: 95 }, { name: "Machine Learning Concepts", p: 85 }, { name: "Python", p: 85 }, { name: "Cloud Basics (AWS/Azure)", p: 80 }, { name: "Data Analytics (Looker)", p: 90 }] },
  { category: "Marketing & Writing", items: [{ name: "Content Strategy", p: 95 }, { name: "SEO Copywriting", p: 90 }, { name: "Social Media Optimization", p: 95 }, { name: "Trend-Jacking", p: 90 }] },
  { category: "Leadership & Ops", items: [{ name: "Agile Project Management", p: 90 }, { name: "Technical Documentation", p: 95 }, { name: "Crisis Management", p: 85 }, { name: "Cross-gen Facilitation", p: 90 }] }
];

const PROJECTS = [
  {
    category: "Digital Marketing & Analytics",
    title: "Data-Driven Engagement Optimization",
    challenge: "The client required an immediate revitalization of their social media presence to capture Gen-Z audiences and improve their stagnant return on investment (ROI).",
    solution: "Executed an organic A/B testing strategy on copywriting styles, automated scheduling via Buffer, and visualized campaign performance metrics using Looker Studio.",
    role: "Social Media Specialist",
    tech: ["Looker Studio", "Buffer", "Generative AI", "CapCut", "Canva"],
    results: "Skyrocketed the account engagement rate by 43.28% in under 2 months, generating 5 high-converting visual assets."
  },
  {
    category: "Content Strategy",
    title: "Omnichannel Audience Acquisition",
    challenge: "The institution needed to expand its digital footprint and increase academic program visibility without inflating the organizational marketing budget.",
    solution: "Architected 15 structured content briefs and formulated an organic growth strategy integrating SEO-driven writing and Gen-Z tailored storytelling.",
    role: "Content Strategist & Copywriter",
    tech: ["SEO", "Trend-Jacking", "Prompt Engineering", "Audience Sentiment Analysis"],
    results: "Successfully acquired 6,337 Instagram followers, 5,991 LINE followers, and 602 YouTube subscribers."
  },
  {
    category: "Educational Management",
    title: "National Literacy & Numeracy Enhancement",
    challenge: "Primary school students at SD Plus Al Muhsinin were struggling with fundamental literacy and numeracy skills, requiring immediate pedagogical intervention.",
    solution: "Facilitated 21 structured educational work programs, revitalized the school's learning ecosystem, and utilized AI-driven educational tools to adapt the curriculum.",
    role: "Teaching Assistant / Program Facilitator",
    tech: ["Instructional Design", "Gemini for Education", "Academic Mentoring"],
    results: "Empirically enhanced student literacy capabilities by 12% and numeracy by 20%, validated by the Ministry of Education."
  },
  {
    category: "Project Governance",
    title: "Enterprise Administrative Standardization",
    challenge: "Large-scale cadreization projects were suffering from procedural flaws, disorganized archiving, and ambiguous standard operating procedures (SOPs).",
    solution: "Led the legal administration line, strictly enforcing transparent governance, preventing SOP violations, and drafting precise procedural frameworks.",
    role: "Project Administrator & Secretary",
    tech: ["Technical Writing", "Google Workspace", "Legal Document Drafting"],
    results: "Produced 79 high-precision standardized documents (Decrees, ToRs, LPJs) with 100% formatting accuracy and zero procedural flaws."
  }
];

const FEATURED_CERTIFICATIONS = [
  { id: "c1", title: "Digital Marketing Competency", issuer: "BNSP & LSP SDM TIK", date: "Feb 2026", category: "Marketing", credentialId: "62090243100003173 2026", icon: "Award" },
  { id: "c2", title: "Google Project Management Professional", issuer: "Google / Coursera", date: "Nov 2025", category: "Management", credentialId: "YQUW3AXOEROA", icon: "Briefcase" },
  { id: "c3", title: "Social Media Marketing Optimization (SMMO)", issuer: "BNSP & LSP BBPVP", date: "Dec 2025", category: "Marketing", credentialId: "78412 2431000027822025", icon: "LineChart" },
  { id: "c4", title: "Google AI Essentials", issuer: "Google / Coursera", date: "Nov 2025", category: "AI & Tech", credentialId: "F80KHTQG2SNW", icon: "BrainCircuit" },
  { id: "c5", title: "Gen AI Applications with Microsoft Azure", issuer: "Dicoding Indonesia", date: "Jun 2026", category: "AI & Tech", credentialId: "0726766YRPQR", icon: "Bot" },
  { id: "c6", title: "Spec-Driven Development with Kiro", issuer: "Dicoding Indonesia", date: "Jun 2026", category: "AI & Tech", credentialId: "10P8R84Y1ZQK", icon: "FileText" }
];
const CERT_CATEGORIES = ["All", "AI & Tech", "Marketing", "Management"];

const TIMELINE = [
  { year: "2025 - Present", icon: "LineChart", title: "Founder & Digital Marketing Specialist", subtitle: "diajarin Education / Creative Neko", desc: "Bootstrapping an independent educational ecosystem while driving massive-scale user acquisition for clients. Leveraging AI and Looker Studio to boost engagement rates by 43.28%." },
  { year: "2024 - 2025", icon: "Briefcase", title: "Project Manager & Technical Writer", subtitle: "Kemendikbudristek / Linguio.id", desc: "Executed 21 national literacy programs improving student metrics by up to 20%. Authored dozens of high-precision operational documents and trend-jacking Gen-Z content scripts." },
  { year: "2023 - 2024", icon: "BrainCircuit", title: "Content Strategist & Facilitator", subtitle: "BEM Kema Unpad / LeadID", desc: "Formulated organic account growth strategies acquiring over 12,900+ cross-platform followers. Facilitated national-level leadership bootcamps and academic mentoring." },
  { year: "2021 - 2025", icon: "Award", title: "Magna Cum Laude Graduate", subtitle: "Universitas Padjadjaran", desc: "Graduated with a 3.83/4.00 GPA in Linguistics in 3.8 years. Developed a profound understanding of syntax and semantics—forming the core foundation for highly precise AI Prompt Engineering." }
];

const COMPREHENSIVE_ARCHIVE = [
  {
    category: "Artificial Intelligence & Machine Learning (13+)",
    items: [
      { title: "Building Machine Learning Systems", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Fundamental Deep Learning", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Machine Learning for Beginners", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Basic Cloud & Gen AI on AWS", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Spec-Driven Development with Kiro", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Fundamental Data Processing", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Gen AI Apps with Microsoft Azure", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Data Science with Microsoft Fabric", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Starting Programming with Python", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Basic AI", issuer: "Dicoding Indonesia", date: "Jun 2026" },
      { title: "Using Generative AI", issuer: "Dicoding Indonesia", date: "May 2026" },
      { title: "Practical AI for Productivity", issuer: "Dicoding Indonesia", date: "May 2026" },
      { title: "Gemini for Education (NotebookLM)", issuer: "Google (Gemini Educator/Faculty)", date: "Mar 2026" },
      { title: "Gemini Certified University Student", issuer: "Google", date: "Feb 2026" },
      { title: "Introduction to AI", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Maximize Productivity With AI Tools", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Discover the Art of Prompting", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Stay Ahead of the AI Curve", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Use AI Responsibly", issuer: "Google / Coursera", date: "Nov 2025" },
    ]
  },
  {
    category: "Project Management & Leadership (15+)",
    items: [
      { title: "Google Project Management Professional Certificate", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Agile Project Management", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Project Execution: Running the Project", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Project Planning: Putting It All Together", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Project Initiation: Starting a Successful Project", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Foundations of Project Management", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Capstone: Applying Project Management", issuer: "Google / Coursera", date: "Nov 2025" },
      { title: "Final Courses Project Management (FGA)", issuer: "Komdigi", date: "Dec 2025" },
      { title: "Intermediate Project Management (FGA)", issuer: "Komdigi", date: "Dec 2025" },
      { title: "Fundamental Project Management (FGA)", issuer: "Komdigi", date: "Nov 2025" },
      { title: "Leadership & Soft Skills Development Class", issuer: "FISIPOL UGM", date: "2023" },
      { title: "Basic Leadership Bootcamp", issuer: "LeadID / Indika Foundation", date: "Feb 2023" },
      { title: "Sekolah Kepemimpinan 2022 (A Grades)", issuer: "BEM Gama FIB Unpad", date: "Jul 2022" },
    ]
  },
  {
    category: "Digital Marketing, Writing & Communication (9+)",
    items: [
      { title: "Digital Marketing Competency (BNSP)", issuer: "LSP SDM TIK", date: "Feb 2026" },
      { title: "Social Media Marketing Optimization (SMMO)", issuer: "BNSP / LSP BBPVP Bandung", date: "Dec 2025" },
      { title: "Digital Marketing (Disnaker)", issuer: "Disnaker Kab. Bandung", date: "May 2026" },
      { title: "Social Media Content Production with AI", issuer: "Komdigi", date: "Oct 2025" },
      { title: "Social Media Management for Digital Brands", issuer: "Komdigi", date: "Oct 2025" },
      { title: "Building Strategies for Online Business Success", issuer: "Komdigi", date: "Oct 2025" },
      { title: "News Writing Foundation", issuer: "Komdigi", date: "Oct 2025" },
      { title: "Accelerate Your Job Search with AI", issuer: "Google / Coursera", date: "Nov 2025" },
    ]
  },
  {
    category: "Organizational & Committee Experience (13+)",
    items: [
      { title: "Teaching Assistant (Kampus Mengajar Batch 7)", issuer: "Kemendikbudristek", date: "Feb 2024 - Jun 2024" },
      { title: "Member of Innovation, Academic & Achievement Dept.", issuer: "BEM Kema Unpad", date: "2023 - 2024" },
      { title: "Head of Event Division (AI-Talks National)", issuer: "BEM Kema Unpad", date: "Oct 2023" },
      { title: "Helpdesk Volunteer (PIMNAS 36)", issuer: "Universitas Padjadjaran", date: "Nov 2023" },
      { title: "Assistant Lecturer / Facilitator", issuer: "Universitas Padjadjaran", date: "2023" },
      { title: "Bootcamp Facilitator", issuer: "LeadID", date: "Mar 2023" },
      { title: "Vice Project Officer & PDD (Madrasah Ar-Riasah)", issuer: "HIMASA Unpad", date: "2022" },
      { title: "Facilitator (PRABU & Opera Budaya)", issuer: "BEM KMUP / BEM FIB Unpad", date: "2022" },
      { title: "Coaching Development Dept. Member", issuer: "KMMK Syamil Unpad", date: "2022" },
      { title: "KPSDM Dept. Member", issuer: "HIMASA Unpad", date: "2021 - 2022" },
      { title: "Event Division Volunteer (Arab Fest)", issuer: "HIMASA Unpad", date: "Oct 2021" },
    ]
  }
];

const springTransition = { type: "spring", stiffness: 100, damping: 20 };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const floatingCardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.9 },
  animate: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: 0.5 + i * 0.1, duration: 0.5, ease: "easeOut" }
  })
};

// 3D Tilt Card for Hero Portrait
const PortraitFrame = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
      className="w-full sm:w-4/5 lg:w-[45%] relative group z-10 cursor-crosshair mx-auto lg:mx-0"
    >
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-cyan-500/20 rounded-[32px] blur-3xl opacity-50 group-hover:opacity-80 group-hover:from-blue-600/30 group-hover:to-cyan-500/30 transition-all duration-700 pointer-events-none -z-10" />
      
      <div className="relative aspect-[4/5] w-full rounded-[24px] p-2 glass-panel shadow-2xl flex flex-col overflow-hidden">
        <div 
          style={{ transform: "translateZ(30px)" }}
          className="flex-1 w-full h-full rounded-[16px] bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-500"
        >
          {['top-4 left-4 border-t-2 border-l-2', 'top-4 right-4 border-t-2 border-r-2', 'bottom-4 left-4 border-b-2 border-l-2', 'bottom-4 right-4 border-b-2 border-r-2'].map((pos, i) => (
            <div key={i} className={`absolute w-3 h-3 border-slate-400/40 dark:border-slate-500/40 ${pos}`} />
          ))}

          <motion.div 
            style={{ transform: "translateZ(50px)" }}
            className="flex flex-col items-center z-10 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
          >
            <MousePointer2 className="w-8 h-8 mb-4 opacity-50" />
            <span className="text-xs font-mono font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">
              Professional Portrait
            </span>
          </motion.div>
          
          <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
};

const FloatingCard = ({ icon, title, className, delay }) => {
  const IconComponent = icon;
  return (
    <motion.div
      custom={delay}
      variants={floatingCardVariants}
      className={`absolute z-20 flex items-center gap-2 px-3 py-2 rounded-lg glass-panel shadow-lg ${className}`}
    >
      <motion.div
        animate={{ 
          y: [0, -4, 0, 4, 0],
          rotate: [0, 2, -2, 2, 0],
          transition: { duration: 8 + delay * 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <IconComponent className="w-4 h-4 text-slate-300" />
      </motion.div>
      <motion.span 
        animate={{ 
          y: [0, 2, 0, -2, 0],
          transition: { duration: 10 + delay * 2, repeat: Infinity, ease: "easeInOut" }
        }}
        className="text-xs font-mono font-medium text-slate-200"
      >
        {title}
      </motion.span>
    </motion.div>
  );
};

const StaggeredText = ({ text, className }) => {
  const words = text.split(" ");
  return (
    <motion.p 
      initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] pb-1">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "100%", opacity: 0 }, visible: { y: 0, opacity: 1 } }}
            transition={{ duration: 0.5, delay: i * 0.02, ease: [0.33, 1, 0.68, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
};

const SectionHeading = ({ title, subtitle, badge }) => (
  <div className="mb-16 md:mb-24 max-w-3xl">
    {badge && (
      <motion.span 
        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="inline-block px-3 py-1 mb-6 text-xs font-mono font-medium tracking-wide uppercase rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/50"
      >
        {badge}
      </motion.span>
    )}
    <motion.h2 
      variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-6"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-lg md:text-xl font-sans text-slate-600 dark:text-slate-300 leading-[1.7]"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

// --- Animated Response for AI Chat ---
const AnimatedResponse = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) {
        clearInterval(intervalId);
      }
    }, 15); // Adjust speed of typing here
    return () => clearInterval(intervalId);
  }, [text]);

  return <p>{displayedText}<span className="animate-pulse">|</span></p>;
};

const TypingIndicator = () => (
  <div className="flex items-center gap-1">
    <span className="w-1.5 h-1.5 bg-current rounded-full" style={{ animationDelay: '0s' }}></span>
    <span className="w-1.5 h-1.5 bg-current rounded-full" style={{ animationDelay: '0.2s' }}></span>
    <span className="w-1.5 h-1.5 bg-current rounded-full" style={{ animationDelay: '0.4s' }}></span>
  </div>
);

// --- AI Chat Assistant Component ---
const AIChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Muhamad Fikri's AI Assistant. Ask me anything about his 72+ certifications, linguistics background, or AI engineering skills!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim(); 
    const newHistory = [...messages, { role: 'user', content: userMessage }];
    setInput('');
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(1).map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          }))
        })
      });

      if (!response.body) {
        throw new Error("Response body is null");
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let assistantReply = '';
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          setIsLoading(false);
          break;
        }
        
        const lines = value.split('\n\n');
        for (const line of lines) {
          if (line.startsWith('data:')) {
            const data = JSON.parse(line.substring(5));
            if (data.token) {
              assistantReply += data.token;
              setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].content = assistantReply;
                return newMessages;
              });
            } else if (data.error) {
              throw new Error(data.error);
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please reach out to Fikri directly via email!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9, transition: { duration: 0.2, ease: "easeIn" } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[360px] h-[500px] bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">AI Career Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-sm"><Sparkles className="w-4 h-4 text-white/80" /></div>}
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-sans shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-lg'
                      : 'bg-white dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 rounded-bl-lg'
                  }`}
                  >
                    {msg.content}{isLoading && msg.role === 'assistant' && idx === messages.length - 1 && <span className="animate-pulse">|</span>}
                  </div>
                  {msg.role === 'user' && <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 shadow-sm"><User className="w-4 h-4 text-slate-500 dark:text-slate-300" /></div>}
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="bg-white dark:bg-slate-800/70 rounded-2xl rounded-bl-lg px-4 py-2.5 text-slate-500 dark:text-slate-400">
                     <TypingIndicator />
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-slate-100/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex-shrink-0">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Fikri's skills..."
                  className="w-full bg-white dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700 rounded-full pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()}
                  className="absolute right-1.5 w-8 h-8 text-white bg-blue-600 hover:bg-blue-700 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </motion.button>
    </>
  );
};

const MagneticButton = ({ children, ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const { x, y } = position;
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 250, damping: 15, mass: 0.5 }}
      className="magnetic-button"
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(NAV_LINKS[0].name);
  const [activeCertCategory, setActiveCertCategory] = useState("All");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredCerts = activeCertCategory === "All" 
    ? FEATURED_CERTIFICATIONS 
    : FEATURED_CERTIFICATIONS.filter(cert => cert.category === activeCertCategory);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-500/30 transition-colors duration-300">
      <GlobalStyles />
      
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 dark:bg-blue-500 origin-left z-[60]" style={{ scaleX }} aria-hidden="true" />

      {/* Navigation */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4 md:px-6 pointer-events-none">
        <nav 
          className={`pointer-events-auto max-w-6xl mx-auto px-5 md:px-7 flex items-center justify-between rounded-full border transition-all duration-300 ${
            isScrolled 
              ? 'bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur-xl border-slate-200/80 dark:border-slate-800/80 shadow-2xl shadow-black/15 py-2.5' 
              : 'bg-slate-50/70 dark:bg-slate-900/75 backdrop-blur-md border-slate-200/50 dark:border-slate-800/50 shadow-lg shadow-black/10 py-3'
          }`} 
          aria-label="Main Navigation"
        >
          <a href="#" aria-label="Home" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="text-2xl font-heading font-bold tracking-tighter text-slate-900 dark:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm">
            MF<span className="text-blue-600 dark:text-blue-500">.</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={() => setActiveTab(link.name)}
                    className={`relative px-4 py-2 text-sm font-medium font-sans transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full ${activeTab === link.name ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                  >
                    {activeTab === link.name && (
                      <motion.div layoutId="activeTab" className="absolute inset-0 bg-slate-200/50 dark:bg-slate-800/50 rounded-full -z-10" transition={springTransition} />
                    )}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-4 border-l border-slate-300 dark:border-slate-700 pl-8">
              <a href="#contact" className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium font-sans rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                Let's Talk
              </a>
              <MagneticButton 
                onClick={() => setIsDark(!isDark)}
                className="p-2.5 rounded-full bg-slate-200/50 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </MagneticButton>
            </div>
          </div>

          <button 
            className="md:hidden p-2 text-slate-900 dark:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-[#020617]/95 backdrop-blur-xl pt-28 px-6 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-6 font-heading text-3xl font-semibold">
              {NAV_LINKS.map((link) => (
                <a key={link.name} href={link.href} onClick={() => { setMobileMenuOpen(false); setActiveTab(link.name); }} className="text-slate-900 dark:text-slate-50 border-b border-slate-200 dark:border-slate-800 pb-4">
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-blue-600 dark:text-blue-400 mt-4">Let's Talk →</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden px-6 md:px-12 max-w-7xl mx-auto flex items-center min-h-[90vh] lg:min-h-screen">
          <div className="absolute inset-0 -z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
              className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-cyan-400/5 dark:bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" 
            />
          </div>
          
          <div className="relative z-10 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-8">
            <div className="w-full lg:w-[50%] flex flex-col items-start text-left">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel shadow-sm mb-8">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-medium uppercase tracking-wide text-slate-700 dark:text-slate-300">Available for new opportunities</span>
              </motion.div>
              
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="text-5xl md:text-6xl lg:text-[4.5rem] font-heading font-bold tracking-tight leading-[1.05] mb-6 text-slate-900 dark:text-slate-50">
                Scaling Brands with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">Data, Strategy & AI.</span>
              </motion.h1>
              
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="text-lg md:text-xl font-sans text-slate-600 dark:text-slate-300 max-w-xl mb-10 leading-[1.7]">
                I am <strong className="text-slate-900 dark:text-slate-50 font-semibold">Muhamad Fikri</strong>. A multidisciplinary professional blending structural linguistics, digital marketing, and artificial intelligence to build systems that engage and convert.
              </motion.p>
              
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="flex flex-wrap items-center gap-4">
                <a href="#projects" className="px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-sans font-medium hover:scale-105 active:scale-95 transition-all shadow-lg shadow-blue-500/20 dark:shadow-blue-900/20 flex items-center gap-2 group">
                  Explore Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="/CV_Muhamad_Fikri.pdf" download className="px-8 py-4 rounded-full glass-panel text-slate-900 dark:text-slate-50 font-sans font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                  <Download size={18} /> Download CV
                </a>
              </motion.div>
            </div>
            <div className="relative w-full lg:w-1/2 flex items-center justify-center">
              <PortraitFrame />
              <AnimatePresence>
                <FloatingCard icon={BrainCircuit} title="AI Enthusiast" className="top-[5%] left-[5%] lg:top-[10%] lg:left-[-5%]" delay={0} />
                <FloatingCard icon={LineChart} title="Digital Marketer" className="top-[15%] right-[2%] lg:top-[20%] lg:right-[-10%]" delay={1} />
                <FloatingCard icon={Briefcase} title="Project Manager" className="bottom-[20%] left-[-2%] lg:bottom-[25%] lg:left-[-12%]" delay={2} />
                <FloatingCard icon={GraduationCap} title="Educator" className="bottom-[10%] right-[5%] lg:bottom-[15%] lg:right-[-8%]" delay={3} />
              </AnimatePresence>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          >
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <span className="block w-4 h-4 border-b-2 border-r-2 rotate-45 border-slate-400/40 dark:border-slate-600/40" />
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 md:py-32 bg-white dark:bg-slate-900/20 border-y border-slate-200/50 dark:border-slate-800/50 relative">
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden="true" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              <div className="lg:col-span-5">
                <div className="sticky top-32">
                  <SectionHeading badge="The Background" title="Driven by curiosity. Structured by logic." />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-8 text-lg font-sans text-slate-600 dark:text-slate-300 leading-[1.8]">
                <StaggeredText className="text-2xl font-heading font-medium text-slate-900 dark:text-slate-50 leading-[1.4]" text="My linguistic background isn't just about language; it's the structural framework I use to interact precisely with artificial intelligence." />
                <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="space-y-8">
                  <p>As a Magna Cum Laude graduate (GPA 3.83/4.00) in Linguistics from Universitas Padjadjaran, my journey began with decoding human language structure. That foundation rapidly evolved into decoding algorithms, data metrics, and generative AI.</p>
                  <p>Backed by 72+ specific certifications from <strong className="text-slate-900 dark:text-white font-semibold">Google, BNSP, AWS, and Microsoft</strong>, I thrive at the intersection of AI, Digital Marketing, and Project Management.</p>
                  <p className="pl-6 border-l-2 border-blue-500 dark:border-blue-400 italic text-slate-700 dark:text-slate-200">Whether I am skyrocketing a client's engagement rate by 43.28% through data-driven content, authoring precise technical documentation, or mentoring a team on Gen-AI workflows, my goal remains the same: driving massive-scale brand growth through structured execution.</p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE EXPERTISE */}
        <section id="expertise" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <SectionHeading badge="Capabilities" title="Multidisciplinary Expertise" subtitle="Delivering holistic solutions by connecting AI strategy, marketing analytics, and human-centric design." />
          <motion.div layout variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 gap-6">
            {EXPERTISE_PILLARS.map((pillar, idx) => (
              <motion.article key={pillar.id} variants={fadeUp} className="group relative p-8 md:p-10 rounded-[24px] glass-panel border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-500 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
                  <div className="lg:col-span-5 flex flex-col gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-sm">{ICONS[pillar.icon]}</div>
                    <h3 className="text-2xl font-heading font-bold text-slate-900 dark:text-slate-50">{pillar.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 font-sans leading-[1.7]">{pillar.description}</p>
                  </div>
                  <div className="lg:col-span-7 flex flex-wrap content-start gap-3 lg:mt-2">
                    {pillar.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm"><CheckCircle2 className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /><span className="font-sans text-sm font-medium text-slate-700 dark:text-slate-300">{skill}</span></div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* SKILLS PROGRESS */}
        <section className="py-24 md:py-32 bg-slate-50 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
             <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-slate-50 mb-4">Technical Arsenal</motion.h2>
                <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-lg font-sans text-slate-600 dark:text-slate-400">A highly adaptive toolkit blending technical execution with empathetic communication.</motion.p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                {SKILLS.map((group, idx) => (
                  <motion.div key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} transition={{ delay: idx * 0.1 }}>
                    <h4 className="text-sm font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-4 mb-6">{group.category}</h4>
                    <div className="flex flex-col gap-6">
                      {group.items.map((item, i) => (
                        <div key={i} className="group/skill">
                          <div className="flex justify-between text-sm font-sans font-medium mb-2"><span className="text-slate-700 dark:text-slate-300 group-hover/skill:text-blue-600 dark:group-hover/skill:text-blue-400 transition-colors">{item.name}</span><span className="text-slate-400 font-mono text-xs">{item.p}%</span></div>
                          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.p}%` }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.2 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }} className="h-full bg-blue-600 dark:bg-blue-500 rounded-full relative"><div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ transform: 'skewX(-20deg)' }} /></motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <SectionHeading badge="Case Studies" title="Featured Work" subtitle="Applied problem-solving across AI, Growth Marketing, and Educational Management." />
          <div className="grid grid-cols-1 gap-16 md:gap-24">
            {PROJECTS.map((project, idx) => (
              <motion.article key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.4, ease: "easeOut" }} className={`lg:col-span-6 aspect-[4/3] rounded-[24px] bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden relative flex items-center justify-center ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="absolute inset-0 bg-grid-pattern opacity-50" />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 group-hover:scale-105 transition-transform duration-700 ease-out" />
                  <div className="relative z-10 w-3/4 h-3/4 bg-white dark:bg-[#020617] rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl flex flex-col overflow-hidden group-hover:shadow-2xl transition-shadow">
                    <div className="h-8 border-b border-slate-100 dark:border-slate-800 flex items-center px-4 gap-2 bg-slate-50 dark:bg-slate-900/50">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" /><div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" /><div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4">
                      <div className="w-1/3 h-4 rounded bg-slate-200 dark:bg-slate-800" /><div className="w-full h-2 rounded bg-slate-100 dark:bg-slate-800/50" /><div className="w-5/6 h-2 rounded bg-slate-100 dark:bg-slate-800/50" /><div className="w-4/6 h-2 rounded bg-slate-100 dark:bg-slate-800/50" />
                    </div>
                  </div>
                </motion.div>
                <div className={`lg:col-span-6 flex flex-col ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 mb-6"><span className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30">{project.category}</span></div>
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-slate-50 mb-6">{project.title}</h3>
                  <p className="text-sm font-mono font-medium text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2"><span className="w-4 h-px bg-slate-400 dark:bg-slate-600" /> Role: {project.role}</p>
                  <div className="space-y-4 mb-8 font-sans text-slate-600 dark:text-slate-300 leading-[1.7]">
                    <p><strong className="text-slate-900 dark:text-slate-100 font-semibold">Challenge:</strong> {project.challenge}</p>
                    <p><strong className="text-slate-900 dark:text-slate-100 font-semibold">Solution:</strong> {project.solution}</p>
                    <p><strong className="text-slate-900 dark:text-slate-100 font-semibold">Impact:</strong> {project.results}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => <span key={i} className="text-xs font-mono px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">{t}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* FEATURED CERTIFICATIONS */}
        <section id="credentials" className="py-24 md:py-32 bg-slate-50 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <SectionHeading badge="Credentials" title="Featured Certifications" subtitle="Selected licenses from Google, AWS, Microsoft, and BNSP." />
              <div className="flex flex-wrap gap-2 pb-6 md:pb-0" role="tablist">
                {CERT_CATEGORIES.map(category => (
                  <button key={category} role="tab" aria-selected={activeCertCategory === category} onClick={() => setActiveCertCategory(category)} className={`relative px-5 py-2 text-sm font-sans font-medium rounded-full transition-colors ${activeCertCategory === category ? 'text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}>
                    {activeCertCategory === category && <motion.div layoutId="activeFilter" className="absolute inset-0 bg-slate-900 dark:bg-blue-600 rounded-full -z-10" transition={springTransition} />}
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
              <AnimatePresence mode='popLayout'>
                {filteredCerts.map((cert) => (
                  <motion.div key={cert.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="flex flex-col rounded-[20px] bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden group hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-600 transition-all hover:-translate-y-1">
                    <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-[#020617] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
                      {ICONS[cert.icon] || <Award className="w-10 h-10 text-slate-300 dark:text-slate-700 group-hover:scale-110 transition-transform duration-500" />}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">{cert.category}</span>
                        <span className="text-xs font-sans font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{cert.date}</span>
                      </div>
                      <h4 className="font-heading font-bold text-slate-900 dark:text-slate-50 text-xl mb-2 leading-snug">{cert.title}</h4>
                      <p className="text-sm font-sans text-blue-600 dark:text-blue-400 font-medium mb-4">{cert.issuer}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* COMPREHENSIVE ARCHIVE ACCORDION */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-4xl mx-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#020617] overflow-hidden shadow-sm">
               <div className="p-6 md:p-8 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                  <h3 className="text-2xl font-heading font-bold text-slate-900 dark:text-slate-50 mb-2">Comprehensive Experience Archive</h3>
                  <p className="text-sm font-sans text-slate-600 dark:text-slate-400">View the complete list of 72+ certifications, trainings, and organizational roles.</p>
               </div>
               <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {COMPREHENSIVE_ARCHIVE.map((category, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#020617]">
                       <button 
                         onClick={() => setExpandedCategory(expandedCategory === idx ? null : idx)}
                         className="w-full flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors focus-visible:outline-none focus-visible:bg-slate-50 dark:focus-visible:bg-slate-900"
                       >
                          <span className="font-heading font-semibold text-slate-900 dark:text-slate-100 text-left">{category.category}</span>
                          <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedCategory === idx ? 'rotate-180' : ''}`} />
                       </button>
                       <AnimatePresence>
                          {expandedCategory === idx && (
                             <motion.div 
                               initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                               className="overflow-hidden"
                             >
                               <div className="p-6 pt-0 bg-slate-50/50 dark:bg-slate-900/10">
                                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                                     {category.items.map((item, i) => (
                                        <li key={i} className="flex flex-col py-2 border-b border-slate-100 dark:border-slate-800/50 last:border-0">
                                           <span className="text-sm font-sans font-medium text-slate-900 dark:text-slate-200 mb-1">{item.title}</span>
                                           <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-500">
                                              <span>{item.issuer}</span>
                                              <span>{item.date}</span>
                                           </div>
                                        </li>
                                     ))}
                                  </ul>
                               </div>
                             </motion.div>
                          )}
                       </AnimatePresence>
                    </div>
                  ))}
               </div>
            </motion.div>

          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section id="timeline" className="py-24 md:py-32 bg-white dark:bg-[#020617] overflow-hidden relative">
          <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
            <SectionHeading badge="History" title="Journey & Milestones" subtitle="The continuous evolution of my career, education, and expertise." />
            <div className="relative ml-4 md:ml-6 mt-16">
              <div className="absolute top-0 bottom-0 left-[-1px] w-0.5 bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
              {TIMELINE.map((item, idx) => {
                const Icon = ICONS[item.icon] || Award;
                return <motion.div key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-16 pl-8 md:pl-12 relative group last:mb-0">
                  <div className="absolute left-[-20px] top-0 w-10 h-10 rounded-full bg-white dark:bg-[#020617] border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:border-blue-500 group-hover:text-blue-500 transition-all duration-300 z-10"><Icon className="w-4 h-4" /></div>
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
                    <span className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 shrink-0">{item.year}</span>
                    <h3 className="text-2xl font-heading font-bold text-slate-900 dark:text-slate-50">{item.title}</h3>
                  </div>
                  <h4 className="text-base font-sans font-medium text-slate-500 dark:text-slate-400 mb-4">{item.subtitle}</h4>
                  <p className="text-slate-600 dark:text-slate-300 font-sans leading-[1.7] max-w-2xl">{item.desc}</p>
                </motion.div>
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 z-0">
             <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
             <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
          </div>

          <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white tracking-tight">Let's Build Something Meaningful.</h2>
              <p className="text-lg font-sans text-slate-300 leading-[1.7]">Whether you need strategic digital marketing, an AI integration strategy, or structured project governance—I'm ready to help.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Mail, title: "Email Me", detail: "muhamadfikri2704@gmail.com", href: "mailto:muhamadfikri2704@gmail.com" },
                { icon: Linkedin, title: "Professional Network", detail: "Connect on LinkedIn", href: "https://www.linkedin.com/in/muhamadfikri27" },
                { icon: Phone, title: "Call Me", detail: "+62 895-3721-07706", href: "tel:+62895372107706" },
              ].map((item, i) => (
                <motion.a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.2 }} className="group flex items-center gap-6 p-8 rounded-[24px] bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors">
                  <div className="w-14 h-14 rounded-full bg-white/10 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500 transition-all duration-300"><item.icon size={24} /></div>
                  <div><h4 className="text-sm font-sans font-medium text-slate-400 mb-1">{item.title}</h4><p className="text-white font-sans font-medium">{item.detail}</p></div>
                </motion.a>
              ))}
              <div className="flex items-center gap-6 p-8 rounded-[24px] bg-white/5 backdrop-blur-md border border-white/10">
                <div className="w-14 h-14 rounded-full bg-white/10 text-white flex items-center justify-center"><MapPin size={24}/></div>
                <div><h4 className="text-sm font-sans font-medium text-slate-400 mb-1">Current Location</h4><p className="text-white font-sans font-medium">Bandung, West Java, Indonesia</p></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-12 bg-white dark:bg-[#020617] border-t border-slate-200 dark:border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <span className="text-2xl font-heading font-bold text-slate-900 dark:text-slate-50 tracking-tighter">MF<span className="text-blue-600 dark:text-blue-500">.</span></span>
            <span className="hidden md:block w-px h-6 bg-slate-300 dark:bg-slate-800" aria-hidden="true" />
            <span className="font-mono text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest text-center md:text-left">Strategy, Tech & Communication</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-sans font-medium text-slate-500 dark:text-slate-400">
            <p className="hidden sm:block">© {new Date().getFullYear()} Muhamad Fikri.</p>
            <AnimatePresence>
              {showBackToTop && (
                <motion.button 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  onClick={scrollToTop} 
                  className="p-3 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-50" 
                  aria-label="Scroll to top"
                >
                  <ChevronUp size={16} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </footer>

      {/* AI Assistant Widget */}
      <AIChatAssistant />
    </div>
  );
}