export type Language = 'en' | 'id' | 'ja';

export interface StarExperienceItem {
  period: string;
  role: string;
  organization: string;
  logo?: string;
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  details: string;
  logo: string;
  badge?: string;
}

export interface ProjectTranslationItem {
  title: string;
  role: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  // legacy aliases
  challenge?: string;
  solution?: string;
  results?: string;
}

export interface TranslationSet {
  nav: {
    about: string;
    expertise: string;
    work: string;
    credentials: string;
    talk: string;
  };
  hero: {
    available: string;
    downloadCV: string;
    exploreWork: string;
    tailorLabel: string;
  };
  about: {
    badge: string;
    title: string;
    defaultStagger: string;
    customStaggerPrefix: string;
    customStaggerSuffix: string;
    para1: string;
    para2: string;
    bios: Record<string, string>;
    educationTitle: string;
    educationSubtitle: string;
    education: {
      unpad: EducationItem;
      ugm: EducationItem;
    };
  };
  expertise: {
    badge: string;
    title: string;
    subtitle: string;
    focusBadge: string;
    pillars: Record<string, { title: string; description: string; skills: string[] }>;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    spotlightBadge: string;
    roleLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    impactLabel: string;
    starLabels: {
      situation: string;
      task: string;
      action: string;
      result: string;
    };
    items: Record<string, ProjectTranslationItem>;
  };
  certifications: {
    badge: string;
    title: string;
    subtitle: string;
    archiveTitle: string;
    archiveSubtitle: string;
    previewOverlay: string;
    categories: Record<string, string>;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    labels: Record<string, string>;
  };
  footer: {
    bio: string;
    copyright: string;
    tagline: string;
    navLinks: {
      about: string;
      credentials: string;
      expertise: string;
      work: string;
      contact: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    nav: {
      about: 'About Me',
      credentials: 'Licenses & Certifications',
      expertise: 'Skills',
      work: 'My Projects',
      talk: "Let's Chat"
    },
    hero: {
      available: 'Open for collaborations and new opportunities',
      downloadCV: 'Get My CV',
      exploreWork: 'See My Projects',
      tailorLabel: 'View my portfolio as a:'
    },
    about: {
      badge: 'About Me',
      title: 'Curious by nature, organized by habit.',
      defaultStagger: "I spent years studying the structure of human language. Today, I use those same principles of logic to communicate clearly with AI systems.",
      customStaggerPrefix: 'My studies in linguistics give me a unique angle as a ',
      customStaggerSuffix: ', helping me turn complex ideas into structured results.',
      para1: "I graduated Magna Cum Laude with a 3.83/4.00 GPA in Linguistics from Universitas Padjadjaran. While my classmates focused on translation, I fell in love with grammar structures and logic, which turned out to be the perfect foundation for coding, data analysis, and generative AI.",
      para2: "To back up my practical skills, I have completed more than 72 professional certifications from organizations like Google, BNSP, AWS, and Microsoft. This training helps me bridge the gap between creative marketing campaigns, technical data workflows, and structured project coordination.",
      bios: {
        'digital-marketing': "I love helping brands find their unique voice and grow online. By listening to what audiences really care about and creating content that connects, I have helped client pages boost engagement by 43% and build real, active communities.",
        'ai-prompt-engineer': "Understanding how language works at a structural level allows me to talk to AI models in a way that gets clear, dependable results. I enjoy building automated workflows that save teams hours of tedious work every week.",
        'content-writer': "I write clear, friendly copy that speaks directly to real people. Whether it is a blog article, a script, or a quick social post, my focus is always on telling an honest story that builds trust.",
        'project-manager': "I believe good project management is about keeping people aligned and stress-free. From local community projects to national campaigns, I keep timelines on track and make sure everyone feels supported.",
        'data-analyst': "I turn messy numbers into clear, simple visuals that make decision-making easy. I help teams see what is working, what is not, and where to focus next without getting lost in spreadsheets.",
        'educator': "Teaching is all about breaking down big ideas so anyone can grasp them. I love helping students build confidence and introducing simple AI tools that help teachers save prep time.",
        'executive-assistant': "I keep operations running smoothly behind the scenes. Whether drafting organizational guidelines or keeping schedules organized, I make sure the small details are taken care of so leaders can lead.",
        'creative-designer': "I design clean, intentional visuals that communicate ideas at a glance. By pairing clean layouts with clear messaging, I help brands look sharp, welcoming, and professional.",
        'public-relations': "I help organizations build genuine relationships with the public. Through clear press updates and warm partner communications, I make sure the story being told is authentic and trusted.",
        'event-manager': "I bring people and logistics together so events run smoothly from start to finish. I enjoy managing field crews, solving unexpected problems on the fly, and creating great experiences for attendees.",
        'technical-writer': "I turn technical guides and complex procedures into straightforward, step-by-step instructions that anyone on the team can read and use right away.",
        'business-development': "I love helping new projects take off. From testing marketing ideas to setting up early operational steps, I focus on building a solid foundation for long-term growth.",
        'ai-engineer': "My linguistics background gives me a unique way of looking at data patterns. I design and build machine learning systems, from raw data cleanup to practical REST API deployment.",
        'mlops-engineer': "I help bridge the gap between machine learning models and reliable daily operations, making sure AI tools stay accurate, fast, and easy to maintain over time.",
        'data-engineer': "I build clean, automated data pipelines that gather information from different sources into one place, saving hours of manual data copying every single day.",
        'nlp-engineer': "Linguistics taught me how language functions beneath the surface. I use that structural perspective to build natural language processing tools that truly understand human text.",
        'default': "I love building things that make work simpler and life easier. Whether I am helping a small business stand out, running a community event, or setting up smart AI workflows, my goal is always to deliver clear, meaningful value."
      },
      educationTitle: 'Academic Foundation',
      educationSubtitle: 'Higher education credentials and academic honors.',
      education: {
        unpad: {
          institution: 'Universitas Padjadjaran',
          degree: 'Bachelor of Linguistics',
          details: "Finished my Bachelor's degree in Linguistics in 3.8 years with a 3.83/4.00 GPA. The deep dive into syntax and language systems became my secret weapon for writing precise AI prompts.",
          logo: '/logos/logo_unpad.png',
          badge: 'Magna Cum Laude (GPA 3.83 / 4.00)'
        },
        ugm: {
          institution: 'Universitas Gadjah Mada',
          degree: 'Leadership & Soft Skills Development Class',
          details: 'Universitas Gadjah Mada (Fisipol - Leadership & Soft Skills Development Class Predikat A (Baik Sekali) dengan nilai 97/100)',
          logo: '/logos/logo_ugm.png',
          badge: 'Grade A (Excellent - Score 97/100)'
        }
      }
    },
    expertise: {
      badge: 'Skills',
      title: 'How I Can Help You',
      subtitle: 'I connect the dots between language logic, digital marketing, and structured management to build meaningful projects.',
      focusBadge: 'My Core Focus',
      pillars: {
        'ai-tech': {
          title: 'AI & Machine Learning Engineering',
          description: 'I design and deploy end-to-end ML systems, from data preprocessing and model training (Scikit-Learn, TensorFlow) to MLOps pipelines and cloud deployment.',
          skills: ['Machine Learning', 'Deep Learning', 'NLP & Transformers', 'MLOps (MLflow)', 'Python', 'Scikit-Learn / TensorFlow']
        },
        'digital-marketing': {
          title: 'Digital Marketing & Growth',
          description: 'I create organic content strategies that build real communities. By analyzing web performance and writing engaging copy, I have helped client accounts increase engagement by 43.28%.',
          skills: ['Content Strategy', 'SEO Writing', 'Looker Studio Dashboards', 'Social Media Optimization', 'Copywriting']
        },
        'project-management': {
          title: 'Project Management',
          description: 'Google-certified project manager trained in Agile and Scrum. I coordinate timelines, organize administrative details, and lead cross-functional teams.',
          skills: ['Agile & Scrum Support', 'Task Tracking', 'Stakeholder Communications', 'Risk Mitigation']
        },
        'technical-writing': {
          title: 'Technical Writing & Organization',
          description: 'I turn complex operational metrics and guidelines into simple, structured documentation. I have drafted over 90 official decrees, SOPs, and manuals.',
          skills: ['SOP Manuals', 'Clear Documentation', 'Persuasive Writing', 'Proofreading & Editing']
        },
        'education': {
          title: 'Education & Mentoring',
          description: 'I plan and deliver structured training sessions and community initiatives. I have mentored over 100 students and designed educational materials.',
          skills: ['Lesson Planning', 'Academic Mentoring', 'Public Speaking', 'Community Coordination']
        },
        'language-linguistics': {
          title: 'Language & Linguistics Analysis',
          description: 'Professional analysis of language structures. Proficient in Japanese (JLPT N3). Expert in Arabic linguistics and computational corpus tools.',
          skills: ['Japanese N3 Proficient', 'Arabic Linguistics', 'Nahwu & Sharf Analysis', 'CDA & Pragmatics', 'Corpus Analysis']
        }
      }
    },
    projects: {
      badge: 'My Projects',
      title: 'Real-World Work & Case Studies',
      subtitle: 'Structured using the STAR (Situation, Task, Action, Result) framework for clear problem-solving evidence.',
      spotlightBadge: '★ Spotlight Project',
      roleLabel: 'My Role',
      challengeLabel: 'The Problem',
      solutionLabel: 'What I Did',
      impactLabel: 'The Result',
      starLabels: {
        situation: 'Situation (S)',
        task: 'Task (T)',
        action: 'Action (A)',
        result: 'Result (R)'
      },
      items: {
        'Digital Marketing & Analytics': {
          title: 'Boosting Social Media Engagement Organically',
          role: 'Social Media Specialist',
          situation: "A brand's social media channels had been stagnating for 3 months with engagement rates below 2% and minimal Gen-Z interaction.",
          task: 'Redesign the organic content strategy and reverse engagement decline within 60 days without paid ad spend.',
          action: 'Executed A/B testing on 12 caption styles/posting times, built Looker Studio dashboards, and created 20+ reusable visual templates.',
          result: 'Engagement rate jumped from below 2% to 43.28% organically, cutting post-production time by 40%.'
        },
        'Content Strategy': {
          title: 'Building an Organic Community of 12,900+ Without Paid Ads',
          role: 'Content Strategist & Copywriter',
          situation: 'An educational startup needed to grow its online presence with near-zero marketing budget.',
          task: 'Design a multi-channel content system that attracts prospective learners organically across platforms.',
          action: 'Produced SEO-optimized articles, Instagram carousels, script-driven YouTube videos, and LINE broadcast campaigns.',
          result: 'Grew to 6,337 Instagram followers, 5,991 LINE subscribers, and 602 YouTube subscribers with zero paid ad spend.'
        },
        'Educational Management': {
          title: 'Raising Literacy & Numeracy Scores by Up to 20%',
          role: 'Teaching Assistant & Program Facilitator',
          situation: '30-40% of primary school students in a partner school scored below national minimum standards in reading and math.',
          task: 'Design and run a semester-long remedial learning initiative tailored to student gap areas.',
          action: 'Facilitated 21 tailored learning sessions, reorganized the school library, and used AI to generate personalized mini-exercises.',
          result: 'Ministry of Education evaluations confirmed a 12% improvement in reading comprehension and 20% in arithmetic.'
        },
        'Project Governance': {
          title: 'Reducing Administrative Errors to Zero Across 79 Documents',
          role: 'Secretary & Project Administrator',
          situation: 'A regional student organization was losing institutional knowledge every year due to missing files and unstandardized SOPs.',
          task: 'Overhaul the entire secretarial and document management system within one committee term.',
          action: 'Audited files, created a Google Drive folder taxonomy, wrote documentation guides, and drafted 79 official decrees.',
          result: 'Completed all 79 documents with zero formatting errors and cut new-member onboarding time from 3 days to under half a day.'
        },
        'Machine Learning & MLOps': {
          title: 'Customer Churn Prediction Pipeline (91% Accuracy)',
          role: 'ML Engineer / MLOps Engineer',
          situation: 'A subscription business was losing 15-20% of its customer base annually with no early-warning detection system.',
          task: 'Build an automated predictive system to flag at-risk customers 14 days before they churn.',
          action: 'Engineered 18 behavioral features, trained Scikit-Learn models via GridSearchCV, tracked experiments with MLflow, and deployed a REST API.',
          result: 'Achieved 91% accuracy (0.89 AUC-ROC), flagging at-risk users 14 days early and reducing manual detection effort by 80%.'
        },
        'Unsupervised & Supervised Learning': {
          title: 'Uncovering 5 Customer Segments That Lifted Conversions by 35%',
          role: 'ML Engineer / Data Scientist',
          situation: 'A retail business ran generic promotions that underperformed due to lack of quantitative customer segmentation.',
          task: 'Segment the customer base using transaction data so marketing budget could be allocated intelligently.',
          action: 'Engineered RFM features from 18 months of logs, applied K-Means clustering & PCA, and profiled 5 actionable customer segments.',
          result: 'Identified top-value segment producing 58% of revenue. Targeted campaigns for this cluster improved conversion rates by 35%.'
        },
        'Deep Learning & Computer Vision': {
          title: 'CNN Image Classifier: 94.7% Accuracy, 70% Faster Inspection',
          role: 'Deep Learning Engineer',
          situation: 'Manufacturing quality control team manually inspected product images, taking 8+ hours/shift with 6-8% error rates.',
          task: 'Automate defect classification using a computer vision model that runs at production speed.',
          action: 'Designed a CNN using TensorFlow/Keras, applied data augmentation, dropout regularization, and MobileNetV2 transfer learning.',
          result: 'Achieved 94.7% multi-class accuracy, reduced defect inspection time by 70%, and automatically processes 10,000+ images/day.'
        },
        'Natural Language Processing (NLP)': {
          title: 'Multilingual Sentiment System Processing 5,000+ Reviews/Hour',
          role: 'NLP Engineer',
          situation: 'A consumer brand received 4,000-6,000 daily reviews in 3 languages, requiring 3 full days of manual moderation per week.',
          task: 'Automate sentiment classification at scale to capture time-sensitive negative feedback immediately.',
          action: 'Built a pipeline using IndoBERT, tokenized text, fine-tuned on 15,000 review records, and deployed via a Flask REST API.',
          result: 'Achieved 92% sentiment classification accuracy across 3 classes, processing 5,000+ reviews/hour and cutting manual review time by 90%.'
        },
        'Data Engineering & ETL': {
          title: 'ETL Pipeline: 6-Hour Daily Task Automated to 15 Minutes',
          role: 'Data Engineer',
          situation: 'Data team spent 6+ hours every morning manually extracting and combining data from 5 disparate sources.',
          task: 'Build a fully automated, fault-tolerant ETL pipeline to ingest, transform, and load data reliably.',
          action: 'Orchestrated Airflow DAGs, normalized schema with Python scripts, and loaded clean data into PostgreSQL and Google BigQuery.',
          result: 'Reduced daily data prep time from 6 hours to 15 minutes (96% reduction), processing 2M+ rows/day with zero manual effort.'
        }
      }
    },
    certifications: {
      badge: 'Licenses & Certifications',
      title: 'Selected Certifications',
      subtitle: 'Key licenses I have earned in marketing, project management, and cloud technologies.',
      archiveTitle: 'Complete Archive',
      archiveSubtitle: 'The full list of my 72+ course completions, leadership training, and campus activities.',
      previewOverlay: 'Open Certificate Preview',
      categories: {
        'All': 'All',
        'AI & Tech': 'AI & Tech',
        'Marketing': 'Marketing',
        'Administration & Management': 'Administration & Management'
      }
    },
    contact: {
      badge: 'Contact',
      title: "Let's Build Something Meaningful.",
      subtitle: "Whether you need strategic digital marketing, an AI integration strategy, or structured project governance, I am ready to help.",
      labels: {
        Phone: 'Phone',
        Email: 'Email',
        LinkedIn: 'LinkedIn',
        Instagram: 'Instagram',
        GitHub: 'GitHub',
        Location: 'Location'
      }
    },
    footer: {
      bio: 'AI, Digital Marketing, Project Management, Technical Writing & Education.\nBridging technology and human communication.',
      copyright: 'All rights reserved.',
      tagline: 'Designed with precision. Built to last.',
      navLinks: {
        about: 'About Me',
        credentials: 'Licenses & Certifications',
        expertise: 'Skills',
        work: 'My Projects',
        contact: 'Contact'
      }
    }
  },
  id: {
    nav: {
      about: 'Tentang Saya',
      credentials: 'Lisensi & Sertifikasi',
      expertise: 'Keahlian',
      work: 'Proyek Saya',
      talk: 'Hubungi Saya'
    },
    hero: {
      available: 'Terbuka untuk kolaborasi dan peluang baru',
      downloadCV: 'Unduh CV',
      exploreWork: 'Lihat Proyek Saya',
      tailorLabel: 'Lihat portofolio saya sebagai:'
    },
    about: {
      badge: 'Tentang Saya',
      title: 'Penasaran secara alami, teratur karena kebiasaan.',
      defaultStagger: "Saya menghabiskan bertahun-tahun mempelajari struktur bahasa manusia. Kini, prinsip logika yang sama saya gunakan untuk berkomunikasi secara presisi dengan sistem AI.",
      customStaggerPrefix: 'Studi linguistik memberi saya sudut pandang unik sebagai seorang ',
      customStaggerSuffix: ', membantu saya mengubah ide rumit menjadi hasil yang terstruktur.',
      para1: 'Saya lulus dengan predikat Magna Cum Laude (IPK 3.83/4.00) dari program studi Linguistik Universitas Padjadjaran. Ketika teman-teman saya fokus pada penerjemahan bahasa, saya jatuh cinta pada struktur tata bahasa dan logika, yang ternyata menjadi fondasi utama untuk pemrograman, analisis data, dan AI generatif.',
      para2: 'Untuk memperkuat keahlian praktis, saya telah menyelesaikan lebih dari 72 sertifikasi profesional dari lembaga terpercaya seperti Google, BNSP, AWS, dan Microsoft. Pelatihan ini membantu saya menghubungkan kampanye kreatif pemasaran, alur data teknis, serta manajemen proyek secara rapi.',
      bios: {
        'digital-marketing': "Saya sangat senang membantu brand menemukan karakter unik mereka dan berkembang di dunia digital. Melalui pendekatan berbasis data audiens dan konten yang relevan, saya telah membantu klien meningkatkan interaksi halaman hingga 43% serta membangun komunitas yang aktif.",
        'ai-prompt-engineer': "Pemahaman mendalam tentang struktur bahasa membuat saya mampu memberikan instruksi yang presisi pada model AI. Saya membantu tim merancang otomatisasi kerja yang hemat waktu dan konsisten.",
        'content-writer': "Saya menulis naskah yang ramah, santun, dan mudah dipahami pembaca. Mulai dari artikel, skrip video, hingga konten media sosial, fokus saya adalah menyampaikan pesan yang jujur dan membangun kepercayaan.",
        'project-manager': "Bagi saya, manajemen proyek yang baik adalah tentang menjaga ritme kerja tim tetap lancar tanpa rasa tertekan. Berbekal pengalaman mengelola program skala lokal hingga nasional, saya memastikan target tercapai tepat waktu.",
        'data-analyst': "Saya menyederhanakan data yang rumit menjadi tampilan visual yang mudah dipahami. Melalui dashboard yang informatif, saya membantu tim mengambil keputusan berdasarkan fakta lapangan.",
        'educator': "Mengajar adalah seni menjelaskan hal rumit menjadi sederhana. Saya senang membimbing siswa agar lebih percaya diri dan membagikan cara praktis memanfaatkan AI untuk mempermudah persiapan mengajar.",
        'executive-assistant': "Saya menjaga kelancaran operasional di balik layar. Mulai dari penyusunan dokumen resmi hingga kerapian alur kerja, saya memastikan detail administratif tertata agar pimpinan dapat fokus pada keputusan strategis.",
        'creative-designer': "Saya merancang visual yang bersih dan komunikatif. Dengan memadukan tata letak yang rapi dan pesan brand yang tepat, saya membantu produk terlihat profesional dan menyenangkan dilihat.",
        'public-relations': "Saya membantu organisasi membangun komunikasi yang hangat dan terpercaya dengan publik. Melalui rilis berita yang jernih dan hubungan kemitraan yang baik, reputasi positif organisasi tetap terjaga.",
        'event-manager': "Saya mengoordinasikan seluruh persiapan dan pelaksanaan acara agar berjalan lancar. Saya terbiasa mengarahkan tim lapangan, mengelola kebutuhan logistik, serta menangani kendala teknis dengan cepat.",
        'technical-writer': "Saya menyusun panduan dan prosedur teknis menjadi petunjuk langkah demi langkah yang ringkas, sehingga mudah dipraktikkan oleh siapa pun di dalam tim.",
        'business-development': "Saya senang membantu usaha rintisan membangun pondasi awal mereka. Mulai dari riset audiens hingga penyusunan strategi pemasaran awal, saya fokus menciptakan langkah kerja yang berkelanjutan.",
        'ai-engineer': "Latar belakang linguistik memberi saya cara pandang tersendiri dalam memahami struktur data. Saya merancang alur kerja machine learning mulai dari pengolahan data mentah hingga aplikasi siap pakai.",
        'mlops-engineer': "Saya membantu menghubungkan hasil riset machine learning dengan sistem operasional harian, memastikan model AI dapat diakses dengan stabil, cepat, dan mudah dirawat.",
        'data-engineer': "Saya mengotomatiskan alur pengumpulan data dari berbagai sumber ke dalam satu wadah terpusat, menghemat banyak waktu kerja manual setiap harinya.",
        'nlp-engineer': "Linguistik mengajarkan saya bagaimana bahasa bekerja secara mendasar. Pemahaman ini saya manfaatkan untuk membangun sistem pemrosesan bahasa alami yang lebih peka dan akurat.",
        'default': "Saya senang menciptakan solusi yang mempermudah pekerjaan orang lain. Baik saat membantu usaha lokal berkembang, mengelola acara komunitas, maupun merancang alur kerja AI, fokus saya adalah memberikan hasil yang sederhana, rapi, dan bermanfaat nyata."
      },
      educationTitle: 'Fondasi Akademik',
      educationSubtitle: 'Kualifikasi pendidikan tinggi dan penghargaan akademik.',
      education: {
        unpad: {
          institution: 'Universitas Padjadjaran',
          degree: 'Sarjana Linguistik',
          details: 'Menyelesaikan gelar Sarjana Linguistik dalam 3.8 tahun dengan IPK 3.83/4.00 (Magna Cum Laude). Pemahaman mendalam tentang sintaksis dan sistem bahasa menjadi senjata rahasia saya dalam merancang instruksi prompt AI yang presisi.',
          logo: '/logos/logo_unpad.png',
          badge: 'Magna Cum Laude (IPK 3.83 / 4.00)'
        },
        ugm: {
          institution: 'Universitas Gadjah Mada',
          degree: 'Leadership & Soft Skills Development Class',
          details: 'Universitas Gadjah Mada (Fisipol - Leadership & Soft Skills Development Class Predikat A (Baik Sekali) dengan nilai 97/100)',
          logo: '/logos/logo_ugm.png',
          badge: 'Predikat A (Baik Sekali - Nilai 97/100)'
        }
      }
    },
    expertise: {
      badge: 'Keahlian',
      title: 'Bidang yang Saya Kuasai',
      subtitle: 'Saya menghubungkan logika bahasa, pemasaran digital, dan manajemen proyek untuk membangun hasil kerja yang rapi.',
      focusBadge: 'Fokus Utama Saya',
      pillars: {
        'ai-tech': {
          title: 'AI & Machine Learning Engineering',
          description: 'Saya merancang dan mendeploy sistem ML end-to-end, dari preprocessing data dan pelatihan model hingga pipeline MLOps dan deployment cloud.',
          skills: ['Machine Learning', 'Deep Learning', 'NLP & Transformers', 'MLOps (MLflow)', 'Python', 'Scikit-Learn / TensorFlow']
        },
        'digital-marketing': {
          title: 'Digital Marketing & Growth',
          description: 'Saya membuat rencana konten organik yang membangun interaksi nyata. Lewat analisis data dan penulisan kreatif, saya membantu menaikkan engagement media sosial klien sebesar 43.28%.',
          skills: ['Strategi Konten', 'Penulisan SEO', 'Dashboard Looker Studio', 'Optimasi Media Sosial', 'Copywriting']
        },
        'project-management': {
          title: 'Manajemen Proyek',
          description: 'Manajer proyek bersertifikasi Google dengan pemahaman metode Agile dan Scrum. Saya membantu melacak linimasa, merapikan dokumen administrasi, dan mengoordinasikan tim.',
          skills: ['Dukungan Agile & Scrum', 'Pelacakan Tugas', 'Komunikasi Stakeholder', 'Mitigasi Kendala']
        },
        'technical-writing': {
          title: 'Penulisan Teknis & Dokumentasi',
          description: 'Saya menyederhanakan data operasional dan aturan rumit menjadi dokumen panduan yang mudah dibaca. Saya telah menyusun lebih dari 90 surat keputusan resmi dan SOP.',
          skills: ['Buku Panduan SOP', 'Dokumentasi Rapi', 'Penulisan Persuasif', 'Penyuntingan & Proofreading']
        },
        'education': {
          title: 'Pendidikan & Bimbingan',
          description: 'Saya merencanakan dan memfasilitasi pelatihan kelas serta kegiatan komunitas. Saya telah membimbing lebih dari 100 siswa dan membuat materi ajar interaktif.',
          skills: ['Rencana Pembelajaran', 'Bimbingan Akademik', 'Public Speaking', 'Koordinasi Komunitas']
        },
        'language-linguistics': {
          title: 'Analisis Bahasa & Linguistik',
          description: 'Analisis struktur bahasa secara profesional. Memahami bahasa Jepang tingkat JLPT N3. Menguasai linguistik bahasa Arab dan tools korpus komputasi.',
          skills: ['Bahasa Jepang N3', 'Linguistik Bahasa Arab', 'Analisis Nahwu & Sharf', 'Pragmatik & AWK', 'Analisis Korpus']
        }
      }
    },
    projects: {
      badge: 'Proyek Saya',
      title: 'Karya Nyata & Studi Kasus',
      subtitle: 'Disusun menggunakan metode penulisan STAR (Situation, Task, Action, Result) untuk pembuktian pemecahan masalah yang jelas.',
      spotlightBadge: '★ Proyek Pilihan',
      roleLabel: 'Peran Saya',
      challengeLabel: 'Masalahnya',
      solutionLabel: 'Langkah Saya',
      impactLabel: 'Hasilnya',
      starLabels: {
        situation: 'Situasi (S)',
        task: 'Tugas (T)',
        action: 'Aksi (A)',
        result: 'Hasil (R)'
      },
      items: {
        'Digital Marketing & Analytics': {
          title: 'Menaikkan Engagement Media Sosial 43.28% secara Organik',
          role: 'Social Media Specialist',
          situation: 'Saluran media sosial brand stagnan selama 3 bulan dengan engagement rate di bawah 2% dan interaksi Gen-Z minim.',
          task: 'Merancang ulang strategi konten organik dan membalik penurunan interaksi dalam 60 hari tanpa anggaran iklan.',
          action: 'Melakukan A/B test pada 12 gaya caption dan jam tayang, membangun dashboard Looker Studio, dan menyusun 20+ template visual.',
          result: 'Engagement rate melonjak dari di bawah 2% menjadi 43.28% secara organik, memangkas waktu produksi postingan tim sebesar 40%.'
        },
        'Content Strategy': {
          title: 'Membangun Komunitas 12.900+ Pengikut Tanpa Iklan Berbayar',
          role: 'Content Writer & Copywriter',
          situation: 'Startup pendidikan perlu menumbuhkan kehadiran online dengan anggaran marketing mendekati nol.',
          task: 'Merancang sistem konten multi-saluran untuk menarik calon pelajar secara organik di berbagai platform.',
          action: 'Memproduksi artikel SEO panjang, carousel Instagram, skrip video YouTube, dan pesan broadcast LINE.',
          result: 'Terkumpul 6.337 pengikut Instagram, 5.991 pelanggan LINE, dan 602 subscriber YouTube secara organik tanpa iklan.'
        },
        'Educational Management': {
          title: 'Menaikkan Nilai Literasi hingga 20% dalam Satu Semester',
          role: 'Asisten Mengajar & Fasilitator Program',
          situation: '30-40% siswa SD binaan mendapat nilai di bawah standar minimum nasional dalam membaca dan berhitung.',
          task: 'Merancang dan menjalankan program remedial terstruktur sepanjang satu semester sesuai kebutuhan siswa.',
          action: 'Memfasilitasi 21 sesi belajar interaktif, menata ulang perpustakaan sekolah, dan menggunakan tools AI untuk modul ajar.',
          result: 'Evaluasi Kemendikbudristek menunjukkan peningkatan 12% pada nilai pemahaman membaca dan 20% pada nilai berhitung.'
        },
        'Project Governance': {
          title: 'Menghilangkan Kesalahan Format di 79 Dokumen Organisasi',
          role: 'Sekretaris & Administrator Proyek',
          situation: 'Organisasi mahasiswa wilayah kehilangan berkas penting setiap tahun akibat format tidak konsisten.',
          task: 'Merombak seluruh sistem sekretariat dan tata kelola dokumentasi dalam satu kepengurusan.',
          action: 'Mengaudit berkas, membuat taksonomi folder Google Drive, menyusun standar dokumen, dan menyusun 79 draf surat keputusan resmi.',
          result: 'Semua 79 dokumen diselesaikan tanpa kesalahan format, memotong waktu orientasi anggota baru dari 3 hari menjadi setengah hari.'
        },
        'Machine Learning & MLOps': {
          title: 'Pipeline Prediksi Churn Pelanggan (Akurasi 91%)',
          role: 'ML Engineer / MLOps Engineer',
          situation: 'Bisnis berlangganan kehilangan 15-20% pelanggan per tahun tanpa adanya sistem peringatan dini.',
          task: 'Membangun sistem prediktif otomatis untuk menandai pelanggan berisiko 14 hari sebelum mereka membatalkan layanan.',
          action: 'Merekayasa 18 fitur perilaku, melatih model Scikit-Learn dengan GridSearchCV, melacak eksperimen via MLflow, dan mendeploy REST API.',
          result: 'Model mencapai akurasi 91% dan AUC-ROC 0.89. Mengidentifikasi pelanggan berisiko 14 hari sebelum churn dan memangkas deteksi manual 80%.'
        },
        'Unsupervised & Supervised Learning': {
          title: '5 Segmen Pelanggan yang Meningkatkan Konversi 35%',
          role: 'ML Engineer / Data Scientist',
          situation: 'Bisnis ritel menjalankan promosi seragam yang tidak efektif karena tidak memahami profil kuantitatif pelanggan.',
          task: 'Mensegmentasi basis pelanggan menggunakan data transaksi agar alokasi anggaran marketing lebih cerdas.',
          action: 'Merekayasa fitur RFM dari riwayat transaksi, menerapkan K-Means clustering dan PCA, serta membuat panduan penargetan.',
          result: 'Mendapatkan 5 segmen pelanggan. Kampanye bertarget pada segmen bernilai tinggi meningkatkan konversi sebesar 35%.'
        },
        'Deep Learning & Computer Vision': {
          title: 'CNN Image Classifier: Akurasi 94.7%, Inspeksi 70% Lebih Cepat',
          role: 'Deep Learning Engineer',
          situation: 'Inspeksi cacat produk manufaktur secara manual memakan 8+ jam per shift dengan error rate 6-8%.',
          task: 'Mengotomatiskan klasifikasi cacat menggunakan model computer vision yang dapat berjalan pada kecepatan produksi.',
          action: 'Merancang arsitektur CNN dengan TensorFlow/Keras, augmentasi data, dropout, dan transfer learning dari MobileNetV2.',
          result: 'Mencapai akurasi 94.7%. Waktu inspeksi berkurang 70% dan memproses 10.000+ gambar per hari secara otomatis.'
        },
        'Natural Language Processing (NLP)': {
          title: 'Sistem Sentimen Multibahasa Memproses 5.000+ Ulasan/Jam',
          role: 'NLP Engineer',
          situation: 'Menerima 4.000-6.000 ulasan harian dalam 3 bahasa. Moderasi manual memakan waktu tim 3 hari per minggu.',
          task: 'Mengotomatiskan klasifikasi sentimen dalam skala besar untuk menangani umpan balik negatif yang sensitif waktu.',
          action: 'Membangun pipeline NLP menggunakan IndoBERT, tokenisasi subword, fine-tuning pada 15.000 ulasan, dan disajikan via REST API.',
          result: 'Akurasi sentimen 92%. Memproses 5.000+ ulasan per jam dan memotong waktu moderasi manual dari 3 hari menjadi 2 jam.'
        },
        'Data Engineering & ETL': {
          title: 'Pipeline ETL: Tugas 6 Jam Diotomatiskan Menjadi 15 Menit',
          role: 'Data Engineer',
          situation: 'Tim data menghabiskan 6+ jam setiap pagi mengunduh dan menggabungkan data mentah dari 5 sumber berbeda.',
          task: 'Membangun pipeline ETL otomatis dan tahan gangguan untuk mengumpulkan, mentransformasi, dan memuat data secara andal.',
          action: 'Merancang pipeline ETL modular diorkestrasikan oleh Apache Airflow, normalisasi Python, dan dimuat ke PostgreSQL & BigQuery.',
          result: 'Waktu persiapan data berkurang 96% dari 6 jam menjadi 15 menit. Menangani 2 juta+ baris per hari dengan zero intervensi manual.'
        }
      }
    },
    certifications: {
      badge: 'Lisensi & Sertifikasi',
      title: 'Sertifikasi Pilihan',
      subtitle: 'Beberapa sertifikat utama yang saya raih untuk terus memperbarui keahlian di bidang pemasaran digital, manajemen proyek, dan teknologi cloud.',
      archiveTitle: 'Arsip Lengkap',
      archiveSubtitle: 'Daftar lengkap dari 72+ sertifikat kursus, pelatihan kepemimpinan, dan kegiatan organisasi yang pernah saya ikuti.',
      previewOverlay: 'Buka Preview Sertifikat',
      categories: {
        'All': 'Semua',
        'AI & Tech': 'AI & Teknologi',
        'Marketing': 'Pemasaran',
        'Administration & Management': 'Administrasi & Manajemen'
      }
    },
    contact: {
      badge: 'Kontak',
      title: "Mari Berkolaborasi & Berkarya Nyata.",
      subtitle: "Baik untuk strategi pemasaran digital, implementasi teknologi AI, maupun manajemen proyek yang terstruktur, saya siap membantu Anda.",
      labels: {
        Phone: 'Telepon',
        Email: 'Email',
        LinkedIn: 'LinkedIn',
        Instagram: 'Instagram',
        GitHub: 'GitHub',
        Location: 'Lokasi'
      }
    },
    footer: {
      bio: 'Kecerdasan Buatan, Pemasaran Digital, Manajemen Proyek, Penulisan Teknis & Pendidikan.\nMenghubungkan teknologi dan komunikasi manusia.',
      copyright: 'Hak cipta dilindungi undang-undang.',
      tagline: 'Dirancang dengan presisi. Dibuat untuk jangka panjang.',
      navLinks: {
        about: 'Tentang Saya',
        credentials: 'Lisensi & Sertifikasi',
        expertise: 'Keahlian',
        work: 'Proyek Saya',
        contact: 'Kontak'
      }
    }
  },
  ja: {
    nav: {
      about: 'プロフィール',
      credentials: 'ライセンス＆資格',
      expertise: 'スキル',
      work: 'プロジェクト',
      talk: 'お問い合わせ'
    },
    hero: {
      available: 'コラボレーションや新しい挑戦のご相談を受付中',
      downloadCV: '履歴書をダウンロード',
      exploreWork: '実績を見る',
      tailorLabel: 'ポートフォリオの最適化対象:'
    },
    about: {
      badge: 'プロフィール',
      title: '好奇心を原動力に、物事を整理することが得意です。',
      defaultStagger: "私は数年間、人間の言語の仕組みを研究してきました。現在は、その論理的なアプローチをAIとの正確な対話に活かしています。",
      customStaggerPrefix: '言語学の学びは、',
      customStaggerSuffix: 'として独自の視点を与えてくれ、複雑なアイデアを整理された結果に導いてくれます。',
      para1: "パジャジャラン大学（UNPAD）で言語学を専攻し、首席（GPA 3.83/4.00、Magna Cum Laude）で卒業しました。周りの学生が翻訳や通訳に進む中、私は言葉のルールや論理構造に惹かれました。これが結果として、プログラミングやデータ分析、そして生成AIプロンプト作成の強力な基礎となりました。",
      para2: "実践的なスキルを証明するため、Google、BNSP（インドネシア国家職業資格基準）、AWS、Microsoftなどから72以上の資格を取得しました。これらの学びによって、クリエイティブなマーケティング、データ処理、そして丁寧なプロジェクト進行をバランスよく繋ぐことができます。",
      bios: {
        'digital-marketing': "ブランドの魅力を引き出し、オンラインでの認知度を広げることが好きです。ターゲットデータを分析し、共感を呼ぶ発信を行うことで、クライアントのアカウントのエンゲージメント率を43.28%向上させました。",
        'ai-prompt-engineer': "言葉の規則やニュアンスの理解を活かして、AI（GPTやGeminiなど）から精度の高い回答を引き出すプロンプトを作成します。チーム内の調べ物や執筆作業を自動化します。",
        'content-writer': "読者に寄り添う、分かりやすく説得力のある文章を書くことが得意です。SEO記事や動画の台本、SNS用のコピーなど、親しみやすさと信頼感を大切にしながら執筆しています。",
        'project-manager': "チームが主体的に動けるよう、さりげなくサポートする進行管理を心がけています。国の教育支援プログラムを調整した経験から、予定通りのスケジュール管理を大切にしています。",
        'data-analyst': "複雑な数値を、誰が見ても分かりやすいビジュアルグラフに整理します。Looker StudioやPythonを使用し、感覚ではなく実際のデータを基準にした意思決定をサポートします。",
        'educator': "学ぶ楽しさを伝えるため、難しい言葉を使わずに分かりやすく教えることを心がけています。授業資料の設計のほか、AIを活用して先生方の授業準備を効率化する方法を共有しています。",
        'executive-assistant': "組織の運営がスムーズに進むよう裏方から支えます。業務の標準マニュアル（SOP）の作成から公式文書の起草まで、丁寧な書類作成を通じてチームの土台を整えます。",
        'creative-designer': "意図が伝わる、清潔感のあるデザインを作成します。ブランドのイメージに沿って、SNS投稿用の画像やポスター、その他の販促素材を丁寧にデザインします。",
        'public-relations': "組織の取り組みを社外に発信し、信頼関係を築く広報活動を行います。プレスリリースの執筆や丁寧なメディア対応を通じて、良好な関係を保ちます。",
        'event-manager': "イベントが予定通りスムーズに進むよう、事前の準備から当日の進行まで管理します。プロジェクト管理の経験を活かし、スタッフの指揮や予算調整を落ち着いて行います。",
        'technical-writer': "専門的な内容を、初めての人でも迷わずに進められる取扱説明書やガイドに書き換えます。誰が読んでも同じように作業できる、丁寧なドキュメント作成を行います。",
        'business-development': "新しいアイデアをゼロから形にすることが好きです。スタートアップ企業のターゲット調査、宣伝プランの作成、初期の運営体制づくりなどをサポートします。",
        'ai-engineer': "言語学の学位がMLエンジニアとしての独自の強みになっています。データの前処理からモデルの学習・評価・REST APIデプロイまで、エンドツーエンドのMLパイプラインを構築します。",
        'mlops-engineer': "データサイエンスと本番エンジニアリングの橋渡しを専門としています。MLflowによる実験追跡、Airflowによるオーケストレーションを活用します。",
        'data-engineer': "複数ソースから散在した生データを収集・変換・ロードするETLパイプラインを設計・自動化します。Apache Airflow・PostgreSQL・Google BigQueryを使用します。",
        'nlp-engineer': "アラビア語言語学の学位が、NLPにおいて構造的な言語理解をもたらしています。HuggingFace TransformersとBERTベースモデルを使用した言語システムを構築します。",
        'default': "個人事業のオンライン展開、イベントの物流調整、あるいはAIを用いた業務の自動化など、どのような仕事であっても「仕組みをよりシンプルにすること」を心がけています。"
      },
      educationTitle: '学歴・教育実績',
      educationSubtitle: '高等教育の学位資格および学術的栄誉。',
      education: {
        unpad: {
          institution: 'パジャジャラン大学（UNPAD）',
          degree: '言語学士（首席卒業・Magna Cum Laude）',
          details: 'パジャジャラン大学（UNPAD）言語学科を3.8年で卒業（評点3.83/4.00、Magna Cum Laude）。言葉の構文や言語システムに関する深い探究は、精度の高いAIプロンプトを作成するための強力な武器となりました。',
          logo: '/logos/logo_unpad.png',
          badge: 'Magna Cum Laude (GPA 3.83 / 4.00)'
        },
        ugm: {
          institution: 'ガジャ・マダ大学（UGM）',
          degree: 'リーダーシップ＆ソフトスキル開発クラス',
          details: 'ガジャ・マダ大学（UGM）（Fisipol - リーダーシップ＆ソフトスキル開発クラス 評価A（非常に優秀） スコア 97/100）',
          logo: '/logos/logo_ugm.png',
          badge: '評価A (非常に優秀 - スコア 97/100)'
        }
      }
    },
    expertise: {
      badge: 'スキル',
      title: 'お手伝いできること',
      subtitle: '言葉の論理、デジタル発信、そして丁寧なプロジェクト進行を組み合わせ、形のある成果を作ります。',
      focusBadge: '主な得意分野',
      pillars: {
        'ai-tech': {
          title: 'AI＆機械学習エンジニアリング',
          description: 'データの前処理からモデルの学習（Scikit-Learn、TensorFlow）、MLOpsパイプライン、クラウドデプロイまで、エンドツーエンドのMLシステムを設計・実装します。',
          skills: ['機械学習', '深層学習', 'NLP & Transformers', 'MLOps (MLflow)', 'Python', 'Scikit-Learn / TensorFlow']
        },
        'digital-marketing': {
          title: 'デジタルマーケティング',
          description: '数値データに基づいた、共感を呼ぶSNS発信を企画します。これまでにクライアントのアカウントのエンゲージメントを43.28%高めました。',
          skills: ['コンテンツ企画', 'SEOライティング', 'Looker Studioダッシュボード', 'SNS最適化', 'コピーライティング']
        },
        'project-management': {
          title: 'プロジェクト進行管理',
          description: 'Google認定のプロジェクト管理資格を持ち、アジャイルやスクラムの考え方に沿って仕事を進めます。進行状況を整理し、期限を守れるようサポートします。',
          skills: ['アジャイル進行サポート', 'タスク進捗管理', '関係者調整', '課題早期発見']
        },
        'technical-writing': {
          title: 'マニュアル作成・ドキュメント整理',
          description: '社内のルールや作業手順を整理し、誰が読んでも分かりやすいマニュアル（SOP）を作成します。90以上の公式決定文書を作成しました。',
          skills: ['SOP・手順書作成', 'ドキュメント整理', '伝わる文章作成', '校正・編集']
        },
        'education': {
          title: '教育＆ファシリテーション',
          description: '研修の準備や地域のコミュニティ活動をサポートします。100人以上の学生をメンターとして支援しました。',
          skills: ['プログラム設計', '学生へのアドバイス', 'スピーチ', 'コミュニティ調整']
        },
        'language-linguistics': {
          title: '言語学・語学分析',
          description: 'プロフェッショナルな言語構造の分析。日本語JLPT N3レベル。アラビア語言語学および計算コーパスツールの高度な知識。',
          skills: ['日本語N3（漢字・文法・語彙）', 'アラビア語言語学', '文法・形態論分析', '語用論・談話分析', 'コーパス分析']
        }
      }
    },
    projects: {
      badge: 'プロジェクト',
      title: '実績・事例研究（STAR手法）',
      subtitle: '明確な課題解決の実証のために、STAR（Situation・Task・Action・Result）フレームワークに基づいて構成されています。',
      spotlightBadge: '★ 注目のプロジェクト',
      roleLabel: '私の役割',
      challengeLabel: '課題',
      solutionLabel: '取り組んだこと',
      impactLabel: '結果',
      starLabels: {
        situation: '状況 (S)',
        task: '課題 (T)',
        action: '行動 (A)',
        result: '成果 (R)'
      },
      items: {
        'Digital Marketing & Analytics': {
          title: 'SNSエンゲージメントをオーガニックで43.28%向上',
          role: 'ソーシャルメディア・スペシャリスト',
          situation: 'ブランドのSNS運用が3か月間停滞し、エンゲージメント率は2%未満でZ世代の反応もほぼゼロでした。',
          task: '広告予算を使わずに、60日以内にオーガニックコンテンツ戦略を刷新して成長トレンドに反転させること。',
          action: '12種類のキャプションと投稿時間でA/Bテストを実施し、Looker Studioダッシュボードを構築。20点以上の再利用可能な投稿テンプレートを作成しました。',
          result: 'エンゲージメント率が2%未満から43.28%へ急上昇し、チームの投稿制作時間を約40%削減しました。'
        },
        'Content Strategy': {
          title: '広告費ゼロで12,900人以上のオーガニックコミュニティを構築',
          role: 'コンテンツストラテジスト 兼 コピーライター',
          situation: '教育系スタートアップが広告予算ほぼゼロで、受講生を獲得するためのオンラインプレゼンスを拡大する必要がありました。',
          task: '複数のプラットフォームで本物の受講生コミュニティを構築するマルチチャネル・コンテンツシステムを設計すること。',
          action: 'SEO長文記事、Instagramカルーセル、動画台本YouTube、LINEブロードキャストを体系的に企画・制作しました。',
          result: 'Instagram 6,337人、LINE 5,991人、YouTube 602人の登録者をすべて有料広告費ゼロの完全オーガニックで獲得しました。'
        },
        'Educational Management': {
          title: '1学期間で読解力・計算力を最大20%向上',
          role: '指導アシスタント 兼 プログラム進行担当',
          situation: '提携小学校において30〜40%の児童が読解と基礎算数の全国最低水準を下回っていることが確認されました。',
          task: '1学期間で児童個々の課題に合わせた構造的な補習学習プログラムを設計・実施すること。',
          action: '21回の補習セッションを進行し、図書分類システムを刷新。AIツールで個別のミニ演習を自動生成し準備時間を削減しました。',
          result: '文部科学省の評価において、対象児童の読解力テスト得点が12%、算数得点が20%向上したことが確認されました。'
        },
        'Project Governance': {
          title: '79件の組織文書から書式エラーをゼロに',
          role: '書記 兼 プロジェクト管理者',
          situation: 'ファイルの紛失や書式の不統一により毎年組織の知識が失われ、新役員就任時に混乱が生じていました。',
          task: '1年間の任期内で事務局システム全体の管理体制とドキュメント運用を完全に刷新すること。',
          action: '全文書を監査してフォルダ体系を構築し、文書標準化ガイドを作成。79件の公式決定書と会議議事録を全て起草しました。',
          result: '79件の文書がすべて書式エラーゼロで完成し、新役員の引き継ぎ期間が約3日間から半日未満に短縮されました。'
        },
        'Machine Learning & MLOps': {
          title: '顧客解約予測パイプライン（精度91%）',
          role: 'MLエンジニア / MLOpsエンジニア',
          situation: 'サブスクリプションビジネスで年間15〜20%の顧客解約が発生しており、早期警戒システムが存在しませんでした。',
          task: '顧客が解約する14日前にリスクの高いユーザーを特定できる予測システムを構築すること。',
          action: '18の行動特徴量を設計し、GridSearchCVでハイパーパラメータ調整。MLflowで実験を追跡し、REST APIとしてデプロイしました。',
          result: '精度91%・AUC-ROC 0.89を達成。解約予測の14日前にリスク顧客を特定し、手動検出の作業量を80%削減しました。'
        },
        'Unsupervised & Supervised Learning': {
          title: 'コンバージョン率を35%向上させた5つの顧客セグメント',
          role: 'MLエンジニア / データサイエンティスト',
          situation: '顧客層の定量的把握ができていなかったため、画一的なプロモーションが継続的に低成果に終わっていました。',
          task: 'マーケティング予算をより賢く配分できるよう、取引データを用いて顧客ベースをセグメント化すること。',
          action: '18か月分の取引履歴からRFM特徴量を設計し、K-MeansとPCAで次元削減。5つのセグメントをプロファイリングしました。',
          result: '収益の58%を生み出す高価値顧客層を特定。このクラスターを対象とした施策によりCV率が35%向上しました。'
        },
        'Deep Learning & Computer Vision': {
          title: 'CNN画像分類器：精度94.7%、検査時間70%短縮',
          role: '深層学習エンジニア',
          situation: '製造ラインの外観検査を手作業で行っており、1シフト8時間以上かかり6〜8%の誤検出が発生していました。',
          task: '製造速度で稼働できるコンピュータビジョンモデルを使用して欠陥分類を自動化すること。',
          action: 'TensorFlow/KerasでCNNを設計し、データ拡張、ドロップアウト正則化、MobileNetV2からの転移学習を実装しました。',
          result: 'テストセットでマルチクラス分類精度94.7%を達成。検査時間を70%削減し、1日1万枚以上を人手なしで自動処理しています。'
        },
        'Natural Language Processing (NLP)': {
          title: '多言語感情分析システム：1時間で5,000件以上を処理',
          role: 'NLP（自然言語処理）エンジニア',
          situation: '3言語で毎日4,000〜6,000件のレビューを受信しており、手動モデレーションに3人チームが週3日を費やしていました。',
          task: 'ネガティブなフィードバックを即座に検出できるよう、感情分類を大規模に自動化すること。',
          action: 'IndoBERTおよびBERTモデルで15,000件のレビューデータをファインチューニングし、Flask REST APIとして提供しました。',
          result: '感情分類精度92%を達成。1時間で5,000件以上のレビューを処理し、手動レビュー時間を週3日から2時間未満に削減しました。'
        },
        'Data Engineering & ETL': {
          title: 'ETLパイプライン：6時間の日次作業を15分に自動化',
          role: 'データエンジニア',
          situation: 'データ分析チームが毎朝6時間以上を費やして、5つのソースからデータを手動で集約・加工していました。',
          task: '完全自動化されたフォルトトレラントなETLデータパイプラインを構築すること。',
          action: 'Apache Airflowで3つのDAGを設計し、Pythonでスキーマ正規化、PostgreSQLおよびBigQueryへ自動ロードしました。',
          result: 'データ準備時間を6時間から15分に96%削減。1日200万行以上をゼロの手動介入で安定処理しています。'
        }
      }
    },
    certifications: {
      badge: 'ライセンス＆資格',
      title: '取得した資格',
      subtitle: 'マーケティング、進行管理、クラウド技術などの分野で取得した主な資格です。',
      archiveTitle: '取得資格の一覧',
      archiveSubtitle: 'これまでに修了した72以上のオンライン講座、リーダーシップ研修の一覧。',
      previewOverlay: '証明書をプレビュー表示',
      categories: {
        'All': 'すべて',
        'AI & Tech': 'AI＆テクノロジー',
        'Marketing': 'マーケティング',
        'Administration & Management': '事務＆マネジメント'
      }
    },
    contact: {
      badge: 'お問い合わせ',
      title: '新たな価値を、共に創り上げましょう。',
      subtitle: 'デジタルマーケティング戦略、生成AIの業務活用、あるいは丁寧なプロジェクト進行管理など、ご要望に合わせてサポートいたします。',
      labels: {
        Phone: '電話番号',
        Email: 'メール',
        LinkedIn: 'LinkedIn',
        Instagram: 'Instagram',
        GitHub: 'GitHub',
        Location: '活動拠点'
      }
    },
    footer: {
      bio: 'AI、デジタルマーケティング、プロジェクト管理、テクニカルライティング、教育。\nテクノロジーと人とコミュニケーションを繋ぐ。',
      copyright: 'All rights reserved. 全著作権所有。',
      tagline: '緻密な設計。永続的な品質。',
      navLinks: {
        about: 'プロフィール',
        credentials: 'ライセンス＆資格',
        expertise: 'スキル',
        work: 'プロジェクト',
        contact: 'お問い合わせ'
      }
    }
  }
};
