import React, { useState } from 'react';
import { Article, Specialization } from '../types';
import { Search, BookOpen, Clock, ArrowRight, X, Scale } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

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
        <div className="min-h-screen bg-ivory-50">
            {/* Header */}
            <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
                <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pt-36 sm:pb-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="gold-rule" />
                                <span className="kicker text-gold-300">{t('nav.literasi')}</span>
                            </div>
                            <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">{t('blog.title')}</h1>
                            <p className="text-ivory-200/70 text-base sm:text-lg max-w-2xl leading-relaxed">{t('blog.subtitle')}</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
                    {/* Categories */}
                    <aside className="w-full lg:w-60 shrink-0">
                        <div className="bg-ivory-50 p-5 rounded-2xl border border-navy-950/[0.07] lg:sticky lg:top-28">
                            <h3 className="kicker text-navy-950 pb-4 mb-3 border-b border-navy-950/[0.07]">{t('blog.catTitle')}</h3>
                            {/* Mobile: horizontal scroll; desktop: vertical */}
                            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible custom-scrollbar -mx-1 px-1">
                                {['All', ...Object.values(Specialization)].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setFilter(cat)}
                                        className={`shrink-0 text-left px-4 py-2.5 rounded-full lg:rounded-xl font-semibold text-[10px] uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${filter === cat ? 'bg-navy-950 text-ivory-50 border-navy-950' : 'bg-transparent text-navy-600 border-navy-950/10 hover:border-gold-500'}`}
                                    >
                                        {cat === 'All' ? t('blog.allTopics') : t('spec.' + cat)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main */}
                    <div className="flex-1 min-w-0">
                        <LegalDisclaimer context="articles" className="mb-6" />
                        <div className="bg-ivory-50 rounded-2xl border border-navy-950/[0.07] mb-8 px-5 flex items-center gap-3 focus-within:border-gold-500 transition-colors">
                            <Search className="text-navy-400 shrink-0" size={18} />
                            <input
                                type="text" placeholder={t('blog.searchPlaceholder')} value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full py-4 bg-transparent outline-none text-navy-950 text-sm placeholder:text-navy-400/70"
                            />
                            {searchTerm && (
                                <button onClick={() => setSearchTerm('')} className="text-navy-400 hover:text-navy-900 p-1" aria-label="Hapus pencarian">
                                    <X size={15} />
                                </button>
                            )}
                        </div>

                        {filteredArticles.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
                                {filteredArticles.map(article => (
                                    <article
                                        key={article.id}
                                        onClick={() => onArticleClick(article)}
                                        className="group bg-ivory-50 rounded-2xl border border-navy-950/[0.07] overflow-hidden flex flex-col cursor-pointer transition-all duration-500 hover:border-gold-500/50 hover:shadow-premium hover:-translate-y-1"
                                    >
                                        <div className="relative h-44 sm:h-48 overflow-hidden bg-navy-100">
                                            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
                                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-950/85 backdrop-blur text-gold-300 text-[9px] font-semibold uppercase tracking-[0.16em]">
                                                {t('spec.' + article.category)}
                                            </span>
                                            {article.sources && article.sources.length > 0 && (
                                                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-navy-950 text-[9px] font-semibold uppercase tracking-[0.12em]">
                                                    <Scale size={10} className="text-gold-600" /> {article.sources.length} sumber
                                                </span>
                                            )}
                                        </div>
                                        <div className="p-5 sm:p-6 flex flex-col flex-1">
                                            <div className="flex items-center gap-2 text-[10px] font-semibold text-navy-500 mb-2.5 uppercase tracking-[0.14em]">
                                                <Clock size={12} className="text-gold-600" />
                                                <span>{article.publishedAt} • {article.readTime}</span>
                                            </div>
                                            <h3 className="font-serif text-xl text-navy-950 mb-3 line-clamp-2 leading-snug transition-colors group-hover:text-gold-700">
                                                {article.title}
                                            </h3>
                                            {article.summary && (
                                                <p className="text-[12px] text-navy-600 leading-relaxed italic bg-gold-500/[0.06] border-l-2 border-gold-500 rounded-r-lg px-3.5 py-2.5 mb-3">
                                                    {article.summary}
                                                </p>
                                            )}
                                            <p className="text-[13px] text-navy-600 leading-relaxed line-clamp-3 mb-5 flex-1">
                                                {article.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between pt-4 border-t border-navy-950/[0.06] mt-auto">
                                                <div className="flex items-center gap-2.5">
                                                    <img src={article.authorImageUrl} alt={article.authorName} className="w-7 h-7 rounded-full object-cover ring-1 ring-navy-950/10" />
                                                    <span className="text-[10px] font-semibold text-navy-800 uppercase tracking-[0.12em] truncate max-w-[130px]">{article.authorName}</span>
                                                </div>
                                                <span className="w-8 h-8 rounded-full border border-navy-950/10 flex items-center justify-center text-navy-500 group-hover:bg-navy-950 group-hover:text-gold-400 group-hover:border-navy-950 transition-all">
                                                    <ArrowRight size={14} />
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-24 bg-ivory-50 rounded-2xl border border-dashed border-navy-950/15 animate-fade-in">
                                <BookOpen size={44} className="mx-auto text-navy-950/15 mb-5" strokeWidth={1.2} />
                                <h3 className="font-serif text-2xl text-navy-900 mb-2">{t('blog.noArticles')}</h3>
                                <p className="text-navy-500 text-sm">{t('blog.tryKeywords')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticlesList;
