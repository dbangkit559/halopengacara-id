import type { Language } from '../contexts/LanguageContext';

/**
 * Konten halaman legal & informasi platform, terpusat dan tiga bahasa.
 * Konten mengikuti konsep terkini: Halopengacara.id adalah pusat literasi
 * dan edukasi hukum — bukan firma hukum dan bukan pemberi nasihat hukum.
 */

export interface LegalSection {
  title: string;
  body: string[];
}

export interface LegalDoc {
  kicker: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  updated: string;
}

export const LEGAL_UPDATED: Record<Language, string> = {
  id: '23 Desember 2026',
  en: '23 December 2026',
  zh: '2026年12月23日',
};

/* ───────────────────────── Disclaimer ───────────────────────── */

interface DisclaimerCopy {
  title: string;
  body1: string;
  body2: string;
  sourceTitle: string;
  sourceBody: string;
  shortTitle: string;
  shortBody: string;
}

export const DISCLAIMER: Record<Language, DisclaimerCopy> = {
  id: {
    title: 'Disclaimer — Edukasi, Bukan Nasihat Hukum',
    body1:
      'Seluruh materi di Halopengacara.id — artikel, pustaka istilah, simulasi kasus, hasil analisis AI, dan jawaban asisten AI — disusun untuk tujuan edukasi dan literasi hukum semata. Materi tersebut bukan nasihat hukum, bukan pendapat hukum, dan tidak menggantikan konsultasi dengan advokat, notaris, konsultan pajak, atau profesional berlisensi lainnya.',
    body2:
      'Halopengacara.id bukan firma hukum dan tidak membentuk hubungan advokat–klien dalam bentuk apa pun. Peraturan perundang-undangan dan putusan pengadilan dapat berubah; selalu periksa teks resmi terbaru dan konsultasikan kasus konkret Anda kepada profesional hukum yang berwenang sebelum mengambil keputusan.',
    sourceTitle: 'Sumber & Rujukan',
    sourceBody:
      'Materi edukatif kami disusun dengan merujuk pada peraturan perundang-undangan dan sumber resmi Indonesia, antara lain:',
    shortTitle: 'Bukan nasihat hukum.',
    shortBody:
      'Materi di Halopengacara.id bersifat edukatif untuk membantu Anda memahami hak dan kewajiban. Ini bukan nasihat hukum dan tidak menggantikan konsultasi dengan advokat atau profesional berlisensi.',
  },
  en: {
    title: 'Disclaimer — Education, Not Legal Advice',
    body1:
      'All material on Halopengacara.id — articles, the glossary, case simulations, AI analysis results, and AI assistant answers — is provided for educational and legal-literacy purposes only. It is not legal advice, not a legal opinion, and does not replace consultation with an advocate, notary, tax consultant, or other licensed professional.',
    body2:
      'Halopengacara.id is not a law firm and does not create an advocate–client relationship of any kind. Laws and court decisions change; always check the latest official text and consult a qualified legal professional about your specific situation before making any decision.',
    sourceTitle: 'Sources & References',
    sourceBody:
      'Our educational material is prepared with reference to Indonesian legislation and official sources, including:',
    shortTitle: 'Not legal advice.',
    shortBody:
      'Material on Halopengacara.id is educational, to help you understand your rights and obligations. It is not legal advice and does not replace consulting an advocate or licensed professional.',
  },
  zh: {
    title: '免责声明 — 教育用途，非法律意见',
    body1:
      'Halopengacara.id 上的全部内容——文章、术语库、案例模拟、AI 分析结果以及 AI 助手的回答——均仅供教育与法律素养目的。它不构成法律意见，也不能替代向律师、公证人、税务顾问或其他持牌专业人士进行的咨询。',
    body2:
      'Halopengacara.id 不是律师事务所，也不与任何使用者建立律师—委托人关系。法律法规与法院判决可能变更；在作出任何决定前，请务必核对最新官方文本，并就您的具体情况咨询具备执业资格的法律专业人士。',
    sourceTitle: '来源与参考',
    sourceBody: '我们的教育内容参考印度尼西亚法律法规及官方来源，包括：',
    shortTitle: '非法律意见。',
    shortBody:
      'Halopengacara.id 的内容具有教育性质，帮助您了解自身权利与义务。它不构成法律意见，也不能替代向律师或持牌专业人士的咨询。',
  },
};

export const OFFICIAL_SOURCES: { label: string; href: string }[] = [
  { label: 'peraturan.go.id', href: 'https://peraturan.go.id' },
  { label: 'JDIH Mahkamah Agung', href: 'https://jdih.mahkamahagung.go.id' },
  { label: 'Mahkamah Konstitusi', href: 'https://www.mahkamahkonstitusi.go.id' },
];

/* ───────────────────────── Tentang Kami ───────────────────────── */

