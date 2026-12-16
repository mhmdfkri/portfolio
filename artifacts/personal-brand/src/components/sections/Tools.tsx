import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Terminal, FileText, Globe, BarChart3, Sparkles, Video, 
  ClipboardList, Megaphone, Share2, Search, Zap, FolderKanban, 
  Users, Palette, Film 
} from 'lucide-react';
import { Language } from '@/data/translations';

interface ToolsProps {
  language: Language;
}

interface Tool {
  name: string;
  logo: string;
}

interface ToolCategory {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  tools: Tool[];
}

// 16 categories ÷ 4 cols = exactly 4 rows, zero empty space
const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'ai-llm',
    icon: Bot,
    label: 'AI: LLM & Assistant',
    tools: [
      { name: 'ChatGPT',    logo: '/logos/tools/chatgpt.svg' },
      { name: 'Gemini',     logo: '/logos/tools/gemini.svg' },
      { name: 'Claude',     logo: 'https://logo.clearbit.com/anthropic.com' },
      { name: 'Copilot',    logo: 'https://logo.clearbit.com/github.com' },
      { name: 'DeepSeek',   logo: 'https://logo.clearbit.com/deepseek.com' },
      { name: 'Qwen',       logo: 'https://logo.clearbit.com/qwen.ai' },
      { name: 'Grok',       logo: 'https://logo.clearbit.com/x.ai' },
      { name: 'Meta AI',    logo: 'https://logo.clearbit.com/meta.com' },
      { name: 'Perplexity', logo: '/logos/tools/perplexity.svg' },
      { name: 'NotebookLM', logo: 'https://logo.clearbit.com/google.com' },
      { name: 'Omni',       logo: 'https://logo.clearbit.com/google.com' },
    ],
  },
  {
    id: 'ai-dev',
    icon: Terminal,
    label: 'AI Dev & Builder',
    tools: [
      { name: 'Google AI Studio', logo: 'https://logo.clearbit.com/google.com' },
      { name: 'Gemini Opal',      logo: 'https://logo.clearbit.com/google.com' },
      { name: 'Google Flow',      logo: 'https://logo.clearbit.com/google.com' },
      { name: 'Antigravity',      logo: 'https://logo.clearbit.com/deepmind.com' },
      { name: 'Antigravity IDE',  logo: 'https://logo.clearbit.com/deepmind.com' },
      { name: 'Cursor AI',        logo: 'https://logo.clearbit.com/cursor.sh' },
      { name: 'Kiro',             logo: 'https://logo.clearbit.com/google.com' },
    ],
  },
  {
    id: 'office',
    icon: FileText,
    label: 'Office & Productivity',
    tools: [
      { name: 'MS Word',       logo: '/logos/tools/ms-word.svg' },
      { name: 'MS Excel',      logo: '/logos/tools/ms-excel.svg' },
      { name: 'MS PowerPoint', logo: '/logos/tools/ms-powerpoint.svg' },
      { name: 'Google Docs',   logo: '/logos/tools/google-docs.svg' },
      { name: 'Google Sheets', logo: '/logos/tools/google-sheets.svg' },
      { name: 'Google Slides', logo: '/logos/tools/google-slides.svg' },
    ],
  },
  {
    id: 'web-dev',
    icon: Globe,
    label: 'Web Dev & Landing Page',
    tools: [
      { name: 'VS Code',    logo: '/logos/tools/vscode.svg' },
      { name: 'Replit',     logo: '/logos/tools/replit.svg' },
      { name: 'Framer',     logo: '/logos/tools/framer.svg' },
      { name: 'WordPress',  logo: '/logos/tools/wordpress.svg' },
      { name: 'Vercel',     logo: '/logos/tools/vercel.svg' },
      { name: 'GitHub',     logo: '/logos/tools/github.svg' },
      { name: 'Linktree',   logo: '/logos/tools/linktree.svg' },
      { name: 'Linkin.bio', logo: 'https://logo.clearbit.com/later.com' },
      { name: 's.id',       logo: 'https://logo.clearbit.com/s.id' },
    ],
  },
  {
    id: 'analytics',
    icon: BarChart3,
    label: 'Analytics & Visualization',
    tools: [
      { name: 'MS Excel',      logo: '/logos/tools/ms-excel.svg' },
      { name: 'Looker Studio', logo: '/logos/tools/looker-studio.svg' },
      { name: 'Google Colab',  logo: '/logos/tools/google-colab.svg' },
      { name: 'Grafana',       logo: '/logos/tools/grafana.svg' },
      { name: 'Prometheus',    logo: '/logos/tools/prometheus.svg' },
    ],
  },
  {
    id: 'ai-image',
    icon: Sparkles,
    label: 'AI Image Generation',
    tools: [
      { name: 'Adobe Firefly', logo: '/logos/tools/adobe-firefly.svg' },
      { name: 'Midjourney',    logo: 'https://logo.clearbit.com/midjourney.com' },
      { name: 'Leonardo AI',   logo: '/logos/tools/leonardo-ai.svg' },
      { name: 'Higgsfield',    logo: 'https://logo.clearbit.com/higgsfield.ai' },
    ],
  },
  {
    id: 'ai-video',
    icon: Video,
    label: 'AI Video Generation',
    tools: [
      { name: 'Runway',   logo: 'https://logo.clearbit.com/runwayml.com' },
      { name: 'Kling AI', logo: 'https://logo.clearbit.com/klingai.com' },
      { name: 'Veo',      logo: '/logos/tools/veo.svg' },
      { name: 'Sora',     logo: 'https://logo.clearbit.com/openai.com' },
    ],
  },
  {
    id: 'forms',
    icon: ClipboardList,
    label: 'Form & Survey',
    tools: [
      { name: 'Google Forms', logo: '/logos/tools/google-forms.svg' },
      { name: 'Jotform',      logo: 'https://logo.clearbit.com/jotform.com' },
      { name: 'Tally',        logo: 'https://logo.clearbit.com/tally.so' },
      { name: 'Typeform',     logo: 'https://logo.clearbit.com/typeform.com' },
    ],
  },
  {
    id: 'digital-marketing',
    icon: Megaphone,
    label: 'Digital Marketing',
    tools: [
      { name: 'Meta Ads',   logo: 'https://logo.clearbit.com/meta.com' },
      { name: 'Google Ads', logo: '/logos/tools/google-ads.svg' },
    ],
  },
  {
    id: 'social-media',
    icon: Share2,
    label: 'Social Media Mgmt',
    tools: [
      { name: 'Meta Business Suite', logo: 'https://logo.clearbit.com/meta.com' },
      { name: 'Buffer',              logo: '/logos/tools/buffer.svg' },
    ],
  },
  {
    id: 'seo',
    icon: Search,
    label: 'SEO & Keyword Research',
    tools: [
      { name: 'Google Trends', logo: 'https://logo.clearbit.com/google.com' },
      { name: 'SEMrush',       logo: '/logos/tools/semrush.svg' },
    ],
  },
  {
    id: 'automation',
    icon: Zap,
    label: 'Automation',
    tools: [
      { name: 'Zapier', logo: '/logos/tools/zapier.svg' },
      { name: 'n8n',    logo: 'https://logo.clearbit.com/n8n.io' },
    ],
  },
  {
    id: 'project-mgmt',
    icon: FolderKanban,
    label: 'Project Management',
    tools: [
      { name: 'Notion',  logo: '/logos/tools/notion.svg' },
      { name: 'Trello',  logo: '/logos/tools/trello.svg' },
      { name: 'ClickUp', logo: '/logos/tools/clickup.svg' },
    ],
  },
  {
    id: 'communication',
    icon: Users,
    label: 'Communication',
    tools: [
      { name: 'Google Meet', logo: '/logos/tools/google-meet.svg' },
      { name: 'MS Teams',    logo: '/logos/tools/ms-teams.svg' },
      { name: 'Zoom',        logo: '/logos/tools/zoom.svg' },
    ],
  },
  {
    id: 'design',
    icon: Palette,
    label: 'Design & Content',
    tools: [
      { name: 'Canva', logo: 'https://logo.clearbit.com/canva.com' },
    ],
  },
  {
    id: 'video-edit',
    icon: Film,
    label: 'Video Editing',
    tools: [
      { name: 'CapCut', logo: 'https://logo.clearbit.com/capcut.com' },
    ],
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};
const stagger = { visible: { transition: { staggerChildren: 0.045 } } };
const chipIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } },
};

