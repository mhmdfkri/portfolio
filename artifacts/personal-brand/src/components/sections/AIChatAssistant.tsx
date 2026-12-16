import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, Send, X } from 'lucide-react';
import { Language } from '@/data/translations';

interface AIChatAssistantProps {
  language: Language;
}

interface LocalResponse {
  keywords: string[];
  response: string;
}

const CHAT_TRANSLATIONS: Record<Language, {
  greeting: string;
  header: string;
  placeholder: string;
  thinking: string;
  defaultResponse: string;
  responses: LocalResponse[];
}> = {
  en: {
    greeting: "Hi! I'm Fikri's AI assistant 👋 Ask me about his ML/AI projects, skills, certifications, digital marketing work, education, or how to contact him!",
    header: "Fikri's Assistant",
    placeholder: "Ask about skills, projects, certs...",
    thinking: "Typing...",
    defaultResponse: "I'm Fikri's AI Assistant. You can ask me about:\n\n• 🧠 **AI & ML Engineering** (Churn Prediction, CNN, NLP, ETL Pipelines)\n• 📈 **Digital Marketing** (BNSP SMMO, 43.28% Engagement Boost)\n• 🤖 **AI & Prompt Engineering** (Google AI, Azure AI, Dicoding)\n• 📋 **Project Management** (Google Certified PM, Agile/Scrum)\n• 🎓 **Education** (UNPAD Magna Cum Laude, 3.83 GPA)\n• 🏛️ **Leadership & Organizations** (BEM Kema UNPAD, LeadID)\n• 📞 **Contact & Social Media**\n\nWhat would you like to know?",
    responses: [
      {
        keywords: ['machine learning', 'ml', 'scikit', 'sklearn', 'random forest', 'logistic regression', 'churn', 'classification', 'clustering', 'segmentation', 'k-means', 'kmeans', 'pca', 'rfm', 'supervised', 'unsupervised'],
        response: "Fikri has hands-on experience building real ML systems:\n\n• 🔮 **Churn Prediction Pipeline**: Scikit-Learn (Random Forest & Logistic Regression), MLflow tracking, deployed as REST API. Achieved **91% accuracy & 0.89 AUC-ROC**, cutting manual detection effort by 80%.\n• 📊 **Customer Segmentation**: K-Means clustering on RFM transaction features + PCA. Identified 5 customer segments that improved campaign conversion by **35%**.\n\nHe is certified in Machine Learning via **Dicoding Indonesia** ('Building Machine Learning Systems' & 'Machine Learning for Beginners')."
      },
      {
        keywords: ['deep learning', 'cnn', 'neural network', 'tensorflow', 'keras', 'computer vision', 'image', 'classification', 'mobilenet', 'transfer learning', 'opencv'],
        response: "Fikri built a **Multi-Class Image Classification** system using Deep Learning:\n\n• 🖼️ Designed a CNN with **TensorFlow/Keras**, using data augmentation, dropout regularization, and transfer learning from **MobileNetV2**\n• Achieved **94.7% classification accuracy**\n• Reduced defect inspection time by **70%** and scaled to process **10,000+ images/day**\n\nHe is certified in **Fundamental Deep Learning** (Dicoding Indonesia)."
      },
      {
        keywords: ['nlp', 'natural language', 'sentiment', 'bert', 'indobert', 'transformer', 'huggingface', 'text classification', 'nltk', 'flask', 'language processing', 'analisis sentimen'],
        response: "Fikri combined his **Arabic Linguistics degree** with NLP engineering:\n\n• 💬 Built a **Multilingual Sentiment Analysis System** using HuggingFace Transformers & IndoBERT (fine-tuned for Bahasa Indonesia)\n• Achieved **92% sentiment classification accuracy**\n• Processes **5,000+ reviews/hour**, cutting manual review time from 3 days to under 2 hours\n• Served via **Flask API**\n\nHis linguistics background gives him a structural (not just statistical) understanding of language, a rare edge in NLP."
      },
      {
        keywords: ['etl', 'data engineering', 'pipeline', 'airflow', 'bigquery', 'postgresql', 'postgres', 'data pipeline', 'warehouse', 'extraction', 'transformation'],
        response: "Fikri designed and automated a production-grade **ETL Pipeline**:\n\n• ⚙️ **Apache Airflow** for orchestration, **Python** for extraction & transformation\n• Loads clean data into **PostgreSQL** and **Google BigQuery** with automated error alerting\n• Handles **2M+ rows/day** with zero manual intervention\n• Reduced daily data prep time from **6 hours → 15 minutes**\n\nThis showcases his Data Engineer & ETL Developer skill set."
      },
      {
        keywords: ['mlops', 'mlflow', 'deployment', 'api', 'rest api', 'model versioning', 'orchestration', 'monitoring', 'production'],
        response: "Fikri bridges ML science and production engineering (MLOps):\n\n• 📦 **MLflow** for experiment tracking & model versioning\n• 🚀 Model deployment as **REST APIs** for real-world consumption\n• 🔄 **Apache Airflow** for pipeline orchestration\n• ✅ Ensures ML models are reproducible, monitored, and scalable in production\n\nHis churn prediction pipeline reduced manual detection effort by **80%** through full MLOps automation."
      },
      {
        keywords: ['cert', 'sertifikat', 'lisensi', 'credential', 'arsip', 'archive', 'kursus', 'training', 'pelatihan', 'certification', 'dicoding', 'komdigi'],
        response: "Fikri has completed **72+ professional certifications and licenses**. Key highlights:\n\n• 📈 **Digital Marketing Competency & SMMO (BNSP)**\n• 📋 **Google Project Management Professional Certificate** (Agile & Scrum)\n• 🤖 **Google AI Essentials**\n• 🧠 **Building Machine Learning Systems** (Dicoding)\n• 🖼️ **Fundamental Deep Learning** (Dicoding)\n• ☁️ **Gen AI on AWS & Microsoft Azure** (Dicoding)\n• 📊 **Data Science with Microsoft Fabric** (Dicoding)\n• ⚙️ **Fundamental Data Processing** (Dicoding)\n\nClick any cert card in the Certifications section to preview the actual certificate!"
      },
      {
        keywords: ['python', 'programming', 'coding', 'code', 'pandas', 'numpy', 'matplotlib', 'skill', 'tech stack', 'tools', 'technology'],
        response: "Fikri's core technical stack includes:\n\n• 🐍 **Python** (Pandas, NumPy, Matplotlib, Scikit-Learn, TensorFlow/Keras)\n• 🤗 **HuggingFace Transformers** (BERT, IndoBERT)\n• ⚙️ **Apache Airflow**, **MLflow**\n• 🗄️ **PostgreSQL**, **Google BigQuery**\n• ☁️ **AWS** (Cloud Basics & Gen AI), **Microsoft Azure** (Gen AI)\n• 📊 **Looker Studio** (data visualization & dashboards)\n• 🧪 **Microsoft Fabric** (Data Science)\n\nAlongside technical skills, he's also proficient in content tools like Canva, CapCut, Buffer, and Google Workspace."
      },
      {
        keywords: ['unpad', 'padjadjaran', 'kuliah', 'universitas', 'pendidikan', 'school', 'edu', 'lulus', 'sastra', 'arab', 'gpa', 'ipk', 'skripsi', 'major', 'linguistic'],
        response: "Muhamad Fikri graduated **Magna Cum Laude** from **Universitas Padjadjaran (UNPAD)** with a Bachelor's in Arabic Linguistics, finishing in 3.8 years with a **3.83/4.00 GPA**. His deep study of language syntax and grammar structures gives him a unique structural thinking ability, directly applied to writing precise AI prompts and building NLP systems."
      },
      {
        keywords: ['digital marketing', 'marketing', 'pemasaran', 'sosmed', 'sosial media', 'engagement', 'growth', 'pengikut', 'follower', 'diajarin', 'neko', 'creative', 'content', 'seo'],
        response: "Fikri works as a **Digital Marketing Specialist** and co-founded *diajarin Education* and *Creative Neko*. His track record:\n\n• 📈 Boosted client social media **engagement rate by 43.28%** in under 2 months\n• 👥 Acquired **12,900+ organic followers** across Instagram, LINE, and YouTube\n• ✍️ Certified in **BNSP Digital Marketing** and **Social Media Marketing Optimization (SMMO)**\n\nHe uses a data-driven approach: A/B testing captions, analyzing Looker Studio dashboards, and automating scheduling via Buffer."
      },
      {
        keywords: ['ai', 'prompt', 'llm', 'generative', 'kecerdasan buatan', 'gpt', 'gemini', 'rekayasa', 'essentials', 'azure', 'model', 'prompt engineering'],
        response: "Fikri specializes in **AI & Prompt Engineering** with a linguistic edge:\n\n• 🔤 His Arabic Linguistics degree helps him understand how language structure maps to AI model behavior\n• 🤖 Writes precise, logically-structured prompts for GPT, Gemini, and other LLMs\n• ✅ Holds **14+ AI certifications** including Google AI Essentials, Azure Gen AI, and Dicoding AI series\n• ⚡ Helps teams automate content creation, research, and data workflows with AI"
      },
      {
        keywords: ['project manager', 'agile', 'scrum', 'pm', 'manajemen proyek', 'kemendikbud', 'kampus mengajar', 'koordinator', 'management'],
        response: "Fikri is a **Google-certified Project Manager** experienced in Agile and Scrum. He coordinated a national literacy campaign for the **Ministry of Education (Kemendikbudristek)** under Kampus Mengajar, guiding **100+ students** and producing **90+ official SOPs, decrees, and guidelines** with zero formatting errors."
      },
      {
        keywords: ['ugm', 'gajah mada', 'leadership', 'kepemimpinan', 'leadid', 'organisasi', 'bem', 'himasa', 'syamil', 'panitia', 'committee', 'kepanitiaan', 'fisipol'],
        response: "Fikri has solid leadership and organizational experience:\n\n• 🎓 **Leadership & Soft Skills Development** (FISIPOL UGM)\n• 🚀 **Basic Leadership Bootcamp** (LeadID & Indika Foundation)\n• 🏛️ **BEM Kema UNPAD** (Staff of Innovation, Academic & Achievement Dept.)\n• 🗣️ **AI-Talks National** (Head of Event Division)\n• 🗓️ **Madrasah Ar-Riasah** (Vice Project Officer)\n\nHe has coordinated volunteer teams and managed budgets for campus-scale events!"
      },
      {
        keywords: ['kontak', 'contact', 'telepon', 'email', 'linkedin', 'github', 'instagram', 'hubungi', 'no hp', 'phone', 'mail', 'whatsapp', 'wa', 'social', 'media'],
        response: "You can reach Muhamad Fikri here:\n\n• 📞 Phone/WhatsApp: **+62 895-3721-07706**\n• ✉️ Email: **muhamadfikri2704@gmail.com**\n• 💼 LinkedIn: [muhamadfikri27](https://www.linkedin.com/in/muhamadfikri27)\n• 📸 Instagram: [@mhmdfkr_](https://instagram.com/mhmdfkr_)\n• 💻 GitHub: [mhmdfkri](https://github.com/mhmdfkri)"
      },
      {
        keywords: ['cv', 'biodata', 'resume', 'riwayat', 'dokumen', 'portofolio', 'portfolio', 'kerja', 'siapa', 'about', 'background', 'who'],
        response: "Muhamad Fikri is a multidisciplinary professional combining **AI/ML Engineering, NLP, Data Engineering, Digital Marketing, and Project Management**.\n\n🎓 Magna Cum Laude from UNPAD (Linguistics, GPA 3.83)\n🧠 Builds ML pipelines, CNNs, NLP systems, and ETL automation\n📈 Grew client social media by 12,900+ followers with 43.28% engagement boost\n📋 Google-certified Project Manager (Agile & Scrum)\n🏆 72+ professional certifications\n\nDownload his full CV using the **'Get My CV'** button at the top of the page!"
      }
    ]
  },
  id: {
    greeting: "Halo! Saya asisten AI Fikri 👋 Tanyakan tentang proyek ML/AI, keahlian, sertifikasi, marketing digitalnya, atau cara menghubunginya!",
    header: "Asisten Fikri",
    placeholder: "Tanyakan tentang skill, proyek, sertifikat...",
    thinking: "Sedang mengetik...",
    defaultResponse: "Saya asisten AI Fikri. Silakan tanyakan tentang:\n\n• 🧠 **AI & ML Engineering** (Prediksi Churn, CNN, NLP, Pipeline ETL)\n• 📈 **Pemasaran Digital** (BNSP SMMO, Kenaikan Engagement 43.28%)\n• 🤖 **Prompt Engineering** (Google AI, Azure AI, Dicoding)\n• 📋 **Manajemen Proyek** (Google PM, Agile/Scrum)\n• 🎓 **Pendidikan** (UNPAD Magna Cum Laude, IPK 3.83)\n• 🏛️ **Kepemimpinan & Organisasi** (BEM Kema UNPAD, LeadID)\n• 📞 **Kontak & Media Sosial**\n\nApa yang ingin Anda ketahui?",
    responses: [
      {
        keywords: ['machine learning', 'ml', 'scikit', 'sklearn', 'random forest', 'logistic regression', 'churn', 'classification', 'clustering', 'segmentasi', 'k-means', 'kmeans', 'pca', 'rfm', 'supervised', 'unsupervised'],
        response: "Fikri memiliki pengalaman nyata membangun sistem ML:\n\n• 🔮 **Pipeline Prediksi Churn**: Scikit-Learn (Random Forest & Logistic Regression), pelacakan MLflow, di-deploy sebagai REST API. Mencapai **akurasi 91% & AUC-ROC 0.89**, memotong upaya deteksi manual sebesar 80%.\n• 📊 **Segmentasi Pelanggan**: K-Means clustering pada fitur RFM transaksi + PCA. Menemukan 5 segmen pelanggan yang meningkatkan konversi kampanye sebesar **35%**.\n\nIa bersertifikasi Machine Learning dari **Dicoding Indonesia** ('Membangun Sistem ML' & 'ML untuk Pemula')."
      },
      {
        keywords: ['deep learning', 'cnn', 'neural network', 'tensorflow', 'keras', 'computer vision', 'gambar', 'image', 'klasifikasi', 'mobilenet', 'transfer learning', 'opencv'],
        response: "Fikri membangun sistem **Klasifikasi Gambar Multi-Kelas** menggunakan Deep Learning:\n\n• 🖼️ Merancang CNN dengan **TensorFlow/Keras**, augmentasi data, dropout regularization, dan transfer learning dari **MobileNetV2**\n• Mencapai **akurasi klasifikasi 94.7%**\n• Mengurangi waktu inspeksi cacat sebesar **70%** dan memproses **10.000+ gambar/hari**\n\nIa bersertifikasi **Fundamental Deep Learning** (Dicoding Indonesia)."
      },
      {
        keywords: ['nlp', 'natural language', 'sentimen', 'sentiment', 'bert', 'indobert', 'transformer', 'huggingface', 'text classification', 'nltk', 'flask', 'pemrosesan bahasa'],
        response: "Fikri memadukan **gelar Linguistik Arab** dengan engineering NLP:\n\n• 💬 Membangun **Sistem Analisis Sentimen Multibahasa** menggunakan HuggingFace Transformers & IndoBERT (fine-tuned untuk Bahasa Indonesia)\n• Mencapai **akurasi 92%**\n• Memproses **5.000+ ulasan/jam**, memangkas waktu review manual dari 3 hari menjadi kurang dari 2 jam\n• Disajikan via **Flask API**\n\nLatar belakang linguistiknya memberi pemahaman struktural bahasa yang jarang dimiliki NLP engineer lain."
      },
      {
        keywords: ['etl', 'data engineering', 'pipeline', 'airflow', 'bigquery', 'postgresql', 'postgres', 'data pipeline', 'warehouse', 'ekstraksi', 'transformasi'],
        response: "Fikri merancang dan mengotomatiskan **Pipeline ETL** skala produksi:\n\n• ⚙️ **Apache Airflow** untuk orkestrasi, **Python** untuk ekstraksi & transformasi\n• Data bersih dimuat ke **PostgreSQL** dan **Google BigQuery** dengan alert otomatis\n• Menangani **2 juta+ baris/hari** tanpa intervensi manual\n• Mengurangi waktu persiapan data dari **6 jam → 15 menit**"
      },
      {
        keywords: ['mlops', 'mlflow', 'deployment', 'api', 'rest api', 'model versioning', 'orkestrasi', 'monitoring', 'produksi', 'deploy'],
        response: "Fikri menjembatani data science dan production engineering (MLOps):\n\n• 📦 **MLflow** untuk pelacakan eksperimen & versioning model\n• 🚀 Deployment model sebagai **REST API**\n• 🔄 **Apache Airflow** untuk orkestrasi pipeline\n• ✅ Memastikan model ML dapat direproduksi, dipantau, dan diskalakan\n\nPipeline prediksi churnnya mengurangi intervensi manual sebesar **80%** melalui otomatisasi MLOps penuh."
      },
      {
        keywords: ['cert', 'sertifikat', 'lisensi', 'credential', 'arsip', 'archive', 'kursus', 'training', 'pelatihan', 'sertifikasi', 'dicoding', 'komdigi'],
        response: "Fikri memiliki **72+ sertifikat pelatihan dan lisensi profesional**. Yang utama:\n\n• 📈 **Kompetensi Digital Marketing & SMMO (BNSP)**\n• 📋 **Google Project Management Professional Certificate** (Agile & Scrum)\n• 🤖 **Google AI Essentials**\n• 🧠 **Membangun Sistem Machine Learning** (Dicoding)\n• 🖼️ **Fundamental Deep Learning** (Dicoding)\n• ☁️ **Gen AI on AWS & Microsoft Azure** (Dicoding)\n• 📊 **Data Science with Microsoft Fabric** (Dicoding)\n\nKlik kartu sertifikat di bagian Sertifikasi untuk melihat preview langsung dari Google Drive!"
      },
      {
        keywords: ['python', 'programming', 'coding', 'code', 'pandas', 'numpy', 'matplotlib', 'skill', 'tech stack', 'tools', 'teknologi', 'keahlian'],
        response: "Tech stack utama Fikri:\n\n• 🐍 **Python** (Pandas, NumPy, Matplotlib, Scikit-Learn, TensorFlow/Keras)\n• 🤗 **HuggingFace Transformers** (BERT, IndoBERT)\n• ⚙️ **Apache Airflow**, **MLflow**\n• 🗄️ **PostgreSQL**, **Google BigQuery**\n• ☁️ **AWS** & **Microsoft Azure** (Gen AI)\n• 📊 **Looker Studio** (visualisasi & dashboard)\n• 🧪 **Microsoft Fabric** (Data Science)"
      },
      {
        keywords: ['unpad', 'padjadjaran', 'kuliah', 'universitas', 'pendidikan', 'school', 'edu', 'lulus', 'sastra', 'arab', 'gpa', 'ipk', 'skripsi', 'jurusan', 'linguistik'],
        response: "Muhamad Fikri lulus **Magna Cum Laude** dari **Universitas Padjadjaran (UNPAD)** Jurusan Linguistik Arab dengan **IPK 3.83/4.00** dalam 3.8 tahun. Pemahaman mendalam tentang sintaksis dan tata bahasa memberinya kemampuan berpikir struktural yang langsung diterapkan pada penulisan prompt AI dan pembangunan sistem NLP."
      },
      {
        keywords: ['digital marketing', 'marketing', 'pemasaran', 'sosmed', 'sosial media', 'engagement', 'growth', 'pengikut', 'follower', 'diajarin', 'neko', 'creative', 'konten', 'content', 'seo'],
        response: "Fikri bekerja sebagai **Spesialis Pemasaran Digital** dan mendirikan *diajarin Education* & *Creative Neko*:\n\n• 📈 Meningkatkan **engagement rate klien sebesar 43.28%** dalam kurang dari 2 bulan\n• 👥 Menjaring **12.900+ pengikut organik** di Instagram, LINE, dan YouTube\n• ✍️ Bersertifikasi **BNSP Digital Marketing** dan **SMMO**\n\nPendekatannya berbasis data: A/B testing caption, analisis dashboard Looker Studio, dan penjadwalan otomatis via Buffer."
      },
      {
        keywords: ['ai', 'prompt', 'llm', 'generative', 'kecerdasan buatan', 'gpt', 'gemini', 'rekayasa', 'essentials', 'azure', 'model'],
        response: "Fikri mengkhususkan diri pada **AI & Prompt Engineering**:\n\n• 🔤 Gelar Linguistik Arab membantunya memahami cara kerja bahasa dalam model AI\n• 🤖 Menulis prompt yang logis dan terstruktur untuk GPT, Gemini, dan LLM lainnya\n• ✅ Memiliki **14+ sertifikasi AI** termasuk Google AI Essentials, Azure Gen AI, dan seri Dicoding AI\n• ⚡ Membantu tim mengotomatisasi pembuatan konten, riset, dan alur data dengan AI"
      },
      {
        keywords: ['project manager', 'agile', 'scrum', 'pm', 'manajemen proyek', 'kemendikbud', 'kampus mengajar', 'koordinator'],
        response: "Fikri adalah **Google-certified Project Manager** yang menguasai Agile & Scrum. Ia mengkoordinasikan program literasi nasional **Kemendikbudristek** (Kampus Mengajar), membimbing **100+ siswa**, dan memproduksi **90+ SOP, SK, dan panduan resmi** tanpa kesalahan format."
      },
      {
        keywords: ['ugm', 'gajah mada', 'leadership', 'kepemimpinan', 'leadid', 'organisasi', 'bem', 'himasa', 'syamil', 'panitia', 'committee', 'fisipol'],
        response: "Pengalaman kepemimpinan dan organisasi Fikri:\n\n• 🎓 **Leadership & Soft Skills Development** (FISIPOL UGM)\n• 🚀 **Basic Leadership Bootcamp** (LeadID & Indika Foundation)\n• 🏛️ **BEM Kema UNPAD** (Staf Dept. Inovasi, Akademik & Prestasi)\n• 🗣️ **AI-Talks National** (Kepala Divisi Acara)\n• 🗓️ **Madrasah Ar-Riasah** (Vice Project Officer)"
      },
      {
        keywords: ['kontak', 'contact', 'telepon', 'email', 'linkedin', 'github', 'instagram', 'hubungi', 'no hp', 'phone', 'mail', 'whatsapp', 'wa', 'sosmed', 'sosial'],
        response: "Hubungi Muhamad Fikri langsung di:\n\n• 📞 Telepon/WA: **+62 895-3721-07706**\n• ✉️ Email: **muhamadfikri2704@gmail.com**\n• 💼 LinkedIn: [muhamadfikri27](https://www.linkedin.com/in/muhamadfikri27)\n• 📸 Instagram: [@mhmdfkr_](https://instagram.com/mhmdfkr_)\n• 💻 GitHub: [mhmdfkri](https://github.com/mhmdfkri)"
      },
      {
        keywords: ['cv', 'biodata', 'resume', 'riwayat', 'dokumen', 'portofolio', 'portfolio', 'kerja', 'siapa', 'latar', 'belakang', 'about'],
        response: "Muhamad Fikri adalah profesional multidisipliner yang memadukan **AI/ML Engineering, NLP, Data Engineering, Digital Marketing, dan Manajemen Proyek**.\n\n🎓 Magna Cum Laude UNPAD (Linguistik, IPK 3.83)\n🧠 Membangun pipeline ML, CNN, sistem NLP, dan otomatisasi ETL\n📈 Menaikkan 12.900+ followers dengan engagement +43.28%\n📋 Google-certified Project Manager (Agile & Scrum)\n🏆 72+ sertifikat profesional\n\nUnduh CV lengkapnya via tombol **'Unduh CV'** di bagian atas halaman!"
      }
    ]
  },
  ja: {
    greeting: "こんにちは！フィクリのAIアシスタントです 👋 ML/AIプロジェクト、スキル、資格、マーケティング実績、連絡先など、何でも聞いてください！",
    header: "フィクリのアシスタント",
    placeholder: "スキル、プロジェクト、資格について質問...",
    thinking: "入力中...",
    defaultResponse: "私はフィクリのAIアシスタントです。以下について質問できます：\n\n• 🧠 **AI・MLエンジニアリング**（解約予測、CNN、NLP、ETLパイプライン）\n• 📈 **デジタルマーケティング**（BNSP認定、エンゲージメント43.28%増）\n• 🤖 **プロンプトエンジニアリング**（Google AI、Azure AI、Dicoding）\n• 📋 **プロジェクト管理**（Google認定PM、アジャイル/スクラム）\n• 🎓 **学歴**（UNPAD首席卒業、GPA 3.83）\n• 🏛️ **リーダーシップ・組織活動**（BEM Kema UNPAD、LeadID）\n• 📞 **連絡先・各種SNS**\n\nどのようなことについて知りたいですか？",
    responses: [
      {
        keywords: ['machine learning', 'ml', 'scikit', 'sklearn', 'random forest', 'churn', '解約', 'clustering', 'segmentation', 'セグメント', 'k-means', 'pca', 'rfm', 'supervised', 'unsupervised'],
        response: "Fikriは実際のMLシステムを構築した経験があります：\n\n• 🔮 **解約予測パイプライン**: Scikit-Learn（ランダムフォレスト＆ロジスティック回帰）、MLflow追跡、REST APIとしてデプロイ。**精度91%・AUC-ROC 0.89**を達成、手動検出工数を80%削減。\n• 📊 **顧客セグメンテーション**: トランザクションデータのRFM特徴量にK-Meansクラスタリング＋PCA。5つのセグメントを特定し、キャンペーンのコンバージョン率を**35%向上**。\n\n**Dicoding Indonesia**でのML資格を保有。"
      },
      {
        keywords: ['deep learning', 'cnn', 'neural network', 'tensorflow', 'keras', 'computer vision', '画像', 'image', '分類', 'mobilenet', 'transfer learning'],
        response: "Fikriはディープラーニングで**マルチクラス画像分類システム**を構築しました：\n\n• 🖼️ **TensorFlow/Keras**でCNNを設計、データ拡張・ドロップアウト・**MobileNetV2**による転移学習を活用\n• **分類精度94.7%**を達成\n• 不良品検査時間を**70%短縮**し、**1日1万枚以上**を自動処理\n\n**Fundamental Deep Learning**（Dicoding Indonesia）資格を保有。"
      },
      {
        keywords: ['nlp', 'natural language', 'sentiment', '感情分析', 'bert', 'indobert', 'transformer', 'huggingface', 'text', 'nltk', 'flask', '自然言語'],
        response: "Fikriは**アラビア語言語学の学位**をNLPエンジニアリングに融合させました：\n\n• 💬 HuggingFace Transformers＆IndoBERT（Bahasa Indonesia向けにファインチューニング）を使用した**多言語感情分析システム**を構築\n• **精度92%**を達成\n• **毎時5,000件以上**のレビューを処理、手動レビュー時間を3日間→2時間未満に短縮\n• **Flask API**で提供\n\n言語学的背景が、統計を超えた構造的な言語理解という希少な強みを与えています。"
      },
      {
        keywords: ['etl', 'data engineering', 'pipeline', 'airflow', 'bigquery', 'postgresql', 'postgres', 'データパイプライン', 'ウェアハウス'],
        response: "Fikriは本番グレードの**ETLパイプライン**を設計・自動化しました：\n\n• ⚙️ **Apache Airflow**でオーケストレーション、**Python**でデータ抽出・変換\n• クリーンデータを**PostgreSQL**と**Google BigQuery**に投入、自動エラーアラート付き\n• 手動介入ゼロで**1日200万行以上**を処理\n• データ準備時間を**6時間 → 15分**に短縮"
      },
      {
        keywords: ['mlops', 'mlflow', 'deployment', 'api', 'rest api', 'model', 'monitoring', '本番', 'デプロイ'],
        response: "FikriはMLサイエンスと本番エンジニアリングを橋渡しします（MLOps）：\n\n• 📦 **MLflow**で実験追跡＆モデルバージョニング\n• 🚀 モデルを**REST API**としてデプロイ\n• 🔄 **Apache Airflow**でパイプラインをオーケストレーション\n• ✅ MLモデルの再現性・監視可能性・スケーラビリティを確保\n\n解約予測パイプラインによって手動介入を**80%削減**。"
      },
      {
        keywords: ['cert', 'sertifikat', 'credential', '資格', '証明書', 'training', 'dicoding', 'komdigi'],
        response: "Fikriは**72以上の資格・修了証明**を持っています：\n\n• 📈 **デジタルマーケティング能力＆SMMO（BNSP認定）**\n• 📋 **Googleプロジェクトマネジメント認定**（アジャイル＆スクラム）\n• 🤖 **Google AI Essentials**\n• 🧠 **機械学習システムの構築**（Dicoding）\n• 🖼️ **Fundamental Deep Learning**（Dicoding）\n• ☁️ **AWS＆Azure Gen AI**（Dicoding）\n• 📊 **Microsoft Fabricでのデータサイエンス**（Dicoding）\n\n資格カードをクリックするとGoogleドライブで実物をプレビューできます！"
      },
      {
        keywords: ['python', 'programming', 'coding', 'code', 'pandas', 'skill', 'tech', 'tools', 'スキル', 'ツール', '技術'],
        response: "Fikriの主要なテックスタック：\n\n• 🐍 **Python**（Pandas, NumPy, Matplotlib, Scikit-Learn, TensorFlow/Keras）\n• 🤗 **HuggingFace Transformers**（BERT, IndoBERT）\n• ⚙️ **Apache Airflow**、**MLflow**\n• 🗄️ **PostgreSQL**、**Google BigQuery**\n• ☁️ **AWS** & **Microsoft Azure**（Gen AI）\n• 📊 **Looker Studio**（データ可視化・ダッシュボード）\n• 🧪 **Microsoft Fabric**（データサイエンス）"
      },
      {
        keywords: ['unpad', 'padjadjaran', 'kuliah', 'universitas', 'pendidikan', 'school', 'edu', 'lulus', 'sastra', 'arab', 'gpa', 'ipk', '大学', '言語学', '卒業'],
        response: "Muhamad Fikriは、**パジャジャラン大学（UNPAD）**のアラビア語言語学科を3.8年で卒業し、首席（GPA 3.83/4.00、Magna Cum Laude）を獲得しました。言葉のルール・構文の深い学びは、AIへの論理的なプロンプト設計とNLPシステム構築に直接活かされています。"
      },
      {
        keywords: ['digital marketing', 'marketing', 'マーケティング', 'engagement', 'growth', 'follower', 'フォロワー', 'content', 'seo', 'diajarin'],
        response: "**デジタルマーケティング・スペシャリスト**として、*diajarin Education*と*Creative Neko*を共同設立：\n\n• 📈 クライアントの**エンゲージメントを43.28%向上**（2か月未満）\n• 👥 Instagram・LINE・YouTubeで**12,900人以上のフォロワー**を獲得\n• ✍️ **BNSP認定**デジタルマーケティング＆SMMO資格保有\n\nLooker Studioでデータ分析し、Bufferで投稿を自動化する、データ駆動型のアプローチが得意です。"
      },
      {
        keywords: ['ai', 'prompt', 'llm', 'generative', 'gpt', 'gemini', 'プロンプト', 'essentials', 'azure'],
        response: "Fikriは**AI＆プロンプトエンジニアリング**が得意です：\n\n• 🔤 言語学の知識が、AIモデルの動作原理への構造的な理解をもたらします\n• 🤖 GPT、Gemini等のLLMに対して論理的・精密なプロンプトを作成\n• ✅ **14以上のAI資格**（Google AI Essentials、Azure Gen AI、Dicodingシリーズ）\n• ⚡ コンテンツ作成・リサーチ・データワークフローのAI自動化を支援"
      },
      {
        keywords: ['project manager', 'agile', 'scrum', 'pm', 'kemendikbud', 'koordinator', 'management', 'プロジェクト', 'アジャイル'],
        response: "Fikriは**Google認定プロジェクトマネージャー**でアジャイル・スクラムの経験があります。インドネシア教育省（**Kemendikbudristek**）の学習支援プログラムを調整し、**100名以上の学生**をサポート、**90以上の公式SOPや規程**を作成しました。"
      },
      {
        keywords: ['ugm', 'leadership', 'kepemimpinan', 'leadid', 'bem', 'himasa', 'panitia', 'fisipol', 'リーダーシップ', '組織'],
        response: "Fikriのリーダーシップ・組織活動実績：\n\n• 🎓 **リーダーシップ＆ソフトスキル開発クラス**（FISIPOL UGM）\n• 🚀 **ベーシック・リーダーシップ・ブートキャンプ**（LeadID＆Indika基金）\n• 🏛️ **BEM Kema UNPAD** 学術支援部門スタッフ\n• 🗣️ **AI-Talks全国セミナー** 企画部門代表\n• 🗓️ **Madrasah Ar-Riasah** 副代表"
      },
      {
        keywords: ['kontak', 'contact', 'email', 'linkedin', 'github', 'instagram', 'phone', 'whatsapp', '連絡先', 'メール', '電話'],
        response: "Muhamad Fikriへのお問い合わせ・SNSはこちら：\n\n• 📞 電話/WA: **+62 895-3721-07706**\n• ✉️ メール: **muhamadfikri2704@gmail.com**\n• 💼 LinkedIn: [muhamadfikri27](https://www.linkedin.com/in/muhamadfikri27)\n• 📸 Instagram: [@mhmdfkr_](https://instagram.com/mhmdfkr_)\n• 💻 GitHub: [mhmdfkri](https://github.com/mhmdfkri)"
      },
      {
        keywords: ['cv', 'resume', 'portofolio', 'portfolio', 'kerja', 'siapa', '自己紹介', '履歴書', 'about', 'background'],
        response: "Muhamad Fikriは、**AI/MLエンジニアリング、NLP、データエンジニアリング、デジタルマーケティング、プロジェクト管理**を組み合わせた多分野のプロフェッショナルです。\n\n🎓 UNPAD首席卒業（言語学、GPA 3.83）\n🧠 MLパイプライン・CNN・NLPシステム・ETL自動化を構築\n📈 12,900人以上フォロワー獲得、エンゲージメント+43.28%\n📋 Google認定プロジェクトマネージャー\n🏆 72以上の資格\n\nページ上部の**「Get My CV」**ボタンから履歴書をダウンロードできます！"
      }
    ]
  }
};

