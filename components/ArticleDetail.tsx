
import React, { useState } from 'react';
import { Article } from '../types';
import { ArrowLeft, Clock, Calendar, Share2, Bookmark, Facebook, Twitter, Linkedin } from 'lucide-react';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
            onClick={onBack} 
            className="flex items-center text-slate-500 hover:text-navy-900 mb-8 font-medium transition-colors"
        >
            <ArrowLeft size={20} className="mr-2" />
            Kembali ke Artikel
        </button>

        <article className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="relative h-[300px] md:h-[400px]">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 md:p-10 text-white">
                    <span className="px-3 py-1 bg-gold-500 text-white text-xs font-bold rounded-lg mb-4 inline-block">
                        {article.category}
                    </span>
                    <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
                        {article.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
                        <div className="flex items-center gap-2">
                             <img src={article.authorImageUrl} alt={article.authorName} className="w-8 h-8 rounded-full border-2 border-white" />
                             <span className="font-medium">{article.authorName}</span>
                        </div>
                        <span className="hidden md:inline">•</span>
                        <div className="flex items-center gap-1.5">
                            <Calendar size={16} />
                            <span>{article.publishedAt}</span>
                        </div>
                        <span className="hidden md:inline">•</span>
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} />
                            <span>{article.readTime} baca</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-10">
                
                {/* Main Content */}
                <div className="md:col-span-12 lg:col-span-9">
                    <div className="prose prose-lg prose-slate max-w-none">
                        <p className="lead text-xl text-slate-600 font-medium mb-8 leading-relaxed">
                            {article.excerpt}
                        </p>
                        <div className="text-slate-700 leading-loose space-y-6">
                            {/* Simulating rich text content */}
                            <p>{article.content}</p>
                            <p>
                                Secara umum, hal ini diatur dalam undang-undang yang berlaku. Penting bagi masyarakat untuk memahami hak-hak dasarnya agar tidak dirugikan dalam proses hukum. Konsultasi dengan ahli hukum sangat disarankan sebelum mengambil langkah legal apapun.
                            </p>
                            <h3>Dasar Hukum yang Perlu Diketahui</h3>
                            <p>
                                Beberapa pasal krusial seringkali menjadi penentu dalam kasus semacam ini. Memahami yurisprudensi dan preseden sebelumnya dapat membantu memperkuat posisi Anda.
                            </p>
                            <ul>
                                <li>Pastikan dokumen lengkap dan sah secara hukum.</li>
                                <li>Simpan bukti-bukti pendukung yang relevan.</li>
                                <li>Jangan ragu meminta pendampingan profesional.</li>
                            </ul>
                            <p>
                                Kesimpulannya, persiapan yang matang adalah kunci keberhasilan. Jangan menunggu hingga masalah menjadi rumit.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Share Actions */}
                <div className="md:col-span-12 lg:col-span-3 space-y-8">
                     <div className="sticky top-32">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-4">Bagikan Artikel</p>
                        <div className="flex lg:flex-col gap-3">
                            <button className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all font-medium">
                                <Facebook size={18} />
                                <span className="lg:hidden">Facebook</span>
                            </button>
                             <button className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-sky-50 hover:text-sky-500 hover:border-sky-200 transition-all font-medium">
                                <Twitter size={18} />
                                <span className="lg:hidden">Twitter</span>
                            </button>
                             <button className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all font-medium">
                                <Linkedin size={18} />
                                <span className="lg:hidden">LinkedIn</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-medium mt-4 lg:mt-0">
                                <Bookmark size={18} />
                                <span className="lg:hidden xl:inline">Simpan</span>
                            </button>
                        </div>

                        <div className="mt-10 bg-navy-50 p-6 rounded-2xl border border-navy-100">
                            <p className="text-sm font-bold text-navy-900 mb-2">Butuh Bantuan Hukum?</p>
                            <p className="text-xs text-slate-600 mb-4">Konsultasikan masalah Anda dengan penulis artikel ini.</p>
                            <button className="w-full bg-navy-900 text-white text-sm font-bold py-3 rounded-xl hover:bg-navy-800 transition-colors">
                                Hubungi Pengacara
                            </button>
                        </div>
                     </div>
                </div>

            </div>
        </article>
      </div>
    </div>
  );
};

export default ArticleDetail;
