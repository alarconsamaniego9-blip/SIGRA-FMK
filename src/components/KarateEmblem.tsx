import React from 'react';

interface KarateEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const KarateEmblem: React.FC<KarateEmblemProps> = ({
  size = 'md',
  className = '',
}) => {
  const dims =
    size === 'sm'
      ? 'w-11 h-11'
      : size === 'lg'
        ? 'w-16 h-16'
        : 'w-14 h-14';

  return (
    <div
      className={`${dims} relative rounded-full bg-sumi-surface border-2 border-gold-institutional flex items-center justify-center shrink-0 shadow-md ${className}`}
      aria-label="Emblema oficial de Karate-Do"
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1"
      >
        {/* Anillo exterior bermellón */}
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke="#DC2626"
          strokeWidth="2.5"
          fill="#0B0F19"
        />
        {/* Disco solar carmesí sutil */}
        <circle cx="40" cy="40" r="26" fill="#DC2626" fillOpacity="0.18" />
        {/* Aro dorado interior */}
        <circle
          cx="40"
          cy="40"
          r="29"
          stroke="#EAB308"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        {/* Silueta estilizada de karateka en guardia de kata (inferior) */}
        <path
          d="M27 57L35 48L40 50L45 48L53 57"
          stroke="#EAB308"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        {/* Kanji 空手 (Karate) */}
        <text
          x="40"
          y="39"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="19"
          fontWeight="700"
          fontFamily="serif"
          letterSpacing="1"
        >
          空手
        </text>
        <text
          x="40"
          y="67"
          textAnchor="middle"
          fill="#EAB308"
          fontSize="7"
          fontWeight="700"
          fontFamily="Archivo, sans-serif"
          letterSpacing="1.4"
        >
          FMK · DO
        </text>
      </svg>
    </div>
  );
};