export default function AIChatAssistant({ language }: AIChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const t = CHAT_TRANSLATIONS[language];

  // Reset or initialize greeting when language changes
  useEffect(() => {
    setMessages([
      { role: 'assistant', content: t.greeting }
    ]);
  }, [language, t]);

  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); };
  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Map history to the format expected by the backend
      const historyPayload = messages.slice(1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      // Add a placeholder message for the assistant response
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      const host = window.location.hostname === 'localhost' ? 'http://localhost:3001' : '';
      const response = await fetch(`${host}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage,
          history: historyPayload
        })
      });

      if (!response.ok) {
        throw new Error('Server returned error status');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) {
        throw new Error('No reader available');
      }

      let done = false;
      let assistantText = '';
      let buffer = '';

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          buffer += decoder.decode(value, { stream: !done });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('data: ')) {
              try {
                const parsed = JSON.parse(trimmed.slice(6));
                if (parsed.token) {
                  assistantText += parsed.token;
                  setMessages(prev => {
                    const next = [...prev];
                    next[next.length - 1] = { role: 'assistant', content: assistantText };
                    return next;
                  });
                } else if (parsed.error) {
                  throw new Error(parsed.error);
                }
              } catch (e) {
                // Ignore parsing errors for incomplete JSON
              }
            }
          }
        }
      }
      setIsLoading(false);
    } catch (error) {
      console.warn('Backend chat API failed, falling back to local query matcher:', error);
      
      // Fallback local query matcher
      const lowerQuery = userMessage.toLowerCase();
      const matchedResponses: string[] = [];

      for (const item of t.responses) {
        if (item.keywords.some(keyword => lowerQuery.includes(keyword))) {
          matchedResponses.push(item.response);
        }
      }

      let responseText = '';
      if (matchedResponses.length > 0) {
        responseText = matchedResponses.join("\n\n---\n\n");
      } else {
        responseText = t.defaultResponse;
      }

      setMessages(prev => {
        const next = [...prev];
        const lastMsg = next[next.length - 1];
        if (lastMsg && lastMsg.role === 'assistant' && lastMsg.content === '') {
          next[next.length - 1] = { role: 'assistant', content: responseText };
        } else {
          next.push({ role: 'assistant', content: responseText });
        }
        return next;
      });
      setIsLoading(false);
    }
  };

  const bubbleText = language === 'id' ? 'Tanya Fikri' : language === 'ja' ? 'フィクリと話す' : 'Ask Fikri';

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 20, scale: 0.95 }} 
            transition={{ duration: 0.2 }} 
            className="fixed bottom-24 right-6 w-[350px] h-[480px] bg-card border border-border rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3.5 bg-muted/60 border-b border-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                {/* Status dot matches website primary/accent gradient */}
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="font-heading font-bold text-sm text-foreground">{t.header}</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-sans whitespace-pre-line leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                        : 'bg-muted text-foreground rounded-tl-sm border border-border/40'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted border border-border/40 rounded-2xl rounded-tl-sm px-4 py-2.5 text-muted-foreground flex items-center gap-1">
                    <Loader2 size={16} className="animate-spin text-primary" />
                    <span className="text-xs font-sans">{t.thinking}</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-3 bg-card border-t border-border">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input 
                  type="text" 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)} 
                  placeholder={t.placeholder}
                  className="w-full bg-background border border-border rounded-full pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-primary text-foreground" 
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()} 
                  className="absolute right-2 p-1.5 text-primary-foreground bg-primary hover:bg-primary/90 rounded-full disabled:opacity-50 transition-colors"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated speech bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              x: 0,
              y: [0, -4, 0]
            }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            transition={{ 
              y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
              default: { duration: 0.4, ease: "easeOut" }
            }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-7 right-24 bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-br-sm shadow-xl text-xs font-sans font-bold select-none z-50 flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:bg-primary/95 active:scale-98 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span>{bubbleText}</span>
            <div className="absolute right-[-5px] bottom-3.5 w-2.5 h-2.5 bg-primary rotate-45 rounded-sm" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating avatar button */}
      <motion.button 
        onClick={() => setIsOpen(!isOpen)} 
        whileHover={{ scale: 1.05 }} 
        whileTap={{ scale: 0.95 }} 
        animate={{ y: [0, -4, 0] }}
        transition={{ 
          y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
          default: { duration: 0.2 }
        }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-xl flex items-center justify-center z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))'
        }}
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? (
          <X size={24} className="text-primary-foreground" />
        ) : (
          <>
            {/* Ping rings using website's primary & accent gradient colours */}
            <span className="absolute inset-0 rounded-full animate-[ping_2s_ease-in-out_infinite] opacity-30 pointer-events-none -z-10"
              style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
            />
            <span className="absolute inset-0 rounded-full animate-[ping_3s_ease-in-out_infinite_0.6s] opacity-20 pointer-events-none -z-10"
              style={{ background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)))' }}
            />
            
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20 group">
              <img 
                src="/avatar_cheerful.jpg" 
                alt="Muhamad Fikri" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent mix-blend-overlay" />
            </div>
            {/* Online dot: accent colour */}
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-background z-20"
              style={{ background: 'hsl(var(--accent))' }}
            />
          </>
        )}
      </motion.button>
    </>
  );
}
