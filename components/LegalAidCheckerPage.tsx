import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  FileText,
  RotateCcw,
  Scale,
  ClipboardCheck,
  BookOpen,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalAidCheckerPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const LegalAidCheckerPage: React.FC<LegalAidCheckerPageProps> = ({ onBack, onNavigate }) => {
  const [isCitizen, setIsCitizen] = useState<boolean | null>(null);
  const [caseType, setCaseType] = useState<'pidana' | 'perdata' | 'ketenagakerjaan' | 'keluarga' | 'tun' | ''>('');
  const [roleType, setRoleType] = useState<'korban' | 'terlapor' | 'pihak-perdata' | 'kelompok-rentan' | ''>('');
  const [lowIncome, setLowIncome] = useState<boolean | null>(null);
  const [docStatus, setDocStatus] = useState<'sktm' | 'bansos' | 'belum' | 'tidak' | ''>('');
  const [serviceNeed, setServiceNeed] = useState<'litigasi' | 'non-litigasi' | 'keduanya' | ''>('');
  const [hasLawyer, setHasLawyer] = useState<'belum' | 'proses' | 'sudah' | ''>('');

  const answeredCount = [
    isCitizen !== null,
    caseType !== '',
    roleType !== '',
    lowIncome !== null,
    docStatus !== '',
    serviceNeed !== '',
    hasLawyer !== '',
  ].filter(Boolean).length;

  const isComplete = answeredCount === 7;

  const assessment = useMemo(() => {
    if (!isComplete) return null;

    const docs: string[] = [
      'Fotokopi KTP dan/atau Kartu Keluarga (KK) yang masih berlaku.',
      'Uraian tertulis kronologi singkat perkara beserta tanggal kejadian penting.',
      'Salinan dokumen/bukti pendukung (surat panggilan, kontrak, bukti transfer, foto, chat, atau visum bila ada).',
    ];

    if (docStatus === 'sktm') {
      docs.push('Surat Keterangan Tidak Mampu (SKTM) asli yang diterbitkan kelurahan/desa setempat.');
    } else if (docStatus === 'bansos') {
      docs.push('Salinan kartu jaminan sosial (KKS/PKH/KIS/BPJS PBI) sebagai bukti pendukung kondisi ekonomi.');
      docs.push('Tetap disarankan mengurus SKTM di kelurahan/desa karena beberapa OBH/LBH mensyaratkannya secara administratif.');
    } else {
      docs.push('Urus Surat Keterangan Tidak Mampu (SKTM) dari kelurahan/desa sesuai domisili (Pasal 14 UU 16/2011).');
    }

    if (hasLawyer === 'proses') {
      docs.push('Bawa salinan Surat Panggilan, Laporan Polisi (LP), Relaas Sidang, atau surat resmi terakhir dari instansi terkait.');
    }

    if (!isCitizen) {
      return {
        status: 'limited' as const,
        title: 'Bantuan Hukum Negara Diprioritaskan bagi WNI',
        desc: 'Program bantuan hukum cuma-cuma dalam UU No. 16 Tahun 2011 secara utama ditujukan bagi orang atau kelompok orang miskin di Indonesia yang memenuhi syarat administratif kependudukan. Namun, untuk kondisi tertentu atau pidana berat, pendampingan tetap dapat dikonsultasikan melalui kedutaan/konsulat atau pengadilan.',
        docs,
        steps: [
          'Hubungi kedutaan atau konsulat negara asal Anda untuk pendampingan kekonsuleran.',
          'Jika berhadapan dengan perkara pidana berat di pengadilan, tanyakan mekanisme penunjukan penasihat hukum kepada majelis hakim/Posbakum.',
          'Manfaatkan Direktori Resmi untuk mengetahui lembaga pengaduan yang relevan.',
        ],
      };
    }

    if (hasLawyer === 'sudah') {
      return {
        status: 'partial' as const,
        title: 'Anda Sudah Memiliki Pendamping Hukum',
        desc: 'Pemberian bantuan hukum gratis melalui OBH/LBH terakreditasi umumnya diprioritaskan bagi pemohon yang belum memiliki kuasa hukum berbayar agar tepat sasaran. Anda tetap dapat memanfaatkan layanan informasi hukum umum di Halopengacara.id.',
        docs,
        steps: [
          'Koordinasikan strategi perkara dan kelengkapan dokumen langsung bersama advokat yang telah Anda tunjuk.',
          'Jika Anda ingin beralih ke layanan bantuan hukum cuma-cuma karena keterbatasan biaya, konsultasikan terlebih dahulu mengenai pencabutan kuasa sebelumnya.',
        ],
      };
    }

    if (lowIncome && (docStatus === 'sktm' || docStatus === 'bansos' || docStatus === 'belum')) {
      return {
        status: 'eligible' as const,
        title: 'Berpeluang Besar Memenuhi Syarat Bantuan Hukum Gratis',
        desc: 'Berdasarkan UU No. 16 Tahun 2011 dan PP No. 42 Tahun 2013, Anda memiliki indikasi kuat memenuhi kriteria penerima bantuan hukum cuma-cuma. Layanan dapat mencakup konsultasi, mediasi, penyusunan dokumen, hingga pendampingan di pengadilan melalui Organisasi Bantuan Hukum (OBH/LBH) terakreditasi atau Posbakum pengadilan.',
        docs,
        steps: [
          'Lengkapi seluruh berkas pada checklist dokumen di bawah, termasuk SKTM atau bukti pendukung kondisi ekonomi.',
          'Susun kronologi singkat yang runtut (Anda bisa menggunakan fitur Penyusun Kronologi AI di Halopengacara.id).',
          'Ajukan permohonan tertulis atau lisan ke OBH/LBH terakreditasi BPHN Kementerian Hukum (Kemenkum) atau Posbakum Pengadilan Negeri/Agama/TUN setempat.',
          'Pemberi bantuan hukum memeriksa kelengkapan berkas paling lama 1 hari kerja, lalu menyampaikan keputusan diterima atau ditolak paling lama 3 hari kerja (Pasal 15 UU 16/2011).',
          'Jika disetujui, Anda akan menerima surat keputusan/penunjukan pendamping hukum beserta penjelasan tahapan penanganan.',
        ],
      };
    }

    if (roleType === 'kelompok-rentan' || caseType === 'pidana') {
      return {
        status: 'partial' as const,
        title: 'Berpeluang Mendapat Layanan Informasi / Pendampingan Khusus',
        desc: 'Meskipun kondisi ekonomi menjadi syarat utama bantuan hukum gratis negara, kelompok rentan (perempuan/anak korban kekerasan, penyandang disabilitas) serta terdakwa perkara pidana dengan ancaman berat memiliki kanal layanan pendampingan khusus seperti UPTD PPA, Komnas Perempuan, atau penunjukan penasihat hukum.',
        docs,
        steps: [
          'Periksa kemungkinan memperoleh SKTM bila saat ini kondisi ekonomi Anda terdampak berat oleh perkara.',
          'Hubungi Posbakum pengadilan untuk konsultasi informasi awal dan pembuatan dokumen dasar secara cuma-cuma.',
          'Manfaatkan lembaga pengaduan sektoral (UPTD PPA, SAPA 129, Disnaker, OJK, Ombudsman) yang tidak memungut biaya.',
        ],
      };
    }

    return {
      status: 'partial' as const,
      title: 'Pertimbangkan Jalur Pengaduan Sektoral & Konsultasi Awal',
      desc: 'Karena bantuan hukum cuma-cuma negara (UU 16/2011) secara khusus ditujukan bagi masyarakat tidak mampu secara ekonomi dengan bukti pendukung, Anda disarankan memanfaatkan kanal penyelesaian non-pengadilan atau berkonsultasi dengan advokat berlisensi.',
      docs,
      steps: [
        'Cek apakah persoalan Anda dapat diselesaikan gratis melalui mediasi lembaga resmi (Disnaker, BPSK, OJK, Ombudsman).',
        'Rapikan dokumen dan kronologi perkara sebelum berkonsultasi agar biaya dan waktu konsultasi lebih efisien.',
        'Anda tetap bisa mengakses informasi hukum dasar gratis melalui Posbakum pengadilan setempat.',
      ],
    };
  }, [isComplete, isCitizen, caseType, roleType, lowIncome, docStatus, serviceNeed, hasLawyer]);

  const reset = () => {
    setIsCitizen(null);
    setCaseType('');
    setRoleType('');
    setLowIncome(null);
    setDocStatus('');
    setServiceNeed('');
    setHasLawyer('');
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <ShieldCheck size={13} /> UU No. 16 Tahun 2011 &amp; PP No. 42 Tahun 2013
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Cek Kelayakan Bantuan Hukum Gratis
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Jawab 7 pertanyaan diagnostik untuk mendapatkan gambaran awal kelayakan bantuan hukum cuma-cuma beserta checklist dokumen dan alur pengajuan resmi ke OBH/LBH terakreditasi atau Posbakum pengadilan.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-6">
        <div className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-navy-950/10">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
                Kuesioner Diagnostik Bantuan Hukum
              </h2>
              <p className="text-xs text-navy-600 mt-0.5">
                Terjawab {answeredCount} dari 7 pertanyaan
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-28 h-2 bg-ivory-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-500 transition-all duration-300"
                  style={{ width: `${(answeredCount / 7) * 100}%` }}
                />
              </div>
              <button
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs text-navy-600 hover:text-navy-950 font-semibold"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {/* Q1 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">1. Apakah Anda Warga Negara Indonesia (WNI)?</p>
            <p className="text-xs text-navy-500 mb-3">Bantuan hukum cuma-cuma negara diprioritaskan bagi warga negara Indonesia.</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setIsCitizen(true)} className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${isCitizen === true ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>Ya, WNI</button>
              <button type="button" onClick={() => setIsCitizen(false)} className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${isCitizen === false ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>Bukan WNI</button>
            </div>
          </div>

          {/* Q2 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">2. Bidang atau jenis perkara apa yang sedang Anda hadapi?</p>
            <p className="text-xs text-navy-500 mb-3">Pasal 4 ayat (2) UU 16/2011 mencakup perkara keperdataan, pidana, dan tata usaha negara.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'pidana', label: 'Pidana' },
                { id: 'perdata', label: 'Perdata / Utang' },
                { id: 'ketenagakerjaan', label: 'Ketenagakerjaan / PHK' },
                { id: 'keluarga', label: 'Keluarga / Waris' },
                { id: 'tun', label: 'TUN / Publik' },
              ].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setCaseType(opt.id as any)} className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${caseType === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>{opt.label}</button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">3. Apa posisi atau kondisi Anda dalam perkara tersebut?</p>
            <p className="text-xs text-navy-500 mb-3">Membantu menentukan kanal pendampingan yang paling sesuai.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'korban', label: 'Korban / Pelapor' },
                { id: 'terlapor', label: 'Terlapor / Tersangka / Terdakwa' },
                { id: 'pihak-perdata', label: 'Penggugat / Tergugat Perdata' },
                { id: 'kelompok-rentan', label: 'Kelompok Rentan (Perempuan/Anak/Disabilitas)' },
              ].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setRoleType(opt.id as any)} className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold text-left transition-all ${roleType === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>{opt.label}</button>
              ))}
            </div>
          </div>

          {/* Q4 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">4. Apakah Anda tidak mampu memenuhi hak dasar secara layak sehingga kesulitan membayar jasa advokat?</p>
            <p className="text-xs text-navy-500 mb-3">UU 16/2011 Pasal 5 mendefinisikan penerima bantuan hukum sebagai orang/kelompok orang miskin.</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setLowIncome(true)} className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${lowIncome === true ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>Ya, tidak mampu</button>
              <button type="button" onClick={() => setLowIncome(false)} className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${lowIncome === false ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>Mampu membayar</button>
            </div>
          </div>

          {/* Q5 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">5. Apakah Anda memiliki dokumen keterangan tidak mampu?</p>
            <p className="text-xs text-navy-500 mb-3">Seperti SKTM dari kelurahan/desa atau kartu jaminan sosial (KKS, PKH, KIS, BPJS PBI).</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'sktm', label: 'Ya, sudah punya SKTM' },
                { id: 'bansos', label: 'Punya KKS / PKH / KIS / BPJS PBI' },
                { id: 'belum', label: 'Belum punya, tetapi bisa mengurus' },
                { id: 'tidak', label: 'Tidak memenuhi syarat untuk mengurus' },
              ].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setDocStatus(opt.id as any)} className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold text-left transition-all ${docStatus === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>{opt.label}</button>
              ))}
            </div>
          </div>

          {/* Q6 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">6. Bentuk layanan bantuan hukum apa yang sedang dibutuhkan?</p>
            <p className="text-xs text-navy-500 mb-3">UU 16/2011 mencakup pendampingan di dalam pengadilan (litigasi) maupun di luar pengadilan (non-litigasi).</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'litigasi', label: 'Litigasi (Sidang / Pengadilan)' },
                { id: 'non-litigasi', label: 'Non-Litigasi (Konsultasi / Mediasi)' },
                { id: 'keduanya', label: 'Keduanya / Belum Yakin' },
              ].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setServiceNeed(opt.id as any)} className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${serviceNeed === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>{opt.label}</button>
              ))}
            </div>
          </div>

          {/* Q7 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-1">7. Bagaimana status penanganan perkara Anda saat ini?</p>
            <p className="text-xs text-navy-500 mb-3">Pemberian bantuan hukum negara diprioritaskan bagi pemohon yang belum didampingi advokat berbayar.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'belum', label: 'Belum melapor & belum ada advokat' },
                { id: 'proses', label: 'Sudah ada panggilan / laporan' },
                { id: 'sudah', label: 'Sudah didampingi advokat berbayar' },
              ].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setHasLawyer(opt.id as any)} className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${hasLawyer === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'}`}>{opt.label}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        {assessment && (
          <section
            className={`rounded-3xl p-6 sm:p-8 border-2 shadow-md space-y-5 ${
              assessment.status === 'eligible'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {assessment.status === 'eligible' ? (
                <CheckCircle2 size={24} className="text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={24} className="text-amber-700 shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold">{assessment.title}</h3>
                <p className="text-sm mt-1.5 leading-relaxed opacity-90">{assessment.desc}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/85 rounded-2xl p-5 border border-black/5">
                <p className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <ClipboardCheck size={14} /> Checklist Dokumen Persyaratan
                </p>
                <ul className="space-y-2 text-sm">
                  {assessment.docs.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-emerald-700" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/85 rounded-2xl p-5 border border-black/5">
                <p className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <FileText size={14} /> Alur Pengajuan yang Disarankan
                </p>
                <ol className="space-y-2 text-sm list-decimal pl-4">
                  {assessment.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://www.bphn.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900"
              >
                Cek OBH/LBH di BPHN <ExternalLink size={12} />
              </a>
              {onNavigate && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-tools')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gold-500 text-navy-950 text-xs font-semibold hover:brightness-95"
                  >
                    Susun Kronologi Perkara (AI)
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('direktori-resmi')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-navy-950/15 text-navy-900 text-xs font-semibold hover:border-gold-500"
                  >
                    Buka Direktori Resmi
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {/* Educational Info Box */}
        <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-serif text-lg font-semibold text-navy-950 mb-2 flex items-center gap-2">
              <Scale size={18} className="text-gold-600" /> Litigasi vs Non-Litigasi
            </h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Bantuan hukum <strong>litigasi</strong> meliputi pendampingan saat penyidikan, penuntutan, hingga persidangan di pengadilan. Sedangkan <strong>non-litigasi</strong> meliputi konsultasi hukum, mediasi, negosiasi, investigasi perkara, serta penyusunan dokumen hukum di luar pengadilan.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-navy-950 mb-2 flex items-center gap-2">
              <BookOpen size={18} className="text-gold-600" /> Catatan Penting
            </h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Hasil pengecekan ini bersifat edukatif sebagai gambaran awal. Penetapan akhir penerima bantuan hukum gratis tetap menjadi kewenangan Organisasi Bantuan Hukum (OBH/LBH) terakreditasi Kementerian Hukum (Kemenkum) atau Posbakum pengadilan setelah memeriksa kelengkapan dokumen asli Anda. Sesuai <strong>Pasal 15 UU No. 16 Tahun 2011</strong>, pemeriksaan kelengkapan berkas dilakukan paling lama <strong>1 hari kerja</strong> dan keputusan diterima atau ditolak disampaikan paling lama <strong>3 hari kerja</strong> sejak berkas dinyatakan lengkap.
            </p>
          </div>
        </section>

        <LegalDisclaimer variant="full" context="guides" />
      </main>
    </div>
  );
};

export default LegalAidCheckerPage;
