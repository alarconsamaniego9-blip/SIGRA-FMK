import React, { useState } from 'react';
import { FMK_CREST_URL } from '../data/normativa';

interface FmkCrestProps {
  className?: string;
  alt?: string;
}

export const FmkCrest: React.FC<FmkCrestProps> = ({
  className = 'w-full h-full object-contain',
  alt = 'Escudo oficial de la Federación Madrileña de Karate',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={alt}
      >
        <path
          d="M10 10H54V32C54 45.5 32 56 32 56C32 56 10 45.5 10 32V10Z"
          fill="#FFFFFF"
          stroke="#1E3A5F"
          strokeWidth="3"
        />
        <path
          d="M15 15H49V31.5C49 41.5 32 50 32 50C32 50 15 41.5 15 31.5V15Z"
          fill="#1E3A5F"
        />
        <circle cx="32" cy="30" r="10" fill="#B91C1C" stroke="#B38B14" strokeWidth="2" />
        <text
          x="32"
          y="33.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="700"
          fontFamily="Archivo, sans-serif"
        >
          FMK
        </text>
      </svg>
    );
  }

  return (
    <img
      src={FMK_CREST_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={className}
    />
  );
};