// ─── Tool Chip ────────────────────────────────────────────────────────────────
function ToolChip({ tool }: { tool: Tool }) {
  const [imgError, setImgError] = useState(false);
  return (
    <motion.div
      variants={chipIn}
      className="tools-chip group/chip flex items-center gap-2 px-2.5 py-1.5 rounded-lg
        cursor-default transition-all duration-200"
      title={tool.name}
    >
      <div className="w-4 h-4 flex-shrink-0 flex items-center justify-center">
        {imgError ? (
          <span className="w-4 h-4 rounded-sm bg-muted flex items-center justify-center
            text-[9px] font-bold text-muted-foreground leading-none">
            {tool.name.charAt(0)}
          </span>
        ) : (
          <img
            src={tool.logo}
            alt={tool.name}
            loading="lazy"
            className="w-4 h-4 object-contain
              group-hover/chip:scale-110 transition-transform duration-200"
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <span className="tools-chip-label text-[11px] font-sans font-medium
        text-muted-foreground group-hover/chip:text-primary
        transition-colors whitespace-nowrap leading-none">
        {tool.name}
      </span>
    </motion.div>
  );
}

// ─── Category Glass Card ──────────────────────────────────────────────────────
function CategoryCard({ cat, delay }: { cat: ToolCategory; delay: number }) {
  const CategoryIcon = cat.icon;
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay }}
      className="tools-card group relative flex flex-col gap-4 p-5 rounded-2xl overflow-hidden"
    >
      {/* Top-edge shine (shared across all themes) */}
      <div className="tools-card-shine absolute inset-x-0 top-0 h-[1.5px] pointer-events-none rounded-t-2xl" />

      {/* Hover glow overlay */}
      <div className="absolute inset-0 bg-primary/[0.04] opacity-0 group-hover:opacity-100
        transition-opacity duration-500 pointer-events-none rounded-2xl" />

      {/* Category header */}
      <div className="relative z-10 flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center text-primary shrink-0">
          <CategoryIcon className="w-3.5 h-3.5" />
        </div>
        <h4 className="text-xs font-sans font-bold uppercase tracking-wider
          text-muted-foreground group-hover:text-foreground
          transition-colors duration-300 leading-tight">
          {cat.label}
        </h4>
      </div>

      {/* Divider: uses primary color (auto-adapts per theme) */}
      <div className="relative z-10 h-px bg-primary/25" />

      {/* Tool chips */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 flex flex-wrap gap-1.5"
      >
        {cat.tools.map((tool) => (
          <ToolChip key={tool.name} tool={tool} />
        ))}
      </motion.div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function Tools({ language: _language }: ToolsProps) {
  const totalTools = Array.from(
    new Map(
      TOOL_CATEGORIES.flatMap((c) => c.tools).map((t) => [t.name, t])
    ).values()
  ).length;

  return (
    <>
      {/*
       * All theme-specific styling is done here via CSS custom properties.
       * hsl(var(--primary)) automatically becomes:
       *   Light  → blue   (212 92% 56%)
       *   Dark   → lighter blue (211 100% 68%)
       *   Sunset → orange (24 95% 62%)
       *
       * hsl(var(--accent)) automatically becomes:
       *   Light  → cyan   (190 88% 50%)
       *   Dark   → cyan   (190 90% 64%)
       *   Sunset → amber  (38 92% 58%)
       */}
      <style>{`
        /* ── Section background ── */
        .tools-section {
          background:
            radial-gradient(ellipse 60% 50% at 10% 0%,   hsl(var(--primary) / 0.08) 0%, transparent 60%),
            radial-gradient(ellipse 50% 45% at 90% 100%, hsl(var(--accent)  / 0.07) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 60% 50%,  hsl(var(--primary) / 0.04) 0%, transparent 55%),
            hsl(var(--muted) / 0.45);
        }

        /* ── 3-D Glass card: LIGHT theme ── */
        .tools-card {
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.82),
            rgba(255, 255, 255, 0.62)
          );
          backdrop-filter: blur(20px) saturate(160%);
          -webkit-backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid rgba(148, 163, 184, 0.30);
          box-shadow:
            /* 1. top-edge specular highlight */
            inset 0 1.5px 0 0 rgba(255, 255, 255, 0.90),
            /* 2. bottom-edge inner shadow */
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.07),
            /* 3. right-edge inner bevel */
            inset -1px 0 0 0 rgba(255, 255, 255, 0.20),
            /* 4. contact shadow */
            0 2px 4px -1px rgba(0, 0, 0, 0.10),
            /* 5. primary-tinted diffuse glow */
            0 6px 22px -4px hsl(var(--primary) / 0.18),
            /* 6. ambient lift */
            0 18px 44px -14px rgba(0, 0, 0, 0.14);
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1),
                      box-shadow 0.25s ease,
                      border-color 0.2s ease;
        }
        .tools-card:hover {
          transform: translateY(-4px);
          border-color: hsl(var(--primary) / 0.35);
          box-shadow:
            inset 0 1.5px 0 0 rgba(255, 255, 255, 0.90),
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.07),
            inset -1px 0 0 0 rgba(255, 255, 255, 0.20),
            0 4px 8px -2px rgba(0, 0, 0, 0.12),
            0 12px 32px -6px hsl(var(--primary) / 0.28),
            0 28px 60px -20px rgba(0, 0, 0, 0.18);
        }

        /* ── Top-edge shine ── */
        .tools-card-shine {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.85) 40%,
            rgba(255, 255, 255, 0.85) 60%,
            transparent 100%
          );
        }

        /* ── Tool chip: LIGHT ── */
        .tools-chip {
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid hsl(var(--border));
          box-shadow: 0 1px 3px rgba(0,0,0,0.07),
                      inset 0 1px 0 rgba(255,255,255,0.9);
        }
        .tools-chip:hover {
          background: hsl(var(--primary) / 0.07);
          border-color: hsl(var(--primary) / 0.40);
          box-shadow: 0 1px 4px rgba(0,0,0,0.08),
                      0 0 0 1.5px hsl(var(--primary) / 0.15),
                      inset 0 1px 0 rgba(255,255,255,0.90);
        }

        /* ═══════════════════════════════════════════════
           DARK theme overrides
        ═══════════════════════════════════════════════ */
        .dark .tools-card {
          background: linear-gradient(
            145deg,
            rgba(15, 23, 42, 0.84),
            rgba(15, 23, 42, 0.68)
          );
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.10),
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.40),
            inset -1px 0 0 0 rgba(255, 255, 255, 0.04),
            0 2px 6px -1px rgba(0, 0, 0, 0.55),
            0 8px 28px -6px hsl(var(--primary) / 0.32),
            0 22px 52px -18px rgba(0, 0, 0, 0.65);
        }
        .dark .tools-card:hover {
          transform: translateY(-4px);
          border-color: hsl(var(--primary) / 0.25);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.13),
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.40),
            inset -1px 0 0 0 rgba(255, 255, 255, 0.05),
            0 4px 10px -2px rgba(0, 0, 0, 0.60),
            0 14px 38px -8px hsl(var(--primary) / 0.46),
            0 32px 68px -24px rgba(0, 0, 0, 0.75);
        }
        .dark .tools-card-shine {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.12) 40%,
            rgba(255, 255, 255, 0.12) 60%,
            transparent 100%
          );
        }
        .dark .tools-chip {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          box-shadow: 0 1px 3px rgba(0,0,0,0.30),
                      inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .dark .tools-chip:hover {
          background: hsl(var(--primary) / 0.12);
          border-color: hsl(var(--primary) / 0.35);
          box-shadow: 0 1px 4px rgba(0,0,0,0.35),
                      0 0 0 1.5px hsl(var(--primary) / 0.20),
                      inset 0 1px 0 rgba(255,255,255,0.08);
        }

        /* ═══════════════════════════════════════════════
           SUNSET theme overrides
        ═══════════════════════════════════════════════ */
        .sunset .tools-card {
          background: linear-gradient(
            145deg,
            rgba(40, 28, 20, 0.88),
            rgba(30, 20, 14, 0.78)
          );
          border: 1px solid rgba(249, 115, 22, 0.18);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 200, 120, 0.14),
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.45),
            inset -1px 0 0 0 rgba(255, 180, 80, 0.06),
            0 2px 6px -1px rgba(0, 0, 0, 0.55),
            0 8px 28px -6px hsl(var(--primary) / 0.38),
            0 22px 52px -18px rgba(0, 0, 0, 0.68);
        }
        .sunset .tools-card:hover {
          transform: translateY(-4px);
          border-color: hsl(var(--primary) / 0.38);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 200, 120, 0.18),
            inset 0 -1px 0 0 rgba(0, 0, 0, 0.45),
            inset -1px 0 0 0 rgba(255, 180, 80, 0.08),
            0 4px 10px -2px rgba(0, 0, 0, 0.58),
            0 14px 38px -8px hsl(var(--primary) / 0.55),
            0 32px 68px -24px rgba(0, 0, 0, 0.75);
        }
        .sunset .tools-card-shine {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 180, 80, 0.18) 40%,
            rgba(255, 180, 80, 0.18) 60%,
            transparent 100%
          );
        }
        .sunset .tools-chip {
          background: rgba(255, 140, 50, 0.06);
          border: 1px solid rgba(249, 115, 22, 0.20);
          box-shadow: 0 1px 3px rgba(0,0,0,0.35),
                      inset 0 1px 0 rgba(255,180,80,0.10);
        }
        .sunset .tools-chip:hover {
          background: hsl(var(--primary) / 0.14);
          border-color: hsl(var(--primary) / 0.42);
          box-shadow: 0 1px 4px rgba(0,0,0,0.38),
                      0 0 0 1.5px hsl(var(--primary) / 0.25),
                      inset 0 1px 0 rgba(255,180,80,0.12);
        }
        .sunset .tools-chip-label {
          color: hsl(var(--muted-foreground));
        }
        .sunset .tools-chip:hover .tools-chip-label {
          color: hsl(var(--primary));
        }
      `}</style>

      <section
        id="tools"
        className="tools-section py-24 md:py-32 relative overflow-hidden border-y border-border"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

          {/* ── Section heading ── */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-block px-3 py-1 mb-5 text-xs font-sans font-semibold
                tracking-wider uppercase rounded-full
                bg-primary/10 text-primary border border-primary/25"
            >
              Tech Stack
            </motion.span>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold
                tracking-tight mb-4 text-foreground"
            >
              Tools I Master
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-base md:text-lg font-sans text-muted-foreground leading-relaxed"
            >
              {totalTools}+ tools spanning AI, marketing, analytics, development &amp; productivity.
            </motion.p>
          </div>

          {/* ── 4-col grid: 16 cats / 4 = 4 rows, zero empty space ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOOL_CATEGORIES.map((cat, idx) => (
              <CategoryCard key={cat.id} cat={cat} delay={idx * 0.04} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
