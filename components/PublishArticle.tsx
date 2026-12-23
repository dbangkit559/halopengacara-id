
import React, { useState } from 'react';
import LegalDisclaimer from './LegalDisclaimer';
import { Specialization } from '../types';
import { ArrowLeft, Upload, Image as ImageIcon, Send, Sparkles, Loader2 } from 'lucide-react';
import { generateArticleDraft } from '../services/geminiService';

interface PublishArticleProps {
  onBack: () => void;
  onSuccess: () => void;
}

const PublishArticle: React.FC<PublishArticleProps> = ({ onBack, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(Specialization.GENERAL);
  const [readTime, setReadTime] = useState('3 Menit');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const handleGenerateAI = async () => {
    if (!title.trim()) {
      alert("Mohon isi judul artikel terlebih dahulu.");
      return;
    }

    setIsGenerating(true);
    try {
      const draft = await generateArticleDraft(title);
      if (draft) {
        setCategory(draft.category);
        setReadTime(draft.readTime);
        setExcerpt(draft.excerpt);
        setContent(draft.content);
      } else {
        alert("Gagal membuat artikel. Silakan coba lagi.");
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menghubungi AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        onSuccess();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-navy-900 mb-6 font-medium"
        >
            <ArrowLeft size={20} className="mr-2" /> Batal & Kembali
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-navy-900 p-8 md:p-10 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">Tulis Artikel Hukum</h1>
                    <p className="text-slate-300">Bagikan keahlian Anda dan bangun reputasi profesional di hadapan ribuan calon klien.</p>
                </div>
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-navy-900 mb-2">Judul Artikel</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all font-medium text-lg bg-white text-navy-900"
                                placeholder="Contoh: 5 Hal yang Wajib Diketahui Sebelum Menandatangani Kontrak"
                            />
                            <button
                                type="button"
                                onClick={handleGenerateAI}
                                disabled={isGenerating || !title.trim()}
                                className="px-5 py-3 bg-gold-500 hover:bg-gold-400 text-white rounded-xl font-bold shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Menulis...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Buat dengan AI
                                    </>
                                )}
                            </button>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">
                            Tips: Masukkan judul topik, lalu klik "Buat dengan AI" untuk mendapatkan draf otomatis.
                        </p>
                        <LegalDisclaimer className="mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-navy-900 mb-2">Kategori Hukum</label>
                            <select 
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all bg-white text-navy-900"
                            >
                                {Object.values(Specialization).map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                             <label className="block text-sm font-bold text-navy-900 mb-2">Estimasi Waktu Baca</label>
                             <select 
                                value={readTime}
                                onChange={(e) => setReadTime(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all bg-white text-navy-900"
                             >
                                <option>3 Menit</option>
                                <option>5 Menit</option>
                                <option>7 Menit</option>
                                <option>10+ Menit</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-navy-900 mb-2">Ringkasan (Excerpt)</label>
                        <textarea 
                            rows={3}
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all resize-none bg-white text-navy-900"
                            placeholder="Tulis ringkasan singkat yang menarik untuk ditampilkan di daftar artikel..."
                        ></textarea>
                        <p className="text-xs text-slate-400 mt-2 text-right">Maksimal 150 karakter</p>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-navy-900 mb-2">Konten Artikel</label>
                        <div className="border border-slate-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-gold-400 focus-within:border-gold-400 transition-all bg-white">
                            <div className="bg-slate-50 border-b border-slate-200 p-2 flex gap-2">
                                <button type="button" className="p-2 hover:bg-slate-200 rounded text-xs font-bold text-navy-900">B</button>
                                <button type="button" className="p-2 hover:bg-slate-200 rounded text-xs italic text-navy-900">I</button>
                                <button type="button" className="p-2 hover:bg-slate-200 rounded text-xs underline text-navy-900">U</button>
                                <div className="w-px h-6 bg-slate-300 mx-1"></div>
                                <button type="button" className="p-2 hover:bg-slate-200 rounded text-xs text-navy-900">H1</button>
                                <button type="button" className="p-2 hover:bg-slate-200 rounded text-xs text-navy-900">H2</button>
                            </div>
                            <textarea 
                                rows={15}
                                required
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="w-full p-4 outline-none resize-none bg-white text-navy-900 min-h-[400px]"
                                placeholder="Mulai tulis artikel Anda di sini..."
                            ></textarea>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-navy-900 mb-2">Gambar Sampul</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group bg-white">
                            <div className="bg-white p-4 rounded-full shadow-sm inline-block mb-4 group-hover:scale-110 transition-transform">
                                <ImageIcon className="text-gold-500" size={32} />
                            </div>
                            <p className="text-slate-600 font-medium">Klik untuk upload gambar atau drag & drop</p>
                            <p className="text-slate-400 text-sm mt-1">PNG, JPG up to 5MB</p>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
                    <button 
                        type="button" 
                        onClick={onBack}
                        className="px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                        Simpan Draft
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="px-8 py-3 bg-navy-900 text-white rounded-xl font-bold hover:bg-navy-800 transition-colors shadow-lg shadow-navy-900/20 disabled:opacity-70 flex items-center gap-2"
                    >
                        {loading ? 'Menerbitkan...' : (
                            <>
                                <Send size={18} /> Terbitkan Artikel
                            </>
                        )}
                    </button>
                </div>

            </form>
        </div>
      </div>
    </div>
  );
};

export default PublishArticle;
