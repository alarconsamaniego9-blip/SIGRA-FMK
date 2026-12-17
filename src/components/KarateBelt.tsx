import React from 'react';

interface KarateBeltProps {
  grade: string;
  compact?: boolean;
  showLabel?: boolean;
}

function parseBeltSpec(grade: string): {
  colorBg: string;
  borderColor: string;
  knotColor: string;
  stripes: number;
  label: string;
} {
  const g = grade.toLowerCase();

  if (g.includes('6.º dan') || g.includes('6º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 6,
      label: grade,
    };
  }
  if (g.includes('5.º dan') || g.includes('5º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 5,
      label: grade,
    };
  }
  if (g.includes('4.º dan') || g.includes('4º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 4,
      label: grade,
    };
  }
  if (g.includes('3.er dan') || g.includes('3º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 3,
      label: grade,
    };
  }
  if (g.includes('2.º dan') || g.includes('2º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 2,
      label: grade,
    };
  }
  if (g.includes('1.er dan') || g.includes('1º dan')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 1,
      label: grade,
    };
  }
  if (g.includes('cinturón negro') || g.includes('negro')) {
    return {
      colorBg: '#090D16',
      borderColor: '#334155',
      knotColor: '#1E293B',
      stripes: 0,
      label: grade,
    };
  }
  if (g.includes('marrón') || g.includes('1.er kyu') || g.includes('1º kyu')) {
    return {
      colorBg: '#78350F',
      borderColor: '#451A03',
      knotColor: '#92400E',
      stripes: 0,
      label: grade,
    };
  }
  if (g.includes('azul') || g.includes('2.º kyu')) {
    return {
      colorBg: '#1D4ED8',
      borderColor: '#1E3A8A',
      knotColor: '#2563EB',
      stripes: 0,
      label: grade,
    };
  }
  if (g.includes('verde') || g.includes('3.er kyu')) {
    return {
      colorBg: '#15803D',
      borderColor: '#14532D',
      knotColor: '#16A34A',
      stripes: 0,
      label: grade,
    };
  }

  return {
    colorBg: '#090D16',
    borderColor: '#334155',
    knotColor: '#1E293B',
    stripes: 0,
    label: grade,
  };
}

export const KarateBelt: React.FC<KarateBeltProps> = ({
  grade,
  compact = false,
  showLabel = true,
}) => {
  const spec = parseBeltSpec(grade);

  return (
    <div className="inline-flex items-center gap-gutter-sm">
      <div
        className={`relative flex items-center rounded-sm overflow-hidden shadow-sm border bg-obi-weave shrink-0 ${
          compact ? 'w-20 h-3.5' : 'w-28 h-4.5'
        }`}
        style={{
          backgroundColor: spec.colorBg,
          borderColor: spec.borderColor,
        }}
        title={spec.label}
        aria-label={`Cinturón ${spec.label}`}
      >
        {/* Costura longitudinal superior e inferior del obi */}
        <span className="absolute inset-x-0 top-[2px] h-px bg-white/15 pointer-events-none" />
        <span className="absolute inset-x-0 bottom-[2px] h-px bg-white/15 pointer-events-none" />

        {/* Nudo central del obi */}
        <span
          className={`absolute left-2.5 inset-y-0 rounded-[2px] border-x border-black/40 shadow-inner ${
            compact ? 'w-2.5' : 'w-3.5'
          }`}
          style={{ backgroundColor: spec.knotColor }}
        />

        {/* Franjas doradas bordadas en el extremo derecho */}
        {spec.stripes > 0 && (
          <div className="ml-auto mr-1.5 flex items-center gap-[3px] h-full z-10">
            {Array.from({ length: Math.min(spec.stripes, 4) }).map((_, i) => (
              <span
                key={i}
                className={`h-full bg-gold-institutional shadow-[0_0_2px_rgba(234,179,8,0.8)] ${
                  compact ? 'w-[3px]' : 'w-[4px]'
                }`}
              />
            ))}
            {spec.stripes > 4 && (
              <span className="font-mono text-[9px] font-bold text-gold-institutional leading-none">
                {spec.stripes}
              </span>
            )}
          </div>
        )}
      </div>

      {showLabel && (
        <span
          className={`font-body font-bold text-on-surface whitespace-nowrap ${
            compact ? 'text-body-sm' : 'text-body-md'
          }`}
        >
          {spec.label}
        </span>
      )}
    </div>
  );
};
