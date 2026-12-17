import React, { useEffect, useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { KARATE_STYLES } from '../data/normativa';
import {
  evaluateNormativeRules,
  formatEuro,
} from '../services/normativeEngine';
import {
  DanGrade,
  ExpedienteDocs,
  KarateStyleName,
  NormativeConditionsInput,
} from '../types/sigra';
import { InstitutionalSidebar } from './InstitutionalSidebar';
import { KarateBelt } from './KarateBelt';
import { KarateEmblem } from './KarateEmblem';

export const KaratecaPortalScreen: React.FC = () => {
  const {
    screen,
    user,
    convocatorias,
    expedientes,
    actas,
    draftPrefill,
    submitExamRequest,
    navigate,
  } = useSigra();

  const userExpediente = expedientes.find(
    (e) =>
      e.aspiranteLicencia === user.licenciaFmk ||
      e.aspiranteNombre === user.nombre
  );

  const [selectedConvId, setSelectedConvId] = useState<string>(
    convocatorias[0]?.id ?? 'CONV-2026-DIC'
  );
  const [fechaSolicitudIso, setFechaSolicitudIso] =
    useState<string>('2026-11-10');
  const [gradoAspira, setGradoAspira] = useState<DanGrade>(
    draftPrefill.gradoAspira
  );
  const [estilo, setEstilo] = useState<KarateStyleName>(
    user.estilo ?? draftPrefill.estilo
  );
  const [ukeNombre, setUkeNombre] = useState(
    userExpediente?.ukeNombre ?? 'Javier Ortega Blanco'
  );
  const [ukeLicencia, setUkeLicencia] = useState(
    userExpediente?.ukeLicencia ?? 'FMK-28-03810'
  );

  const [conditions, setConditions] = useState<NormativeConditionsInput>({
    fechaNacimiento: user.fechaNacimiento || '2002-05-14',
    fechaObtencionCN: user.fechaObtencionCN || '2021-06-12',
    fechaUltimoNoApto: '',
    repetidorSoloEspecificoCN: false,
    campeonMundialEuropeo: false,
    bonoAplazamiento15Dias: false,
    repetidorDentro1Anio: false,
    campeonEspanaMadrid: false,
  });

  const [tutorNombre, setTutorNombre] = useState('');
  const [tutorDni, setTutorDni] = useState('');
  const [tutorTelefono, setTutorTelefono] = useState('');

  const [docs, setDocs] = useState<ExpedienteDocs>(
    userExpediente?.documentos ?? {
      dniCargado: true,
      dniArchivo: 'dni_mendoza_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: false,
      pagoArchivo: 'Pendiente de adjuntar (PDF/JPG)',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    }
  );
  const [submittedResultId, setSubmittedResultId] = useState<string | null>(null);

  useEffect(() => {
    setGradoAspira(draftPrefill.gradoAspira);
    setEstilo(draftPrefill.estilo);
  }, [draftPrefill]);

  const activeConvocatoria =
    convocatorias.find((c) => c.id === selectedConvId) ?? convocatorias[0];

  const normative = evaluateNormativeRules({
    gradoAspira,
    convocatoria: activeConvocatoria,
    fechaSolicitudIso,
    conditions,
  });

  const currentStyleInfo = KARATE_STYLES.find((s) => s.nombre === estilo);
  const recommendedKatas =
    currentStyleInfo?.programas[gradoAspira]?.katas ?? [];

  const handleFileInput = (
    field: 'pago' | 'medica',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (field === 'pago') {
      setDocs((prev) => ({
        ...prev,
        pagoCargado: true,
        pagoArchivo: file.name,
      }));
    } else {
      setDocs((prev) => ({
        ...prev,
        dispensaMedicaCargada: true,
        dispensaMedicaArchivo: file.name,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const exp = submitExamRequest({
      convocatoriaId: activeConvocatoria.id,
      fechaSolicitudIso,
      gradoAspira,
      estilo,
      ukeNombre,
      ukeLicencia,
      documentos: docs,
      conditions,
      tutorLegal: normative.requiereTutorLegal
        ? {
            nombre: tutorNombre,
            dni: tutorDni,
            telefono: tutorTelefono,
          }
        : undefined,
    });
    setSubmittedResultId(exp.id);
  };

  const currentStatus = userExpediente?.estado ?? 'BORRADOR_ACTIVO';
  const statusBadgeClasses =
    currentStatus === 'ADMITIDO'
      ? 'bg-success-container text-on-success-container'
      : currentStatus === 'PENDIENTE_AVAL_ENTRENADOR'
        ? 'bg-warning-container text-on-warning-container'
        : currentStatus === 'EXCLUIDO_AUTOMATICO'
          ? 'bg-error-container text-on-error-container'
          : 'bg-secondary-container text-on-secondary-container';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container-low">
      <InstitutionalSidebar variant="karateca" />

      <main className="flex-1 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg max-w-6xl">
        {/* Sub-vista: INICIO */}
        {screen === 'karateca-inicio' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — Federación Madrileña de Karate
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Bienvenido, {user.nombre}
                  </h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('karateca-solicitud')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  assignment_add
                </span>
                <span>Ir a Solicitud de Examen</span>
              </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Grado y Cinturón Actual
                  </h2>
                  <span className="material-symbols-outlined text-gold-institutional" aria-hidden="true">
                    military_tech
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <KarateBelt grade={user.gradoActual} />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Estilo principal: {user.estilo}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {user.homologacionRfek}
                </p>
              </article>

              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Licencias Acumuladas
                  </h2>
                  <span className="material-symbols-outlined text-sumi-bg" aria-hidden="true">
                    workspace_premium
                  </span>
                </header>
                <p className="font-headline text-headline-md text-on-surface tabular-nums">
                  {user.temporadas} Temporadas
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {user.rangoTemporadas}
                </p>
              </article>

              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Expediente Activo
                  </h2>
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    folder_open
                  </span>
                </header>
                <div>
                  <span
                    className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${statusBadgeClasses}`}
                  >
                    {currentStatus}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {userExpediente?.id ?? 'Sin solicitud'} · {user.club}
                </p>
              </article>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
              <article className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Convocatorias Registradas
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  {convocatorias.map((conv) => (
                    <div
                      key={conv.id}
                      className="p-gutter-md rounded border border-outline-variant bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-label-lg text-on-surface">
                          {conv.titulo}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          Examen: {conv.fechaExamenDisplay} {conv.horaExamenDisplay} · Cierre:{' '}
                          {conv.fechaCierreDisplay} ({conv.estado})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedConvId(conv.id);
                          navigate('karateca-solicitud');
                        }}
                        className="px-gutter-md py-gutter-xs rounded bg-sumi-bg text-on-secondary font-body text-label-md hover:bg-sumi-surface shrink-0 cursor-pointer"
                      >
                        Seleccionar
                      </button>
                    </div>
                  ))}
                </div>
              </article>

              <article className="lg:col-span-5 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Accesos Rápidos Normativos
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => navigate('catalogo')}
                    className="p-gutter-md rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left flex items-center justify-between gap-gutter-sm cursor-pointer"
                  >
                    <div>
                      <span className="block font-body text-label-lg text-on-surface">
                        Catálogo de los 9 Estilos
                      </span>
                      <span className="block font-body text-body-sm text-on-surface-variant">
                        Insignias, Embusen y temario teórico por grado
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-primary">
                      arrow_forward
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('karateca-curriculum')}
                    className="p-gutter-md rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left flex items-center justify-between gap-gutter-sm cursor-pointer"
                  >
                    <div>
                      <span className="block font-body text-label-lg text-on-surface">
                        Historial de Cinturones y Actas
                      </span>
                      <span className="block font-body text-body-sm text-on-surface-variant">
                        Verificación RFEK y certificados CSV
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-primary">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            </section>
          </>
        )}

        {/* Sub-vista: MI CURRÍCULUM Y LICENCIAS */}
        {screen === 'karateca-curriculum' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — Federación Madrileña de Karate
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Mi Currículum y Cinturones
                  </h1>
                </div>
              </div>
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-sumi-surface border border-gold-institutional/40">
                <span className="material-symbols-outlined text-gold-institutional" aria-hidden="true">
                  badge
                </span>
                <span className="font-mono text-body-md text-on-secondary tabular-nums">
                  {user.licenciaFmk}
                </span>
              </div>
            </header>

            <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-title-lg text-on-surface">
                Progresión de Grados y Licencias Homologadas (2020 – 2026)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr>
                      <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                        Temporada
                      </th>
                      <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                        N.º Licencia
                      </th>
                      <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                        Club Adscrito
                      </th>
                      <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                        Cinturón (Obi)
                      </th>
                      <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant text-right">
                        Estado
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {[
                      { year: '2026', grado: user.gradoActual },
                      { year: '2025', grado: user.gradoActual },
                      { year: '2024', grado: user.gradoActual },
                      { year: '2023', grado: '1.er Dan' },
                      { year: '2022', grado: 'Cinturón Marrón (1.er Kyu)' },
                      { year: '2021', grado: 'Cinturón Azul (2.º Kyu)' },
                      { year: '2020', grado: 'Cinturón Verde (3.er Kyu)' },
                    ].map((row) => (
                      <tr key={row.year} className="hover:bg-surface-container-low">
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-on-surface tabular-nums">
                          {row.year}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-mono text-body-sm text-on-surface-variant tabular-nums">
                          {user.licenciaFmk}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-on-surface">
                          {user.club}
                        </td>
                        <td className="px-gutter-md py-gutter-sm">
                          <KarateBelt grade={row.grado} compact />
                        </td>
                        <td className="px-gutter-md py-gutter-sm text-right">
                          <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm">
                            Homologada RFEK
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {actas.length > 0 && (
              <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Actas y Certificados Emitidos (CSV)
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  {actas.map((acta) => (
                    <div
                      key={acta.id}
                      className="p-gutter-md rounded border border-gold-institutional bg-gold-container/30 flex flex-col gap-gutter-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-headline text-title-md text-on-surface">
                            {acta.aspiranteNombre} — {acta.estilo}
                          </span>
                          <KarateBelt grade={acta.grado} compact />
                          <span className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                            {acta.codigoCsv} · {acta.fechaEmision}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm self-start sm:self-auto ${
                            acta.veredicto === 'APTO'
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-error-container text-on-error-container'
                          }`}
                        >
                          {acta.veredicto}
                        </span>
                      </div>
                      {acta.veredicto === 'NO APTO' && acta.informeExplicativo && (
                        <p className="font-body text-body-sm text-on-error-container bg-error-container/50 rounded p-gutter-sm mt-gutter-xs">
                          Informe del Tribunal: {acta.informeExplicativo}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Sub-vista principal: NUEVA SOLICITUD DE EXAMEN */}
        {screen === 'karateca-solicitud' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — {activeConvocatoria.titulo}
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Solicitud de Examen de Grado
                  </h1>
                </div>
              </div>
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-sumi-surface border border-gold-institutional/40 shrink-0">
                <span className="material-symbols-outlined text-gold-institutional" aria-hidden="true">
                  schedule
                </span>
                <span className="font-body text-body-md text-on-secondary tabular-nums">
                  Cierre (-35d):{' '}
                  <strong className="text-gold-institutional">
                    {activeConvocatoria.fechaCierreDisplay}
                  </strong>
                </span>
              </div>
            </header>

            {/* Tarjetas KPI */}
            <section
              aria-label="Indicadores del karateca"
              className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch"
            >
              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Cinturón Actual
                  </h2>
                  <span className="material-symbols-outlined text-gold-institutional" aria-hidden="true">
                    military_tech
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <KarateBelt grade={user.gradoActual} />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Estilo: {user.estilo}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {user.homologacionRfek}
                </p>
              </article>

              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Licencias Acumuladas
                  </h2>
                  <span className="material-symbols-outlined text-sumi-bg" aria-hidden="true">
                    workspace_premium
                  </span>
                </header>
                <p className="font-headline text-headline-md text-on-surface tabular-nums">
                  {user.temporadas} Temporadas
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {user.rangoTemporadas}
                </p>
              </article>

              <article className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-body text-label-md text-on-surface-variant uppercase">
                    Estado del Expediente
                  </h2>
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    folder_open
                  </span>
                </header>
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <span
                    className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${statusBadgeClasses}`}
                  >
                    {currentStatus}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {user.club}
                </p>
              </article>
            </section>

            {/* Formulario Interactivo con Motor Normativo FMK */}
            <form
              id="exam-form"
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
              onSubmit={handleSubmit}
            >
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                {/* Motor Normativo */}
                <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Motor Normativo — Validación Automática
                    </h2>
                    {normative.estadoResultante === 'EXCLUIDO_AUTOMATICO' ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-error-container text-on-error-container font-body text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          block
                        </span>
                        <span>EXCLUIDO_AUTOMATICO</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          check_circle
                        </span>
                        <span>Apto para {gradoAspira}</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Convocatoria Destino (Regla 35 días)
                      </span>
                      <select
                        value={selectedConvId}
                        onChange={(e) => setSelectedConvId(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        {convocatorias.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.titulo} (Cierre: {c.fechaCierreDisplay})
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Fecha de Presentación de Solicitud
                      </span>
                      <input
                        type="date"
                        value={fechaSolicitudIso}
                        onChange={(e) => setFechaSolicitudIso(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Fecha de Nacimiento del Aspirante
                      </span>
                      <input
                        type="date"
                        required
                        value={conditions.fechaNacimiento}
                        onChange={(e) =>
                          setConditions((prev) => ({
                            ...prev,
                            fechaNacimiento: e.target.value,
                          }))
                        }
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Fecha Obtención Cinturón Negro
                      </span>
                      <input
                        type="date"
                        value={conditions.fechaObtencionCN}
                        onChange={(e) =>
                          setConditions((prev) => ({
                            ...prev,
                            fechaObtencionCN: e.target.value,
                          }))
                        }
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-md text-on-surface">
                      Fecha Último NO APTO (si aplica — Carencia 90 días)
                    </span>
                    <input
                      type="date"
                      value={conditions.fechaUltimoNoApto}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          fechaUltimoNoApto: e.target.value,
                        }))
                      }
                      className="w-full sm:w-1/2 rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                    <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Edad al Día del Examen
                      </span>
                      <span className="font-headline text-title-md text-on-surface tabular-nums">
                        {normative.edadEnExamen} años (Mín.{' '}
                        {normative.edadMinimaRequerida})
                      </span>
                      <span
                        className={`font-body text-label-sm ${
                          normative.cumpleEdadMinima ? 'text-success' : 'text-error'
                        }`}
                      >
                        {normative.cumpleEdadMinima
                          ? 'Cumple edad mínima'
                          : 'Edad insuficiente'}
                      </span>
                    </div>

                    <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Plazo 35 días previos
                      </span>
                      <span className="font-headline text-title-md text-on-surface tabular-nums">
                        Cierre: {activeConvocatoria.fechaCierreDisplay}
                      </span>
                      <span
                        className={`font-body text-label-sm ${
                          normative.fueraDePlazo35Dias ? 'text-error' : 'text-success'
                        }`}
                      >
                        {normative.fueraDePlazo35Dias
                          ? 'Fuera de plazo (EXCLUIDO_AUTOMATICO)'
                          : 'Dentro de plazo oficial'}
                      </span>
                    </div>

                    <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Carencia de 90 días
                      </span>
                      <span className="font-headline text-title-md text-on-surface tabular-nums">
                        {normative.diasDesdeNoApto !== null
                          ? `${normative.diasDesdeNoApto} días`
                          : 'Sin intentos previos'}
                      </span>
                      <span
                        className={`font-body text-label-sm ${
                          normative.bloqueadoCarencia90
                            ? 'text-error'
                            : 'text-success'
                        }`}
                      >
                        {normative.bloqueadoCarencia90
                          ? 'Bloqueado (< 90 días)'
                          : 'Sin penalización activa'}
                      </span>
                    </div>
                  </div>

                  {normative.exentoBloqueComun && (
                    <div className="rounded border border-gold-institutional bg-gold-container/50 text-on-gold-container p-gutter-md flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                        verified
                      </span>
                      <span className="font-body text-body-md">
                        <strong>exento_bloque_comun = TRUE:</strong> Cinturón Negro
                        obtenido antes del 01/01/1998. Accede directamente al Bloque
                        Específico.
                      </span>
                    </div>
                  )}

                  {normative.exentoEdad41 && (
                    <div className="rounded border border-sumi-bg bg-secondary-container text-on-secondary-container p-gutter-md flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                        shield_person
                      </span>
                      <span className="font-body text-body-md">
                        <strong>EXENTO_EDAD_41:</strong> Aspirante con 41 años o más.
                        El Bloque Específico queda oculto/exento y se añade 1 combate de{' '}
                        <strong>Jyu Kumite (2 min)</strong> en el Bloque Común.
                      </span>
                    </div>
                  )}

                  {normative.motivoExclusion && (
                    <div
                      role="alert"
                      className="rounded border border-error bg-error-container text-on-error-container p-gutter-md flex items-center gap-gutter-sm"
                    >
                      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                        warning
                      </span>
                      <span className="font-body text-body-md">
                        <strong>Exclusión Normativa Automática:</strong>{' '}
                        {normative.motivoExclusion}
                      </span>
                    </div>
                  )}

                  {normative.requiereTutorLegal && (
                    <div className="border border-warning bg-warning-container/40 rounded p-gutter-md flex flex-col gap-gutter-md">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="material-symbols-outlined text-warning" aria-hidden="true">
                          family_restroom
                        </span>
                        <h3 className="font-headline text-title-md text-on-warning-container">
                          Autorización Obligatoria de Tutor Legal (Menor de 18 años)
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-body text-label-sm text-on-surface">
                            Nombre Completo del Tutor
                          </span>
                          <input
                            type="text"
                            required
                            value={tutorNombre}
                            onChange={(e) => setTutorNombre(e.target.value)}
                            placeholder="Nombre y apellidos"
                            className="w-full rounded border border-outline-variant bg-surface px-gutter-sm py-gutter-xs text-body-md text-on-surface"
                          />
                        </label>
                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-body text-label-sm text-on-surface">
                            DNI / NIE del Tutor
                          </span>
                          <input
                            type="text"
                            required
                            value={tutorDni}
                            onChange={(e) => setTutorDni(e.target.value)}
                            placeholder="Ej. 12345678Z"
                            className="w-full rounded border border-outline-variant bg-surface px-gutter-sm py-gutter-xs font-mono text-body-md text-on-surface"
                          />
                        </label>
                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-body text-label-sm text-on-surface">
                            Teléfono de Contacto
                          </span>
                          <input
                            type="tel"
                            required
                            value={tutorTelefono}
                            onChange={(e) => setTutorTelefono(e.target.value)}
                            placeholder="600 000 000"
                            className="w-full rounded border border-outline-variant bg-surface px-gutter-sm py-gutter-xs font-mono text-body-md text-on-surface"
                          />
                        </label>
                      </div>
                    </div>
                  )}
                </section>

                {/* Selección Técnica: Grado (con Cinturón Gráfico), Estilo y Katas */}
                <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Datos Técnicos del Examen
                    </h2>
                    <KarateBelt grade={gradoAspira} compact />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Grado al que Aspira
                      </span>
                      <select
                        id="target-grade"
                        value={gradoAspira}
                        onChange={(e) =>
                          setGradoAspira(e.target.value as DanGrade)
                        }
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        <option value="Cinturón Negro">
                          Cinturón Negro (Mín. 12 años) — 120,00 €
                        </option>
                        <option value="1.er Dan">
                          Cinturón Negro 1.er Dan (Mín. 16 años) — 120,00 €
                        </option>
                        <option value="2.º Dan">
                          Cinturón Negro 2.º Dan (Mín. 18 años) — 150,00 €
                        </option>
                        <option value="3.er Dan">
                          Cinturón Negro 3.er Dan (Mín. 21 años) — 180,00 €
                        </option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Estilo de Karate (9 Reconocidos)
                      </span>
                      <select
                        id="karate-style"
                        value={estilo}
                        onChange={(e) =>
                          setEstilo(e.target.value as KarateStyleName)
                        }
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        {KARATE_STYLES.map((s) => (
                          <option key={s.nombre} value={s.nombre}>
                            {s.nombre}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                      <span className="font-body text-label-md text-on-surface">
                        Katas Recomendados para {estilo} ({gradoAspira})
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('catalogo')}
                        className="font-body text-label-sm text-primary hover:underline cursor-pointer"
                      >
                        Ver Embusen en Catálogo Normativo
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {recommendedKatas.map((kata) => (
                        <span
                          key={kata}
                          className="px-gutter-sm py-gutter-xs rounded bg-surface border border-outline-variant font-body text-body-sm text-on-surface"
                        >
                          {kata}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Ayudante Designado (Uke)
                      </span>
                      <input
                        type="text"
                        required
                        value={ukeNombre}
                        onChange={(e) => setUkeNombre(e.target.value)}
                        placeholder="Nombre completo del Uke"
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-md text-on-surface">
                        Licencia FMK del Uke
                      </span>
                      <input
                        type="text"
                        required
                        value={ukeLicencia}
                        onChange={(e) => setUkeLicencia(e.target.value)}
                        placeholder="FMK-28-XXXXX"
                        className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                  </div>
                </section>

                {/* Carga de Documentos */}
                <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Documentación Obligatoria y Opcional
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="border border-outline-variant rounded p-gutter-md flex items-center justify-between gap-gutter-sm bg-surface-container-low">
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span className="material-symbols-outlined text-success shrink-0" aria-hidden="true">
                          task
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-label-md text-on-surface">
                            DNI / NIE en vigor
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {docs.dniArchivo}
                          </span>
                        </div>
                      </div>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm shrink-0">
                        Cargado
                      </span>
                    </div>

                    <div className="border border-outline-variant rounded p-gutter-md flex items-center justify-between gap-gutter-sm bg-surface-container-low">
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span className="material-symbols-outlined text-success shrink-0" aria-hidden="true">
                          task
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-label-md text-on-surface">
                            Licencia Federativa
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {docs.licenciaArchivo}
                          </span>
                        </div>
                      </div>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm shrink-0">
                        Cargado
                      </span>
                    </div>

                    <div
                      className={`rounded p-gutter-md flex items-center justify-between gap-gutter-sm ${
                        docs.pagoCargado
                          ? 'border border-outline-variant bg-surface-container-low'
                          : 'border border-dashed border-outline bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span
                          className={`material-symbols-outlined shrink-0 ${
                            docs.pagoCargado ? 'text-success' : 'text-primary'
                          }`}
                          aria-hidden="true"
                        >
                          {docs.pagoCargado ? 'task' : 'upload_file'}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-label-md text-on-surface">
                            Justificante de Pago
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {docs.pagoArchivo}
                          </span>
                        </div>
                      </div>
                      {docs.pagoCargado ? (
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm shrink-0">
                          Cargado
                        </span>
                      ) : (
                        <label className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low font-body text-label-sm text-on-surface hover:bg-surface-container cursor-pointer shrink-0">
                          <span>Adjuntar</span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="sr-only"
                            onChange={(e) => handleFileInput('pago', e)}
                          />
                        </label>
                      )}
                    </div>

                    <div
                      className={`rounded p-gutter-md flex items-center justify-between gap-gutter-sm ${
                        docs.dispensaMedicaCargada
                          ? 'border border-outline-variant bg-surface-container-low'
                          : 'border border-dashed border-outline bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span
                          className={`material-symbols-outlined shrink-0 ${
                            docs.dispensaMedicaCargada
                              ? 'text-success'
                              : 'text-sumi-bg'
                          }`}
                          aria-hidden="true"
                        >
                          {docs.dispensaMedicaCargada
                            ? 'task'
                            : 'medical_information'}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-label-md text-on-surface">
                            Dispensa Médica
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {docs.dispensaMedicaArchivo}
                          </span>
                        </div>
                      </div>
                      {docs.dispensaMedicaCargada ? (
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm shrink-0">
                          Cargado
                        </span>
                      ) : (
                        <label className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low font-body text-label-sm text-on-surface hover:bg-surface-container cursor-pointer shrink-0">
                          <span>Adjuntar</span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="sr-only"
                            onChange={(e) => handleFileInput('medica', e)}
                          />
                        </label>
                      )}
                    </div>
                  </div>
                </section>
              </div>

              {/* Columna Derecha: Cálculo Automático de Cuota (UAT-07) */}
              <aside className="lg:col-span-4 bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Cálculo Automático de Cuota (UAT-07)
                </h2>

                <fieldset className="flex flex-col gap-gutter-xs">
                  <legend className="font-body text-label-md text-on-surface-variant mb-gutter-xs">
                    Supuestos Normativos de Exención / Bonificación
                  </legend>

                  <label className="flex items-start gap-gutter-sm p-gutter-xs rounded hover:bg-surface-container-low cursor-pointer">
                    <input
                      type="checkbox"
                      checked={conditions.repetidorSoloEspecificoCN}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          repetidorSoloEspecificoCN: e.target.checked,
                        }))
                      }
                      className="mt-1 rounded border-outline text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Repetidor solo de Bloque Específico CN (100%)
                    </span>
                  </label>

                  <label className="flex items-start gap-gutter-sm p-gutter-xs rounded hover:bg-surface-container-low cursor-pointer">
                    <input
                      type="checkbox"
                      checked={conditions.campeonMundialEuropeo}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          campeonMundialEuropeo: e.target.checked,
                        }))
                      }
                      className="mt-1 rounded border-outline text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Campeón Mundial / Europeo (100%)
                    </span>
                  </label>

                  <label className="flex items-start gap-gutter-sm p-gutter-xs rounded hover:bg-surface-container-low cursor-pointer">
                    <input
                      type="checkbox"
                      checked={conditions.bonoAplazamiento15Dias}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          bonoAplazamiento15Dias: e.target.checked,
                        }))
                      }
                      className="mt-1 rounded border-outline text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Bono por aplazamiento &le; 15 días (100%)
                    </span>
                  </label>

                  <label className="flex items-start gap-gutter-sm p-gutter-xs rounded hover:bg-surface-container-low cursor-pointer">
                    <input
                      type="checkbox"
                      checked={conditions.repetidorDentro1Anio}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          repetidorDentro1Anio: e.target.checked,
                        }))
                      }
                      className="mt-1 rounded border-outline text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Repetidor dentro de 1 año del 1.er NO APTO (50%)
                    </span>
                  </label>

                  <label className="flex items-start gap-gutter-sm p-gutter-xs rounded hover:bg-surface-container-low cursor-pointer">
                    <input
                      type="checkbox"
                      checked={conditions.campeonEspanaMadrid}
                      onChange={(e) =>
                        setConditions((prev) => ({
                          ...prev,
                          campeonEspanaMadrid: e.target.checked,
                        }))
                      }
                      className="mt-1 rounded border-outline text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Campeón de España o Madrid (50%)
                    </span>
                  </label>
                </fieldset>

                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                  <span className="block font-body text-label-sm text-on-surface">
                    Regla aplicada automáticamente
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {normative.motivoDescuento}
                  </span>
                </div>

                <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-on-surface-variant">
                      Tasa base de examen
                    </span>
                    <span className="font-mono text-body-md text-on-surface tabular-nums">
                      {formatEuro(normative.tasaBase)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-on-surface-variant">
                      Descuento automático ({normative.descuentoAutomatico}%)
                    </span>
                    <span className="font-mono text-body-md text-success tabular-nums">
                      -{formatEuro(normative.descuentoEuros)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
                    <span className="font-headline text-title-md text-on-surface">
                      Total a Abonar
                    </span>
                    <span className="font-headline text-headline-md text-primary tabular-nums">
                      {formatEuro(normative.totalAbonar)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={normative.bloqueadoCarencia90}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change hover:bg-on-primary-container disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    send
                  </span>
                  <span>
                    {normative.bloqueadoCarencia90
                      ? 'Inscripción Bloqueada (< 90 días)'
                      : 'Enviar Solicitud a Aval'}
                  </span>
                </button>

                {submittedResultId && (
                  <div
                    role="status"
                    className={`rounded p-gutter-md font-body text-body-sm flex flex-col gap-gutter-sm ${
                      currentStatus === 'EXCLUIDO_AUTOMATICO'
                        ? 'bg-error-container text-on-error-container'
                        : 'bg-success-container text-on-success-container'
                    }`}
                  >
                    <p>
                      Expediente <strong>{submittedResultId}</strong> registrado con
                      estado <strong>{currentStatus}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('avales')}
                      className="self-start font-body text-label-sm underline cursor-pointer"
                    >
                      Ver expediente en Bandeja de Avales →
                    </button>
                  </div>
                )}
              </aside>
            </form>
          </>
        )}
      </main>
    </div>
  );
};
