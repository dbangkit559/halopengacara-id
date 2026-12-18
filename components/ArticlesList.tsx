
import React, { useState } from 'react';
import { Article, Specialization } from '../types';
import { Search, PenTool, BookOpen, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ArticlesListProps {
    articles: Article[];
    onArticleClick: (article: Article) => void;
    onPublishClick: () => void;
    initialCategory?: string;
}

const ArticlesList: React.FC<ArticlesListProps> = ({ articles, onArticleClick, onPublishClick, initialCategory }) => {
    const { t } = useLanguage();
    const [filter, setFilter] = useState<string>(initialCategory || 'All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredArticles = articles.filter(article => {
        const matchesCategory = filter === 'All' || article.category === filter;
        const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-navy-950 mb-4 tracking-tighter leading-none">{t('blog.title')}</h1>
                        <p className="text-lg text-slate-500 max-w-2xl font-medium">{t('blog.subtitle')}</p>
                    </div>
                    <button onClick={onPublishClick} className="bg-navy-950 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-3 shadow-xl hover:bg-gold-500 transition-all active:scale-95">
                        <PenTool size={16} /> {t('blog.writeBtn')}
                    </button>
                </header>

                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Sidebar Categories */}
                    <aside className="w-full lg:w-64 shrink-0">
                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 sticky top-32">
                            <h3 className="font-black text-navy-950 mb-6 uppercase tracking-widest text-[11px] border-b border-slate-50 pb-4">{t('blog.catTitle')}</h3>
                            <div className="flex flex-col gap-2">
                                {['All', ...Object.values(Specialization)].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setFilter(cat)}
                                        className={`w-full text-left px-5 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${filter === cat ? 'bg-navy-950 text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-navy-950'}`}
                                    >
                                        {cat === 'All' ? t('blog.allTopics') : t('spec.' + cat)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Search Bar */}
                        <div className="bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 mb-8 pl-6 flex items-center group focus-within:ring-4 focus-within:ring-gold-500/10 transition-all">
                            <Search className="text-slate-400 group-focus-within:text-gold-500 transition-colors mr-4" size={20} />
                            <input
                                type="text" placeholder={t('blog.searchPlaceholder')} value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full py-4 bg-transparent outline-none font-bold text-navy-950 placeholder:text-slate-300"
                            />
                        </div>

                        {filteredArticles.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {filteredArticles.map(article => (
                                    <div key={article.id} onClick={() => onArticleClick(article)} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-premium hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col h-full group">
                                        <div className="relative h-48 overflow-hidden">
                                            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                            <div className="absolute top-4 left-4 bg-navy-950/90 backdrop-blur-md px-3 py-1 rounded-lg text-[8px] font-black text-white uppercase tracking-widest shadow-lg">{t('spec.' + article.category)}</div>
                                        </div>
                                        <div className="p-6 flex flex-col flex-1">
                                            <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 mb-3 uppercase tracking-widest">
                                                <Clock size={12} className="text-gold-600" /> <span>{article.publishedAt} • {article.readTime}</span>
                                            </div>
                                            <h3 className="text-xl font-black text-navy-950 mb-3 line-clamp-2 leading-tight tracking-tight group-hover:text-gold-600 transition-colors">{article.title}</h3>

                                            {article.summary && (
                                                <div className="mb-4 relative">
                                                    <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-600 leading-relaxed italic border-l-2 border-l-gold-500">
                                                        {article.summary}
                                                    </div>
                                                </div>
                                            )}

                                            <p className="text-xs font-medium text-slate-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
                                                {article.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                                                <div className="flex items-center gap-3">
                                                    <img src={article.authorImageUrl} alt={article.authorName} className="w-8 h-8 rounded-full border-2 border-slate-100 shadow-sm" />
                                                    <span className="text-[10px] font-black text-navy-900 uppercase tracking-widest truncate max-w-[120px]">{article.authorName}</span>
                                                </div>
                                                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-navy-950 group-hover:text-white transition-all duration-300">
                                                    <ChevronRight size={16} className="transform group-hover:translate-x-0.5 transition-transform" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-200 animate-fade-in">
                                <BookOpen size={64} className="mx-auto text-slate-200 mb-6" />
                                <h3 className="text-2xl font-black text-navy-900 uppercase tracking-tight">{t('blog.noArticles')}</h3>
                                <p className="text-slate-400 mt-2 font-medium">{t('blog.tryKeywords')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticlesList;
