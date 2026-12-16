export interface PersonaTranslation {
  title: string;
  summary: string;
}

export interface CvLinks {
  en: string;
  id: string;
  ja: string;
}

export interface Persona {
  id: string;
  name: string;
  icon: string;
  cvLinks: CvLinks;
  translations: Record<'en' | 'id' | 'ja', PersonaTranslation>;
}

// Helper to convert a Google Drive file ID to a direct view URL
const driveLink = (fileId: string) =>
  fileId ? `https://drive.google.com/file/d/${fileId}/view?usp=sharing` : '';

export const PERSONAS: Persona[] = [
  {
    id: 'all',
    name: 'Multidisciplinary (Default)',
    icon: 'Target',
    cvLinks: {
      en: '',
      id: '',
      ja: ''
    },
    translations: {
      en: {
        title: 'Helping brands grow with data, strategy, and creative AI.',
        summary: 'I combine my linguistics background, digital marketing experience, and generative AI tools to help companies communicate clearly, build strong online communities, and grow.'
      },
      id: {
        title: 'Membantu brand bertumbuh dengan data, strategi, dan AI kreatif.',
        summary: 'Saya memadukan latar belakang linguistik, pengalaman pemasaran digital, dan kecerdasan buatan untuk membantu organisasi berkomunikasi dengan jelas, membangun komunitas online, dan bertumbuh.'
      },
      ja: {
        title: 'データ、戦略、AIクリエイティブでブランドの成長をサポートします。',
        summary: '言語学の基礎、デジタルマーケティングの実務経験、生成AIツールを組み合わせ、企業が明確に伝わる発信を行い、オンラインコミュニティを構築して成長できるようお手伝いします。'
      }
    }
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Social Media Specialist',
    icon: 'TrendingUp',
    cvLinks: {
      en: driveLink('1esReK-n8VHN50mjArBrkxzkUo0QJJKkS'),
      id: driveLink('1w5uoTdGQD0CzYAyV64hXjGRSr99Qoa-i'),
      ja: 'https://docs.google.com/document/d/1wxqrupLIPLcqEN70bpuiut1m6DJOBlOxlmQQCl0RROQ/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Creating data-driven social media plans that actually grow.',
        summary: 'Certified by BNSP and Google in social media and digital marketing. I focus on writing engaging organic content and analyzing page metrics, helping client accounts boost interaction rates by 43.28% and gain over 12,900 followers.'
      },
      id: {
        title: 'Membuat rencana media sosial berbasis data untuk pertumbuhan nyata.',
        summary: 'Sertifikasi BNSP dan Google di bidang pemasaran digital dan media sosial. Saya berfokus pada konten organik kreatif dan analisis metrik halaman, membantu menaikkan engagement rate klien sebesar 43.28% dan menjaring 12,900+ pengikut.'
      },
      ja: {
        title: '数値データに基づき、ファンを増やすSNS発信を企画します。',
        summary: 'BNSPおよびGoogle認定のソーシャルメディア・マーケティング資格を保有。役立つオーガニック投稿の作成やデータ分析を得意とし、アカウントのエンゲージメント率を43.28%向上させ、12,900人以上の新規フォロワー獲得に貢献しました。'
      }
    }
  },
  {
    id: 'ai-prompt-engineer',
    name: 'AI Prompt Engineer & AI Content Strategist',
    icon: 'Bot',
    cvLinks: {
      en: driveLink('1rLVvkIK1m-veM8-9975Ao6Mihh8B4uT2'),
      id: driveLink('1WsWZW5_R8G1ca5HvPJuAXr4pLuMWjMKB'),
      ja: 'https://docs.google.com/document/d/1hV6XBI7MstviH1SXsLvvBiUQlWtP5zFbKhP7n5TujVk/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Connecting language logic with generative AI workflows.',
        summary: 'I combine my university degree in language structures (Arabic Linguistics) with 14+ AI certifications to write prompts that get reliable, accurate outputs. I help teams set up practical AI workflows to save hours of manual writing.'
      },
      id: {
        title: 'Menghubungkan logika bahasa dengan alur kerja AI generatif.',
        summary: 'Saya memadukan gelar sarjana di bidang struktur bahasa (Linguistik) dengan 14+ sertifikat AI untuk merancang instruksi prompt yang menghasilkan respons akurat. Saya membantu tim membangun otomatisasi alur kerja AI praktis.'
      },
      ja: {
        title: '言葉の論理を、実用的なAI業務フローに繋ぎます。',
        summary: '大学での言語構造（言語学）の学びと14以上のAI関連資格を組み合わせ、AIから的確な回答を引き出すプロンプトを作成します。チーム内の文章作成やリサーチ業務の自動化をサポートします。'
      }
    }
  },
  {
    id: 'content-writer',
    name: 'Content Writer & Copywriter',
    icon: 'PenTool',
    cvLinks: {
      en: driveLink('1JKYyvIr3hs8kzMRi8s-HZG8ip65gMI64'),
      id: driveLink('1m8a11lDUrjCYfvpCdkNk4zCZA3zJwdHn'),
      ja: 'https://docs.google.com/document/d/1DKHBZgSi72r7x6LDVG7hFlz4LSAHd7kzRk7yQoW-KZE/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Writing clear, friendly copy that builds reader trust.',
        summary: 'I write persuasive copy and content plans backed by a solid linguistics education and journalism certificates. I enjoy creating helpful content pillars that have organically attracted over 12,900 followers across client pages.'
      },
      id: {
        title: 'Menulis teks ramah dan jelas yang membangun kepercayaan pembaca.',
        summary: 'Saya menulis naskah persuasif dan rencana konten berbasis riset linguistik serta sertifikasi jurnalistik. Saya terbiasa menyusun pilar konten organik yang sukses mendatangkan lebih dari 12,900 pengikut di halaman klien.'
      },
      ja: {
        title: '読者に寄り添う、分かりやすく説得力のある文章を書きます。',
        summary: '言語学の知識とジャーナリズム資格を活かし、読者の関心をひく文章やコンテンツ企画を作成します。これまでにSNS等で合計12,900人以上のファンをオーガニックに増やす発信案を作成してきました。'
      }
    }
  },
  {
    id: 'project-manager',
    name: 'Project Manager & Project Coordinator',
    icon: 'FolderKanban',
    cvLinks: {
      en: driveLink('1QdPNYgqRidiEns6xdrQHC2dsdscPdmCg'),
      id: driveLink('1Llly83Lxjqh7ys0I-9YhezgIYOyTS8e_'),
      ja: 'https://docs.google.com/document/d/1kTHJ5EpwaizXFg9cJLJqPYzxscmiFJdbtaFm0XxbNpg/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Keeping projects organized, on time, and on track.',
        summary: 'Google-certified project manager (Agile & Scrum). I have coordinated community projects, handled logistics, and managed official administrative paperwork with high attention to formatting and procedure.'
      },
      id: {
        title: 'Menjaga proyek tetap teratur, tepat waktu, dan berjalan lancar.',
        summary: 'Manajer proyek bersertifikasi Google (Agile & Scrum). Saya berpengalaman mengoordinasikan kegiatan komunitas, mengatur persiapan logistik lapangan, dan merapikan administrasi surat formal dengan tingkat ketelitian tinggi.'
      },
      ja: {
        title: 'プロジェクトが予定通り、スムーズに進むよう管理します。',
        summary: 'Google認定のプロジェクト管理資格（アジャイル＆スクラム）を保有。地域プロジェクトの運営、必要な機材・物品の調整、および書式ミスのない事務書類・規程の作成などを得意としています。'
      }
    }
  },
  {
    id: 'community-manager',
    name: 'Community Manager & Program Facilitator',
    icon: 'Users',
    cvLinks: {
      en: driveLink('1i7v-fPWQLCWdPNC9ZYP9LxPBG2IrcnQ_'),
      id: driveLink('1sdm_YHzbXLC7iGjIYwZRt9gBjtx436tp'),
      ja: 'https://docs.google.com/document/d/10_bc3GKbT2a_y-2WWkgV2Ho3DHNKEkVGzecOeVVGE-8/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Bringing people together and managing group projects.',
        summary: 'I enjoy facilitating team workshops, mentoring junior members, and building friendly relationships across generations. I have coached more than 100 students and helped coordinate local education initiatives.'
      },
      id: {
        title: 'Menyatukan anggota tim dan memfasilitasi program kerja.',
        summary: 'Saya menyukai kegiatan memfasilitasi diskusi tim, membimbing anggota junior, dan membangun hubungan kerja yang akrab. Saya telah membimbing lebih dari 100 siswa serta berkoordinasi dalam program literasi lokal.'
      },
      ja: {
        title: 'メンバーの対話を促し、チームの取り組みをサポートします。',
        summary: 'ワークショップの進行や後輩への指導、関係者との丁寧なやり取りが得意です。これまでに100人以上の学生をアドバイザーとして支え、地域の教育支援の調整にも携わってきました。'
      }
    }
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst & Junior Data Scientist',
    icon: 'BarChart3',
    cvLinks: {
      en: driveLink('1IpRhGcK9pj88gYyBEr04C3K6udFzB2cx'),
      id: driveLink('1mEpPChmeUz5Ix6HXV0l2fgRqJkkSZfOO'),
      ja: 'https://docs.google.com/document/d/1RY0mEvFwFc4QXRuYyW3ITP4IY9V1R-lYJVTuVprbVG4/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Turning numbers into clear business recommendations.',
        summary: 'Linguistics graduate with a strong passion for data analytics, machine learning, and cloud tools. I use Python, Microsoft Fabric, and Looker Studio to help teams see where their growth is coming from and make smart choices.'
      },
      id: {
        title: 'Mengubah angka menjadi rekomendasi bisnis yang mudah dipahami.',
        summary: 'Lulusan Linguistik dengan minat mendalam pada analisis data, machine learning, dan cloud tools. Saya menggunakan Python, Microsoft Fabric, dan Looker Studio untuk memvisualisasikan data pertumbuhan secara nyata.'
      },
      ja: {
        title: '数値を読み解き、分かりやすい改善ポイントを提案します。',
        summary: 'データ分析や機械学習に関心を持つ言語学科の首席卒業生。PythonやLooker Studioを使用し、数値データの可視化を通じて、チームが感覚ではなく実際の数字に基づいて判断できるようサポートします。'
      }
    }
  },
  {
    id: 'educator',
    name: 'Educator & Academic Tutor',
    icon: 'GraduationCap',
    cvLinks: {
      en: driveLink('1tqBL865MZmj41b9SNeBnEgvA3IQyf6iZ'),
      id: driveLink('1hPMIIeGVjMaTw_Vsrqd2FQLWbAJ41YOt'),
      ja: 'https://docs.google.com/document/d/1Ky7pe6MoGrIT8Bx6Lf2zmU9RoeJAFSNJaq9OxcbhmTY/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Teaching with empathy and modern classroom tools.',
        summary: 'I plan learning sessions that help students feel supported and improve their basic skills. In my past projects, I helped raise school reading scores by 12% and math scores by 20%, using simple AI templates to save prep time.'
      },
      id: {
        title: 'Mengajar dengan pendekatan empati dan metode kelas modern.',
        summary: 'Saya merancang sesi belajar yang interaktif dan menyenangkan untuk murid. Lewat program yang saya jalankan, siswa terbimbing mengalami kenaikan nilai membaca hingga 12% dan berhitung 20% dengan bantuan modul ajar kreatif.'
      },
      ja: {
        title: '生徒に寄り添い、現代的なツールを取り入れた指導を行います。',
        summary: '勉強が苦手な生徒でも安心して学べる、分かりやすい授業を工夫します。学習支援プロジェクトを通じて、学校の読み書きの得点を12%、算数を20%向上させ、AIを使って準備作業を短縮しました。'
      }
    }
  },
  {
    id: 'executive-assistant',
    name: 'Executive Assistant & Corporate Administrator',
    icon: 'Briefcase',
    cvLinks: {
      en: driveLink('1hiUtWX-5OZXJBSA1huNoZY1lGnSeRRhV'),
      id: driveLink('1nMS3lkA1EEOex4wkVv-3szdBQAilWU74'),
      ja: 'https://docs.google.com/document/d/1qU-1_MAf931YJrYY2KRHslg9hTzvfAp9D8Rw-XMiq2A/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Handling administrative tasks with high reliability and care.',
        summary: 'I help executives keep their schedules organized and run office procedures smoothly. I write standard operating procedures, track meeting minutes, and draft official decrees with close attention to detail.'
      },
      id: {
        title: 'Menangani detail administratif dengan kehati-hatian dan tanggung jawab.',
        summary: 'Saya membantu pimpinan merapikan jadwal kerja dan menjaga kelancaran alur kantor. Saya terbiasa menyusun pedoman SOP, notulen rapat formal, serta draf keputusan organisasi secara teratur.'
      },
      ja: {
        title: '事務作業や進行管理を、丁寧かつ確実に行います。',
        summary: 'リーダーのスケジュール管理や事務のサポートを行います。作業マニュアル（SOP）の作成、会議メモの記録、決定文書の起草などを細部まで丁寧に対応します。'
      }
    }
  },
  {
    id: 'creative-designer',
    name: 'Creative & Graphic Designer',
    icon: 'Palette',
    cvLinks: {
      en: driveLink('1rJfiPidhonmbplQ68PMRRBNGc9K_tt9i'),
      id: driveLink('1npYuJ3OjoeEZoXdw9U5cCj-dXjPs0Ca1'),
      ja: 'https://docs.google.com/document/d/1Fj-A6V5BK8z1A6ibhHFJoXIZDNllas-F0mFMuzqLyck/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Designing clean visual layouts that tell a story.',
        summary: 'I combine simple design rules with friendly brand messaging to create visual materials. I design publication posters, banners, and edit quick promotional videos using Canva and CapCut.'
      },
      id: {
        title: 'Merancang tata letak visual bersih yang menyampaikan cerita.',
        summary: 'Saya memadukan prinsip desain modern dengan pesan brand yang komunikatif. Saya merancang poster promosi, spanduk, serta menyunting video materi promosi ringkas menggunakan Canva dan CapCut.'
      },
      ja: {
        title: '伝えたいメッセージを、すっきりとしたデザインにまとめます。',
        summary: 'シンプルなデザインルールと親しみやすいメッセージを組み合わせ、広報 posterやWeb用の画像を作成します。CanvaやCapCutを使用した動画編集や広報物のデザイン実績があります。'
      }
    }
  },
  {
    id: 'public-relations',
    name: 'Public Relations & Corporate Comm.',
    icon: 'Megaphone',
    cvLinks: {
      en: driveLink('1ywyuhJf1XZ-bOnHApYnDNYO_srG97Etr'),
      id: driveLink('1JevtNBg56_vFIZsuwNZb4weuv1M94bsv'),
      ja: 'https://docs.google.com/document/d/1yElmSlzMjYH32dnTep8xnmCUjbg8s3pAPhNUZD3rIa0/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Sharing organizational stories and building public trust.',
        summary: 'I coordinate communications and draft clear media statements using my linguistics training and news writing certificates. Experienced in handling public relations desks and information services for national campaigns.'
      },
      id: {
        title: 'Menyampaikan cerita organisasi dan membangun kepercayaan publik.',
        summary: 'Saya mengoordinasikan komunikasi eksternal dan menyusun draf rilis berita menggunakan dasar linguistik dan sertifikat jurnalistik. Berpengalaman mengelola meja humas di berbagai kegiatan nasional.'
      },
      ja: {
        title: '活動の魅力を社外に伝え、地域との良好な関係を作ります。',
        summary: '言語学の知識とニュース執筆資格を活かし、分かりやすいお知らせや公式文書を作成します。全国規模のイベントにおいて、受付窓口や広報対応を担当した経験があります。'
      }
    }
  },
  {
    id: 'event-manager',
    name: 'Event Manager & Event Coordinator',
    icon: 'Calendar',
    cvLinks: {
      en: driveLink('1GzELpmvt5y_W2r2jHGwuLG0jDu2XOe0J'),
      id: driveLink('1GbEoNT9TISGqz8R0Xg_Y9btyFiVfst7b'),
      ja: 'https://docs.google.com/document/d/1rB1zFudFo0E6a04riF-ctdUOTaxmOeGeU51HTjji1eU/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Planning and running events smoothly from start to finish.',
        summary: 'Experienced in organizing and coordinating regional-scale events, managing participant groups, and handling budgets. I enjoy managing field crews and ensuring logistics are delivered on time.'
      },
      id: {
        title: 'Merencanakan dan menjalankan acara dengan lancar dari awal hingga akhir.',
        summary: 'Berpengalaman menyelenggarakan dan mengoordinasikan acara skala wilayah, mengelola kelompok peserta, dan menyusun kebutuhan logistik. Saya terbiasa mengatur tugas kru lapangan agar lancar.'
      },
      ja: {
        title: 'イベントの準備から当日の運営まで、スムーズに指揮します。',
        summary: '地域規模のイベントの調整や、多くの参加者の案内、予算の管理などの経験があります。当日のスタッフの配置や進行スケジュールが予定通りに進むようサポートします。'
      }
    }
  },
  {
    id: 'technical-writer',
    name: 'Technical Writer & Documentation Specialist',
    icon: 'FileText',
    cvLinks: {
      en: driveLink('14y-kR5j7srNE6bb39McB5qKS3E9ucIfW'),
      id: driveLink('16UZahCXazXzvDB-2ZwtKAS1zfoJuZqbo'),
      ja: 'https://docs.google.com/document/d/11SVnRm9T2BRE6WBkuXV1sfzZl8t3-lCdvQ8vDGZWIJA/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Translating complex guides into simple, step-by-step guides.',
        summary: 'I combine my studies in language structures with tech literacy to draft user manuals and step-by-step operational SOPs. I focus on writing guides that anyone on the team can follow immediately.'
      },
      id: {
        title: 'Menerjemahkan panduan rumit menjadi langkah-langkah mudah diikuti.',
        summary: 'Saya menggabungkan pembelajaran struktur kalimat dengan literasi komputer untuk menyusun buku panduan pengguna dan SOP kerja lapangan. Fokus saya adalah menulis panduan praktis yang mudah dipahami tim.'
      },
      ja: {
        title: '専門的な手順を、初めての人にも分かりやすいマニュアルにします。',
        summary: '言葉の構造の理解とITリテラシーを活かし、手順書や取扱説明書を起草します。チームの誰もが読んですぐに実践できる、丁寧な文書整理を行います。'
      }
    }
  },
  {
    id: 'business-development',
    name: 'Business Development & Entrepreneur',
    icon: 'Briefcase',
    cvLinks: {
      en: driveLink('10gNDgJi9movL1f7g8ggEVwaiLM5yFtt5'),
      id: driveLink('1WsoT-d6tef97wVgS3XE93gO2efC3dsPQ'),
      ja: 'https://docs.google.com/document/d/134mSXwUdwoYT8xjq4iCc7ORCuvuEzxh-oxeC9PINXzk/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Helping young businesses build their foundational operations.',
        summary: 'I help bootstrap operational workflows and design marketing campaigns to acquire new users. I enjoy researching target audience groups and setting up operational structures that make long-term growth possible.'
      },
      id: {
        title: 'Membantu bisnis rintisan merapikan pondasi operasional mereka.',
        summary: 'Saya membantu membangun alur kerja operasional awal dan merancang kampanye promosi untuk menarik pengguna baru. Saya terbiasa meriset target pasar dan menyusun langkah awal yang rapi.'
      },
      ja: {
        title: '新しい事業の土台を作り、成長の手助けをします。',
        summary: '立ち上げ期における実務フローの整理や、認知度を上げるための集客キャンペーンを企画します。ターゲット調査を行い、持続可能な成長のための基本的な仕組みづくりをサポートします。'
      }
    }
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineer & Machine Learning Engineer',
    icon: 'Cpu',
    cvLinks: {
      en: 'https://docs.google.com/document/d/1JRauHdhKWLe6q9ygXQXKVxOyyVx2-3KatU1p-pO98rM/edit?usp=drive_web',
      id: 'https://docs.google.com/document/d/1eAE4QWzZAEvQlZLOR65up5V_Xq2qn7RXQZVD2xh5TsY/edit?usp=drive_web',
      ja: 'https://docs.google.com/document/d/1FW10ZtqKFSGo03hMh8Ra0URIIw3FdmpTCqkuVLIpcfI/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Building production-ready ML systems that solve real business problems.',
        summary: 'I design and deploy end-to-end machine learning pipelines, from data preprocessing and feature engineering to model training, evaluation, and REST API deployment. Certified in ML, Deep Learning, and cloud AI. I have built churn prediction systems achieving 91% accuracy and image classifiers processing 10,000+ images/day.'
      },
      id: {
        title: 'Membangun sistem ML siap produksi yang memecahkan masalah bisnis nyata.',
        summary: 'Saya merancang dan mendeploy pipeline machine learning end-to-end, dari preprocessing data dan feature engineering hingga pelatihan model, evaluasi, dan deployment REST API. Tersertifikasi di bidang ML, Deep Learning, dan cloud AI. Saya telah membangun sistem prediksi churn dengan akurasi 91% dan image classifier yang memproses 10.000+ gambar/hari.'
      },
      ja: {
        title: 'ビジネス課題を解決する、本番環境対応のMLシステムを構築します。',
        summary: 'データの前処理・特徴量エンジニアリングからモデルの学習・評価・REST APIデプロイまで、エンドツーエンドの機械学習パイプラインを設計・実装します。ML・深層学習・クラウドAIの資格を保有。精度91%の解約予測システムや1日1万枚以上を処理する画像分類器を構築した実績があります。'
      }
    }
  },
  {
    id: 'mlops-engineer',
    name: 'MLOps Engineer',
    icon: 'Workflow',
    cvLinks: {
      en: 'https://docs.google.com/document/d/1n8kpSpb8nzyX87upSITJHJECF9X9mMif9jp0NeG5h-8/edit?usp=drive_web',
      id: 'https://docs.google.com/document/d/1ooDnVgFJnDKPrg9GM3wRVpDb81j17Pu8q3NKTkaKeAo/edit?usp=drive_web',
      ja: 'https://docs.google.com/document/d/1-WgdPwKyuZzNL4SOkxMhddiSGHGH5n3lUGGhDUvYuis/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Bridging the gap between ML models and reliable production systems.',
        summary: 'I focus on the operational side of machine learning: model versioning with MLflow, pipeline orchestration, REST API deployment, and monitoring. I ensure ML models are reproducible, scalable, and maintainable in production environments. My churn prediction pipeline reduced manual detection effort by 80% through full MLOps automation.'
      },
      id: {
        title: 'Menjembatani model ML dengan sistem produksi yang andal dan terukur.',
        summary: 'Saya berfokus pada sisi operasional machine learning: versioning model dengan MLflow, orkestrasi pipeline, deployment REST API, dan monitoring. Saya memastikan model ML dapat direproduksi, diskalakan, dan dipelihara di lingkungan produksi. Pipeline prediksi churn yang saya bangun mengurangi upaya deteksi manual sebesar 80% melalui otomatisasi MLOps penuh.'
      },
      ja: {
        title: 'MLモデルと信頼性の高い本番システムの橋渡しをします。',
        summary: '機械学習の運用面（MLflowによるモデルバージョニング、パイプラインオーケストレーション、REST APIデプロイ、モニタリング）に注力しています。MLモデルが本番環境で再現可能かつスケーラブルで保守しやすい状態を確保します。構築した解約予測パイプラインは、MLOps完全自動化により手動検出工数を80%削減しました。'
      }
    }
  },
  {
    id: 'data-engineer',
    name: 'Data Engineer & ETL Developer',
    icon: 'Database',
    cvLinks: {
      en: 'https://docs.google.com/document/d/1gXXSshbUxIZuNRuLkfHeDiAO_tUwF1FnjlZRplf40J8/edit?usp=drive_web',
      id: 'https://docs.google.com/document/d/1jW7WmttDLhtdtxsjk1cjX9HBbK7I32_FVhq8zHYmAVU/edit?usp=drive_web',
      ja: 'https://docs.google.com/document/d/1KL_BnzzYdtHbqt-yd1DkQFgUfA-az0JQHvrlNkIO-fM/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Designing scalable data pipelines that turn raw data into business insights.',
        summary: 'I build and automate ETL pipelines that collect, transform, and load data from multiple sources into analytics-ready warehouses. Using Apache Airflow, Python, PostgreSQL, and Google BigQuery, I have built pipelines that handle 2M+ rows/day with zero manual intervention, reducing a 6-hour daily task to just 15 minutes.'
      },
      id: {
        title: 'Merancang pipeline data yang skalabel dan mengubah data mentah menjadi wawasan bisnis.',
        summary: 'Saya membangun dan mengotomatiskan pipeline ETL yang mengumpulkan, mentransformasi, dan memuat data dari berbagai sumber ke warehouse siap analitik. Menggunakan Apache Airflow, Python, PostgreSQL, dan Google BigQuery, saya membangun pipeline yang menangani 2 juta+ baris/hari tanpa intervensi manual, mengubah tugas 6 jam menjadi hanya 15 menit.'
      },
      ja: {
        title: '生データをビジネス洞察に変えるスケーラブルなデータパイプラインを構築します。',
        summary: 'Apache Airflow・Python・PostgreSQL・Google BigQueryを使用し、複数ソースからデータを収集・変換・ロードするETLパイプラインを構築・自動化します。1日200万行以上を手動介入ゼロで処理し、毎日6時間かかっていた作業をわずか15分に短縮したパイプラインを実装した実績があります。'
      }
    }
  },
  {
    id: 'nlp-engineer',
    name: 'Natural Language Processing Engineer',
    icon: 'MessageSquareCode',
    cvLinks: {
      en: 'https://docs.google.com/document/d/1Hw07iW_NwSNkpmeQuSBLcytAoPNIVZ-XKGqCMLwK1g4/edit?usp=drive_web',
      id: 'https://docs.google.com/document/d/1uBBZVkdTwdSgiDbbeHEGG-Vu4l6L_HrUZ0lIXpN3sH0/edit?usp=drive_web',
      ja: 'https://docs.google.com/document/d/1AFKmElBMcus__Rn-nF1TCzAF523eiIqzp6GRqELw6Xw/edit?usp=drive_web'
    },
    translations: {
      en: {
        title: 'Applying NLP and transformer models to make machines understand human language.',
        summary: 'My linguistics degree gives me a unique edge in NLP: I understand language at a structural level, not just a statistical one. I build sentiment analysis systems, text classifiers, and language pipelines using HuggingFace Transformers and BERT-based models (IndoBERT). My multilingual sentiment system processes 5,000+ reviews/hour at 92% accuracy.'
      },
      id: {
        title: 'Menerapkan NLP dan model transformer agar mesin memahami bahasa manusia.',
        summary: 'Gelar linguistik saya memberikan keunggulan unik dalam NLP: saya memahami bahasa pada level struktural, bukan hanya statistik. Saya membangun sistem analisis sentimen, text classifier, dan pipeline bahasa menggunakan HuggingFace Transformers dan model berbasis BERT (IndoBERT). Sistem sentimen multibahasa saya memproses 5.000+ ulasan/jam dengan akurasi 92%.'
      },
      ja: {
        title: 'NLPとTransformerモデルで、機械が人間の言語を理解できるようにします。',
        summary: '言語学の学位がNLPで独自の強みを与えてくれます。私は統計的なレベルだけでなく、構造的なレベルで言語を理解しています。HuggingFace TransformersとBERTベースモデル（IndoBERT）を使用した感情分析システム・テキスト分類器・言語パイプラインを構築します。私の多言語感情分析システムは、精度92%で毎時5,000件以上のレビューを処理します。'
      }
    }
  }
];
