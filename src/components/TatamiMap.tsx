import React from 'react';

interface TatamiMapProps {
  tatamiName?: string;
  tribunalName?: string;
  akaName: string;
  aoName?: string;
  activeMode?: 'Kata' | 'Kumite';
}

export const TatamiMap: React.FC<TatamiMapProps> = ({
  tatamiName = 'Tatami 2',
  tribunalName = 'Tribunal B',
  akaName,
  aoName = 'Uke / Oponente',
  activeMode = 'Kumite',
}) => {
  return (
    <section
      aria-label="Esquema oficial del Tatami de competición"
      className="bg-sumi-surface text-on-secondary border border-gold-institutional/30 rounded-md p-gutter-lg shadow-md flex flex-col gap-gutter-md"
    >
      <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-gold-institutional"
            aria-hidden="true"
          >
            grid_on
          </span>
          <div>
            <h2 className="font-headline text-title-md text-on-secondary">
              Mapa Oficial de Tatami — {tatamiName} ({tribunalName})
            </h2>
            <p className="font-body text-body-sm text-secondary-container">
              Área de competición 8×8 m (Azul) · Zona de seguridad 1 m (Rojo) ·
              Posición reglamentaria WKF / RFEK
            </p>
          </div>
        </div>
        <div className="flex items-center gap-gutter-md text-body-sm font-mono">
          <span className="inline-flex items-center gap-1.5 text-red-300">
            <span className="w-2.5 h-2.5 rounded-full bg-aka inline-block" />
            AKA: {akaName.split(' ')[0]}
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-300">
            <span className="w-2.5 h-2.5 rounded-full bg-ao inline-block" />
            AO: {aoName.split(' ')[0]}
          </span>
        </div>
      </div>

      {/* Esquema SVG Oficial de Tatami */}
      <div className="w-full flex justify-center">
        <svg
          viewBox="0 0 560 320"
          className="w-full max-w-2xl rounded border border-white/15 bg-sumi-bg"
          role="img"
          aria-label="Distribución de Jueces, Árbitro central, Aka rojo y Ao azul en Tatami oficial"
        >
          {/* Zona exterior del pabellón */}
          <rect x="0" y="0" width="560" height="320" fill="#0B0F19" />

          {/* Borde de Seguridad Rojo de 1 metro (10m x 10m total) */}
          <rect
            x="80"
            y="24"
            width="400"
            height="272"
            rx="4"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
          />

          {/* Cuadrado Azul Oficial de Competición (8m x 8m) */}
          <rect
            x="116"
            y="50"
            width="328"
            height="220"
            fill="#1D4ED8"
            stroke="#1E3A8A"
            strokeWidth="2"
          />

          {/* Cuadrícula sutil de planchas de tatami (1m x 1m) */}
          {[157, 198, 239, 280, 321, 362, 403].map((x) => (
            <line
              key={`vx-${x}`}
              x1={x}
              y1="50"
              x2={x}
              y2="270"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          ))}
          {[86, 122, 160, 198, 234].map((y) => (
            <line
              key={`hy-${y}`}
              x1="116"
              y1={y}
              x2="444"
              y2={y}
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          ))}

          {/* Líneas reglamentarias de inicio AKA (rojo) y AO (azul claro/blanco) */}
          <line
            x1="215"
            y1="145"
            x2="215"
            y2="175"
            stroke="#FCA5A5"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="345"
            y1="145"
            x2="345"
            y2="175"
            stroke="#93C5FD"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Etiqueta zona de seguridad 1m */}
          <text
            x="280"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="Archivo, sans-serif"
            letterSpacing="0.8"
          >
            ZONA DE SEGURIDAD (1 METRO) · MESA DE TRIBUNAL / CRONO
          </text>

          {/* JUEZ 1 (Superior Izquierda) */}
          <g transform="translate(128, 66)">
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="4"
              fill="#0B0F19"
              stroke="#EAB308"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#EAB308"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Mono, monospace"
            >
              JUEZ 1
            </text>
          </g>

          {/* JUEZ 2 (Superior Derecha) */}
          <g transform="translate(432, 66)">
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="4"
              fill="#0B0F19"
              stroke="#EAB308"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#EAB308"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Mono, monospace"
            >
              JUEZ 2
            </text>
          </g>

          {/* JUEZ 3 (Inferior Izquierda) */}
          <g transform="translate(128, 254)">
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="4"
              fill="#0B0F19"
              stroke="#EAB308"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#EAB308"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Mono, monospace"
            >
              JUEZ 3
            </text>
          </g>

          {/* JUEZ 4 (Inferior Derecha) */}
          <g transform="translate(432, 254)">
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="4"
              fill="#0B0F19"
              stroke="#EAB308"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#EAB308"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Mono, monospace"
            >
              JUEZ 4
            </text>
          </g>

          {/* Aspirante AKA (Rojo) */}
          <g transform="translate(215, 160)">
            <circle
              cx="0"
              cy="0"
              r="20"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              fontFamily="Archivo, sans-serif"
            >
              AKA
            </text>
            <text
              x="0"
              y="33"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Sans, sans-serif"
            >
              {akaName.split(' ').slice(0, 2).join(' ')}
            </text>
          </g>

          {/* Aspirante / Uke AO (Azul) */}
          <g transform="translate(345, 160)">
            <circle
              cx="0"
              cy="0"
              r="20"
              fill="#2563EB"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              fontFamily="Archivo, sans-serif"
            >
              AO
            </text>
            <text
              x="0"
              y="33"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="PT Sans, sans-serif"
            >
              {activeMode === 'Kata'
                ? 'Turno Alterno'
                : aoName.split(' ').slice(0, 2).join(' ')}
            </text>
          </g>

          {/* Árbitro Central */}
          <g transform="translate(280, 212)">
            <polygon
              points="0,-16 15,12 -15,12"
              fill="#0B0F19"
              stroke="#EAB308"
              strokeWidth="2"
            />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8"
              fontWeight="700"
              fontFamily="PT Mono, monospace"
            >
              AR
            </text>
            <text
              x="0"
              y="26"
              textAnchor="middle"
              fill="#FEF3C7"
              fontSize="10"
              fontWeight="700"
              fontFamily="Archivo, sans-serif"
            >
              ÁRBITRO CENTRAL
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
};
