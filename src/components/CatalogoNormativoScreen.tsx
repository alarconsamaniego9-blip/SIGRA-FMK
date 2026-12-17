import React, { useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { KARATE_STYLES } from '../data/normativa';
import { DanGrade, KarateStyleName } from '../types/sigra';
import {
  EmbusenDiagram,
  GRADE_DIFFICULTY,
  STYLE_VISUAL_META,
  StyleInsignia,
} from './EmbusenDiagram';
import { InstitutionalSidebar } from './InstitutionalSidebar';
import { KarateBelt } from './KarateBelt';
import { KarateEmblem } from './KarateEmblem';

const GRADES_LIST: DanGrade[] = [
  'Cinturón Negro',
  '1.er Dan',
  '2.º Dan',
  '3.er Dan',
];

export const CatalogoNormativoScreen: React.FC = () => {
  const { applyCatalogToSolicitud } = useSigra();
  const [selectedStyle, setSelectedStyle] = useState<KarateStyleName>('Shotokan');
  const [selectedGrade, setSelectedGrade] = useState<DanGrade>('2.º Dan');

  const styleObj =
    KARATE_STYLES.find((s) => s.nombre === selectedStyle) ?? KARATE_STYLES[0];
  const program = styleObj.programas[selectedGrade];
  const gradeDifficulty = GRADE_DIFFICULTY[selectedGrade];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container-low">
      <InstitutionalSidebar variant="karateca" />

      <main className="flex-1 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg max-w-6xl">
        <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md shadow-md">
          <div className="flex items-center gap-gutter-md">
            <KarateEmblem size="md" />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                SIGRA-FMK — Federación Madrileña de Karate
              </span>
              <h1 className="font-headline text-headline-lg text-on-secondary">
                Catálogo Técnico y Normativo
              </h1>
            </div>
          </div>

          {/* Selector de Grado */}
          <div
            role="tablist"
            aria-label="Grado de examen"
            className="inline-flex flex-wrap bg-sumi-surface border border-white/15 rounded p-gutter-xs gap-gutter-xs self-start lg:self-auto"
          >
            {GRADES_LIST.map((grade) => {
              const active = selectedGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGrade(grade)}
                  className={
                    active
                      ? 'px-gutter-md py-gutter-xs rounded-sm font-body text-label-md bg-primary text-on-primary cursor-pointer whitespace-nowrap'
                      : 'px-gutter-md py-gutter-xs rounded-sm font-body text-label-md text-secondary-container hover:text-on-secondary cursor-pointer whitespace-nowrap'
                  }
                >
                  {grade}
                </button>
              );
            })}
          </div>
        </header>

        {/* Explorador Visual de los 9 Estilos Reconocidos */}
        <section aria-labelledby="styles-heading" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <h2 id="styles-heading" className="font-headline text-title-lg text-on-surface">
              Los 9 Estilos Oficiales de Karate-Do
            </h2>
            <span className="px-gutter-sm py-0.5 rounded bg-sumi-bg text-gold-institutional font-mono text-label-sm">
              {gradeDifficulty.label}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
            {KARATE_STYLES.map((style) => {
              const active = selectedStyle === style.nombre;
              const visual = STYLE_VISUAL_META[style.nombre];
              return (
                <button
                  key={style.nombre}
                  type="button"
                  onClick={() => setSelectedStyle(style.nombre)}
                  className={
                    active
                      ? 'text-left p-gutter-md rounded-md border-2 border-primary bg-surface shadow-md flex items-center gap-gutter-md cursor-pointer transition-all'
                      : 'text-left p-gutter-md rounded-md border border-outline-variant bg-surface hover:border-gold-institutional flex items-center gap-gutter-md cursor-pointer transition-all'
                  }
                >
                  <StyleInsignia styleName={style.nombre} active={active} />
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span
                        className={`font-headline text-title-md truncate ${
                          active ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {style.nombre}
                      </span>
                      <span className="font-serif text-body-sm text-on-surface-variant shrink-0">
                        {visual.kanji}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      {style.fundador}
                    </span>
                    <span className="font-mono text-[11px] text-secondary truncate">
                      {visual.symbolTitle} · Nivel {gradeDifficulty.level}/4
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Detalle Técnico: Embusen, Katas Recomendados, Técnicas y Temario Teórico */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <article className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm flex-wrap">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {styleObj.nombre} — Programa Técnico
                  </h2>
                  <KarateBelt grade={selectedGrade} compact />
                </div>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-gold-container text-on-gold-container font-body text-label-sm">
                  Normativa Vigente
                </span>
              </header>

              {/* Diagrama de desplazamiento Embusen + Nivel de dificultad */}
              <EmbusenDiagram styleName={styleObj.nombre} grade={selectedGrade} />

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-label-md text-secondary uppercase">
                  Katas Recomendados
                </h3>
                <div className="flex flex-wrap gap-gutter-sm">
                  {program.katas.map((kata) => (
                    <span
                      key={kata}
                      className="px-gutter-md py-gutter-xs rounded bg-surface-container-low border border-outline-variant font-body text-body-md text-on-surface"
                    >
                      {kata}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-label-md text-secondary uppercase">
                  Técnicas Exigidas (Kihon / Kumite / Oyowaza)
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {program.tecnicas}
                </p>
              </div>
            </div>

            <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm flex-wrap">
              <span className="font-body text-body-sm text-on-surface-variant">
                Origen histórico: {styleObj.origen}
              </span>
              <button
                type="button"
                onClick={() =>
                  applyCatalogToSolicitud(selectedGrade, styleObj.nombre)
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-primary text-on-primary font-body text-label-md hover:bg-on-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  assignment_add
                </span>
                <span>Aplicar a Solicitud de Examen</span>
              </button>
            </div>
          </article>

          <article className="lg:col-span-5 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
            <header className="border-b border-outline-variant pb-gutter-sm flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                menu_book
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                Temario Teórico por Grado
              </h2>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
              {program.temario.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-secondary text-body-lg shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_small
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
};
