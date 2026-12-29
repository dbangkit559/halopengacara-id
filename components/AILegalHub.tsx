
import React, { useState, useRef } from 'react';
import { auditContract, auditContractFile, getLegalNews, findLegalDocuments, describeAIError } from '../services/geminiService';
import {
    FileText, Search, ShieldAlert, CheckCircle,
    Zap, Loader2, Sparkles, AlertTriangle,
    ExternalLink, BookOpen, FileCheck, ChevronRight,
    Upload, Trash2, RefreshCw, FileUp, Scale, Database, Download
} from 'lucide-react';
import Markdown from './Markdown';
import CopyButton from './CopyButton';
import { openOfficialPdfReport } from '../utils/pdfReport';
import { Printer } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

const AILegalHub: React.FC = () => {
    const { language, t } = useLanguage();

    const [contractText, setContractText] = useState('');
    const [uploadedFile, setUploadedFile] = useState<{ name: string, data: string, mime: string } | null>(null);
    const [auditResult, setAuditResult] = useState<any>(null);
    const [isAuditing, setIsAuditing] = useState(false);
    const [auditError, setAuditError] = useState<string | null>(null);
    const [newsQuery, setNewsQuery] = useState('');
    const [newsResult, setNewsResult] = useState<any>(null);
    const [newsError, setNewsError] = useState<string | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [inputType, setInputType] = useState<'text' | 'file'>('text');

    // Document Search State
    const [docQuery, setDocQuery] = useState('');
    const [docResults, setDocResults] = useState<any[]>([]);
    const [docError, setDocError] = useState<string | null>(null);
    const [docGrounded, setDocGrounded] = useState<boolean>(true);
    const [isDocSearching, setIsDocSearching] = useState(false);
    const [hasDocSearched, setHasDocSearched] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Data = (event.target?.result as string).split(',')[1];
                setUploadedFile({ name: file.name, data: base64Data, mime: file.type });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAudit = async () => {
        setIsAuditing(true);
        // Reset previous result
        setAuditResult(null);
        setAuditError(null);
        try {
            let result;
            if (inputType === 'file' && uploadedFile) {
                result = await auditContractFile(uploadedFile.data, uploadedFile.mime, language);
            } else if (contractText.trim()) {
                result = await auditContract(contractText, language);
            }
            if (!result || typeof result.riskScore === 'undefined') {
                throw new Error('invalid result');
            }
            setAuditResult(result);
        } catch (e) {
            setAuditError(describeAIError(e, language));
        }
        finally { setIsAuditing(false); }
    };

    const handleSearchNews = async () => {
        if (!newsQuery.trim()) return;
        setIsSearching(true);
        setNewsError(null);
        try {
            const result = await getLegalNews(newsQuery, language);
            setNewsResult(result);
        } catch (e) {
            setNewsError(describeAIError(e, language));
        }
        finally { setIsSearching(false); }
    };

    const handleSearchDocs = async () => {
        if (!docQuery.trim()) return;
        setIsDocSearching(true);
        setHasDocSearched(true);
        setDocError(null);
        try {
            const result = await findLegalDocuments(docQuery, language);
            setDocResults(result.documents || []);
            setDocGrounded(result.grounded !== false);
        } catch (e) {
            setDocError(describeAIError(e, language));
            setDocResults([]);
        }
        finally { setIsDocSearching(false); }
    };

    return (
        <div className="min-h-screen bg-ivory-50 text-navy-950">
            {/* Dark Hero Header */}
            <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
                <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
                <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
                        <Sparkles size={13} /> {t('hub.title')}
                    </div>
                    <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
                        {t('hub.heading').includes('\\n')
                            ? t('hub.heading').split('\\n').map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>)
                            : t('hub.heading')
                        }
                    </h1>
                    <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                        {t('hub.subheading')}
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

                <LegalDisclaimer context="ai" className="mb-10" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

                    {/* === AI CONTRACT AUDITOR === */}
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-navy-950/10 flex flex-col h-fit">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3.5 bg-gold-500/15 text-gold-700 rounded-2xl"><FileCheck size={26} /></div>
                                <div>
                                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 tracking-tight">{t('hub.auditTitle')}</h3>
                                    <p className="text-navy-700/65 text-[11px] font-semibold uppercase tracking-wider mt-0.5">{t('hub.auditSubtitle')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Input Toggle */}
                        <div className="flex bg-ivory-100 border border-navy-950/10 p-1 rounded-xl mb-5">
                            <button
                                onClick={() => setInputType('text')}
                                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${inputType === 'text' ? 'bg-navy-900 text-white shadow-lg' : 'text-slate-400'}`}
                            >
                                {t('hub.salinTeks')}
                            </button>
                            <button
                                onClick={() => setInputType('file')}
                                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${inputType === 'file' ? 'bg-navy-900 text-white shadow-lg' : 'text-slate-400'}`}
                            >
                                {t('hub.unggahFile')}
                            </button>
                        </div>

                        {inputType === 'text' ? (
                            <textarea
                                value={contractText}
                                onChange={(e) => setContractText(e.target.value)}
                                placeholder={t('hub.placeholder')}
                                className="w-full h-80 p-8 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] outline-none focus:bg-white focus:border-gold-500 transition-all font-medium text-slate-700 resize-none mb-8 custom-scrollbar"
                            />
                        ) : (
                            <div className="mb-8 h-80">
                                {!uploadedFile ? (
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full h-full border-4 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all group"
                                    >
                                        <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 group-hover:bg-gold-500 group-hover:text-white transition-all mb-6">
                                            <FileUp size={40} />
                                        </div>
                                        <p className="font-black text-navy-900 uppercase tracking-widest text-xs">{t('hub.pilihFile')}</p>
                                        <p className="text-slate-400 text-[10px] font-bold mt-2 uppercase">{t('hub.fileFormat')}</p>
                                        <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".png,.jpg,.jpeg,.pdf" />
                                    </div>
                                ) : (
                                    <div className="w-full h-full bg-navy-900 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8 opacity-10"><FileText size={120} /></div>
                                        <CheckCircle size={48} className="text-green-500 mb-6" />
                                        <h4 className="text-xl font-black text-white mb-2 tracking-tight uppercase">{uploadedFile.name}</h4>
                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{t('hub.siapAudit')}</p>
                                        <button
                                            onClick={() => setUploadedFile(null)}
                                            className="mt-8 flex items-center gap-2 text-red-400 hover:text-red-300 text-[10px] font-black uppercase tracking-widest transition-colors"
                                        >
                                            <Trash2 size={14} /> {t('hub.hapusFile')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        <button
                            onClick={handleAudit}
                            disabled={isAuditing || (inputType === 'text' ? !contractText.trim() : !uploadedFile)}
                            className="w-full bg-navy-900 text-white py-8 rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs shadow-2xl hover:bg-gold-500 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                        >
                            {isAuditing ? <><Loader2 className="animate-spin" /> {t('hub.menganalisis')}</> : <><Zap size={18} fill="currentColor" /> {t('hub.mulaiAudit')}</>}
                        </button>

                        {auditError && (
                            <div className="mt-8 flex items-start gap-3 p-5 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-xs font-bold leading-relaxed">
                                <AlertTriangle size={18} className="shrink-0" />
                                <span>{auditError}</span>
                            </div>
                        )}

                        {auditResult && (
                            <div className="mt-12 animate-fade-in-up space-y-10">
                                <div className="flex items-center justify-between p-8 bg-slate-900 rounded-[2.5rem] text-white">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('hub.riskScore')}</p>
                                        <p className="text-5xl font-black text-gold-500 mt-2">{auditResult.riskScore}/100</p>
                                    </div>
                                    <ShieldAlert size={48} className={auditResult.riskScore > 50 ? 'text-red-500' : 'text-green-500'} />
                                </div>

                                <div className="space-y-6">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h4 className="font-black text-navy-900 uppercase text-xs tracking-widest border-l-4 border-gold-500 pl-4">{t('hub.analisisEksekutif')}</h4>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    openOfficialPdfReport({
                                                        title: 'Laporan Audit Kontrak (AI Contract Auditor)',
                                                        subtitle: 'Hasil pemeriksaan awal klausul dokumen menggunakan kecerdasan buatan Halopengacara.id',
                                                        totalLabel: 'Skor Risiko Kontrak',
                                                        totalValue: `${auditResult.riskScore} / 100`,
                                                        sections: [
                                                            { heading: 'Analisis Eksekutif', body: auditResult.summary || '-' },
                                                            {
                                                                heading: 'Klausul Berbahaya / Perlu Perhatian',
                                                                items:
                                                                    auditResult.traps && auditResult.traps.length > 0
                                                                        ? auditResult.traps
                                                                        : ['Tidak ditemukan klausul berbahaya yang mencolok pada tinjauan awal.'],
                                                            },
                                                            {
                                                                heading: 'Rekomendasi Perbaikan',
                                                                items: auditResult.recommendations || [],
                                                            },
                                                        ],
                                                        sourceUrl: 'https://www.halopengacara.id/ai-hub',
                                                        disclaimer:
                                                            'Laporan ini dihasilkan oleh kecerdasan buatan (AI) untuk keperluan edukasi dan riset awal dokumen, bukan nasihat hukum resmi, dan tidak menggantikan peninjauan advokat atau notaris berlisensi.',
                                                    })
                                                }
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy-950/15 bg-white text-navy-900 hover:border-gold-500 text-xs font-semibold transition-colors"
                                            >
                                                <Printer size={13} /> Unduh PDF Resmi
                                            </button>
                                            <CopyButton
                                                variant="light"
                                                label="Salin Hasil Audit"
                                                text={[
                                                    `Skor Risiko: ${auditResult.riskScore}/100`,
                                                    '',
                                                    `Analisis Eksekutif:\n${auditResult.summary || ''}`,
                                                    '',
                                                    `Klausul Berbahaya:\n${(auditResult.traps || []).map((x: string, i: number) => `${i + 1}. ${x}`).join('\n') || '-'}`,
                                                    '',
                                                    `Rekomendasi:\n${(auditResult.recommendations || []).map((x: string, i: number) => `${i + 1}. ${x}`).join('\n') || '-'}`,
                                                ].join('\n')}
                                            />
                                        </div>
                                    </div>
                                    <div className="bg-ivory-50 border border-navy-950/10 p-6 rounded-2xl text-navy-900 leading-relaxed">
                                        <Markdown content={auditResult.summary} />
                                    </div>

                                    <h4 className="font-black text-navy-900 uppercase text-xs tracking-widest border-l-4 border-red-500 pl-4">{t('hub.klausulBerbahaya')}</h4>
                                    <div className="space-y-3">
                                        {auditResult.traps.map((trap: string, i: number) => (
                                            <div key={i} className="flex gap-3.5 p-5 bg-red-50/80 rounded-2xl text-red-900 border border-red-200/80">
                                                <AlertTriangle size={18} className="shrink-0 mt-0.5 text-red-600" />
                                                <div className="text-sm font-medium leading-relaxed">
                                                    <Markdown content={trap} />
                                                </div>
                                            </div>
                                        ))}
                                        {auditResult.traps.length === 0 && <p className="text-slate-500 text-xs italic ml-4">{t('hub.tidakAdaKlausul')}</p>}
                                    </div>

                                    <h4 className="font-black text-navy-900 uppercase text-xs tracking-widest border-l-4 border-emerald-500 pl-4">{t('hub.rekomendasi')}</h4>
                                    <div className="space-y-3">
                                        {auditResult.recommendations.map((rec: string, i: number) => (
                                            <div key={i} className="flex gap-3.5 p-5 bg-emerald-50/80 rounded-2xl text-emerald-950 border border-emerald-200/80">
                                                <CheckCircle size={18} className="shrink-0 mt-0.5 text-emerald-600" />
                                                <div className="text-sm font-medium leading-relaxed">
                                                    <Markdown content={rec} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <LegalDisclaimer context="ai" />
                            </div>
                        )}
                    </div>

                    {/* === AI RESEARCH ENGINE === */}
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-navy-950/10 h-fit">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3.5 bg-navy-950 text-gold-300 rounded-2xl"><BookOpen size={26} /></div>
                            <div>
                                <h3 className="text-2xl font-black text-navy-900 tracking-tight">{t('hub.researchTitle')}</h3>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">{t('hub.researchSubtitle')}</p>
                            </div>
                        </div>

                        <div className="relative mb-12">
                            <input
                                type="text"
                                value={newsQuery}
                                onChange={(e) => setNewsQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearchNews()}
                                placeholder={t('hub.researchPlaceholder')}
                                className="w-full pl-8 pr-20 py-6 bg-slate-50 border-2 border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-navy-900 shadow-inner"
                            />
                            <button
                                onClick={handleSearchNews}
                                disabled={isSearching || !newsQuery.trim()}
                                className="absolute right-3 top-3 p-3.5 bg-navy-900 text-white rounded-2xl hover:bg-blue-600 transition-all disabled:opacity-50 shadow-xl"
                            >
                                {isSearching ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                            </button>
                        </div>

                        {newsError && (
                            <div className="mb-8 flex items-start gap-3 p-5 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-xs font-bold leading-relaxed">
                                <AlertTriangle size={18} className="shrink-0" />
                                <span>{newsError}</span>
                            </div>
                        )}

                        {newsResult && (
                            <div className="animate-fade-in space-y-10">
                                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                    <div className="flex items-center justify-between gap-3 mb-4">
                                        <h4 className="font-black text-navy-900 uppercase text-[10px] tracking-[0.3em] flex items-center gap-2">
                                            <Sparkles size={14} className="text-blue-500" /> {t('hub.analisisRiset')}
                                        </h4>
                                        <CopyButton variant="light" label="Salin Jawaban" text={newsResult.text || ''} />
                                    </div>
                                    <Markdown content={newsResult.text} />
                                    {newsResult.grounded === false && (
                                        <p className="mt-4 text-[11px] text-slate-500 leading-relaxed border-t border-slate-200 pt-3">
                                            {t('hub.notGroundedNote')}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('hub.referensiSumber')}</p>
                                    <div className="grid grid-cols-1 gap-3">
                                        {newsResult.sources.map((source: any, i: number) => (
                                            <a
                                                key={i} href={source.web?.uri} target="_blank" rel="noopener noreferrer"
                                                className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all group"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-all"><ExternalLink size={14} /></div>
                                                    <span className="text-xs font-bold text-navy-900 group-hover:text-blue-700">{source.web?.title || t('hub.lihatDokumen')}</span>
                                                </div>
                                                <ChevronRight size={16} className="text-slate-300" />
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <LegalDisclaimer context="ai" />
                            </div>
                        )}
                    </div>
                </div>

                {/* === OFFICIAL DOCUMENT SEARCH === */}
                <div className="bg-navy-900 rounded-3xl p-6 sm:p-10 shadow-3xl overflow-hidden relative border border-navy-800">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
                            <div className="flex items-center gap-6">
                                <div className="p-5 bg-white/10 text-white rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl">
                                    <Database size={32} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white tracking-tight">{t('hub.docTitle')}</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">{t('hub.docSubtitle')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative max-w-3xl mb-12">
                            <input
                                type="text"
                                value={docQuery}
                                onChange={(e) => setDocQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearchDocs()}
                                placeholder={t('hub.docPlaceholder')}
                                className="w-full pl-8 pr-32 py-6 bg-white/5 border border-white/10 rounded-3xl outline-none focus:bg-white/10 focus:border-gold-500 transition-all font-bold text-white placeholder:text-slate-500 shadow-inner"
                            />
                            <button
                                onClick={handleSearchDocs}
                                disabled={isDocSearching || !docQuery.trim()}
                                className="absolute right-3 top-3 px-8 py-3.5 bg-gold-500 text-navy-900 rounded-2xl hover:bg-white transition-all disabled:opacity-50 shadow-xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2"
                            >
                                {isDocSearching ? <Loader2 className="animate-spin" size={16} /> : <><Search size={16} /> {t('hub.cariDokumen')}</>}
                            </button>
                        </div>

                        {docError && (
                            <div className="mb-8 flex items-start gap-3 p-5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-bold leading-relaxed">
                                <AlertTriangle size={18} className="shrink-0" />
                                <span>{docError}</span>
                            </div>
                        )}

                        {hasDocSearched && (
                            <div className="animate-fade-in">
                                <div className="flex items-center justify-between mb-6">
                                    <p className="text-[10px] font-black text-gold-500 uppercase tracking-widest">
                                        {docResults.length > 0 ? `${docResults.length} ${t('hub.dokumenDitemukan')}` : t('hub.tidakAdaDokumen')}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {docResults.map((doc, idx) => (
                                        <div key={idx} className="bg-white/5 border border-white/5 hover:border-gold-500/50 rounded-3xl p-6 transition-all hover:bg-white/10 hover:-translate-y-1 group">
                                            <div className="flex items-start justify-between mb-4">
                                                <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${doc.status === 'Berlaku' || doc.status === 'Active' || doc.status === '有效' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                    {doc.status || 'N/A'}
                                                </span>
                                                <div className="text-slate-500 text-[10px] font-bold">{doc.year}</div>
                                            </div>

                                            <div className="mb-4">
                                                <div className="flex items-center gap-2 text-gold-500 mb-2">
                                                    <Scale size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">{doc.type} No. {doc.number}</span>
                                                </div>
                                                <h4 className="text-white font-bold leading-snug line-clamp-2" title={doc.title}>
                                                    {doc.title || doc.about}
                                                </h4>
                                            </div>

                                            <p className="text-slate-400 text-xs line-clamp-3 mb-6 font-medium leading-relaxed">
                                                {doc.summary || doc.about}
                                            </p>

                                            {(() => {
                                                const raw = (doc.sourceUrl || '').trim();
                                                let safeUrl: string | null = null;
                                                try {
                                                    const u = new URL(raw);
                                                    if ((u.protocol === 'http:' || u.protocol === 'https:') && !/(^|\.)example\.(com|org|net)$/i.test(u.hostname)) {
                                                        safeUrl = u.toString();
                                                    }
                                                } catch {
                                                    safeUrl = null;
                                                }
                                                const targetUrl = safeUrl || 'https://peraturan.go.id';
                                                return (
                                                    <a
                                                        href={targetUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full py-3 bg-white/10 hover:bg-gold-500 hover:text-navy-900 text-white rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all"
                                                    >
                                                        <Download size={14} /> {safeUrl ? t('hub.lihatDokumen') : 'Cek di peraturan.go.id'}
                                                    </a>
                                                );
                                            })()}
                                        </div>
                                    ))}
                                    {docResults.length === 0 && !isDocSearching && (
                                        <div className="col-span-full py-12 text-center border-2 border-dashed border-white/10 rounded-[3rem]">
                                            <FileText size={48} className="text-slate-600 mx-auto mb-4" />
                                            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{t('hub.aiTidakMenemukan')}</p>
                                            <p className="text-slate-600 text-[10px] mt-2">{t('hub.cobaGunakan')}</p>
                                        </div>
                                    )}
                                </div>

                                {docResults.length > 0 && (
                                    <>
                                        {docGrounded === false && (
                                            <p className="mt-6 text-[11px] text-ivory-200/70 leading-relaxed">
                                                {t('hub.notGroundedNote')}
                                            </p>
                                        )}
                                        <LegalDisclaimer context="ai" className="mt-6" />
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AILegalHub;