interface AboutCopy {
  heroBadge: string;
  heroHeading1: string;
  heroHeading2: string;
  heroSub: string;
  missionBadge: string;
  missionHeading: string;
  missionP1: string;
  missionP2: string;
  missionP3: string;
  whatBadge: string;
  whatHeading: string;
  whatItems: { title: string; desc: string }[];
  principlesBadge: string;
  principlesHeading: string;
  principles: { title: string; desc: string }[];
  editorialBadge: string;
  editorialHeading: string;
  editorialP1: string;
  editorialP2: string;
  roadmapBadge: string;
  roadmapHeading: string;
  roadmapP1: string;
  roadmapP2: string;
  ctaHeading1: string;
  ctaHeading2: string;
  ctaSub: string;
  ctaBtn1: string;
  ctaBtn2: string;
}

export const ABOUT_COPY: Record<Language, AboutCopy> = {
  id: {
    heroBadge: 'Tentang Kami',
    heroHeading1: 'Hukum yang Mudah',
    heroHeading2: 'Dipahami Semua.',
    heroSub:
      'Halopengacara.id adalah pusat literasi dan edukasi hukum Indonesia — tempat Anda memahami hak dan kewajiban lebih dulu, dengan bahasa yang jujur dan mudah dicerna.',
    missionBadge: 'Misi Kami',
    missionHeading: 'Menutup Jarak Antara Masyarakat dan Pemahaman Hukum',
    missionP1:
      'Hukum seharusnya bukan barang mewah yang hanya bisa dipahami segelintir orang. Namun kenyataannya, banyak orang baru mencari bantuan setelah masalahnya membesar — bukan karena tidak peduli, tetapi karena bahasa hukum terasa jauh dan menakutkan.',
    missionP2:
      'Halopengacara.id hadir untuk menutup jarak itu. Kami mengubah peraturan dan istilah yang rumit menjadi bacaan yang bisa dipahami siapa saja: artikel penjelas, pustaka istilah, simulasi langkah hukum, dan alat bantu AI untuk membaca dokumen.',
    missionP3:
      'Kami percaya warga yang paham hak dan kewajibannya akan mengambil keputusan yang lebih baik — dan lebih siap ketika akhirnya perlu berdiskusi dengan advokat.',
    whatBadge: 'Apa yang Kami Sediakan',
    whatHeading: 'Tiga Cara Belajar Bersama Kami',
    whatItems: [
      {
        title: 'Bacaan Literasi Hukum',
        desc: 'Artikel penjelas yang disusun dari peraturan perundang-undangan resmi, ditulis dengan bahasa sehari-hari dan dilengkapi rujukan sumbernya.',
      },
      {
        title: 'Pustaka Istilah Hukum',
        desc: 'Kamus singkat istilah hukum yang sering muncul dalam kehidupan sehari-hari — lengkap dengan arti, contoh, dan dasar hukumnya.',
      },
      {
        title: 'Alat Bantu Berbasis AI',
        desc: 'Audit dokumen, simulasi langkah hukum, dan tanya-jawab awal. Selalu diposisikan sebagai langkah awal belajar, bukan pengganti advokat.',
      },
    ],
    principlesBadge: 'Prinsip Kami',
    principlesHeading: 'Pegangan dalam Menyusun Setiap Materi',
    principles: [
      {
        title: 'Bersumber & Terverifikasi',
        desc: 'Setiap materi merujuk pada peraturan, putusan, atau sumber resmi yang dapat Anda periksa sendiri. Bila regulasi berubah, kami perbarui.',
      },
      {
        title: 'Bahasa yang Jujur',
        desc: 'Kami menjelaskan apa adanya — termasuk batas pengetahuan kami. Tidak ada klaim berlebihan, tidak ada janji hasil perkara.',
      },
      {
        title: 'Independen',
        desc: 'Materi edukasi tidak dibuat untuk mendorong Anda membeli layanan tertentu. Rekomendasi profesional selalu disertai alasan.',
      },
      {
        title: 'Bukan Nasihat Hukum',
        desc: 'Kami membantu Anda memahami, bukan memutuskan. Untuk keputusan dan langkah hukum konkret, advokat berlisensi tetap diperlukan.',
      },
    ],
    editorialBadge: 'Cara Kami Menyusun Materi',
    editorialHeading: 'Riset, Tulis, Tinjau, Perbarui',
    editorialP1:
      'Materi disusun melalui riset pada peraturan perundang-undangan dan sumber resmi (antara lain peraturan.go.id, JDIH Mahkamah Agung, dan situs lembaga negara terkait), lalu ditulis dalam bahasa yang mudah dipahami. Setiap artikel mencantumkan rujukan agar Anda dapat memeriksa sendiri teks aslinya.',
    editorialP2:
      'Peraturan dan putusan dapat berubah kapan saja. Kami menandai tanggal pembaruan pada halaman legal, dan menganjurkan Anda selalu membandingkan dengan teks resmi terbaru sebelum mengambil langkah.',
    roadmapBadge: 'Arah Pengembangan',
    roadmapHeading: 'Dari Literasi Menuju Pendampingan Advokat',
    roadmapP1:
      'Saat ini fokus kami adalah memperkuat literasi hukum: artikel, pustaka istilah, dan alat bantu AI. Direktori advokat terverifikasi, penjadwalan konsultasi, dan fitur akun sudah dibangun dan akan dirilis ketika kandidat advokat yang lolos verifikasi sudah siap.',
    roadmapP2:
      'Kami tidak ingin membuka direktori setengah matang. Setiap advokat akan melalui verifikasi identitas, nomor induk advokat, dan keanggotaan organisasi profesi sebelum tampil di platform.',
    ctaHeading1: 'Mulai dari',
    ctaHeading2: 'Satu Pertanyaan Hukum.',
    ctaSub: 'Baca materi literasi kami, telusuri pustaka istilah, atau coba alat bantu AI untuk memahami persoalan Anda lebih dulu.',
    ctaBtn1: 'Baca Literasi Hukum',
    ctaBtn2: 'Buka Pustaka Istilah',
  },
  en: {
    heroBadge: 'About Us',
    heroHeading1: 'Law That is Easy',
    heroHeading2: 'for Everyone to Understand.',
    heroSub:
      'Halopengacara.id is Indonesia’s legal literacy and education hub — a place to understand your rights and obligations first, in honest and accessible language.',
    missionBadge: 'Our Mission',
    missionHeading: 'Closing the Gap Between People and Legal Understanding',
    missionP1:
      'The law should not be a luxury understood by only a few. Yet many people only seek help after a problem has grown — not because they do not care, but because legal language feels distant and intimidating.',
    missionP2:
      'Halopengacara.id exists to close that gap. We turn complicated statutes and jargon into reading anyone can follow: explainer articles, a glossary of terms, legal-step simulations, and AI tools for reading documents.',
    missionP3:
      'We believe people who understand their rights and obligations make better decisions — and are better prepared when they finally need to speak with an advocate.',
    whatBadge: 'What We Provide',
    whatHeading: 'Three Ways to Learn With Us',
    whatItems: [
      {
        title: 'Legal Literacy Reading',
        desc: 'Explainer articles drawn from official legislation, written in everyday language and accompanied by their sources.',
      },
      {
        title: 'Legal Glossary',
        desc: 'A concise dictionary of everyday legal terms — with meaning, examples, and the underlying legal basis.',
      },
      {
        title: 'AI-Assisted Tools',
        desc: 'Document audit, legal-step simulation, and introductory Q&A. Always positioned as a first learning step, never a replacement for an advocate.',
      },
    ],
    principlesBadge: 'Our Principles',
    principlesHeading: 'What We Hold to When Writing',
    principles: [
      {
        title: 'Sourced & Verified',
        desc: 'Every piece references legislation, court decisions, or official sources you can check yourself. When rules change, we update.',
      },
      {
        title: 'Honest Language',
        desc: 'We explain things as they are — including the limits of our knowledge. No exaggerated claims, no promises about case outcomes.',
      },
      {
        title: 'Independent',
        desc: 'Educational material is not written to push you toward buying a particular service. Professional recommendations always come with reasons.',
      },
      {
        title: 'Not Legal Advice',
        desc: 'We help you understand, not decide. For concrete legal decisions and steps, a licensed advocate is still required.',
      },
    ],
    editorialBadge: 'How We Prepare Material',
    editorialHeading: 'Research, Write, Review, Update',
    editorialP1:
      'Material is researched against legislation and official sources (including peraturan.go.id, the Supreme Court JDIH, and relevant state institution sites), then written in plain language. Every article lists its references so you can check the original text yourself.',
    editorialP2:
      'Laws and rulings can change at any time. We mark update dates on legal pages, and recommend always comparing against the latest official text before taking any step.',
    roadmapBadge: 'Where We Are Heading',
    roadmapHeading: 'From Literacy to Advocate Support',
    roadmapP1:
      'Our focus today is strengthening legal literacy: articles, the glossary, and AI tools. A verified advocate directory, consultation scheduling, and account features are already built and will be released once advocates who pass verification are ready.',
    roadmapP2:
      'We will not open a directory half-baked. Every advocate will go through identity, bar number, and professional organization verification before appearing on the platform.',
    ctaHeading1: 'Start With',
    ctaHeading2: 'One Legal Question.',
    ctaSub: 'Read our literacy material, browse the glossary, or try the AI tools to understand your situation first.',
    ctaBtn1: 'Read Legal Literacy',
    ctaBtn2: 'Open the Glossary',
  },
  zh: {
    heroBadge: '关于我们',
    heroHeading1: '让法律',
    heroHeading2: '人人易懂。',
    heroSub:
      'Halopengacara.id 是印度尼西亚法律素养与教育中心——在这里，你可以先用诚实、易懂的语言了解自己的权利与义务。',
    missionBadge: '我们的使命',
    missionHeading: '拉近公众与法律理解之间的距离',
    missionP1:
      '法律不该只被少数人理解的奢侈品。然而现实中，许多人是在问题扩大后才寻求帮助——不是因为他们不在意，而是法律语言显得遥远而令人生畏。',
    missionP2:
      'Halopengacara.id 正是为缩小这段距离而存在。我们把复杂的法规和术语转化为人人可读的内容：解释性文章、术语库、法律步骤模拟，以及用于阅读文件的 AI 工具。',
    missionP3:
      '我们相信，了解自身权利与义务的人会做出更好的决定——也能在最终需要与律师沟通时准备得更充分。',
    whatBadge: '我们提供什么',
    whatHeading: '与我们共同学习的三种方式',
    whatItems: [
      {
        title: '法律素养阅读',
        desc: '依据官方法规编写的解释性文章，以日常语言表达，并附上资料来源。',
      },
      {
        title: '法律术语库',
        desc: '日常生活中常见法律术语的简明词典——包含含义、示例和法律依据。',
      },
      {
        title: 'AI 辅助工具',
        desc: '文件审计、法律步骤模拟与入门问答。始终定位为学习的第一步，而非律师的替代品。',
      },
    ],
    principlesBadge: '我们的原则',
    principlesHeading: '撰写内容时坚守的原则',
    principles: [
      {
        title: '有据可查',
        desc: '每篇内容都引用你可以自行查证的法规、判决或官方来源。规则变更时，我们会更新。',
      },
      {
        title: '诚实的语言',
        desc: '我们如实说明——包括知识的边界。不夸大、不承诺案件结果。',
      },
      {
        title: '独立',
        desc: '教育内容不会为了促使你购买某项服务而撰写。专业建议始终附有理由。',
      },
      {
        title: '非法律意见',
        desc: '我们帮助你理解，而非替你做决定。具体的法律决策与步骤仍需执业律师。',
      },
    ],
    editorialBadge: '我们如何编写内容',
    editorialHeading: '研究、撰写、审校、更新',
    editorialP1:
      '内容依据法规与官方来源（包括 peraturan.go.id、最高法院 JDIH 及相关国家机关网站）进行研究，再以通俗语言撰写。每篇文章都列出参考资料，便于你自行核对原文。',
    editorialP2:
      '法规与判决随时可能变化。我们在法律页面标注更新日期，并建议你在采取任何行动前，始终与最新官方文本比对。',
    roadmapBadge: '发展方向',
    roadmapHeading: '从法律素养走向律师陪伴',
    roadmapP1:
      '目前我们的重点是强化法律素养：文章、术语库与 AI 工具。经过验证的律师目录、咨询预约与账户功能已开发完成，将在通过验证的律师候选人就绪后发布。',
    roadmapP2:
      '我们不会草率开放目录。每位律师都需通过身份、律师执业编号与专业组织会员资格的验证，方可在平台展示。',
    ctaHeading1: '从一个',
    ctaHeading2: '法律问题开始。',
    ctaSub: '阅读我们的素养内容、浏览术语库，或试用 AI 工具先了解自己的处境。',
    ctaBtn1: '阅读法律素养',
    ctaBtn2: '打开术语库',
  },
};

