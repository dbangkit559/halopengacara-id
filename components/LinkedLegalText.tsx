import React from 'react';

interface LinkedLegalTextProps {
  text: string;
  onNavigate?: (page: string) => void;
  className?: string;
}

const POPULAR_TERMS = [
  'wanprestasi',
  'perbuatan melawan hukum',
  'somasi',
  'bipartit',
  'tripartit',
  'yurisprudensi',
  'force majeure',
  'pro bono',
  'pkwt',
  'pkwtt',
  'pesangon',
  'praperadilan',
  'restorative justice',
  'grasi',
  'remisi',
];

const TERMS_REGEX = new RegExp(`\\b(${POPULAR_TERMS.join('|')})\\b`, 'gi');

/**
 * Automatically links popular legal terms to /pustaka-istilah
 * to create cross-referenced legal literacy inside Q&A and articles.
 */
const LinkedLegalText: React.FC<LinkedLegalTextProps> = ({
  text,
  onNavigate,
  className = '',
}) => {
  const parts = text.split(TERMS_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        const isTerm = POPULAR_TERMS.includes(part.toLowerCase());
        if (!isTerm) return <React.Fragment key={idx}>{part}</React.Fragment>;

        return (
          <a
            key={idx}
            href="/pustaka-istilah"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('glossary');
              }
            }}
            title={`Lihat arti "${part}" di Pustaka Istilah`}
            className="text-[#0B2D6B] underline decoration-[#C9A15A] decoration-2 underline-offset-2 font-medium hover:text-[#C9A15A] transition-colors"
          >
            {part}
          </a>
        );
      })}
    </span>
  );
};

export default LinkedLegalText;
