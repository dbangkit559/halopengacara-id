import React from 'react';
import { Info, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { DISCLAIMER, OFFICIAL_SOURCES } from '../constants/legalContent';

export type DisclaimerContext =
  | 'general'
  | 'articles'
  | 'glossary'
  | 'pasal'
  | 'guides'
  | 'templates'
  | 'quiz'
  | 'calculator'
  | 'ai'
  | 'simulation'
  | 'contact';

interface ContextCopy {
  title: string;
  shortBody: string;
  points: string[];
}

const CONTEXT_COPY_ID: Record<Exclude<DisclaimerContext, 'general'>, ContextCopy> = {
  articles: {
    title: 'Disclaimer Artikel Literasi Hukum',
    shortBody:
      'Artikel ini disusun untuk tujuan edukasi hukum umum, bukan nasihat hukum resmi. Peraturan dapat berubah sewaktu-waktu; selalu verifikasi dasar hukum terbaru sebelum mengambil keputusan.',
    points: [
      'Seluruh artikel di Halopengacara.id bersifat informatif dan edukatif, bukan nasihat hukum resmi, serta tidak dapat dijadikan alat bukti dalam proses peradilan atau sengketa.',
      'Situasi hukum setiap individu berbeda. Sebelum mengambil tindakan hukum berdasarkan isi artikel, konsultasikan dengan advokat atau penasihat hukum berlisensi.',
      'Peraturan perundang-undangan dapat mengalami perubahan, pencabutan, atau putusan uji materi. Periksa kembali keberlakuan pasal yang dirujuk pada sumber resmi pemerintah.',
    ],
  },
  glossary: {
    title: 'Disclaimer Pustaka Istilah Hukum',
    shortBody:
      'Definisi istilah disajikan untuk literasi hukum umum dan mungkin diringkas dari sumber doktrin atau peraturan. Bukan nasihat hukum resmi dan tidak menggantikan teks autentik undang-undang.',
    points: [
      'Definisi dalam Pustaka Istilah dirangkum untuk memudahkan pemahaman masyarakat awam serta mahasiswa hukum, bukan sebagai tafsir hukum resmi atau alat bukti di pengadilan.',
      'Pengertian suatu istilah dapat memiliki nuansa berbeda dalam peraturan tertentu atau doktrin pakar. Rujuk selalu teks resmi undang-undang yang berlaku.',
      'Halopengacara.id tidak bertanggung jawab atas kekeliruan atau ketidaksesuaian yang timbul akibat perubahan regulasi terbaru.',
    ],
  },
  pasal: {
    title: 'Disclaimer Fitur Cari Pasal UU',
    shortBody:
      'Ringkasan pasal dan contoh kasus disediakan untuk membantu riset awal edukatif. Selalu cocokkan bunyi teks asli pada Lembaran Negara / JDIH resmi dan cek status keberlakuannya.',
    points: [
      'Informasi pasal dan contoh penerapan disediakan untuk keperluan edukasi dan riset awal, bukan nasihat hukum resmi maupun alat bukti di persidangan atau arbitrase.',
      'Pasal undang-undang dapat diubah, dicabut, atau ditafsirkan ulang oleh putusan Mahkamah Konstitusi. Selalu verifikasi teks autentik melalui JDIH BPK, JDIH DPR, atau Sekretariat Negara.',
      'Halopengacara.id tidak dapat digugat atau dituntut atas perbedaan tafsir, ketidaklengkapan redaksi, atau penerapan pasal pada kasus spesifik Anda.',
    ],
  },
  guides: {
    title: 'Disclaimer Panduan Alur & Checklist Hukum',
    shortBody:
      'Panduan langkah dan checklist dokumen bersifat umum sebagai gambaran awal prosedur hukum. Prosedur aktual dapat berbeda di tiap instansi, pengadilan, atau wilayah.',
    points: [
      'Urutan langkah dan daftar dokumen pada halaman ini merupakan panduan edukatif umum, bukan instruksi hukum resmi maupun pengganti pendampingan advokat.',
      'Persyaratan administratif, biaya resmi, dan jangka waktu dapat berbeda sesuai kebijakan terbaru pengadilan, kepolisian, dinas, atau lembaga terkait.',
      'Penggunaan panduan ini tidak membentuk hubungan klien dan penasihat hukum dengan Halopengacara.id.',
    ],
  },
  templates: {
    title: 'Disclaimer Bedah Contoh Surat & Klausul',
    shortBody:
      'Contoh surat dan bedah klausul hanya untuk pembelajaran struktur dokumen hukum. Sesuaikan dengan fakta kasus dan tinjau bersama advokat atau notaris sebelum ditandatangani.',
    points: [
      'Seluruh contoh surat dan analisis klausul disajikan semata-mata untuk tujuan edukasi, bukan dokumen hukum siap pakai yang menjamin kekuatan hukum pada setiap transaksi atau sengketa.',
      'Setiap perjanjian atau somasi harus disesuaikan dengan fakta, nilai transaksi, dan ketentuan hukum terbaru yang relevan. Disarankan ditinjau oleh advokat atau notaris.',
      'Halopengacara.id tidak bertanggung jawab atas kerugian yang timbul akibat penggunaan langsung contoh surat tanpa konsultasi profesional.',
    ],
  },
  quiz: {
    title: 'Disclaimer Kuis Mitos vs Fakta Hukum',
    shortBody:
      'Soal dan pembahasan kuis ditujukan untuk menguji wawasan hukum umum secara edukatif, bukan sebagai nasihat hukum atau rujukan perkara di pengadilan.',
    points: [
      'Seluruh pertanyaan, pilihan jawaban, dan pembahasan pada kuis ini disusun untuk tujuan edukasi dan hiburan literasi hukum.',
      'Jawaban singkat pada kuis tidak mencakup seluruh pengecualian dalam praktik peradilan. Untuk kasus nyata, selalu rujuk peraturan lengkap dan advokat berlisensi.',
    ],
  },
  calculator: {
    title: 'Disclaimer Kalkulator & Simulasi Hukum',
    shortBody:
      'Hasil perhitungan bersifat estimasi indikatif untuk edukasi berdasarkan rumus umum UU, bukan nasihat hukum resmi dan tidak dapat dijadikan alat bukti.',
    points: [
      'Angka yang dihasilkan oleh Kalkulator Hukum merupakan simulasi indikatif untuk tujuan edukasi dan bukan penetapan resmi yang mengikat secara hukum maupun alat bukti di pengadilan/PHI.',
      'Kondisi faktual (isi Perjanjian Kerja/PP/PKB, wasiat, utang pewaris, sengketa harta, atau keberadaan ahli waris golongan lain) dapat mengubah hasil akhir secara signifikan.',
      'Halopengacara.id tidak bertanggung jawab dan tidak dapat dituntut atas keputusan finansial atau hukum yang diambil semata-mata berdasarkan hasil simulasi ini.',
      'Peraturan terkait ketenagakerjaan dan waris dapat berubah. Selalu verifikasi kembali dasar hukum yang berlaku dan konsultasikan dengan advokat atau pengadilan terkait.',
    ],
  },
  ai: {
    title: 'Disclaimer Asisten & Alat Bantu AI',
    shortBody:
      'Jawaban dihasilkan oleh kecerdasan buatan (AI) untuk riset dan edukasi awal. AI dapat keliru; selalu verifikasi ke sumber resmi dan jangan unggah data pribadi rahasia.',
    points: [
      'Seluruh keluaran dari fitur AI bersifat otomatis untuk tujuan edukasi dan riset awal, bukan nasihat hukum resmi, dan tidak membentuk hubungan klien dan penasihat hukum.',
      'Teknologi AI berpotensi menghasilkan informasi yang kurang akurat atau sudah kedaluwarsa. Selalu periksa kembali bunyi pasal dan regulasi pada sumber hukum resmi.',
      'Mohon tidak memasukkan data pribadi sensitif, NIK, nomor rekening, atau dokumen rahasia ke dalam kolom percakapan atau analisis AI.',
      'Halopengacara.id tidak bertanggung jawab atas segala tindakan atau kerugian yang timbul dari penggunaan keluaran AI tanpa verifikasi profesional.',
    ],
  },
  simulation: {
    title: 'Disclaimer Simulasi Alur & Langkah Hukum',
    shortBody:
      'Simulasi alur, estimasi waktu, dan tingkat kompleksitas bersifat gambaran umum untuk edukasi, bukan prediksi hasil perkara atau nasihat hukum resmi.',
    points: [
      'Hasil simulasi hanya berupa pemetaan umum langkah hukum untuk membantu pemahaman awal, bukan jaminan keberhasilan atau prediksi putusan pengadilan.',
      'Estimasi waktu dan proses sangat bergantung pada bukti, sikap para pihak, beban perkara pengadilan, serta dinamika hukum di lapangan.',
      'Selalu konsultasikan strategi hukum Anda kepada advokat berlisensi sebelum menempuh jalur hukum.',
    ],
  },
  contact: {
    title: 'Disclaimer Formulir Kontak',
    shortBody:
      'Mengirim pesan melalui formulir ini tidak membentuk hubungan klien dan advokat. Jangan cantumkan informasi atau dokumen rahasia perkara.',
    points: [
      'Formulir kontak ini ditujukan untuk masukan, koreksi materi, kerja sama, atau pertanyaan umum seputar platform Halopengacara.id.',
      'Pengiriman pesan tidak menciptakan hubungan klien dan penasihat hukum. Mohon tidak melampirkan data pribadi sensitif atau rincian rahasia suatu perkara.',
    ],
  },
};

interface LegalDisclaimerProps {
  /** compact = strip tipis; full = kotak lengkap dengan bagian sumber */
  variant?: 'compact' | 'full';
  /** konteks halaman untuk redaksi disclaimer yang spesifik */
  context?: DisclaimerContext;
  className?: string;
}

/**
 * Disclaimer standar platform: konten bersifat edukatif, bukan nasihat hukum,
 * dan sumber rujukan dicantumkan.
 */
export const LegalDisclaimer: React.FC<LegalDisclaimerProps> = ({
  variant = 'compact',
  context = 'general',
  className = '',
}) => {
  const { language } = useLanguage();
  const copy = DISCLAIMER[language] ?? DISCLAIMER.id;
  const ctx = language === 'id' && context !== 'general' ? CONTEXT_COPY_ID[context] : null;

  if (variant === 'full') {
    return (
      <section className={`relative rounded-2xl border border-gold-500/40 bg-gold-500/[0.06] p-6 sm:p-9 ${className}`}>
        <div className="flex items-start gap-4">
          <span className="w-11 h-11 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
            <Info size={22} strokeWidth={2.3} />
          </span>
          <div className="flex-1">
            <h2 className="font-display font-bold text-lg sm:text-xl text-navy-950 mb-1.5">
              {ctx ? ctx.title : copy.title}
            </h2>
            {ctx && (
              <p className="text-[11px] text-navy-700/65 mb-3">Pembaruan Terakhir: 29 Desember 2026</p>
            )}
            <div className="space-y-3 text-sm sm:text-[15px] text-navy-800 leading-relaxed font-normal">
              {ctx ? (
                <ul className="list-disc pl-5 space-y-2">
                  {ctx.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              ) : (
                <>
                  <p>{copy.body1}</p>
                  <p>{copy.body2}</p>
                </>
              )}
            </div>
            <div className="mt-5 pt-4 border-t border-gold-500/30">
              <p className="kicker text-gold-700 mb-2">{copy.sourceTitle}</p>
              <p className="text-[13px] text-navy-700 leading-relaxed mb-3">{copy.sourceBody}</p>
              <div className="flex flex-wrap gap-2">
                {OFFICIAL_SOURCES.map(s => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-navy-950/10 text-navy-800 text-[11px] font-semibold hover:border-gold-500 hover:text-gold-700 transition-colors"
                  >
                    {s.label} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className={`rounded-2xl border border-navy-950/10 bg-white px-5 py-4 flex items-start gap-3 ${className}`}>
      <Info size={18} strokeWidth={2.3} className="text-gold-600 shrink-0 mt-0.5" />
      <p className="text-[13px] text-navy-700 leading-relaxed font-normal">
        <span className="font-semibold text-navy-950">{ctx ? `${ctx.title}:` : copy.shortTitle}</span>{' '}
        {ctx ? ctx.shortBody : copy.shortBody}
      </p>
    </div>
  );
};

export default LegalDisclaimer;