/* ───────────────────────── Syarat & Ketentuan ───────────────────────── */

export const TERMS: Record<Language, LegalDoc> = {
  id: {
    kicker: 'Ketentuan Layanan',
    title: 'Syarat & Ketentuan',
    intro:
      'Dengan mengakses atau menggunakan Halopengacara.id, Anda menyetujui syarat dan ketentuan berikut. Mohon dibaca sebelum menggunakan layanan kami.',
    updated: LEGAL_UPDATED.id,
    sections: [
      {
        title: '1. Status Platform',
        body: [
          'Halopengacara.id adalah platform teknologi yang menyediakan konten literasi dan edukasi hukum. Kami bukan firma hukum, bukan kantor advokat, dan tidak menyediakan jasa hukum berbayar dalam bentuk apa pun saat halaman ini diterbitkan.',
          'Kami tidak memberikan nasihat hukum, pendapat hukum, atau rekomendasi atas perkara tertentu melalui artikel, pustaka istilah, simulasi, maupun alat AI.',
        ],
      },
      {
        title: '2. Tidak Ada Hubungan Advokat–Klien',
        body: [
          'Penggunaan situs ini tidak menciptakan hubungan advokat–klien, hubungan kerahasiaan profesional, atau kewajiban representasi hukum antara Anda dan Halopengacara.id.',
          'Ketika layanan advokat dirilis, hubungan hukum akan terbentuk langsung antara Anda dan advokat yang Anda pilih berdasarkan perjanjian tersendiri.',
        ],
      },
      {
        title: '3. Penggunaan yang Diperbolehkan',
        body: [
          'Anda boleh menggunakan materi ini untuk keperluan pribadi, pendidikan, dan rujukan non-komersial dengan mencantumkan sumber Halopengacara.id.',
          'Anda dilarang menggunakan situs untuk kegiatan melanggar hukum, menyebarkan materi yang menyesatkan, mengambil data secara massal (scraping), atau menampilkan ulang konten kami sebagai nasihat hukum resmi.',
        ],
      },
      {
        title: '4. Akurasi Konten & Sumber',
        body: [
          'Materi kami disusun dengan merujuk pada peraturan perundang-undangan dan sumber resmi Indonesia, antara lain peraturan.go.id, JDIH Mahkamah Agung, dan situs lembaga negara terkait. Rujukan utama dicantumkan pada setiap artikel dan istilah.',
          'Peraturan perundang-undangan, putusan pengadilan, dan praktik administrasi dapat berubah. Kami berupaya memperbarui materi, namun tidak menjamin bahwa seluruh konten selalu mencerminkan teks resmi terbaru. Selalu periksa sumber resmi sebelum mengambil langkah.',
        ],
      },
      {
        title: '5. Fitur Berbasis AI',
        body: [
          'Fitur AI (audit dokumen, simulasi kasus, tanya-jawab) menghasilkan keluaran secara probabilistik. Keluaran dapat tidak lengkap atau keliru, dan tidak boleh diperlakukan sebagai nasihat hukum.',
          'Jangan mengirimkan data pribadi sensitif atau dokumen rahasia milik pihak lain ke fitur AI. Anda bertanggung jawab atas isi yang Anda masukkan.',
        ],
      },
      {
        title: '6. Kekayaan Intelektual',
        body: [
          'Nama, logo, desain, dan materi yang kami susun merupakan milik Halopengacara.id atau pemberi lisensinya. Kutipan wajar untuk tujuan edukasi diperbolehkan dengan atribusi yang jelas.',
        ],
      },
      {
        title: '7. Tautan Pihak Ketiga',
        body: [
          'Situs dapat memuat tautan ke sumber eksternal (misalnya situs resmi pemerintah). Kami tidak mengendalikan dan tidak bertanggung jawab atas isi atau kebijakan situs pihak ketiga tersebut.',
        ],
      },
      {
        title: '8. Batasan Tanggung Jawab',
        body: [
          'Situs dan seluruh materi disediakan “sebagaimana adanya”. Sejauh diizinkan hukum, Halopengacara.id tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang timbul dari penggunaan atau ketergantungan pada materi edukatif di situs ini.',
          'Keputusan hukum yang Anda ambil sepenuhnya merupakan tanggung jawab Anda. Untuk keputusan penting, konsultasikan dengan advokat atau profesional berlisensi.',
        ],
      },
      {
        title: '9. Layanan Berbayar di Masa Depan',
        body: [
          'Bila layanan marketplace advokat dirilis, ketentuan tambahan mengenai biaya, pembayaran, pembatalan, dan penyelesaian sengketa akan diberlakukan dan diumumkan sebelum Anda dapat menggunakannya.',
        ],
      },
      {
        title: '10. Perubahan Ketentuan',
        body: [
          'Kami dapat memperbarui syarat dan ketentuan ini sewaktu-waktu. Versi terbaru berlaku sejak tanggal pembaruan yang tercantum di halaman ini.',
        ],
      },
      {
        title: '11. Hukum yang Berlaku',
        body: [
          'Ketentuan ini diatur oleh hukum Republik Indonesia. Sengketa yang timbul akan diupayakan diselesaikan secara musyawarah terlebih dahulu.',
        ],
      },
      {
        title: '12. Hubungi Kami',
        body: ['Pertanyaan mengenai ketentuan ini dapat dikirim ke care@halopengacara.id.'],
      },
    ],
  },
  en: {
    kicker: 'Terms of Service',
    title: 'Terms & Conditions',
    intro:
      'By accessing or using Halopengacara.id, you agree to the following terms. Please read them before using our services.',
    updated: LEGAL_UPDATED.en,
    sections: [
      {
        title: '1. Nature of the Platform',
        body: [
          'Halopengacara.id is a technology platform providing legal literacy and education content. We are not a law firm or law office, and we do not provide paid legal services of any kind as of the date of this page.',
          'We do not provide legal advice, legal opinions, or recommendations on specific cases through articles, the glossary, simulations, or AI tools.',
        ],
      },
      {
        title: '2. No Advocate–Client Relationship',
        body: [
          'Using this site does not create an advocate–client relationship, professional confidentiality, or any duty of legal representation between you and Halopengacara.id.',
          'When advocate services are released, the legal relationship will be formed directly between you and the advocate you choose under a separate agreement.',
        ],
      },
      {
        title: '3. Permitted Use',
        body: [
          'You may use this material for personal, educational, and non-commercial reference with clear attribution to Halopengacara.id.',
          'You may not use the site for unlawful activity, to distribute misleading material, to scrape data at scale, or to republish our content as official legal advice.',
        ],
      },
      {
        title: '4. Content Accuracy & Sources',
        body: [
          'Our material is prepared with reference to Indonesian legislation and official sources, including peraturan.go.id, the Supreme Court JDIH, and relevant state institution sites. Key references are listed with each article and glossary term.',
          'Legislation, court decisions, and administrative practice can change. We strive to keep material current, but we do not guarantee that all content reflects the latest official text. Always check official sources before acting.',
        ],
      },
      {
        title: '5. AI-Powered Features',
        body: [
          'AI features (document audit, case simulation, Q&A) produce output probabilistically. Output may be incomplete or wrong and must not be treated as legal advice.',
          'Do not submit sensitive personal data or confidential third-party documents to AI features. You are responsible for the content you submit.',
        ],
      },
      {
        title: '6. Intellectual Property',
        body: [
          'Our name, logo, design, and prepared material belong to Halopengacara.id or its licensors. Fair quotation for educational purposes is permitted with clear attribution.',
        ],
      },
      {
        title: '7. Third-Party Links',
        body: [
          'The site may link to external sources (for example, official government sites). We do not control and are not responsible for third-party content or policies.',
        ],
      },
      {
        title: '8. Limitation of Liability',
        body: [
          'The site and all material are provided “as is”. To the extent permitted by law, Halopengacara.id is not liable for direct or indirect loss arising from use of, or reliance on, educational material on this site.',
          'Legal decisions you make remain your responsibility. For important decisions, consult an advocate or licensed professional.',
        ],
      },
      {
        title: '9. Future Paid Services',
        body: [
          'If the advocate marketplace is released, additional terms on fees, payments, cancellation, and dispute resolution will apply and be announced before you can use those services.',
        ],
      },
      {
        title: '10. Changes to These Terms',
        body: [
          'We may update these terms from time to time. The latest version applies from the update date shown on this page.',
        ],
      },
      {
        title: '11. Governing Law',
        body: [
          'These terms are governed by the laws of the Republic of Indonesia. Disputes will first be pursued through good-faith deliberation.',
        ],
      },
      {
        title: '12. Contact Us',
        body: ['Questions about these terms may be sent to care@halopengacara.id.'],
      },
    ],
  },
  zh: {
    kicker: '服务条款',
    title: '条款与细则',
    intro: '访问或使用 Halopengacara.id 即表示你同意以下条款。请在使用我们的服务前阅读。',
    updated: LEGAL_UPDATED.zh,
    sections: [
      {
        title: '1. 平台性质',
        body: [
          'Halopengacara.id 是提供法律素养与教育内容的技术平台。我们不是律师事务所，也不在本页面发布日期提供任何形式的付费法律服务。',
          '我们不通过文章、术语库、模拟或 AI 工具就具体案件提供法律意见、法律观点或建议。',
        ],
      },
      {
        title: '2. 不建立律师—委托人关系',
        body: [
          '使用本网站不会在你与 Halopengacara.id 之间建立律师—委托人关系、职业保密关系或任何法律代理义务。',
          '律师服务发布后，法律关系将由你与所选律师依据另行签订的协议直接建立。',
        ],
      },
      {
        title: '3. 允许的使用',
        body: [
          '你可以出于个人、教育及非商业参考目的使用本内容，并明确注明来源为 Halopengacara.id。',
          '不得将本网站用于违法活动、传播误导性材料、大规模抓取数据，或将我们的内容重新发布为官方法律意见。',
        ],
      },
      {
        title: '4. 内容准确性与来源',
        body: [
          '我们的内容依据印度尼西亚法律法规和官方来源编写，包括 peraturan.go.id、最高法院 JDIH 及相关国家机关网站。主要参考资料随每篇文章与术语列出。',
          '法律法规、法院判决与行政实践可能变化。我们努力保持内容更新，但不保证所有内容始终反映最新官方文本。采取行动前请务必核对官方来源。',
        ],
      },
      {
        title: '5. AI 功能',
        body: [
          'AI 功能（文件审计、案例模拟、问答）以概率方式生成输出。输出可能不完整或有误，不得视为法律意见。',
          '请勿向 AI 功能提交敏感个人数据或他人机密文件。你对自己提交的内容负责。',
        ],
      },
      {
        title: '6. 知识产权',
        body: ['我们的名称、标识、设计及编写的内容归 Halopengacara.id 或其许可方所有。出于教育目的的合理引用须注明出处。'],
      },
      {
        title: '7. 第三方链接',
        body: ['本网站可能链接至外部来源（例如政府官方网站）。我们无法控制第三方内容或政策，也不对其负责。'],
      },
      {
        title: '8. 责任限制',
        body: [
          '本网站及全部内容按“现状”提供。在法律允许的范围内，Halopengacara.id 不对因使用或依赖本站教育内容而产生的直接或间接损失承担责任。',
          '你作出的法律决定由你自行负责。重要决定请咨询律师或持牌专业人士。',
        ],
      },
      {
        title: '9. 未来的付费服务',
        body: ['若律师市场功能发布，将适用关于费用、支付、取消与争议解决的附加条款，并在你使用前公布。'],
      },
      {
        title: '10. 条款变更',
        body: ['我们可能不时更新本条款。最新版本自本页面所示的更新日期起生效。'],
      },
      {
        title: '11. 适用法律',
        body: ['本条款受印度尼西亚共和国法律管辖。争议将优先通过友好协商解决。'],
      },
      {
        title: '12. 联系我们',
        body: ['有关本条款的问题可发送至 care@halopengacara.id。'],
      },
    ],
  },
};

