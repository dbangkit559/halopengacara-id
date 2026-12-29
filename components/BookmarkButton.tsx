import React, { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { BookmarkType, isBookmarked, toggleBookmark } from '../services/bookmarks';

interface BookmarkButtonProps {
  id: string;
  type: BookmarkType;
  title: string;
  subtitle?: string;
  url: string;
  tone?: 'light' | 'dark';
  className?: string;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  id,
  type,
  title,
  subtitle,
  url,
  tone = 'light',
  className = '',
}) => {
  const [saved, setSaved] = useState(() => isBookmarked(id));

  useEffect(() => {
    const sync = () => setSaved(isBookmarked(id));
    sync();
    window.addEventListener('hp-bookmarks-changed', sync);
    return () => window.removeEventListener('hp-bookmarks-changed', sync);
  }, [id]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(toggleBookmark({ id, type, title, subtitle, url }));
  };

  const base =
    tone === 'dark'
      ? saved
        ? 'bg-gold-500 text-navy-950 border-gold-400'
        : 'bg-white/10 text-ivory-100 border-white/20 hover:bg-white/20'
      : saved
        ? 'bg-navy-950 text-gold-300 border-navy-950'
        : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${base} ${className}`}
      title={saved ? 'Hapus dari Simpanan' : 'Simpan untuk dibaca nanti'}
    >
      {saved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
      <span>{saved ? 'Tersimpan' : 'Simpan'}</span>
    </button>
  );
};

export default BookmarkButton;
