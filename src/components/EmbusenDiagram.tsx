import React from 'react';
import { DanGrade, KarateStyleName } from '../types/sigra';

interface StyleVisualMeta {
  kanji: string;
  symbolTitle: string;
  embusenLabel: string;
  patternType: 'i-shape' | 'cross' | 'octagon' | 'diamond' | 'triangle';
}

export const STYLE_VISUAL_META: Record<KarateStyleName, StyleVisualMeta> = {
  Shotokan: {
    kanji: '松濤館',
    symbolTitle: 'Tora (Tigre)',
    embusenLabel: 'Embusen en I / T clásico',
    patternType: 'i-shape',
  },
  'Shito-Ryu': {
    kanji: '糸東流',
    symbolTitle: 'Kamon Mabuni',
    embusenLabel: 'Embusen en Cruz Dinámica',
    patternType: 'cross',
  },
  'Goju-Ryu': {
    kanji: '剛柔流',
    symbolTitle: 'Puño Ken',
    embusenLabel: 'Embusen Lineal / Sanchin',
    patternType: 'triangle',
  },
  'Wado-Ryu': {
    kanji: '和道流',
    symbolTitle: 'Paloma de la Paz',
    embusenLabel: 'Embusen Diagonal Tai Sabaki',
    patternType: 'diamond',
  },
  Kyokushinkai: {
    kanji: '極真会',
    symbolTitle: 'Kanku Solar',
    embusenLabel: 'Embusen Octogonal de Poder',
    patternType: 'octagon',
  },
  'Shorin-Ryu': {
    kanji: '小林流',
    symbolTitle: 'Pino Sagrado',
    embusenLabel: 'Embusen Lateral Naihanchi',
    patternType: 'i-shape',
  },
  'Uechi-Ryu': {
    kanji: '上地流',
    symbolTitle: 'Pangai-noon',
    embusenLabel: 'Embusen Triangular Fuzhou',
    patternType: 'triangle',
  },
  'Kenpo Karate': {
    kanji: '拳法',
    symbolTitle: 'Escudo 45°',
    embusenLabel: 'Embusen en Diamante 45°',
    patternType: 'diamond',
  },
  Koshiki: {
    kanji: '硬式',
    symbolTitle: 'Anzen Bogu',
    embusenLabel: 'Embusen Multidireccional',
    patternType: 'cross',
  },
};

export const GRADE_DIFFICULTY: Record<
  DanGrade,
  { level: number; label: string }
> = {
  'Cinturón Negro': { level: 1, label: 'Dificultad Base (Nivel I)' },
  '1.er Dan': { level: 2, label: 'Dificultad Intermedia (Nivel II)' },
  '2.º Dan': { level: 3, label: 'Dificultad Avanzada (Nivel III)' },
  '3.er Dan': { level: 4, label: 'Dificultad Superior (Nivel IV)' },
};

export const StyleInsignia: React.FC<{
  styleName: KarateStyleName;
  active?: boolean;
}> = ({ styleName, active = false }) => {
  const meta = STYLE_VISUAL_META[styleName];
  return (
    <div
      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 ${
        active
          ? 'bg-sumi-bg border-primary text-gold-institutional'
          : 'bg-sumi-surface border-gold-institutional/50 text-on-secondary'
      }`}
    >
      <span className="font-serif text-xs font-bold tracking-tighter">
        {meta.kanji.slice(0, 2)}
      </span>
    </div>
  );
};

export const EmbusenDiagram: React.FC<{
  styleName: KarateStyleName;
  grade: DanGrade;
}> = ({ styleName, grade }) => {
  const meta = STYLE_VISUAL_META[styleName];
  const diff = GRADE_DIFFICULTY[grade];

  return (
    <div className="bg-sumi-bg text-on-secondary rounded-md border border-gold-institutional/30 p-gutter-md flex flex-col sm:flex-row items-center gap-gutter-md">
      {/* Diagrama SVG del Embusen */}
      <div className="w-36 h-32 shrink-0 bg-sumi-surface rounded border border-white/10 p-2 flex items-center justify-center">
        <svg
          viewBox="0 0 120 100"
          className="w-full h-full"
          role="img"
          aria-label={`Diagrama Embusen de ${styleName}`}
        >
          {/* Rejilla de suelo */}
          <line x1="60" y1="8" x2="60" y2="92" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 3" />
          <line x1="12" y1="50" x2="108" y2="50" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 3" />

          {meta.patternType === 'i-shape' && (
            <>
              <line x1="25" y1="20" x2="95" y2="20" stroke="#EAB308" strokeWidth="2.5" />
              <line x1="60" y1="20" x2="60" y2="82" stroke="#DC2626" strokeWidth="3" />
              <line x1="25" y1="82" x2="95" y2="82" stroke="#EAB308" strokeWidth="2.5" />
              <circle cx="60" cy="50" r="4.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            </>
          )}

          {meta.patternType === 'cross' && (
            <>
              <line x1="60" y1="14" x2="60" y2="86" stroke="#DC2626" strokeWidth="3" />
              <line x1="20" y1="50" x2="100" y2="50" stroke="#EAB308" strokeWidth="2.5" />
              <line x1="32" y1="25" x2="88" y2="75" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="60" cy="50" r="4.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            </>
          )}

          {meta.patternType === 'octagon' && (
            <>
              <polygon
                points="42,14 78,14 98,35 98,65 78,86 42,86 22,65 22,35"
                fill="none"
                stroke="#EAB308"
                strokeWidth="2"
              />
              <line x1="60" y1="14" x2="60" y2="86" stroke="#DC2626" strokeWidth="2.5" />
              <circle cx="60" cy="50" r="4.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            </>
          )}

          {meta.patternType === 'diamond' && (
            <>
              <polygon
                points="60,12 100,50 60,88 20,50"
                fill="none"
                stroke="#EAB308"
                strokeWidth="2.5"
              />
              <line x1="60" y1="12" x2="60" y2="88" stroke="#DC2626" strokeWidth="2" />
              <circle cx="60" cy="72" r="4.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            </>
          )}

          {meta.patternType === 'triangle' && (
            <>
              <polygon
                points="60,14 98,82 22,82"
                fill="none"
                stroke="#EAB308"
                strokeWidth="2.5"
              />
              <line x1="60" y1="14" x2="60" y2="82" stroke="#DC2626" strokeWidth="2.5" />
              <circle cx="60" cy="82" r="4.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            </>
          )}

          <text
            x="60"
            y="97"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="7.5"
            fontFamily="PT Mono, monospace"
          >
            KI-OTSUKE / YAME
          </text>
        </svg>
      </div>

      <div className="flex flex-col gap-gutter-xs flex-1">
        <div className="flex items-center gap-gutter-sm flex-wrap">
          <span className="font-serif text-title-lg text-gold-institutional">
            {meta.kanji}
          </span>
          <span className="font-headline text-title-md text-on-secondary">
            {meta.symbolTitle}
          </span>
        </div>
        <span className="font-body text-body-sm text-secondary-container">
          {meta.embusenLabel}
        </span>

        {/* Etiqueta y barras de dificultad por grado */}
        <div className="mt-gutter-xs flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-sm text-gold-container">
              {diff.label}
            </span>
            <span className="font-mono text-body-sm text-gold-institutional tabular-nums">
              {diff.level}/4
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1.5 rounded-sm ${
                  step <= diff.level ? 'bg-primary' : 'bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
