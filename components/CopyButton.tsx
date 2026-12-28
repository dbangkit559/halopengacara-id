import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'subtle' | 'light' | 'dark';
  className?: string;
}

/**
 * Tombol salin teks ke clipboard dengan umpan balik visual singkat.
 */
const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Salin',
  copiedLabel = 'Tersalin',
  variant = 'subtle',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback untuk browser yang membatasi clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const styles =
    variant === 'dark'
      ? copied
        ? 'bg-green-500/20 text-green-300 border-green-400/40'
        : 'bg-white/10 text-ivory-100 border-white/15 hover:bg-white/20 hover:border-gold-400/60'
      : variant === 'light'
      ? copied
        ? 'bg-green-50 text-green-700 border-green-200'
        : 'bg-white text-navy-700 border-navy-950/10 hover:border-gold-500 hover:text-gold-700'
      : copied
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-gold-400 hover:text-navy-900';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      title={copied ? copiedLabel : label}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${styles} ${className}`}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};

export default CopyButton;
