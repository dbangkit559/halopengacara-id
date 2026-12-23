import React from 'react';

interface BrandLogoProps {
  /** 'dark' = teks gelap (di latar terang) ; 'light' = teks terang (di latar gelap) */
  tone?: 'dark' | 'light';
  /** ukuran mark logo (px) */
  size?: number;
  /** tampilkan sub-tagline di bawah wordmark */
  tagline?: string;
  className?: string;
}

/**
 * Logo Halopengacara.id sesuai Brand Identity Board:
 * mark = bubble navy + timbangan putih + swoosh gold (public/logo-mark.png)
 * wordmark = "halopengacara" lowercase, Poppins bold, navy blue.
 */
const BrandLogo: React.FC<BrandLogoProps> = ({ tone = 'dark', size = 40, tagline, className = '' }) => {
  const wordColor = tone === 'dark' ? 'text-navy-900' : 'text-ivory-50';
  const dotColor = tone === 'dark' ? 'text-navy-500' : 'text-ivory-200/70';
  const tagColor = tone === 'dark' ? 'text-navy-500' : 'text-ivory-200/60';

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo-mark.png"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="object-contain shrink-0 select-none"
        draggable={false}
      />
      <span className="flex flex-col items-start leading-none">
        <span className={`font-display font-bold lowercase tracking-[-0.02em] ${wordColor}`} style={{ fontSize: size * 0.5 }}>
          halopengacara<span className={`${dotColor} font-semibold`} style={{ fontSize: size * 0.32 }}>.id</span>
        </span>
        {tagline && (
          <span className={`hidden sm:block text-[8px] font-semibold uppercase tracking-[0.3em] mt-1.5 ${tagColor}`}>
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
};

export default BrandLogo;
