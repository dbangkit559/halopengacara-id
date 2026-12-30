import React, { useMemo, useState } from 'react';
import LegalDisclaimer from './LegalDisclaimer';
import PkwtOvertimePanel from './PkwtOvertimePanel';
import { Printer } from 'lucide-react';
import {
  Calculator,
  Briefcase,
  Scale,
  AlertTriangle,
  ArrowLeft,
  Info,
  RotateCcw,
} from 'lucide-react';

interface LegalCalculatorPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

type CalcTab = 'pesangon' | 'waris' | 'pkwt-lembur';
type WarisSystem = 'islam' | 'perdata';

interface PhkReason {
  id: string;
  label: string;
  pasal: string;
  upMult: number;
  upmkMult: number;
  note: string;
}

const PHK_REASONS: PhkReason[] = [
  {
    id: 'efisiensi-cegah',
    label: 'Efisiensi untuk mencegah kerugian',
    pasal: 'Pasal 43 ayat (1) PP 35/2021',
    upMult: 1,
    upmkMult: 1,
    note: 'Pengusaha melakukan efisiensi karena ada potensi kerugian (bukan sudah rugi).',
  },
  {
    id: 'efisiensi-rugi',
    label: 'Efisiensi karena perusahaan mengalami kerugian',
    pasal: 'Pasal 43 ayat (2) PP 35/2021',
    upMult: 0.5,
    upmkMult: 1,
    note: 'Perusahaan tutup atau melakukan efisiensi akibat kerugian.',
  },
  {
    id: 'pensiun',
    label: 'Pekerja memasuki usia pensiun',
    pasal: 'Pasal 56 PP 35/2021',
    upMult: 1.75,
    upmkMult: 1,
    note: 'Berlaku apabila tidak diikutsertakan program pensiun yang dananya melebihi/sama dengan ketentuan.',
  },
  {
    id: 'meninggal',
    label: 'Pekerja meninggal dunia',
    pasal: 'Pasal 57 PP 35/2021',
    upMult: 2,
    upmkMult: 1,
    note: 'Dibayarkan kepada ahli waris yang sah.',
  },
  {
    id: 'sakit-lama',
    label: 'Sakit berkepanjangan / cacat akibat kecelakaan kerja (> 12 bulan)',
    pasal: 'Pasal 55 PP 35/2021',
    upMult: 2,
    upmkMult: 1,
    note: 'Setelah melampaui batas 12 bulan tidak dapat melakukan pekerjaan.',
  },
  {
    id: 'merger',
    label: 'Penggabungan, peleburan, atau pemisahan perusahaan',
    pasal: 'Pasal 41 PP 35/2021',
    upMult: 1,
    upmkMult: 1,
    note: 'Jika pekerja tidak bersedia melanjutkan hubungan kerja atau pengusaha tidak menerima.',
  },
  {
    id: 'pailit',
    label: 'Perusahaan pailit',
    pasal: 'Pasal 47 PP 35/2021',
    upMult: 0.5,
    upmkMult: 1,
    note: 'Berdasarkan putusan pailit pengadilan niaga.',
  },
  {
    id: 'resign',
    label: 'Mengundurkan diri atas kemauan sendiri (Resign)',
    pasal: 'Pasal 50 PP 35/2021',
    upMult: 0,
    upmkMult: 0,
    note: 'Tidak mendapat UP dan UPMK. Berhak atas UPH dan Uang Pisah sesuai PK/PP/PKB.',
  },
  {
    id: 'mangkir',
    label: 'Mangkir >= 5 hari kerja berturut-turut',
    pasal: 'Pasal 51 PP 35/2021',
    upMult: 0,
    upmkMult: 0,
    note: 'Setelah dipanggil 2 kali secara patut dan tertulis. Berhak atas UPH dan Uang Pisah.',
  },
  {
    id: 'pelanggaran-mendesak',
    label: 'Pelanggaran bersifat mendesak',
    pasal: 'Pasal 52 ayat (2) PP 35/2021',
    upMult: 0,
    upmkMult: 0,
    note: 'Sesuai yang diatur dalam PK/PP/PKB. Berhak atas UPH dan Uang Pisah.',
  },
];

function getUpMonths(years: number): number {
  if (years < 1) return 1;
  if (years < 2) return 2;
  if (years < 3) return 3;
  if (years < 4) return 4;
  if (years < 5) return 5;
  if (years < 6) return 6;
  if (years < 7) return 7;
  if (years < 8) return 8;
  return 9;
}