/* ───────────────────────── Kebijakan Privasi ───────────────────────── */

export const PRIVACY: Record<Language, LegalDoc> = {
  id: {
    kicker: 'Privasi',
    title: 'Kebijakan Privasi',
    intro:
      'Kebijakan ini menjelaskan data apa yang kami proses saat Anda menggunakan Halopengacara.id, mengapa, dan hak-hak Anda atas data tersebut.',
    updated: LEGAL_UPDATED.id,
    sections: [
      {
        title: '1. Data yang Kami Proses',
        body: [
          'Data yang Anda kirim secara sukarela melalui formulir kontak: nama, alamat email, nomor telepon, dan isi pesan.',
          'Data yang Anda masukkan ke fitur AI (teks dokumen, deskripsi kasus, pertanyaan) — dikirim ke penyedia model AI untuk diproses dan menghasilkan jawaban.',
          'Preferensi di peramban Anda: pilihan bahasa dan status halaman terakhir. Data ini disimpan di localStorage perangkat Anda, bukan di server kami.',
        ],
      },
      {
        title: '2. Data yang Tidak Kami Minta',
        body: [
          'Kami tidak meminta nomor KTP, dokumen identitas, data rekening, atau dokumen perkara rahasia melalui situs ini. Mohon jangan mengirimkan data sensitif melalui formulir kontak atau fitur AI.',
        ],
      },
      {
        title: '3. Pemrosesan oleh AI (Google Gemini)',
        body: [
          'Fitur analisis dokumen, simulasi kasus, dan tanya-jawab memakai API Google Gemini. Teks yang Anda kirim diproses oleh penyedia tersebut untuk menghasilkan keluaran.',
          'Karena itu, hindari memasukkan nama lengkap, nomor identitas, atau informasi rahasia pihak lain ke dalam fitur AI. Gunakan anonimisasi seperlunya.',
        ],
      },
      {
        title: '4. Dasar dan Tujuan Pemrosesan',
        body: [
          'Kami memproses data untuk menjawab pertanyaan Anda, meningkatkan kualitas materi edukasi, menjaga keamanan layanan, dan memenuhi kewajiban hukum yang berlaku.',
        ],
      },
      {
        title: '5. Penyimpanan & Retensi',
        body: [
          'Korespondensi melalui email disimpan selama diperlukan untuk menangani pertanyaan Anda, umumnya maksimal 12 bulan, lalu dihapus.',
          'Data yang tersimpan di peramban Anda dapat Anda hapus sendiri kapan saja dengan membersihkan data situs di pengaturan peramban.',
        ],
      },
      {
        title: '6. Pembagian Data',
        body: [
          'Kami tidak menjual atau menyewakan data pribadi Anda. Data hanya dibagikan kepada penyedia layanan teknis yang diperlukan agar situs berfungsi (misalnya penyedia hosting dan penyedia model AI), serta kepada pihak berwenang bila diwajibkan hukum.',
        ],
      },
      {
        title: '7. Cookie & Teknologi Serupa',
        body: [
          'Situs ini tidak menggunakan cookie iklan atau pelacak pemasaran pihak ketiga. Kami hanya memakai penyimpanan lokal peramban untuk preferensi tampilan dan bahasa.',
        ],
      },
      {
        title: '8. Keamanan',
        body: [
          'Situs diakses melalui koneksi terenkripsi (HTTPS). Meskipun demikian, tidak ada transmisi data melalui internet yang sepenuhnya bebas risiko. Kami membatasi data yang kami minta agar risikonya tetap kecil.',
        ],
      },
      {
        title: '9. Hak Anda',
        body: [
          'Anda berhak meminta akses, koreksi, atau penghapusan data pribadi yang Anda kirimkan kepada kami, serta menarik persetujuan pemrosesan. Kirimkan permintaan ke care@halopengacara.id.',
        ],
      },
      {
        title: '10. Anak di Bawah Umur',
        body: [
          'Situs ini ditujukan untuk pengguna berusia 18 tahun ke atas. Pengguna di bawah umur sebaiknya menggunakan situs dengan pendampingan orang tua atau wali.',
        ],
      },
      {
        title: '11. Perubahan Kebijakan',
        body: [
          'Kebijakan ini dapat diperbarui. Versi terbaru berlaku sejak tanggal pembaruan yang tercantum di halaman ini.',
        ],
      },
      {
        title: '12. Kontak',
        body: [
          'Pertanyaan tentang privasi dapat dikirim ke care@halopengacara.id.',
        ],
      },
    ],
  },
  en: {
    kicker: 'Privacy',
    title: 'Privacy Policy',
    intro:
      'This policy explains what data we process when you use Halopengacara.id, why, and your rights over that data.',
    updated: LEGAL_UPDATED.en,
    sections: [
      {
        title: '1. Data We Process',
        body: [
          'Data you voluntarily send through the contact form: name, email address, phone number, and message.',
          'Data you enter into AI features (document text, case description, questions) — sent to the AI model provider to process and generate an answer.',
          'Preferences in your browser: language choice and last page. This is stored in your device’s localStorage, not on our servers.',
        ],
      },
      {
        title: '2. Data We Do Not Ask For',
        body: [
          'We do not request national ID numbers, identity documents, bank details, or confidential case files through this site. Please do not send sensitive data via the contact form or AI features.',
        ],
      },
      {
        title: '3. AI Processing (Google Gemini)',
        body: [
          'Document analysis, case simulation, and Q&A features use the Google Gemini API. Text you submit is processed by that provider to generate output.',
          'For that reason, avoid entering full names, ID numbers, or other people’s confidential information into AI features. Anonymise where necessary.',
        ],
      },
      {
        title: '4. Basis and Purpose',
        body: [
          'We process data to answer your questions, improve the quality of educational material, keep the service secure, and meet applicable legal obligations.',
        ],
      },
      {
        title: '5. Storage & Retention',
        body: [
          'Email correspondence is kept as long as needed to handle your inquiry, generally up to 12 months, then deleted.',
          'Data stored in your browser can be cleared by you at any time through your browser’s site-data settings.',
        ],
      },
      {
        title: '6. Sharing',
        body: [
          'We do not sell or rent your personal data. Data is shared only with technical service providers needed for the site to function (for example hosting and AI model providers), and with authorities where required by law.',
        ],
      },
      {
        title: '7. Cookies & Similar Technologies',
        body: [
          'This site does not use advertising cookies or third-party marketing trackers. We only use browser local storage for display and language preferences.',
        ],
      },
      {
        title: '8. Security',
        body: [
          'The site is accessed over an encrypted connection (HTTPS). Even so, no transmission over the internet is entirely risk-free. We limit the data we ask for so the risk stays small.',
        ],
      },
      {
        title: '9. Your Rights',
        body: [
          'You have the right to request access to, correction of, or deletion of personal data you have sent us, and to withdraw consent to processing. Send requests to care@halopengacara.id.',
        ],
      },
      {
        title: '10. Minors',
        body: [
          'This site is intended for users aged 18 and over. Minors should use the site with the guidance of a parent or guardian.',
        ],
      },
      {
        title: '11. Changes to This Policy',
        body: [
          'This policy may be updated. The latest version applies from the update date shown on this page.',
        ],
      },
      {
        title: '12. Contact',
        body: ['Privacy questions may be sent to care@halopengacara.id.'],
      },
    ],
  },
  zh: {
    kicker: '隐私',
    title: '隐私政策',
    intro: '本政策说明你在使用 Halopengacara.id 时我们处理哪些数据、为何处理，以及你对数据享有的权利。',
    updated: LEGAL_UPDATED.zh,
    sections: [
      {
        title: '1. 我们处理的数据',
        body: [
          '你通过联系表单自愿提交的数据：姓名、电子邮箱、电话号码与留言内容。',
          '你输入 AI 功能的数据（文件文本、案情描述、问题）——会发送给 AI 模型提供方以处理和生成回答。',
          '浏览器中的偏好设置：语言选择与最后访问页面。这些数据保存在你设备的 localStorage 中，而非我们的服务器。',
        ],
      },
      {
        title: '2. 我们不会索取的数据',
        body: [
          '我们不会通过本网站索取身份证号、身份文件、银行信息或机密案件材料。请勿通过联系表单或 AI 功能发送敏感数据。',
        ],
      },
      {
        title: '3. AI 处理（Google Gemini）',
        body: [
          '文件分析、案例模拟与问答功能使用 Google Gemini API。你提交的文本由该提供方处理以生成输出。',
          '因此，请避免在 AI 功能中输入全名、证件号码或他人的机密信息。必要时请先做匿名化处理。',
        ],
      },
      {
        title: '4. 处理依据与目的',
        body: ['我们处理数据以回答你的问题、提升教育内容质量、保障服务安全，并履行适用的法律义务。'],
      },
      {
        title: '5. 存储与保留',
        body: [
          '电子邮件往来在处理你的咨询所需期间内保留，通常不超过 12 个月，之后删除。',
          '保存在你浏览器中的数据，你可随时通过浏览器的站点数据设置自行清除。',
        ],
      },
      {
        title: '6. 数据共享',
        body: [
          '我们不会出售或出租你的个人数据。数据仅与使网站运行所需的技术服务提供方共享（例如托管与 AI 模型提供方），以及在法律要求时与主管机关共享。',
        ],
      },
      {
        title: '7. Cookie 与类似技术',
        body: ['本网站不使用广告 Cookie 或第三方营销追踪器。我们仅使用浏览器本地存储保存显示与语言偏好。'],
      },
      {
        title: '8. 安全',
        body: [
          '本网站通过加密连接（HTTPS）访问。尽管如此，互联网传输不存在绝对零风险。我们尽量少索取数据，以将风险降到最低。',
        ],
      },
      {
        title: '9. 你的权利',
        body: [
          '你有权要求访问、更正或删除你发送给我们的个人数据，并有权撤回处理同意。请将请求发送至 care@halopengacara.id。',
        ],
      },
      {
        title: '10. 未成年人',
        body: ['本网站面向 18 岁及以上用户。未成年人应在父母或监护人指导下使用。'],
      },
      {
        title: '11. 政策变更',
        body: ['本政策可能更新。最新版本自本页面所示的更新日期起生效。'],
      },
      {
        title: '12. 联系我们',
        body: ['隐私相关问题可发送至 care@halopengacara.id。'],
      },
    ],
  },
};
