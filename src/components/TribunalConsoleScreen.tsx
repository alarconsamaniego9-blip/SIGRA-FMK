import React, { useEffect, useState } from 'react';
import { useSigra } from '../context/SigraContext';
import {
  COMMON_BLOCKS,
  DEFAULT_BLOCK_SCORES,
  RUBRIC_CRITERIA,
  SPECIFIC_BLOCKS,
} from '../data/normativa';
import {
  ActaOficial,
  ExamBlockName,
  RubricScore,
  ShiaiOutcome,
} from '../types/sigra';
import { KarateBelt } from './KarateBelt';
import { KarateEmblem } from './KarateEmblem';
import { TatamiMap } from './TatamiMap';

export const TribunalConsoleScreen: React.FC = () => {
  const {
    expedientes,
    selectedExpedienteIdForTribunal,
    setTribunalExpediente,
    emitActaOficial,
    navigate,
    showCenteredNotice,
  } = useSigra();

  const evaluableExpedientes = expedientes.filter(
    (e) => e.estado !== 'EXCLUIDO_AUTOMATICO'
  );
  const currentExpediente =
    evaluableExpedientes.find(
      (e) => e.id === selectedExpedienteIdForTribunal
    ) ??
    evaluableExpedientes[0] ??
    expedientes[0];

  const exentoBloqueComun = currentExpediente.exentoBloqueComun;
  const exentoEdad41 = currentExpediente.exentoEdad41;

  const commonBlocksForCandidate: ExamBlockName[] = exentoEdad41
    ? [...COMMON_BLOCKS, 'Jyu Kumite (2 min · 41+)']
    : COMMON_BLOCKS;

  const [initialSeconds, setInitialSeconds] = useState(120);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [isRunning, setIsRunning] = useState(false);

  const [activeBlock, setActiveBlock] = useState<ExamBlockName>(
    exentoBloqueComun ? 'Vía Kumite' : 'Kihon'
  );
  const [blockScores, setBlockScores] = useState<
    Record<ExamBlockName, [RubricScore, RubricScore, RubricScore]>
  >(() => ({ ...DEFAULT_BLOCK_SCORES }));

  // Shiai Kumite (2 victorias = APTO) & Repesca Jyu Kumite (+0.3 bono si 1 victoria en 1.er o 2.º Dan)
  const [shiaiCombates, setShiaiCombates] = useState<
    [ShiaiOutcome, ShiaiOutcome, ShiaiOutcome]
  >(['Pendiente', 'Pendiente', 'Pendiente']);
  const [repescaJyuAprobada, setRepescaJyuAprobada] = useState(false);

  const [informeExplicativo, setInformeExplicativo] = useState('');
  const [showInformePrompt, setShowInformePrompt] = useState(false);
  const [emittedActa, setEmittedActa] = useState<ActaOficial | null>(null);

  // Marcador electrónico de competición (Aka Rojo vs Ao Azul)
  const [scoreboardMode, setScoreboardMode] = useState<'Kumite' | 'Kata'>(
    'Kumite'
  );
  const [akaPoints, setAkaPoints] = useState(0);
  const [aoPoints, setAoPoints] = useState(0);
  const [senshuHolder, setSenshuHolder] = useState<'NONE' | 'AKA' | 'AO'>(
    'NONE'
  );
  const [akaChui, setAkaChui] = useState(0);
  const [aoChui, setAoChui] = useState(0);

  useEffect(() => {
    setActiveBlock(exentoBloqueComun ? 'Vía Kumite' : 'Kihon');
    setShiaiCombates(['Pendiente', 'Pendiente', 'Pendiente']);
    setRepescaJyuAprobada(false);
    setInformeExplicativo('');
    setShowInformePrompt(false);
    setEmittedActa(null);
    setAkaPoints(0);
    setAoPoints(0);
    setSenshuHolder('NONE');
    setAkaChui(0);
    setAoChui(0);
  }, [currentExpediente.id, exentoBloqueComun]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const handleSetTimer = (secs: number) => {
    setIsRunning(false);
    setInitialSeconds(secs);
    setSecondsLeft(secs);
  };

  const handleToggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(initialSeconds);
    }
    setIsRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(initialSeconds);
  };

  const minutesStr = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secondsStr = String(secondsLeft % 60).padStart(2, '0');

  const handleScoreCriterion = (criterionIdx: number, score: RubricScore) => {
    setBlockScores((prev) => {
      const currentTuple: [RubricScore, RubricScore, RubricScore] = [
        ...prev[activeBlock],
      ] as [RubricScore, RubricScore, RubricScore];
      currentTuple[criterionIdx] = score;
      return {
        ...prev,
        [activeBlock]: currentTuple,
      };
    });
  };

  // Cálculo Shiai Kumite y Repesca Jyu Kumite
  const shiaiVictorias = shiaiCombates.filter((c) => c === 'Victoria').length;
  const aptoPorShiai = shiaiVictorias >= 2;
  const canUseRepescaJyu =
    shiaiVictorias === 1 &&
    (currentExpediente.gradoAspira === '1.er Dan' ||
      currentExpediente.gradoAspira === '2.º Dan');
  const bonoRepesca = canUseRepescaJyu && repescaJyuAprobada ? 0.3 : 0;

  // Nota técnica base promediando rúbrica del bloque activo + bono
  const scoreMap: Record<RubricScore, number> = {
    'Insuf.': 3.5,
    Adecuado: 6.5,
    'Sobres.': 9.0,
  };
  const relevantBlocks: ExamBlockName[] = [
    ...(exentoBloqueComun ? [] : commonBlocksForCandidate),
    ...(exentoEdad41 ? [] : [activeBlock]),
  ];
  const uniqueBlocks = Array.from(new Set(relevantBlocks));
  const avgScore =
    uniqueBlocks.reduce((acc, blk) => {
      const tup = blockScores[blk] ?? ['Adecuado', 'Adecuado', 'Adecuado'];
      const blkAvg =
        (scoreMap[tup[0]] + scoreMap[tup[1]] + scoreMap[tup[2]]) / 3;
      return acc + blkAvg;
    }, 0) / Math.max(1, uniqueBlocks.length);

  const notaFinalTecnica = Math.min(10, avgScore + bonoRepesca);

  const buildAutoSuspensoReport = (): string => {
    const weakCriteria: string[] = [];
    uniqueBlocks.forEach((blk) => {
      const tup = blockScores[blk];
      if (!tup) return;
      tup.forEach((s, idx) => {
        if (s === 'Insuf.') {
          weakCriteria.push(`${blk}: ${RUBRIC_CRITERIA[idx]}`);
        }
      });
    });
    if (weakCriteria.length > 0) {
      return `Insuficiencia técnica detectada en: ${weakCriteria.join('; ')}.`;
    }
    return `Calificación técnica global insuficiente (${notaFinalTecnica.toFixed(
      2
    )}/10) en los bloques evaluados ante el Tribunal B.`;
  };

  const handleCastVote = (verdict: 'APTO' | 'NO APTO') => {
    if (verdict === 'NO APTO') {
      const finalReport = informeExplicativo.trim() || buildAutoSuspensoReport();
      if (!showInformePrompt && !informeExplicativo.trim()) {
        setInformeExplicativo(finalReport);
        setShowInformePrompt(true);
      }
      const acta = emitActaOficial({
        expedienteId: currentExpediente.id,
        veredicto: 'NO APTO',
        evaluaciones: blockScores,
        shiaiCombates,
        shiaiVictorias,
        repescaJyuKumiteAprobada: repescaJyuAprobada,
        bonoRepescaAplicado: bonoRepesca,
        notaFinalTecnica,
        informeExplicativo: finalReport,
        tatami: 'Tatami 2',
        tribunal: 'Tribunal B',
      });
      setEmittedActa(acta);
      showCenteredNotice(
        `Acta NO APTO emitida (${acta.codigoCsv}) con Informe Explicativo.`,
        'warning'
      );
      return;
    }

    const acta = emitActaOficial({
      expedienteId: currentExpediente.id,
      veredicto: 'APTO',
      evaluaciones: blockScores,
      shiaiCombates,
      shiaiVictorias,
      repescaJyuKumiteAprobada: repescaJyuAprobada,
      bonoRepescaAplicado: bonoRepesca,
      notaFinalTecnica,
      tatami: 'Tatami 2',
      tribunal: 'Tribunal B',
    });
    setEmittedActa(acta);
    setShowInformePrompt(false);
    showCenteredNotice(
      `Acta Oficial APTO emitida (${acta.codigoCsv}).`,
      'success'
    );
  };

  const currentTuple = blockScores[activeBlock] ?? [
    'Adecuado',
    'Adecuado',
    'Adecuado',
  ];

  return (
    <div className="min-h-screen bg-surface-container-low text-on-surface font-body">
      <div className="min-h-screen flex flex-col gap-gutter-md p-gutter-lg max-w-4xl mx-auto">
        {/* Aviso Obligatorio de Prohibición de Grabación */}
        <div
          role="alert"
          className="rounded-md bg-primary text-on-primary px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md shadow-sm"
        >
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-lg shrink-0"
              aria-hidden="true"
            >
              videocam_off
            </span>
            <span className="font-headline text-label-lg uppercase tracking-wide">
              Prohibida la grabación de audio o vídeo en sala
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-body-sm bg-on-primary/15 px-gutter-sm py-gutter-xs rounded">
              SALA OFICIAL FMK
            </span>
            <button
              type="button"
              onClick={() => navigate('avales')}
              className="px-gutter-sm py-gutter-xs rounded border border-on-primary/40 font-body text-label-sm text-on-primary hover:bg-on-primary/15 cursor-pointer"
            >
              Salir de Sala
            </button>
          </div>
        </div>

        {/* Cabecera de Tribunal y Aspirante */}
        <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
          <div className="flex items-center gap-gutter-md">
            <KarateEmblem size="md" />
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                  SIGRA-FMK — Federación Madrileña de Karate
                </span>
                <span className="px-gutter-sm py-0.5 rounded bg-aka text-on-primary font-body text-label-sm">
                  Tatami 2 · Tribunal B
                </span>
                <span className="font-mono text-mono-md text-secondary-container tabular-nums">
                  {currentExpediente.id}
                </span>
                {exentoBloqueComun && (
                  <span className="px-gutter-sm py-0.5 rounded-full bg-gold-container text-on-gold-container font-body text-label-sm">
                    exento_bloque_comun
                  </span>
                )}
                {exentoEdad41 && (
                  <span className="px-gutter-sm py-0.5 rounded-full bg-white/15 text-gold-container font-body text-label-sm">
                    EXENTO_EDAD_41
                  </span>
                )}
              </div>
              <h1 className="font-headline text-headline-md text-on-secondary">
                {currentExpediente.aspiranteNombre} — Aspira a{' '}
                {currentExpediente.gradoAspira}
              </h1>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <div className="bg-surface/95 rounded px-gutter-sm py-1">
                  <KarateBelt grade={currentExpediente.gradoAspira} compact />
                </div>
                <p className="font-body text-body-sm text-secondary-container">
                  Estilo: {currentExpediente.estilo} · Uke:{' '}
                  {currentExpediente.ukeNombre} ({currentExpediente.ukeLicencia})
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs shrink-0">
            <label
              htmlFor="tribunal-candidate-select"
              className="font-body text-label-sm text-gold-container"
            >
              Aspirante en Tatami
            </label>
            <select
              id="tribunal-candidate-select"
              value={currentExpediente.id}
              onChange={(e) => setTribunalExpediente(e.target.value)}
              className="rounded border border-gold-institutional/40 bg-sumi-surface px-gutter-sm py-gutter-xs font-body text-body-sm text-on-secondary focus:border-gold-institutional focus:ring-1 focus:ring-gold-institutional focus:outline-none"
            >
              {evaluableExpedientes.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.id} · {exp.aspiranteNombre}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Tablero Electrónico Oficial de Polideportivo: Marcador AKA vs AO + Cronómetro LED Gigante */}
        <section
          aria-label="Marcador electrónico oficial y cronómetro de sala"
          className="bg-karategi-weave text-on-secondary rounded-md border-2 border-gold-institutional/40 p-gutter-lg shadow-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-white/10 pb-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-gold-institutional"
                aria-hidden="true"
              >
                scoreboard
              </span>
              <span className="font-headline text-title-md text-gold-institutional uppercase tracking-wider">
                Marcador Oficial de Competición · Tatami 2
              </span>
            </div>

            <div className="inline-flex rounded bg-sumi-surface border border-white/15 p-1 gap-1">
              {(['Kumite', 'Kata'] as const).map((mode) => {
                const active = scoreboardMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setScoreboardMode(mode)}
                    className={
                      active
                        ? 'px-gutter-md py-1 rounded-sm bg-gold-institutional text-sumi-bg font-body text-label-md font-bold cursor-pointer'
                        : 'px-gutter-md py-1 rounded-sm text-secondary-container hover:text-on-secondary font-body text-label-md cursor-pointer'
                    }
                  >
                    Modo {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid AKA (Rojo) | CRONO LED GIGANTE | AO (Azul) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
            {/* Panel AKA (Rojo brillante) */}
            <div className="md:col-span-4 rounded-md bg-aka border border-red-400/50 p-gutter-md flex flex-col justify-between gap-gutter-sm shadow-inner">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="px-2 py-0.5 rounded bg-black/35 font-mono text-label-sm font-bold text-white uppercase tracking-wider">
                  AKA · ROJO
                </span>
                {senshuHolder === 'AKA' && (
                  <span className="px-2 py-0.5 rounded bg-gold-institutional text-sumi-bg font-mono text-label-sm font-bold">
                    SENSHU
                  </span>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-gutter-sm">
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-white truncate">
                    {currentExpediente.aspiranteNombre}
                  </span>
                  <span className="font-body text-body-sm text-red-100">
                    {currentExpediente.club}
                  </span>
                </div>
                <span className="font-mono text-5xl font-bold text-white tabular-nums drop-shadow">
                  {scoreboardMode === 'Kumite'
                    ? akaPoints
                    : notaFinalTecnica.toFixed(1)}
                </span>
              </div>

              {scoreboardMode === 'Kumite' ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-gutter-xs border-t border-white/20">
                  {[
                    { label: '+1 Yuko', pts: 1 },
                    { label: '+2 Waza', pts: 2 },
                    { label: '+3 Ippon', pts: 3 },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => {
                        setAkaPoints((p) => p + btn.pts);
                        if (senshuHolder === 'NONE' && aoPoints === 0) {
                          setSenshuHolder('AKA');
                        }
                      }}
                      className="px-2 py-1.5 rounded bg-black/30 hover:bg-black/45 text-white font-mono text-label-sm cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setAkaChui((c) => (c + 1) % 5)}
                    className="px-2 py-1.5 rounded bg-black/25 hover:bg-black/40 text-gold-container font-mono text-label-sm cursor-pointer"
                  >
                    C:{akaChui}
                  </button>
                </div>
              ) : (
                <div className="pt-gutter-xs border-t border-white/20 font-mono text-body-sm text-red-100">
                  Kata Evaluado · {currentExpediente.estilo}
                </div>
              )}
            </div>

            {/* Centro: Cronómetro Digital Gigante LED */}
            <div className="md:col-span-4 rounded-md bg-sumi-bg border-2 border-gold-institutional/50 p-gutter-md flex flex-col items-center justify-between gap-gutter-sm shadow-inner">
              <span className="font-mono text-label-sm text-gold-institutional uppercase tracking-widest">
                CRONÓMETRO OFICIAL
              </span>

              <div
                className={`font-mono text-5xl sm:text-6xl font-bold tracking-wider tabular-nums leading-none py-1 ${
                  secondsLeft === 0
                    ? 'text-aka drop-shadow-[0_0_12px_rgba(220,38,38,0.85)]'
                    : isRunning
                      ? 'text-gold-institutional drop-shadow-[0_0_10px_rgba(234,179,8,0.65)]'
                      : 'text-white'
                }`}
              >
                {minutesStr}:{secondsStr}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 w-full">
                <button
                  type="button"
                  onClick={() => handleSetTimer(120)}
                  className="min-h-[38px] px-2.5 rounded bg-sumi-surface border border-white/15 hover:border-gold-institutional font-mono text-label-sm text-on-secondary cursor-pointer"
                >
                  2:00
                </button>
                <button
                  type="button"
                  onClick={() => handleSetTimer(90)}
                  className="min-h-[38px] px-2.5 rounded bg-sumi-surface border border-white/15 hover:border-gold-institutional font-mono text-label-sm text-on-secondary cursor-pointer"
                >
                  1:30
                </button>
                <button
                  type="button"
                  onClick={() => handleSetTimer(30)}
                  className="min-h-[38px] px-2.5 rounded bg-sumi-surface border border-white/15 hover:border-gold-institutional font-mono text-label-sm text-on-secondary cursor-pointer"
                >
                  0:30
                </button>
              </div>

              <div className="flex items-center gap-2 w-full">
                <button
                  type="button"
                  onClick={handleToggleTimer}
                  className="flex-1 min-h-[44px] px-gutter-md rounded bg-primary text-on-primary font-body text-label-lg inline-flex items-center justify-center gap-1 hover:bg-on-primary-container cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {isRunning ? 'pause' : 'play_arrow'}
                  </span>
                  <span>
                    {isRunning
                      ? 'Pausar'
                      : secondsLeft < initialSeconds && secondsLeft > 0
                        ? 'Reanudar'
                        : 'Iniciar'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  aria-label="Reiniciar cronómetro"
                  className="min-h-[44px] min-w-[44px] rounded border border-white/25 text-on-secondary inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    replay
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAkaPoints(0);
                    setAoPoints(0);
                    setSenshuHolder('NONE');
                    setAkaChui(0);
                    setAoChui(0);
                  }}
                  title="Poner marcador a cero"
                  aria-label="Reiniciar marcador Aka y Ao"
                  className="min-h-[44px] px-2.5 rounded border border-gold-institutional/40 text-gold-institutional font-mono text-label-sm hover:bg-white/10 cursor-pointer"
                >
                  0:0
                </button>
              </div>
            </div>

            {/* Panel AO (Azul cobalto) */}
            <div className="md:col-span-4 rounded-md bg-ao border border-blue-300/50 p-gutter-md flex flex-col justify-between gap-gutter-sm shadow-inner">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="px-2 py-0.5 rounded bg-black/35 font-mono text-label-sm font-bold text-white uppercase tracking-wider">
                  AO · AZUL
                </span>
                {senshuHolder === 'AO' && (
                  <span className="px-2 py-0.5 rounded bg-gold-institutional text-sumi-bg font-mono text-label-sm font-bold">
                    SENSHU
                  </span>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-gutter-sm">
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-white truncate">
                    {scoreboardMode === 'Kata'
                      ? 'Referencia Tribunal'
                      : currentExpediente.ukeNombre}
                  </span>
                  <span className="font-body text-body-sm text-blue-100">
                    {scoreboardMode === 'Kata'
                      ? 'Mínimo Aprobado'
                      : currentExpediente.ukeLicencia}
                  </span>
                </div>
                <span className="font-mono text-5xl font-bold text-white tabular-nums drop-shadow">
                  {scoreboardMode === 'Kumite' ? aoPoints : '6.0'}
                </span>
              </div>

              {scoreboardMode === 'Kumite' ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-gutter-xs border-t border-white/20">
                  {[
                    { label: '+1 Yuko', pts: 1 },
                    { label: '+2 Waza', pts: 2 },
                    { label: '+3 Ippon', pts: 3 },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => {
                        setAoPoints((p) => p + btn.pts);
                        if (senshuHolder === 'NONE' && akaPoints === 0) {
                          setSenshuHolder('AO');
                        }
                      }}
                      className="px-2 py-1.5 rounded bg-black/30 hover:bg-black/45 text-white font-mono text-label-sm cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setAoChui((c) => (c + 1) % 5)}
                    className="px-2 py-1.5 rounded bg-black/25 hover:bg-black/40 text-gold-container font-mono text-label-sm cursor-pointer"
                  >
                    C:{aoChui}
                  </button>
                </div>
              ) : (
                <div className="pt-gutter-xs border-t border-white/20 font-mono text-body-sm text-blue-100">
                  Criterio Técnico Oficial FMK
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Esquema Visual Oficial del Tatami en Sala */}
        <TatamiMap
          tatamiName="Tatami 2"
          tribunalName="Tribunal B"
          akaName={currentExpediente.aspiranteNombre}
          aoName={currentExpediente.ukeNombre}
          activeMode={scoreboardMode}
        />

        {/* Evaluación por Bloques */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
          {!exentoBloqueComun ? (
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <span className="font-body text-label-md text-secondary uppercase">
                  Bloque Común
                </span>
                {exentoEdad41 && (
                  <span className="font-body text-body-sm text-secondary">
                    Incluye Jyu Kumite (2 min) obligatorio por regla 41+
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
                {commonBlocksForCandidate.map((block) => {
                  const isSelected = activeBlock === block;
                  return (
                    <button
                      key={block}
                      type="button"
                      onClick={() => {
                        setActiveBlock(block);
                        if (block === 'Jyu Kumite (2 min · 41+)') {
                          handleSetTimer(120);
                        }
                      }}
                      className={
                        isSelected
                          ? 'min-h-[48px] px-gutter-sm rounded bg-secondary text-on-secondary font-body text-label-lg cursor-pointer'
                          : 'min-h-[48px] px-gutter-sm rounded border border-outline-variant bg-surface-container-low text-on-surface font-body text-label-lg hover:bg-surface-container cursor-pointer'
                      }
                    >
                      {block}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded bg-gold-container/40 border border-gold-institutional p-gutter-md font-body text-body-md text-on-gold-container">
              <strong>Bloque Común EXENTO:</strong> Cinturón Negro anterior al
              01/01/1998. El aspirante accede directamente al Bloque Específico.
            </div>
          )}

          {!exentoEdad41 ? (
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <span className="font-body text-label-md text-primary uppercase">
                Bloque Específico
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {SPECIFIC_BLOCKS.map((block) => {
                  const isSelected = activeBlock === block;
                  return (
                    <button
                      key={block}
                      type="button"
                      onClick={() => setActiveBlock(block)}
                      className={
                        isSelected
                          ? 'min-h-[48px] px-gutter-md rounded bg-secondary text-on-secondary font-body text-label-lg cursor-pointer'
                          : 'min-h-[48px] px-gutter-md rounded border border-outline-variant bg-surface-container-low text-on-surface font-body text-label-lg hover:bg-surface-container cursor-pointer'
                      }
                    >
                      {block}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded bg-secondary-container border border-secondary/30 p-gutter-md font-body text-body-md text-on-secondary-container">
              <strong>Bloque Específico Oculto / Bloqueado (EXENTO_EDAD_41):</strong>{' '}
              Evaluación sustituida por el combate de Jyu Kumite (2 min) en el
              Bloque Común.
            </div>
          )}
        </section>

        {/* Rúbrica de Criterios de Valoración */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <h2 className="font-headline text-title-lg text-on-surface">
              Rúbrica de Valoración —{' '}
              <span className="text-primary">{activeBlock}</span>
            </h2>
            <span className="font-mono text-body-sm text-secondary font-bold tabular-nums">
              Nota técnica estimada: {notaFinalTecnica.toFixed(2)} / 10
              {bonoRepesca > 0 ? ' (+0.30 bono)' : ''}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {RUBRIC_CRITERIA.map((criterion, idx) => (
              <div
                key={criterion}
                className="p-gutter-md rounded border border-outline-variant bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
              >
                <span className="font-body text-title-md text-on-surface">
                  {criterion}
                </span>
                <div className="grid grid-cols-3 gap-gutter-xs">
                  {(['Insuf.', 'Adecuado', 'Sobres.'] as RubricScore[]).map(
                    (scoreOption) => {
                      const active = currentTuple[idx] === scoreOption;
                      return (
                        <button
                          key={scoreOption}
                          type="button"
                          onClick={() => handleScoreCriterion(idx, scoreOption)}
                          className={
                            active
                              ? 'min-h-[48px] px-gutter-md rounded bg-secondary text-on-secondary font-body text-label-md cursor-pointer'
                              : 'min-h-[48px] px-gutter-md rounded border border-outline-variant bg-surface font-body text-label-md hover:bg-surface-container cursor-pointer'
                          }
                        >
                          {scoreOption}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registro de Combates Shiai Kumite y Repesca Jyu Kumite (UAT-05) */}
        {!exentoEdad41 && (
          <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <h2 className="font-headline text-title-lg text-on-surface">
                Combates de Shiai Kumite y Repesca Jyu Kumite
              </h2>
              {aptoPorShiai ? (
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm">
                  2 Victorias = APTO Shiai Kumite
                </span>
              ) : (
                <span className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                  Victorias: {shiaiVictorias} / 3
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-sm"
                >
                  <span className="font-body text-label-md text-on-surface">
                    Combate Shiai {idx + 1}
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-xs">
                    {(['Pendiente', 'Victoria', 'Derrota'] as ShiaiOutcome[]).map(
                      (outcome) => {
                        const active = shiaiCombates[idx] === outcome;
                        const activeStyle =
                          outcome === 'Victoria'
                            ? 'bg-success text-on-success'
                            : outcome === 'Derrota'
                              ? 'bg-error text-on-error'
                              : 'bg-secondary text-on-secondary';
                        return (
                          <button
                            key={outcome}
                            type="button"
                            onClick={() => {
                              setShiaiCombates((prev) => {
                                const next = [...prev] as [
                                  ShiaiOutcome,
                                  ShiaiOutcome,
                                  ShiaiOutcome,
                                ];
                                next[idx] = outcome;
                                return next;
                              });
                            }}
                            className={`min-h-[40px] px-gutter-xs rounded font-body text-label-sm cursor-pointer ${
                              active
                                ? activeStyle
                                : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                            }`}
                          >
                            {outcome === 'Pendiente'
                              ? 'Pend.'
                              : outcome === 'Victoria'
                                ? 'Vic.'
                                : 'Der.'}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Repesca Jyu Kumite (+0.3 bono si 1 victoria en 1.er o 2.º Dan) */}
            <div className="border-t border-outline-variant pt-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface">
                  Repesca de Jyu Kumite (Bono +0.3 en 1.er y 2.º Dan con 1 victoria)
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {canUseRepescaJyu
                    ? 'Habilitada: aspirante con 1 victoria en Shiai Kumite.'
                    : 'Disponible automáticamente al registrar exactamente 1 victoria en 1.er o 2.º Dan.'}
                </span>
              </div>
              <label className="inline-flex items-center gap-gutter-sm cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  disabled={!canUseRepescaJyu}
                  checked={canUseRepescaJyu && repescaJyuAprobada}
                  onChange={(e) => setRepescaJyuAprobada(e.target.checked)}
                  className="rounded border-outline text-primary focus:ring-primary disabled:opacity-40"
                />
                <span className="font-body text-label-md text-on-surface">
                  Repesca Superada (+0.3)
                </span>
              </label>
            </div>
          </section>
        )}

        {/* Informe Explicativo (para suspenso NO APTO) + Votación APTO / NO APTO */}
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="informe-explicativo"
              className="font-body text-label-md text-on-surface"
            >
              Informe Explicativo del Tribunal (obligatorio en caso de NO APTO)
            </label>
            <textarea
              id="informe-explicativo"
              rows={2}
              value={informeExplicativo}
              onChange={(e) => setInformeExplicativo(e.target.value)}
              placeholder="Indique los motivos técnicos objetivos si la calificación final es NO APTO..."
              className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => handleCastVote('APTO')}
              className="min-h-[64px] rounded-md bg-success text-on-success font-headline text-headline-md inline-flex items-center justify-center gap-gutter-sm hover:opacity-95 active:scale-[0.99] cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>APTO</span>
            </button>
            <button
              type="button"
              onClick={() => handleCastVote('NO APTO')}
              className="min-h-[64px] rounded-md bg-primary text-on-primary font-headline text-headline-md inline-flex items-center justify-center gap-gutter-sm hover:bg-on-primary-container active:scale-[0.99] cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
              >
                cancel
              </span>
              <span>NO APTO</span>
            </button>
          </div>

          {emittedActa && (
            <div className="border border-gold-institutional bg-gold-container/40 rounded-md p-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-sm text-on-gold-container uppercase">
                  Acta Oficial Emitida
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    Calificación: {emittedActa.veredicto} — {emittedActa.estilo}
                  </h3>
                  <KarateBelt grade={emittedActa.grado} compact />
                </div>
                <p className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  Código CSV: {emittedActa.codigoCsv} · Nota técnica:{' '}
                  {emittedActa.notaFinalTecnica.toFixed(2)}
                </p>
                {emittedActa.veredicto === 'NO APTO' &&
                  emittedActa.informeExplicativo && (
                    <p className="font-body text-body-sm text-on-error-container bg-error-container/60 rounded p-gutter-sm mt-gutter-xs">
                      <strong>Informe Explicativo:</strong>{' '}
                      {emittedActa.informeExplicativo}
                    </p>
                  )}
                <button
                  type="button"
                  onClick={() => navigate('actas')}
                  className="self-start mt-gutter-xs font-body text-label-sm text-secondary underline cursor-pointer"
                >
                  Ver acta registrada en Tribunales y Actas →
                </button>
              </div>
              {/* QR de Verificación Oficial */}
              <div className="bg-surface p-gutter-sm rounded border border-outline-variant shrink-0 flex flex-col items-center gap-gutter-xs">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-label="Código QR de Acta Oficial"
                >
                  <rect
                    x="2"
                    y="2"
                    width="7"
                    height="7"
                    stroke="#0D1C2F"
                    strokeWidth="2"
                  />
                  <rect x="4.5" y="4.5" width="2" height="2" fill="#0D1C2F" />
                  <rect
                    x="15"
                    y="2"
                    width="7"
                    height="7"
                    stroke="#0D1C2F"
                    strokeWidth="2"
                  />
                  <rect x="17.5" y="4.5" width="2" height="2" fill="#0D1C2F" />
                  <rect
                    x="2"
                    y="15"
                    width="7"
                    height="7"
                    stroke="#0D1C2F"
                    strokeWidth="2"
                  />
                  <rect x="4.5" y="17.5" width="2" height="2" fill="#0D1C2F" />
                  <rect x="11" y="11" width="3" height="3" fill="#B91C1C" />
                  <rect x="15" y="15" width="3" height="3" fill="#0D1C2F" />
                  <rect x="19" y="19" width="3" height="3" fill="#0D1C2F" />
                  <rect x="15" y="19" width="2" height="3" fill="#0D1C2F" />
                  <rect x="19" y="14" width="3" height="2" fill="#0D1C2F" />
                </svg>
                <span className="font-mono text-body-sm text-on-surface-variant">
                  QR CSV
                </span>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
