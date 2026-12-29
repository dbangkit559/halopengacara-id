import React from 'react';
import { Printer } from 'lucide-react';

interface PrintButtonProps {
  label?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

const PrintButton: React.FC<PrintButtonProps> = ({
  label = 'Cetak / PDF',
  tone = 'light',
  className = '',
}) => {
  const styles =
    tone === 'dark'
      ? 'bg-white/10 text-ivory-100 border-white/20 hover:bg-white/20'
      : 'bg-white text-navy-800 border-navy-950/15 hover:border-gold-500';

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${styles} ${className}`}
      title="Cetak atau simpan halaman ini sebagai PDF"
    >
      <Printer size={13} />
      <span>{label}</span>
    </button>
  );
};

export default PrintButton;
