export interface PdfReportParams {
  title: string;
  subtitle: string;
  totalLabel: string;
  totalValue: string;
  inputs?: { label: string; value: string }[];
  rows?: { label: string; detail?: string; value: string }[];
  sections?: { heading: string; items?: string[]; body?: string }[];
  basis?: string;
  notes?: string[];
  disclaimer?: string;
  sourceUrl?: string;
}

const esc = (s: string) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Render subset Markdown aman (heading, bold, bullet list, paragraf) ke HTML rapi untuk PDF */
const renderRichText = (raw: string): string => {
  const lines = String(raw || '').split(/\r?\n/);
  const out: string[] = [];
  let inList = false;

  const formatInline = (text: string) =>
    esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      continue;
    }
    if (/^#{1,4}\s+/.test(trimmed)) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<h3 class="subhead">${formatInline(trimmed.replace(/^#{1,4}\s+/, ''))}</h3>`);
    } else if (/^[-*•]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      if (!inList) {
        out.push('<ul class="bullet-list">');
        inList = true;
      }
      const itemText = trimmed.replace(/^([-*•]|\d+\.)\s+/, '');
      out.push(`<li>${formatInline(itemText)}</li>`);
    } else {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<p class="body-text">${formatInline(trimmed)}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  return out.join('\n');
};

/**
 * Membuka jendela laporan HTML resmi yang diformat rapi untuk dicetak/disimpan sebagai PDF
 * (bukan hasil screenshot layar web).
 */
export function openOfficialPdfReport(params: PdfReportParams): void {
  const win = window.open('', '_blank', 'width=920,height=720');
  if (!win) {
    window.print();
    return;
  }

  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const inputsHtml =
    params.inputs && params.inputs.length > 0
      ? `<h2>Data Input</h2>
         <table><tbody>${params.inputs
           .map(
             (i) =>
               `<tr><td style="width:42%;color:#475569;">${esc(i.label)}</td><td><strong>${esc(i.value)}</strong></td></tr>`
           )
           .join('')}</tbody></table>`
      : '';

  const rowsHtml =
    params.rows && params.rows.length > 0
      ? `<h2>Rincian</h2>
         <table><thead><tr><th>Komponen</th><th style="text-align:right;">Nilai</th></tr></thead>
         <tbody>${params.rows
           .map(
             (r) =>
               `<tr><td>${esc(r.label)}${r.detail ? `<span class="detail">${esc(r.detail)}</span>` : ''}</td><td class="num">${esc(r.value)}</td></tr>`
           )
           .join('')}</tbody></table>`
      : '';

  const sectionsHtml =
    params.sections && params.sections.length > 0
      ? params.sections
          .map(
            (sec) => `<h2>${esc(sec.heading)}</h2>
              ${sec.body ? renderRichText(sec.body) : ''}
              ${
                sec.items && sec.items.length > 0
                  ? `<ul class="bullet-list">${sec.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`
                  : ''
              }`
          )
          .join('')
      : '';

  const disclaimerText =
    params.disclaimer ||
    'Dokumen ini dihasilkan secara otomatis untuk tujuan edukasi dan riset awal hukum, bukan nasihat hukum resmi, dan tidak dapat dijadikan alat bukti dalam proses peradilan, arbitrase, maupun perselisihan hubungan industrial. Selalu verifikasi kembali dasar hukum yang berlaku dan konsultasikan dengan advokat berlisensi.';

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>${esc(params.title)} - Halopengacara.id</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 34px 42px; line-height: 1.55; background: #fff; }
    .header { border-bottom: 3px solid #0b1f3a; padding-bottom: 14px; margin-bottom: 22px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .brand { font-size: 20px; font-weight: 800; color: #0b1f3a; letter-spacing: -0.02em; }
    .brand span { color: #b48a3e; }
    .meta { text-align: right; font-size: 11px; color: #475569; }
    h1 { font-size: 21px; margin: 0 0 6px; color: #0b1f3a; }
    .subtitle { font-size: 13px; color: #475569; margin: 0 0 20px; }
    .total-box { background: #0b1f3a; color: #fff; border-radius: 10px; padding: 16px 20px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .total-box .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #e2c27f; font-weight: 700; }
    .total-box .amount { font-size: 24px; font-weight: 800; text-align: right; }
    h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #b48a3e; margin: 20px 0 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; vertical-align: top; }
    th { background: #f8fafc; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; }
    .num { text-align: right; white-space: nowrap; font-weight: 600; }
    .detail { font-size: 11px; color: #64748b; display: block; margin-top: 2px; }
    .body-text { font-size: 13px; color: #1e293b; margin: 0 0 8px; }
    .subhead { font-size: 13px; font-weight: 700; color: #0b1f3a; margin: 14px 0 6px; }
    .bullet-list { margin: 4px 0 0; padding-left: 18px; font-size: 13px; color: #1e293b; }
    .bullet-list li { margin-bottom: 5px; }
    .basis { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 11px 14px; font-size: 12px; color: #78350f; margin-top: 18px; }
    .notes { margin: 10px 0 0; padding-left: 18px; font-size: 12px; color: #334155; }
    .disclaimer { margin-top: 22px; padding-top: 12px; border-top: 1px dashed #cbd5e1; font-size: 11px; color: #64748b; }
    .footer { margin-top: 24px; font-size: 11px; color: #94a3b8; display: flex; justify-content: space-between; }
    @media print { body { padding: 16px 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">Halopengacara<span>.id</span></div>
      <div style="font-size:11px;color:#64748b;">Pusat Literasi &amp; Edukasi Hukum Indonesia</div>
    </div>
    <div class="meta">
      <div><strong>Dokumen Resmi Simulasi</strong></div>
      <div>Dicetak: ${esc(today)}</div>
    </div>
  </div>

  <h1>${esc(params.title)}</h1>
  <p class="subtitle">${esc(params.subtitle)}</p>

  <div class="total-box">
    <span class="label">${esc(params.totalLabel)}</span>
    <span class="amount">${esc(params.totalValue)}</span>
  </div>

  ${inputsHtml}
  ${rowsHtml}
  ${sectionsHtml}

  ${params.basis ? `<div class="basis"><strong>Dasar Hukum:</strong> ${esc(params.basis)}</div>` : ''}
  ${params.notes && params.notes.length > 0 ? `<ul class="notes">${params.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}

  <div class="disclaimer"><strong>Disclaimer:</strong> ${esc(disclaimerText)}</div>

  <div class="footer">
    <span>${esc(params.sourceUrl || 'https://www.halopengacara.id')}</span>
    <span>© ${new Date().getFullYear()} Halopengacara.id</span>
  </div>

  <script>window.onload = function(){ window.focus(); window.print(); };</script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}