function getUpmkMonths(years: number): number {
  if (years < 3) return 0;
  if (years < 6) return 2;
  if (years < 9) return 3;
  if (years < 12) return 4;
  if (years < 15) return 5;
  if (years < 18) return 6;
  if (years < 21) return 7;
  if (years < 24) return 8;
  return 10;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

function parseNumberInput(raw: string): number {
  const cleaned = raw.replace(/[^\d]/g, '');
  return cleaned ? Number(cleaned) : 0;
}

interface WarisRow {
  label: string;
  count: number;
  basis: string;
  fractionLabel: string;
  shareTotal: number;
  shareEach: number;
}

const LegalCalculatorPage: React.FC<LegalCalculatorPageProps> = ({ onBack, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<CalcTab>('pesangon');

  // --- State Pesangon ---
  const [gajiPokokRaw, setGajiPokokRaw] = useState('5000000');
  const [tunjanganTetapRaw, setTunjanganTetapRaw] = useState('1000000');
  const [masaKerjaTahun, setMasaKerjaTahun] = useState(4);
  const [sisaCutiHari, setSisaCutiHari] = useState(0);
  const [biayaPulangRaw, setBiayaPulangRaw] = useState('0');
  const [reasonId, setReasonId] = useState('efisiensi-cegah');

  // --- State Waris ---
  const [warisSystem, setWarisSystem] = useState<WarisSystem>('islam');
  const [hartaRaw, setHartaRaw] = useState('600000000');
  const [pewarisGender, setPewarisGender] = useState<'pria' | 'wanita'>('pria');
  const [hasSpouse, setHasSpouse] = useState(true);
  const [sons, setSons] = useState(1);
  const [daughters, setDaughters] = useState(1);
  const [hasFather, setHasFather] = useState(false);
  const [hasMother, setHasMother] = useState(false);

  const selectedReason = useMemo(
    () => PHK_REASONS.find((r) => r.id === reasonId) || PHK_REASONS[0],
    [reasonId]
  );

  const pesangonResult = useMemo(() => {
    const gajiPokok = parseNumberInput(gajiPokokRaw);
    const tunjanganTetap = parseNumberInput(tunjanganTetapRaw);
    const upahBulanan = gajiPokok + tunjanganTetap;
    const upMonthsBase = getUpMonths(masaKerjaTahun);
    const upmkMonthsBase = getUpmkMonths(masaKerjaTahun);

    const up = upMonthsBase * selectedReason.upMult * upahBulanan;
    const upmk = upmkMonthsBase * selectedReason.upmkMult * upahBulanan;
    const uangCuti = sisaCutiHari > 0 ? (sisaCutiHari / 25) * upahBulanan : 0;
    const biayaPulang = parseNumberInput(biayaPulangRaw);
    const uph = uangCuti + biayaPulang;
    const total = up + upmk + uph;

    return {
      upahBulanan,
      upMonthsBase,
      upmkMonthsBase,
      up,
      upmk,
      uangCuti,
      biayaPulang,
      uph,
      total,
    };
  }, [gajiPokokRaw, tunjanganTetapRaw, masaKerjaTahun, sisaCutiHari, biayaPulangRaw, selectedReason]);

  const warisResult = useMemo(() => {
    const harta = parseNumberInput(hartaRaw);
    const rows: WarisRow[] = [];
    let notes: string[] = [];

    if (harta <= 0) {
      return { harta, rows, sisa: 0, isAul: false, notes };
    }

    if (warisSystem === 'perdata') {
      const totalHeirs = (hasSpouse ? 1 : 0) + sons + daughters;
      if (totalHeirs === 0) {
        notes.push('Tidak ada ahli waris Golongan I. Menurut KUHPerdata, warisan beralih ke Golongan II (orang tua dan saudara kandung).');
        return { harta, rows, sisa: harta, isAul: false, notes };
      }
      const each = harta / totalHeirs;
      if (hasSpouse) {
        rows.push({
          label: 'Pasangan (Suami / Istri)',
          count: 1,
          basis: 'Pasal 852 KUHPerdata',
          fractionLabel: `1/${totalHeirs}`,
          shareTotal: each,
          shareEach: each,
        });
      }
      const totalChildren = sons + daughters;
      if (totalChildren > 0) {
        rows.push({
          label: 'Anak Sah',
          count: totalChildren,
          basis: 'Pasal 852 KUHPerdata',
          fractionLabel: `${totalChildren}/${totalHeirs} (masing-masing 1/${totalHeirs})`,
          shareTotal: each * totalChildren,
          shareEach: each,
        });
      }
      notes.push('Dalam KUHPerdata, anak laki-laki dan perempuan serta pasangan hidup mendapat bagian yang sama besar.');
      return { harta, rows, sisa: 0, isAul: false, notes };
    }

    // --- Sistem Islam (KHI - Inpres 1/1991) ---
    const hasChildren = sons + daughters > 0;
    const fixedShares: { key: string; label: string; count: number; fraction: number; basis: string; fracText: string }[] = [];

    if (hasSpouse) {
      if (pewarisGender === 'pria') {
        const f = hasChildren ? 1 / 8 : 1 / 4;
        fixedShares.push({
          key: 'istri',
          label: 'Istri',
          count: 1,
          fraction: f,
          basis: 'Pasal 180 KHI',
          fracText: hasChildren ? '1/8' : '1/4',
        });
      } else {
        const f = hasChildren ? 1 / 4 : 1 / 2;
        fixedShares.push({
          key: 'suami',
          label: 'Suami',
          count: 1,
          fraction: f,
          basis: 'Pasal 179 KHI',
          fracText: hasChildren ? '1/4' : '1/2',
        });
      }
    }

    if (hasMother) {
      const f = hasChildren ? 1 / 6 : 1 / 3;
      fixedShares.push({
        key: 'ibu',
        label: 'Ibu Kandung',
        count: 1,
        fraction: f,
        basis: 'Pasal 178 ayat (1) KHI',
        fracText: hasChildren ? '1/6' : '1/3',
      });
    }

    if (hasFather && hasChildren) {
      fixedShares.push({
        key: 'ayah',
        label: 'Ayah Kandung',
        count: 1,
        fraction: 1 / 6,
        basis: 'Pasal 177 KHI',
        fracText: '1/6',
      });
    }

    // Jika tidak ada anak laki-laki, anak perempuan punya bagian pasti (Pasal 176 KHI)
    if (sons === 0 && daughters > 0) {
      const f = daughters === 1 ? 1 / 2 : 2 / 3;
      fixedShares.push({
        key: 'anak_pr',
        label: 'Anak Perempuan',
        count: daughters,
        fraction: f,
        basis: 'Pasal 176 KHI',
        fracText: daughters === 1 ? '1/2' : '2/3',
      });
    }

    const totalFixed = fixedShares.reduce((acc, s) => acc + s.fraction, 0);
    const isAul = totalFixed > 1.00001;
    const divisor = isAul ? totalFixed : 1;

    fixedShares.forEach((s) => {
      const normalized = s.fraction / divisor;
      const totalShare = normalized * harta;
      rows.push({
        label: s.label,
        count: s.count,
        basis: s.basis,
        fractionLabel: isAul ? `${s.fracText} (disesuaikan Aul)` : s.fracText,
        shareTotal: totalShare,
        shareEach: totalShare / s.count,
      });
    });

    let remainingFraction = isAul ? 0 : Math.max(0, 1 - totalFixed);

    if (isAul) {
      notes.push('Total bagian pasti melebihi 100%, sehingga diterapkan prinsip Aul (pengurangan proporsional sesuai Pasal 192 KHI).');
    }

    // Distribusi sisa (Ashabah)
    if (remainingFraction > 0.00001) {
      if (sons > 0) {
        const totalUnits = sons * 2 + daughters * 1;
        const unitValue = (remainingFraction * harta) / totalUnits;
        rows.push({
          label: 'Anak Laki-laki',
          count: sons,
          basis: 'Pasal 176 KHI (rasio 2:1)',
          fractionLabel: `Ashabah (${sons * 2}/${totalUnits} dari sisa)`,
          shareTotal: unitValue * 2 * sons,
          shareEach: unitValue * 2,
        });
        if (daughters > 0) {
          rows.push({
            label: 'Anak Perempuan',
            count: daughters,
            basis: 'Pasal 176 KHI (rasio 2:1)',
            fractionLabel: `Ashabah (${daughters}/${totalUnits} dari sisa)`,
            shareTotal: unitValue * daughters,
            shareEach: unitValue,
          });
        }
        remainingFraction = 0;
      } else if (hasFather) {
        const shareTotal = remainingFraction * harta;
        const existingFather = rows.find((r) => r.label === 'Ayah Kandung');
        if (existingFather) {
          existingFather.shareTotal += shareTotal;
          existingFather.shareEach += shareTotal;
          existingFather.fractionLabel = '1/6 + Sisa (Ashabah)';
          existingFather.basis = 'Pasal 177 KHI (Fardh & Ashabah)';
        } else {
          rows.push({
            label: 'Ayah Kandung',
            count: 1,
            basis: 'Pasal 177 KHI (Ashabah)',
            fractionLabel: 'Sisa harta (Ashabah)',
            shareTotal,
            shareEach: shareTotal,
          });
        }
        remainingFraction = 0;
      }
    }

    const sisa = remainingFraction * harta;
    if (sisa > 1) {
      notes.push(
        `Terdapat sisa harta ${formatRupiah(sisa)} yang dapat dibagikan melalui prinsip Radd kepada ahli waris tertentu atau kepada ahli waris lain (saudara kandung) / Baitul Mal sesuai penetapan Pengadilan Agama.`
      );
    }

    return { harta, rows, sisa, isAul, notes };
  }, [warisSystem, hartaRaw, pewarisGender, hasSpouse, sons, daughters, hasFather, hasMother]);

  const resetPesangon = () => {
    setGajiPokokRaw('5000000');
    setTunjanganTetapRaw('1000000');
    setMasaKerjaTahun(4);
    setSisaCutiHari(0);
    setBiayaPulangRaw('0');
    setReasonId('efisiensi-cegah');
  };

  const resetWaris = () => {
    setHartaRaw('600000000');
    setPewarisGender('pria');
    setHasSpouse(true);
    setSons(1);
    setDaughters(1);
    setHasFather(false);
    setHasMother(false);
  };

  const openPdfReport = (params: {
    title: string;
    subtitle: string;
    totalLabel: string;
    totalValue: string;
    inputs: { label: string; value: string }[];
    rows: { label: string; detail: string; value: string }[];
    basis: string;
    notes?: string[];
  }) => {
    const win = window.open('', '_blank', 'width=900,height=700');
    if (!win) {
      window.print();
      return;
    }
    const today = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const esc = (s: string) =>
      String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>${esc(params.title)} - Halopengacara.id</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 36px 42px; line-height: 1.5; background: #fff; }
    .header { border-bottom: 3px solid #0b1f3a; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .brand { font-size: 20px; font-weight: 800; color: #0b1f3a; letter-spacing: -0.02em; }
    .brand span { color: #b48a3e; }
    .meta { text-align: right; font-size: 11px; color: #475569; }
    h1 { font-size: 22px; margin: 0 0 6px; color: #0b1f3a; }
    .subtitle { font-size: 13px; color: #475569; margin: 0 0 22px; }
    .total-box { background: #0b1f3a; color: #fff; border-radius: 10px; padding: 18px 22px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
    .total-box .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #e2c27f; font-weight: 700; }
    .total-box .amount { font-size: 26px; font-weight: 800; }
    h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #b48a3e; margin: 22px 0 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 9px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
    th { background: #f8fafc; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; }
    .num { text-align: right; white-space: nowrap; font-weight: 600; }
    .detail { font-size: 11px; color: #64748b; display: block; margin-top: 2px; }
    .basis { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 14px; font-size: 12px; color: #78350f; margin-top: 20px; }
    .notes { margin: 12px 0 0; padding-left: 18px; font-size: 12px; color: #334155; }
    .disclaimer { margin-top: 24px; padding-top: 14px; border-top: 1px dashed #cbd5e1; font-size: 11px; color: #64748b; }
    .footer { margin-top: 28px; font-size: 11px; color: #94a3b8; display: flex; justify-content: space-between; }
    @media print { body { padding: 18px 22px; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">Halopengacara<span>.id</span></div>
      <div style="font-size:11px;color:#64748b;">Pusat Literasi &amp; Edukasi Hukum Indonesia</div>
    </div>
    <div class="meta">
      <div><strong>Dokumen Simulasi</strong></div>
      <div>Dicetak: ${esc(today)}</div>
    </div>
  </div>

  <h1>${esc(params.title)}</h1>
  <p class="subtitle">${esc(params.subtitle)}</p>

  <div class="total-box">
    <span class="label">${esc(params.totalLabel)}</span>
    <span class="amount">${esc(params.totalValue)}</span>
  </div>

  <h2>Data Input Simulasi</h2>
  <table>
    <tbody>
      ${params.inputs.map((i) => `<tr><td style="width:45%;color:#475569;">${esc(i.label)}</td><td><strong>${esc(i.value)}</strong></td></tr>`).join('')}
    </tbody>
  </table>

  <h2>Rincian Perhitungan</h2>
  <table>
    <thead>
      <tr><th>Komponen</th><th style="text-align:right;">Nominal</th></tr>
    </thead>
    <tbody>
      ${params.rows.map((r) => `<tr><td>${esc(r.label)}<span class="detail">${esc(r.detail)}</span></td><td class="num">${esc(r.value)}</td></tr>`).join('')}
    </tbody>
  </table>

  <div class="basis">
    <strong>Dasar Hukum:</strong> ${esc(params.basis)}
  </div>

  ${params.notes && params.notes.length > 0 ? `<ul class="notes">${params.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}

  <div class="disclaimer">
    <strong>Disclaimer:</strong> Dokumen ini adalah hasil simulasi indikatif untuk tujuan edukasi hukum dan <strong>bukan nasihat hukum resmi</strong> serta tidak dapat dijadikan alat bukti dalam proses peradilan, arbitrase, maupun perselisihan hubungan industrial. Selalu verifikasi kembali peraturan terbaru dan konsultasikan dengan advokat berlisensi untuk kepastian hukum.
  </div>

  <div class="footer">
    <span>https://www.halopengacara.id/kalkulator-hukum</span>
    <span>© ${new Date().getFullYear()} Halopengacara.id</span>
  </div>

  <script>window.onload = function(){ window.focus(); window.print(); };</script>
</body>
</html>`;
    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  const handlePrintPesangon = () => {
    openPdfReport({
      title: 'Laporan Simulasi Pesangon & Hak PHK',
      subtitle: 'Estimasi berdasarkan rumus PP No. 35 Tahun 2021 (tetap berlaku sepanjang tidak bertentangan dengan UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan)',
      totalLabel: 'Estimasi Total Hak PHK',
      totalValue: formatRupiah(pesangonResult.total),
      inputs: [
        { label: 'Gaji Pokok / Bulan', value: formatRupiah(parseNumberInput(gajiPokokRaw)) },
        { label: 'Tunjangan Tetap / Bulan', value: formatRupiah(parseNumberInput(tunjanganTetapRaw)) },
        { label: 'Total Upah Dasar / Bulan', value: formatRupiah(pesangonResult.upahBulanan) },
        { label: 'Masa Kerja', value: `${masaKerjaTahun} tahun` },
        { label: 'Alasan PHK', value: `${selectedReason.label} (${selectedReason.pasal})` },
        { label: 'Sisa Cuti Tahunan', value: `${sisaCutiHari} hari` },
        { label: 'Biaya / Ongkos Pulang', value: formatRupiah(pesangonResult.biayaPulang) },
      ],
      rows: [
        {
          label: 'Uang Pesangon (UP)',
          detail: `${pesangonResult.upMonthsBase} bulan upah × faktor pengali ${selectedReason.upMult}`,
          value: formatRupiah(pesangonResult.up),
        },
        {
          label: 'Uang Penghargaan Masa Kerja (UPMK)',
          detail: `${pesangonResult.upmkMonthsBase} bulan upah × faktor pengali ${selectedReason.upmkMult}`,
          value: formatRupiah(pesangonResult.upmk),
        },
        {
          label: 'Uang Penggantian Hak (UPH)',
          detail: `Cuti tahunan (${formatRupiah(pesangonResult.uangCuti)}) + Biaya pulang (${formatRupiah(pesangonResult.biayaPulang)})`,
          value: formatRupiah(pesangonResult.uph),
        },
      ],
      basis: 'PP No. 35 Tahun 2021 Pasal 40–57 tentang PKWT, Alih Daya, Waktu Kerja dan Waktu Istirahat, dan PHK.',
      notes: [
        selectedReason.note,
        'Belum mencakup Uang Pisah yang besarannya diatur dalam Perjanjian Kerja (PK), Peraturan Perusahaan (PP), atau PKB.',
      ],
    });
  };

  const handlePrintWaris = () => {
    openPdfReport({
      title: `Laporan Simulasi Pembagian Waris (${warisSystem === 'islam' ? 'KHI' : 'KUHPerdata'})`,
      subtitle:
        warisSystem === 'islam'
          ? 'Simulasi berdasarkan Kompilasi Hukum Islam (Inpres No. 1 Tahun 1991)'
          : 'Simulasi berdasarkan KUHPerdata / BW (Ahli Waris Golongan I)',
      totalLabel: 'Total Harta Warisan Bersih',
      totalValue: formatRupiah(warisResult.harta),
      inputs: [
        { label: 'Sistem Hukum Waris', value: warisSystem === 'islam' ? 'Islam (KHI)' : 'Perdata (KUHPerdata)' },
        ...(warisSystem === 'islam'
          ? [{ label: 'Jenis Kelamin Pewaris', value: pewarisGender === 'pria' ? 'Laki-laki' : 'Perempuan' }]
          : []),
        { label: 'Pasangan Masih Hidup', value: hasSpouse ? 'Ya' : 'Tidak' },
        { label: 'Jumlah Anak Laki-laki', value: `${sons} orang` },
        { label: 'Jumlah Anak Perempuan', value: `${daughters} orang` },
        ...(warisSystem === 'islam'
          ? [
              { label: 'Ayah Kandung Hidup', value: hasFather ? 'Ya' : 'Tidak' },
              { label: 'Ibu Kandung Hidup', value: hasMother ? 'Ya' : 'Tidak' },
            ]
          : []),
      ],
      rows: warisResult.rows.map((row) => ({
        label: `${row.label}${row.count > 1 ? ` (${row.count} orang)` : ''}`,
        detail: `${row.fractionLabel} · ${row.basis}${row.count > 1 ? ` · Per orang: ${formatRupiah(row.shareEach)}` : ''}`,
        value: formatRupiah(row.shareTotal),
      })),
      basis:
        warisSystem === 'islam'
          ? 'Kompilasi Hukum Islam (Inpres No. 1 Tahun 1991), Buku II Pasal 176–180 dan Pasal 192.'
          : 'Kitab Undang-Undang Hukum Perdata (KUHPerdata / BW), Pasal 832 dan Pasal 852.',
      notes: warisResult.notes,
    });
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      {/* Dark Header */}
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <Calculator size={13} /> Alat Bantu Simulasi Hukum
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Kalkulator &amp; Simulasi Hukum Indonesia
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Hitung estimasi uang pesangon &amp; hak PHK berdasarkan PP 35/2021 serta simulasi pembagian waris menurut Kompilasi Hukum Islam (KHI) dan KUHPerdata.
          </p>

          {/* Tab Switcher */}
          <div className="mt-8 inline-flex flex-wrap p-1.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm gap-1">
            <button
              onClick={() => setActiveTab('pesangon')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'pesangon'
                  ? 'bg-gold-500 text-navy-950 shadow-md'
                  : 'text-ivory-100/80 hover:text-white'
              }`}
            >
              <Briefcase size={16} /> Pesangon &amp; PHK
            </button>
            <button
              onClick={() => setActiveTab('waris')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'waris'
                  ? 'bg-gold-500 text-navy-950 shadow-md'
                  : 'text-ivory-100/80 hover:text-white'
              }`}
            >
              <Scale size={16} /> Pembagian Waris
            </button>
            <button
              onClick={() => setActiveTab('pkwt-lembur')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'pkwt-lembur'
                  ? 'bg-gold-500 text-navy-950 shadow-md'
                  : 'text-ivory-100/80 hover:text-white'
              }`}
            >
              <Calculator size={16} /> PKWT &amp; Lembur
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {activeTab === 'pkwt-lembur' ? (
          <PkwtOvertimePanel />
        ) : activeTab === 'pesangon' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Panel */}
            <div className="lg:col-span-7 bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
                  Data Hubungan Kerja
                </h2>
                <button
                  onClick={resetPesangon}
                  className="inline-flex items-center gap-1.5 text-xs text-navy-700 hover:text-navy-950 font-medium"
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Gaji Pokok (Rp / bulan)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={parseNumberInput(gajiPokokRaw).toLocaleString('id-ID')}
                      onChange={(e) => setGajiPokokRaw(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Tunjangan Tetap (Rp / bulan)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={parseNumberInput(tunjanganTetapRaw).toLocaleString('id-ID')}
                      onChange={(e) => setTunjanganTetapRaw(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                    Alasan PHK (PP 35/2021)
                  </label>
                  <select
                    value={reasonId}
                    onChange={(e) => setReasonId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  >
                    {PHK_REASONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-xs text-navy-700/80 flex items-start gap-1.5">
                    <Info size={13} className="shrink-0 mt-0.5 text-gold-600" />
                    <span>
                      <strong>{selectedReason.pasal}:</strong> {selectedReason.note}
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Masa Kerja (Tahun)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={45}
                      value={masaKerjaTahun}
                      onChange={(e) => setMasaKerjaTahun(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Sisa Cuti Tahunan (Hari)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      value={sisaCutiHari}
                      onChange={(e) => setSisaCutiHari(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                    Biaya / Ongkos Pulang (Opsional, Rp)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={parseNumberInput(biayaPulangRaw).toLocaleString('id-ID')}
                    onChange={(e) => setBiayaPulangRaw(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Result Panel */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-navy-950 text-ivory-50 rounded-3xl p-6 sm:p-8 shadow-lg">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-300 font-semibold mb-2">
                  Estimasi Total Hak PHK
                </p>
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={handlePrintPesangon}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 bg-white/10 text-ivory-100 hover:bg-white/20 text-xs font-semibold transition-colors"
                  >
                    <Printer size={13} /> Unduh / Cetak PDF Rapi
                  </button>
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6">
                  {formatRupiah(pesangonResult.total)}
                </div>

                <div className="space-y-3 text-sm border-t border-white/10 pt-5">
                  <div className="flex justify-between gap-3">
                    <span className="text-ivory-200/75">
                      Upah / bulan (Pokok + Tetap)
                    </span>
                    <span className="font-medium text-white">
                      {formatRupiah(pesangonResult.upahBulanan)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-ivory-200/75">
                      Uang Pesangon ({pesangonResult.upMonthsBase} bln × {selectedReason.upMult})
                    </span>
                    <span className="font-medium text-white">
                      {formatRupiah(pesangonResult.up)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-ivory-200/75">
                      UPMK ({pesangonResult.upmkMonthsBase} bln × {selectedReason.upmkMult})
                    </span>
                    <span className="font-medium text-white">
                      {formatRupiah(pesangonResult.upmk)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-ivory-200/75">
                      UPH (Cuti + Biaya Pulang)
                    </span>
                    <span className="font-medium text-white">
                      {formatRupiah(pesangonResult.uph)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed">
                <p className="font-semibold mb-1">Dasar Hukum:</p>
                <p>
                  PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja dan Waktu Istirahat, dan PHK (tetap berlaku sepanjang tidak bertentangan dengan UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan). Perhitungan belum mencakup Uang Pisah yang besarannya diatur khusus di PK/PP/PKB.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Panel Waris */}
            <div className="lg:col-span-6 bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
                  Data Ahli Waris &amp; Harta
                </h2>
                <button
                  onClick={resetWaris}
                  className="inline-flex items-center gap-1.5 text-xs text-navy-700 hover:text-navy-950 font-medium"
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                    Sistem Hukum Waris
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setWarisSystem('islam')}
                      className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                        warisSystem === 'islam'
                          ? 'bg-navy-950 text-white border-navy-950'
                          : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-navy-950/40'
                      }`}
                    >
                      Islam (KHI)
                    </button>
                    <button
                      onClick={() => setWarisSystem('perdata')}
                      className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                        warisSystem === 'perdata'
                          ? 'bg-navy-950 text-white border-navy-950'
                          : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-navy-950/40'
                      }`}
                    >
                      Perdata (KUHPerdata)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                    Total Harta Warisan Bersih (Rp)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={parseNumberInput(hartaRaw).toLocaleString('id-ID')}
                    onChange={(e) => setHartaRaw(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  />
                  <p className="mt-1.5 text-[11px] text-navy-700/70">
                    Setelah dikurangi biaya pemakaman, hutang pewaris, dan wasiat (jika ada).
                  </p>
                </div>

                {warisSystem === 'islam' && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Jenis Kelamin Pewaris (Yang Meninggal)
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPewarisGender('pria')}
                        className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          pewarisGender === 'pria'
                            ? 'bg-gold-500/20 text-navy-950 border-gold-500'
                            : 'bg-ivory-50 text-navy-700 border-navy-950/15'
                        }`}
                      >
                        Laki-laki
                      </button>
                      <button
                        onClick={() => setPewarisGender('wanita')}
                        className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          pewarisGender === 'wanita'
                            ? 'bg-gold-500/20 text-navy-950 border-gold-500'
                            : 'bg-ivory-50 text-navy-700 border-navy-950/15'
                        }`}
                      >
                        Perempuan
                      </button>
                    </div>
                  </div>
                )}

                <label className="flex items-center gap-3 p-3.5 rounded-xl bg-ivory-50 border border-navy-950/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasSpouse}
                    onChange={(e) => setHasSpouse(e.target.checked)}
                    className="w-4 h-4 accent-navy-950"
                  />
                  <span className="text-sm font-medium text-navy-900">
                    {warisSystem === 'islam'
                      ? pewarisGender === 'pria'
                        ? 'Istri masih hidup'
                        : 'Suami masih hidup'
                      : 'Pasangan (Suami / Istri) masih hidup'}
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Jumlah Anak Laki-laki
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={sons}
                      onChange={(e) => setSons(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-2">
                      Jumlah Anak Perempuan
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={daughters}
                      onChange={(e) => setDaughters(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    />
                  </div>
                </div>

                {warisSystem === 'islam' && (
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2.5 p-3 rounded-xl bg-ivory-50 border border-navy-950/10 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasFather}
                        onChange={(e) => setHasFather(e.target.checked)}
                        className="w-4 h-4 accent-navy-950"
                      />
                      <span className="text-sm font-medium text-navy-900">Ayah hidup</span>
                    </label>
                    <label className="flex items-center gap-2.5 p-3 rounded-xl bg-ivory-50 border border-navy-950/10 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasMother}
                        onChange={(e) => setHasMother(e.target.checked)}
                        className="w-4 h-4 accent-navy-950"
                      />
                      <span className="text-sm font-medium text-navy-900">Ibu hidup</span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Result Panel Waris */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="bg-navy-950 text-ivory-50 rounded-3xl p-6 sm:p-8 shadow-lg">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-300 font-semibold mb-2">
                  Simulasi Bagian Waris ({warisSystem === 'islam' ? 'KHI' : 'KUHPerdata'})
                </p>
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={handlePrintWaris}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 bg-white/10 text-ivory-100 hover:bg-white/20 text-xs font-semibold transition-colors"
                  >
                    <Printer size={13} /> Unduh / Cetak PDF Rapi
                  </button>
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-6">
                  {formatRupiah(warisResult.harta)}
                </div>

                {warisResult.rows.length === 0 ? (
                  <p className="text-sm text-ivory-200/75">
                    Masukkan jumlah harta dan pilih minimal satu ahli waris untuk melihat simulasi.
                  </p>
                ) : (
                  <div className="space-y-3 border-t border-white/10 pt-5">
                    {warisResult.rows.map((row, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                      >
                        <div>
                          <div className="font-semibold text-white text-sm">
                            {row.label} {row.count > 1 ? `(${row.count} orang)` : ''}
                          </div>
                          <div className="text-[11px] text-ivory-200/65 mt-0.5">
                            {row.fractionLabel} · {row.basis}
                          </div>
                        </div>
                        <div className="text-left sm:text-right">
                          <div className="font-semibold text-gold-300 text-sm">
                            {formatRupiah(row.shareEach)}
                            {row.count > 1 ? ' / orang' : ''}
                          </div>
                          {row.count > 1 && (
                            <div className="text-[11px] text-ivory-200/60">
                              Total: {formatRupiah(row.shareTotal)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {warisResult.notes.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    {warisResult.notes.map((n, i) => (
                      <p key={i} className="text-xs text-ivory-200/80 leading-relaxed">
                        • {n}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed">
                <p className="font-semibold mb-1">Dasar Hukum:</p>
                <p>
                  {warisSystem === 'islam'
                    ? 'Kompilasi Hukum Islam (Inpres No. 1 Tahun 1991), Buku II Pasal 176 hingga Pasal 180 serta Pasal 192.'
                    : 'Kitab Undang-Undang Hukum Perdata (KUHPerdata / BW), Pasal 832 dan Pasal 852 (Golongan I).'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mandatory Educational Disclaimer */}
        <LegalDisclaimer variant="full" context="calculator" className="mt-10" />
      </main>
    </div>
  );
};

export default LegalCalculatorPage;
