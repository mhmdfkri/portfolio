export interface NavLink { name: string; href: string; }
export interface Pillar { id: string; icon: string; title: string; description: string; skills: string[]; }
export interface SkillGroup { category: string; items: { name: string; p: number }[]; }
export interface Project { category: string; title: string; challenge: string; solution: string; role: string; tech: string[]; results: string; }
export interface Certification { id: string; title: string; issuer: string; date: string; category: string; credentialId: string; icon: string; driveId?: string; logo?: string; }
export interface ArchiveItem { title: string; issuer: string; date: string; driveId?: string; logo?: string; }
export interface ArchiveCategory { category: string; items: ArchiveItem[]; }
export interface TimelineItem { year: string; icon: string; title: string; subtitle: string; desc: string; logo?: string; }
export interface ContactLink { label: string; value: string; href: string; icon: string; }

export const NAV_LINKS: NavLink[] = [
  { name: 'About', href: '#about' },
  { name: 'Credentials', href: '#credentials' },
  { name: 'Tools', href: '#tools' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Work', href: '#projects' },
];

export const EXPERTISE_PILLARS: Pillar[] = [
  { id: 'ai-tech', icon: 'BrainCircuit', title: 'AI & Machine Learning Engineering', description: 'Building and deploying end-to-end machine learning systems. From data preprocessing and model training (Scikit-Learn, TensorFlow) to MLOps pipelines and cloud deployment. I turn data into production-grade AI solutions.', skills: ['Machine Learning', 'Deep Learning', 'NLP', 'MLOps', 'Python', 'Scikit-Learn / TensorFlow'] },
  { id: 'digital-marketing', icon: 'LineChart', title: 'Digital Marketing & Analytics', description: 'Executing data-driven marketing and content strategies. Proven track record of boosting engagement by 43.28% and acquiring 12,900+ organic cross-platform followers.', skills: ['Content Strategy', 'SEO', 'Looker Studio', 'Trend-Jacking', 'SMMO'] },
  { id: 'project-management', icon: 'Briefcase', title: 'Project Management', description: 'Google-certified Project Manager adept at Agile methodologies. I ensure complex project lifecycles run on-track and on-budget with uncompromising operational integrity.', skills: ['Agile & Scrum', 'Risk Management', 'Stakeholder Relations', 'Crisis Management'] },
  { id: 'technical-writing', icon: 'FileText', title: 'Technical Writing & Governance', description: 'Translating complex metrics and system architectures into clear, standardized documentation. Produced 90+ legal documents and standard operating procedures with 100% procedural accuracy.', skills: ['SOP Drafting', 'Spec-Driven Development', 'Copywriting', 'Proofreading'] },
  { id: 'education', icon: 'GraduationCap', title: 'Education & Facilitation', description: 'Empowering teams through structured knowledge sharing. Successfully led national literacy programs and mentored 100+ students, increasing academic performance via empathetic communication.', skills: ['Instructional Design', 'Academic Mentoring', 'Public Speaking', 'Community Management'] },
  { id: 'language-linguistics', icon: 'Languages', title: 'Language & Linguistics Analysis', description: 'Professional analysis of language structures, combining JLPT N3 Japanese proficiency with advanced Arabic and interdisciplinary linguistics tools.', skills: ['Japanese N3 Proficient', 'Arabic Linguistics', 'Nahwu & Sharf Analysis', 'CDA & Pragmatics', 'Corpus (AntConc/Sketch Engine)', 'Interdisciplinary Linguistics'] },
];

export const SKILLS: SkillGroup[] = [
  { category: 'AI & Data Engineering', items: [{ name: 'Machine Learning', p: 88 }, { name: 'Deep Learning', p: 85 }, { name: 'Natural Language Processing', p: 85 }, { name: 'MLOps', p: 82 }, { name: 'Data Engineering & ETL', p: 83 }, { name: 'Scikit-Learn / TensorFlow', p: 86 }, { name: 'Python', p: 90 }, { name: 'Prompt Engineering', p: 95 }] },
  { category: 'Marketing & Writing', items: [{ name: 'Content Strategy', p: 95 }, { name: 'SEO Copywriting', p: 90 }, { name: 'Social Media Optimization', p: 95 }, { name: 'Trend-Jacking', p: 90 }] },
  { category: 'Leadership & Ops', items: [{ name: 'Agile Project Management', p: 90 }, { name: 'Technical Documentation', p: 95 }, { name: 'Crisis Management', p: 85 }, { name: 'Cross-gen Facilitation', p: 90 }] },
];

export const PROJECTS: Project[] = [
  { category: 'Digital Marketing & Analytics', title: 'Data-Driven Engagement Optimization', challenge: 'The client required an immediate revitalization of their social media presence to capture Gen-Z audiences and improve their stagnant return on investment (ROI).', solution: 'Executed an organic A/B testing strategy on copywriting styles, automated scheduling via Buffer, and visualized campaign performance metrics using Looker Studio.', role: 'Social Media Specialist', tech: ['Looker Studio', 'Buffer', 'Generative AI', 'CapCut', 'Canva'], results: 'Skyrocketed the account engagement rate by 43.28% in under 2 months, generating 5 high-converting visual assets.' },
  { category: 'Content Strategy', title: 'Omnichannel Audience Acquisition', challenge: 'The institution needed to expand its digital footprint and increase academic program visibility without inflating the organizational marketing budget.', solution: 'Architected 15 structured content briefs and formulated an organic growth strategy integrating SEO-driven writing and Gen-Z tailored storytelling.', role: 'Content Strategist & Copywriter', tech: ['SEO', 'Trend-Jacking', 'Prompt Engineering', 'Audience Sentiment Analysis'], results: 'Successfully acquired 6,337 Instagram followers, 5,991 LINE followers, and 602 YouTube subscribers.' },
  { category: 'Educational Management', title: 'National Literacy & Numeracy Enhancement', challenge: 'Primary school students at SD Plus Al Muhsinin were struggling with fundamental literacy and numeracy skills, requiring immediate pedagogical intervention.', solution: 'Facilitated 21 structured educational work programs, revitalized the school\'s learning ecosystem, and utilized AI-driven educational tools to adapt the curriculum.', role: 'Teaching Assistant / Program Facilitator', tech: ['Instructional Design', 'Gemini for Education', 'Academic Mentoring'], results: 'Empirically enhanced student literacy capabilities by 12% and numeracy by 20%, validated by the Ministry of Education.' },
  { category: 'Project Governance', title: 'Enterprise Administrative Standardization', challenge: 'Large-scale cadreization projects were suffering from procedural flaws, disorganized archiving, and ambiguous standard operating procedures (SOPs).', solution: 'Led the legal administration line, strictly enforcing transparent governance, preventing SOP violations, and drafting precise procedural frameworks.', role: 'Project Administrator & Secretary', tech: ['Technical Writing', 'Google Workspace', 'Legal Document Drafting'], results: 'Produced 79 high-precision standardized documents (Decrees, ToRs, LPJs) with 100% formatting accuracy and zero procedural flaws.' },
  { category: 'Machine Learning & MLOps', title: 'Customer Churn Prediction Pipeline', challenge: 'A subscription-based business was losing customers without any early-warning system to identify at-risk users before they churned.', solution: 'Built an end-to-end churn prediction pipeline using Scikit-Learn (Random Forest, Logistic Regression), feature engineering, hyperparameter tuning, and model evaluation. Deployed as a REST API with MLflow tracking.', role: 'ML Engineer / MLOps Engineer', tech: ['Python', 'Scikit-Learn', 'MLflow', 'Pandas', 'REST API'], results: 'Achieved 91% accuracy and 0.89 AUC-ROC. Pipeline reduced manual churn detection effort by 80% and enabled proactive retention campaigns.' },
  { category: 'Unsupervised & Supervised Learning', title: 'Customer Transaction Segmentation', challenge: 'A retail business had no data-driven way to segment their customer base, leading to generic marketing campaigns with low conversion rates.', solution: 'Applied K-Means clustering on transaction history, RFM (Recency, Frequency, Monetary) features, and PCA for dimensionality reduction. Validated clusters using Silhouette Score.', role: 'ML Engineer / Data Scientist', tech: ['Python', 'Scikit-Learn', 'K-Means', 'PCA', 'Matplotlib'], results: 'Identified 5 actionable customer segments. Targeted marketing for top-value cluster improved conversion rate by 35%.' },
  { category: 'Deep Learning & Computer Vision', title: 'Multi-Class Image Classification (CNN)', challenge: 'Manual image inspection for product defect detection was slow, error-prone, and costly for a manufacturing quality-control workflow.', solution: 'Designed and trained a Convolutional Neural Network (CNN) using TensorFlow/Keras with data augmentation, dropout regularization, and transfer learning from MobileNetV2.', role: 'Deep Learning Engineer', tech: ['TensorFlow', 'Keras', 'MobileNetV2', 'OpenCV', 'Python'], results: 'Model achieved 94.7% classification accuracy. Reduced defect inspection time by 70% and scaled to process 10,000+ images per day.' },
  { category: 'Natural Language Processing (NLP)', title: 'Multilingual Sentiment Analysis System', challenge: 'A brand needed to automatically categorize thousands of daily customer reviews and social media mentions into positive, negative, or neutral sentiments without manual moderation.', solution: 'Built a sentiment analysis pipeline using BERT-based transformers (IndoBERT for Bahasa Indonesia) with text preprocessing, tokenization, and fine-tuning on a labeled review dataset.', role: 'NLP Engineer', tech: ['Python', 'HuggingFace Transformers', 'IndoBERT', 'NLTK', 'Flask'], results: 'Achieved 92% sentiment classification accuracy. Processed 5,000+ reviews/hour, cutting manual review time from 3 days to under 2 hours.' },
  { category: 'Data Engineering & ETL', title: 'Automated Multi-Source ETL Pipeline', challenge: 'A data team was manually copying and transforming data from 5+ sources (APIs, CSVs, databases) into their analytics warehouse, a process taking 6+ hours per day.', solution: 'Designed and automated a scalable ETL pipeline using Apache Airflow for orchestration, Python scripts for data extraction and transformation, and loaded clean data into PostgreSQL and Google BigQuery.', role: 'Data Engineer', tech: ['Apache Airflow', 'Python', 'PostgreSQL', 'BigQuery', 'Pandas'], results: 'Reduced daily data preparation time from 6 hours to 15 minutes. Pipeline handles 2M+ rows/day with zero manual intervention and automated error alerts.' }
];

export const FEATURED_CERTIFICATIONS: Certification[] = [
  { id: 'c1', title: 'Digital Marketing Competency', issuer: 'BNSP & LSP SDM TIK', date: 'Feb 2026', category: 'Marketing', credentialId: '62090243100003173 2026', icon: 'Award', driveId: '1CxG356UJsN8XBpAobGn_Z1KMGw0B1rUR', logo: 'bnsp' },
  { id: 'c16', title: 'Digital Marketing Competency', issuer: 'BNSP & LSP TDDI', date: 'Jun 2026', category: 'Marketing', credentialId: '62090 2431O0000488 2026', icon: 'Award', driveId: '1YOM54Mwo_46n-013oEvLImF3rsDLGNw_', logo: 'bnsp' },
  { id: 'c2', title: 'Google Project Management Professional', issuer: 'Google via Coursera', date: 'Nov 2025', category: 'Administration & Management', credentialId: 'YQUW3AXOEROA', icon: 'Briefcase', driveId: '17tn3PleqgrXV0BUhZxPjVHeVqWe2TSOo', logo: 'google' },
  { id: 'c3', title: 'Social Media Marketing Optimization (SMMO)', issuer: 'BNSP & LSP BBPVP Bandung', date: 'Dec 2025', category: 'Marketing', credentialId: '78412 2431000027822025', icon: 'LineChart', driveId: '1eyxfxyLi8oKlR3fK0q02O5cr5Oxpah05', logo: 'bnsp' },
  { id: 'c4', title: 'Google AI Essentials', issuer: 'Google / Coursera', date: 'Nov 2025', category: 'AI & Tech', credentialId: 'F80KHTQG2SNW', icon: 'BrainCircuit', driveId: '1mbM_mRtqdtPXQLHNbYeAeSmMlouRzEGo', logo: 'google' },
  { id: 'c5', title: 'Gen AI Applications with Microsoft Azure', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: '07Z6766YRPQR', icon: 'Bot', driveId: '1PUKwN1O7uNoY9oJzWUNzRiumDhoTEC3U', logo: 'dicoding' },
  { id: 'c6', title: 'Spec-Driven Development with Kiro', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: '1OP8R84Y1ZQK', icon: 'FileText', driveId: '1cZtYroqtiJGSMRSWQexY2CwZZDUtwRu7', logo: 'dicoding' },
  { id: 'c7', title: 'Building Machine Learning Systems', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: '1RXYW86M3ZVM', icon: 'BrainCircuit', driveId: '1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R', logo: 'dicoding' },
  { id: 'c8', title: 'Fundamental Deep Learning', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: '72ZDJWMVJZYW', icon: 'BrainCircuit', driveId: '1h_AsL1le4SjhzJKe-cQKBOyDZNn29vtE', logo: 'dicoding' },
  { id: 'c9', title: 'Machine Learning for Beginners', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: 'L4PQ9LL94PO1', icon: 'BrainCircuit', driveId: '1o8Xovg_QoPaJGORle6QL5NlSOELnCOm3', logo: 'dicoding' },
  { id: 'c10', title: 'Basic Cloud & Gen AI on AWS', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: '6RPN75Y64X2M', icon: 'BrainCircuit', driveId: '1Wjb9pZMi6n4g2WW7b-f2MXZQggvhUe7a', logo: 'dicoding' },
  { id: 'c11', title: 'Fundamental Data Processing', issuer: 'Dicoding Indonesia', date: 'Jun 2026', credentialId: 'EYX4QNRKJPDL', category: 'AI & Tech', icon: 'BrainCircuit', driveId: '1hDZ_plMIQ0q5LMOUq--pUWzhJdfHf84D', logo: 'dicoding' },
  { id: 'c12', title: 'Data Science with Microsoft Fabric', issuer: 'Dicoding Indonesia', date: 'Jun 2026', category: 'AI & Tech', credentialId: 'MEPJO1VNJZ3V', icon: 'BrainCircuit', driveId: '1udB6NY5TubnRfNrY3CzX35681vu0VQw5', logo: 'dicoding' },
  { id: 'c17', title: 'Practical Office Advance', issuer: 'BNSP & LSP BBPVP Bandung', date: 'Oct 2026', category: 'Administration & Management', credentialId: '62900 3511 0 0001458 2026', icon: 'FileText', driveId: '1QA9HaGQOZYI8od8jTsiybCjZxA6AB6bU', logo: 'bnsp' },
  { id: 'c13', title: 'Project Management Certificate (Final)', issuer: 'Komdigi', date: 'Dec 2025', category: 'Administration & Management', credentialId: '19511755840-317/FGA/BLSDM.Komdigi/2025', icon: 'Briefcase', driveId: '1HfnUuNATIkp5W65D9LNg_cyXasb72v6O', logo: 'komdigi' },
  { id: 'c14', title: 'Intermediate Project Management (FGA)', issuer: 'Komdigi', date: 'Dec 2025', category: 'Administration & Management', credentialId: '19511316840-556/FGA/BLSDM.Komdigi/2025', icon: 'Briefcase', driveId: '1gg0YTIVdmHxEGc_4JwaIpfbyNB5FFRs6', logo: 'komdigi' },
  { id: 'c15', title: 'Fundamental Project Management (FGA)', issuer: 'Komdigi', date: 'Nov 2025', category: 'Administration & Management', credentialId: '19511214840-1750/FGA/BLSDM.Komdigi/2025', icon: 'Briefcase', driveId: '1sOSO8hFfNEUgawCOuJYtmsAhGIddy743', logo: 'komdigi' }
];

export const CERT_CATEGORIES = ['All', 'AI & Tech', 'Marketing', 'Administration & Management'];

export const TIMELINE: TimelineItem[] = [
  { year: '2025 - Present', icon: 'LineChart', title: 'Founder & Digital Marketing Specialist', subtitle: 'diajarin Education / Creative Neko', desc: 'Bootstrapping an independent educational ecosystem while driving massive-scale user acquisition for clients. Leveraging AI and Looker Studio to boost engagement rates by 43.28%.', logo: '' },
  { year: '2024 - 2025', icon: 'Briefcase', title: 'Project Manager & Technical Writer', subtitle: 'Kemendikbudristek / Linguio.id', desc: 'Executed 21 national literacy programs improving student metrics by up to 20%. Authored dozens of high-precision operational documents and trend-jacking Gen-Z content scripts.', logo: 'kemendikbud' },
  { year: '2023 - 2024', icon: 'BrainCircuit', title: 'Content Strategist & Facilitator', subtitle: 'BEM Kema Unpad / LeadID', desc: 'Formulated organic account growth strategies acquiring over 12,900+ cross-platform followers. Facilitated national-level leadership bootcamps and academic mentoring.', logo: 'unpad' },
  { year: '2021 - 2025', icon: 'Award', title: 'Magna Cum Laude Graduate', subtitle: 'Universitas Padjadjaran', desc: 'Graduated with a 3.83/4.00 GPA in Linguistics in 3.8 years. Developed a profound understanding of syntax and semantics, forming the core foundation for highly precise AI Prompt Engineering.', logo: 'unpad' },
];

export const COMPREHENSIVE_ARCHIVE: ArchiveCategory[] = [
  {
    category: 'Artificial Intelligence & Machine Learning (13+)',
    items: [
      { title: 'Building Machine Learning Systems', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R', logo: 'dicoding' },
      { title: 'Fundamental Deep Learning', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1h_AsL1le4SjhzJKe-cQKBOyDZNn29vtE', logo: 'dicoding' },
      { title: 'Machine Learning for Beginners', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1o8Xovg_QoPaJGORle6QL5NlSOELnCOm3', logo: 'dicoding' },
      { title: 'Basic Cloud & Gen AI on AWS', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1Wjb9pZMi6n4g2WW7b-f2MXZQggvhUe7a', logo: 'dicoding' },
      { title: 'Spec-Driven Development with Kiro', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1cZtYroqtiJGSMRSWQexY2CwZZDUtwRu7', logo: 'dicoding' },
      { title: 'Fundamental Data Processing', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1hDZ_plMIQ0q5LMOUq--pUWzhJdfHf84D', logo: 'dicoding' },
      { title: 'Gen AI Apps with Microsoft Azure', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1PUKwN1O7uNoY9oJzWUNzRiumDhoTEC3U', logo: 'dicoding' },
      { title: 'Data Science with Microsoft Fabric', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1udB6NY5TubnRfNrY3CzX35681vu0VQw5', logo: 'dicoding' },
      { title: 'Starting Programming with Python', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '12YGtPK8nI_4OLxfAckCv6LKD9RaQU4OT', logo: 'dicoding' },
      { title: 'Basic AI', issuer: 'Dicoding Indonesia', date: 'Jun 2026', driveId: '1cgXyTvajJsBoxCizSK333TjpSLKNJ_Ih', logo: 'dicoding' },
      { title: 'Using Generative AI', issuer: 'Dicoding Indonesia', date: 'May 2026', driveId: '1XtpskWRiycZ7x8-0FCqDOv1CsF7M-V_R', logo: 'dicoding' },
      { title: 'Practical AI for Productivity', issuer: 'Dicoding Indonesia', date: 'May 2026', driveId: '1Z6oE7E6f6ZHYgEm8KCTcQzBMMJ_1B8Om', logo: 'dicoding' },
      { title: 'Gemini for Education (NotebookLM)', issuer: 'Google (Gemini Educator)', date: 'Mar 2026', driveId: '1tLBjMst_PgGTWeE5N6YW1SwYjs9oUSQp', logo: 'google' },
      { title: 'Gemini Certified University Student', issuer: 'Google', date: 'Feb 2026', driveId: '1-EoMVBlpYIK2aigrlHZfHZDwNVO0ztwZ', logo: 'google' },
      { title: 'Introduction to AI', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1aehpqpOpo0MyOoV75JvVN4C73H7IzigX', logo: 'google' },
      { title: 'Maximize Productivity With AI Tools', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '176mcAQWDzj6rz8xDFL80yXQsvVF49mpF', logo: 'google' },
      { title: 'Discover the Art of Prompting', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1BBvC0eJQMHeBgJBwn7mr9RDftMGWamNg', logo: 'google' },
      { title: 'Stay Ahead of the AI Curve', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1R7FcNRRHDEINq6bzU8Z04AJkaoRqcYN3', logo: 'google' },
      { title: 'Use AI Responsibly', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '195pJuCwXSejumV2u9Skmj4RqG7AKUiD8', logo: 'google' }
    ]
  },
  {
    category: 'Administration & Management (14+)',
    items: [
      { title: 'Practical Office Advance (BNSP)', issuer: 'BNSP / LSP BBPVP Bandung', date: 'Oct 2026', driveId: '1QA9HaGQOZYI8od8jTsiybCjZxA6AB6bU', logo: 'bnsp' },
      { title: 'Google Project Management Professional Certificate', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '17tn3PleqgrXV0BUhZxPjVHeVqWe2TSOo', logo: 'google' },
      { title: 'Agile Project Management', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1QBoFPo5Xx8-28vsh5k_4GeG9NyiLSDjo', logo: 'google' },
      { title: 'Project Execution: Running the Project', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1iPHtNRYgizTkD2HQjyE0n_w3miCQ1c1Y', logo: 'google' },
      { title: 'Project Planning: Putting It All Together', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1A1tOk3z-JPnjUlSjFll0PiJHjHBapG_b', logo: 'google' },
      { title: 'Project Initiation: Starting a Successful Project', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1EcJX836kFshV1CU3q54au-HIExNhN2ro', logo: 'google' },
      { title: 'Foundations of Project Management', issuer: 'Google / Coursera', date: 'Nov 2025', driveId: '1FSFxwWvI2tAuip3jWl9dJYw4eaHizwCS', logo: 'google' },
      { title: 'Capstone: Applying Project Management', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '1IEk4lzE89ux3HEX7ZGAFyKmT0ftanKSB', logo: 'google' },
      { title: 'Final Courses Project Management (Fresh Graduate Academy)', issuer: 'Komdigi', date: 'Dec 2025', driveId: '1HfnUuNATIkp5W65D9LNg_cyXasb72v6O', logo: 'komdigi' },
      { title: 'Intermediate Project Management (FGA)', issuer: 'Komdigi', date: 'Dec 2025', driveId: '1gg0YTIVdmHxEGc_4JwaIpfbyNB5FFRs6', logo: 'komdigi' },
      { title: 'Fundamental Project Management (FGA)', issuer: 'Komdigi', date: 'Nov 2025', driveId: '1sOSO8hFfNEUgawCOuJYtmsAhGIddy743', logo: 'komdigi' },
      { title: 'Leadership & Soft Skills Development Class', issuer: 'FISIPOL UGM', date: '2023', driveId: '1uS-njGdqPNWcU1JD0IqyyUQVe-cwGat4', logo: 'ugm' },
      { title: 'Basic Leadership Bootcamp', issuer: 'Pemimpin.id & Indika Foundation', date: 'Feb 2023', driveId: '1zSIBcvD1RhNmbtCGFzMSWYbQBKVcdJPO', logo: 'leadid' },
      { title: 'Leadership School 2022 (A Grades)', issuer: 'BEM Gama FIB Unpad', date: 'Jul 2022', driveId: '1ldGPNlqaCm_SbZx11J4vai1ltpFQBoGK', logo: 'unpad' }
    ]
  },
  {
    category: 'Digital Marketing, Writing & Communication (9+)',
    items: [
      { title: 'Digital Marketing Competency (BNSP)', issuer: 'LSP SDM TIK', date: 'Feb 2026', driveId: '1CxG356UJsN8XBpAobGn_Z1KMGw0B1rUR', logo: 'bnsp' },
      { title: 'Digital Marketing Competency (BNSP)', issuer: 'BNSP / LSP TDDI', date: 'Jun 2026', driveId: '1YOM54Mwo_46n-013oEvLImF3rsDLGNw_', logo: 'bnsp' },
      { title: 'Social Media Marketing Optimization (SMMO)', issuer: 'BNSP / LSP BBPVP Bandung', date: 'Dec 2025', driveId: '1eyxfxyLi8oKlR3fK0q02O5cr5Oxpah05', logo: 'bnsp' },
      { title: 'Digital Marketing', issuer: 'Disnaker Kab. Bandung', date: 'May 2026', driveId: '1dU4vHaAA-SjeMMxprHGMa3GFM9zd15bB', logo: 'kemendikbud' },
      { title: 'Social Media Content Production with AI', issuer: 'Komdigi', date: 'Oct 2025', driveId: '15hDKb9-myZX4qRAWNuokX1WZZAqnWKvL', logo: 'komdigi' },
      { title: 'Social Media Management for Digital Brands', issuer: 'Komdigi', date: 'Oct 2025', driveId: '1ZSyZq1Kn1-sYuqmQUBXyL5mvQhiznQYy', logo: 'komdigi' },
      { title: 'Building Strategies for Online Business Success', issuer: 'Komdigi', date: 'Oct 2025', driveId: '15hX72uXaPiy6cA45GgwtVxxZjQZfGV1H', logo: 'komdigi' },
      { title: 'News Writing Foundation', issuer: 'Komdigi', date: 'Oct 2025', driveId: '1Gm3lmKxwgyan0lcR7Njyd-Ku2-u2Qh6D', logo: 'komdigi' },
      { title: 'Accelerate Your Job Search with AI', issuer: 'Google via Coursera', date: 'Nov 2025', driveId: '17YcO85e4jF6ZlngOUvbyKO8emwUMO2-k', logo: 'google' }
    ]
  },
  {
    category: 'Organizational & Committee Experience (13+)',
    items: [
      { title: 'Teaching Assistant (Kampus Mengajar Batch 7)', issuer: 'Kemendikbudristek', date: 'Feb 2024 - Jun 2024', driveId: '1zX2h_4VSUFr5HC7sDld3lvHMRyXQvFOO', logo: 'kemendikbud' },
      { title: 'Staff of Innovation, Academic & Achievement Dept.', issuer: 'BEM Kema Unpad', date: '2023 - 2024', driveId: '1-3CjewkbwvpflBdaopzpctmqgpUEAdNf', logo: 'unpad' },
      { title: 'Head of Event Division (AI-Talks National)', issuer: 'BEM Kema Unpad', date: 'Oct 2023', driveId: '1zjhR2J4tge8ssmPQutuDLxDeDl4GhGW4', logo: 'unpad' },
      { title: 'Helpdesk Volunteer (PIMNAS 36)', issuer: 'Universitas Padjadjaran', date: 'Nov 2023', driveId: '121KiCyvrcgRkYhcrPSjWIzzWt7DddyOL', logo: 'unpad' },
      { title: 'Assistant Lecturer / Facilitator', issuer: 'Universitas Padjadjaran', date: '2023', driveId: '1YViUmZDMDE_pvexahEyZvzufNC5_VOiJ', logo: 'unpad' },
      { title: 'Bootcamp Facilitator', issuer: 'LeadID', date: 'Mar 2023', driveId: '16Wu7sPoMWqI3nXKH3-yWr0S3g0nC0p9h', logo: 'leadid' },
      { title: 'Vice Project Officer & PDD (Madrasah Ar-Riasah)', issuer: 'HIMASA Unpad', date: '2022', driveId: '1AxGccNbgAGhSp9KebYzGAHs70woN3Nk2', logo: 'unpad' },
      { title: 'Staff PDD (Madrasah Ar-Riasah)', issuer: 'HIMASA Unpad', date: '2022', driveId: '1Avdy6iLAjAIvY3cz-SgQN9xrQoMrXAS0', logo: 'unpad' },
      { title: 'Facilitator (PRABU & Opera Budaya)', issuer: 'BEM Kema Unpad / BEM FIB Unpad', date: '2022', driveId: '1xomOKv_UiIt1Ka_bvgqZpurqbzqKl9kk', logo: 'unpad' },
      { title: 'Coaching Development Dept. Staff', issuer: 'KMMK Syamil Unpad', date: '2022', driveId: '1-5WL9daRBZ9Fg0J8lId2C-nU15HnMBs7', logo: 'unpad' },
      { title: 'KPSDM Dept. Staff', issuer: 'HIMASA Unpad', date: '2021 - 2022', driveId: '1lZcF6OfAYa4rlmrEQkrhInaLxS1SOFKL', logo: 'unpad' },
      { title: 'Event Division Volunteer (Arab Fest)', issuer: 'Himasa Unpad', date: 'Oct 2021', driveId: '1HSUtDo_-Mz-KN5grhK3pciR3eSCZpoCn', logo: 'unpad' }
    ]
  }
];

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'Email', value: 'muhamadfikri2704@gmail.com', href: 'mailto:muhamadfikri2704@gmail.com', icon: 'Mail' },
  { label: 'Location', value: 'Bandung, West Java, Indonesia', icon: 'MapPin' },
  { label: 'LinkedIn', value: 'muhamadfikri27', href: 'https://www.linkedin.com/in/muhamadfikri27', icon: 'Linkedin' },
  { label: 'Instagram', value: '@mhmdfkr_', href: 'https://instagram.com/mhmdfkr_', icon: 'Instagram' },
  { label: 'GitHub', value: 'mhmdfkri', href: 'https://github.com/mhmdfkri', icon: 'Github' },
];

export const LOGOS: Record<string, string> = {
  unpad: '/logos/logo_unpad.png',
  ugm: '/logos/logo_ugm.png',
  bnsp: '/logos/logo_bnsp.png',
  kemendikbud: '/logos/logo_kemdikbud.png',
  google: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg',
  dicoding: '/logos/logo_dicoding.jpg',
  coursera: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_Official.svg',
  leadid: 'https://leadersacademy.id/wp-content/uploads/2021/04/cropped-Logo-LAI-1.png',
  microsoft: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
  aws: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
  komdigi: '/logos/logo_komdigi.png'
};
