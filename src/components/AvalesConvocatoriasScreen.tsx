import React, { useMemo, useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { computeClosingDate35Days, formatEuro } from '../services/normativeEngine';
import { ExpedienteStatus } from '../types/sigra';
import { InstitutionalSidebar } from './InstitutionalSidebar';
import { KarateBelt } from './KarateBelt';
import { KarateEmblem } from './KarateEmblem';
import { TatamiMap } from './TatamiMap';

type FilterOption = 'ALL' | ExpedienteStatus;

const MORNING_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'];
const AFTERNOON_SLOTS = ['16:00', '16:30', '17:00', '17:30', '18:00', '18:30'];
const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export const AvalesConvocatoriasScreen: React.FC = () => {
  const {
    screen,
    user,
    expedientes,
    convocatorias,
    actas,
    signExpedienteHash,
    updateExpedienteStatus,
    createConvocatoria,
    setTribunalExpediente,
    navigate,
    showCenteredNotice,
  } = useSigra();

  const [statusFilter, setStatusFilter] = useState<FilterOption>('ALL');
  const [onlyMyClub, setOnlyMyClub] = useState<boolean>(
    user.rol === 'entrenador'
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Selector combinado calendario + columnas de horarios
  const [convTitulo, setConvTitulo] = useState(
    'Convocatoria Primavera 2027 — Cinturón Negro a 3.er Dan'
  );
  const [convSede, setConvSede] = useState('Pabellón FMK (Madrid)');
  const [calYear, setCalYear] = useState(2027);
  const [calMonth, setCalMonth] = useState(5); // 0-indexed -> Junio 2027
  const [selectedDay, setSelectedDay] = useState(19);
  const [selectedTime, setSelectedTime] = useState('09:30');

  const pad = (n: number) => String(n).padStart(2, '0');
  const convDatetimeIso = `${calYear}-${pad(calMonth + 1)}-${pad(
    selectedDay
  )}T${selectedTime}`;
  const { closingDisplay, examDisplay } =
    computeClosingDate35Days(convDatetimeIso);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay(); // 0 Sun .. 6 Sat
    const mondayOffset = (firstDay + 6) % 7;
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < mondayOffset; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [calYear, calMonth]);

  const shiftMonth = (delta: number) => {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
    const maxDay = new Date(
      next.getFullYear(),
      next.getMonth() + 1,
      0
    ).getDate();
    if (selectedDay > maxDay) setSelectedDay(maxDay);
  };

  const clubScopedExpedientes = onlyMyClub
    ? expedientes.filter(
        (e) => e.club.toLowerCase() === user.club.toLowerCase()
      )
    : expedientes;

  const filteredExpedientes =
    statusFilter === 'ALL'
      ? clubScopedExpedientes
      : clubScopedExpedientes.filter((e) => e.estado === statusFilter);

  const handleSignHash = async (expId: string) => {
    const { hash, timestamp } = await signExpedienteHash(expId);
    const msg = `Aval digital firmado para ${expId} (${hash} · ${timestamp}). Expediente admitido a examen.`;
    setToastMessage(msg);
    showCenteredNotice(msg, 'success');
  };

  const handleSaveConvocatoria = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createConvocatoria(convTitulo, convDatetimeIso, convSede);
    setIsModalOpen(false);
    const msg = `Convocatoria "${created.titulo}" publicada (${created.fechaExamenDisplay} ${created.horaExamenDisplay}). Cierre automático 35 días antes: ${created.fechaCierreDisplay}.`;
    setToastMessage(msg);
    showCenteredNotice(msg, 'success');
  };

  const openInTribunal = (expId: string) => {
    setTribunalExpediente(expId);
    navigate('tribunal');
  };

  const getStatusBadgeClass = (status: ExpedienteStatus) => {
    switch (status) {
      case 'PENDIENTE_AVAL_ENTRENADOR':
        return 'bg-warning-container text-on-warning-container';
      case 'ADMITIDO':
        return 'bg-success-container text-on-success-container';
      case 'SUBSANACION_REQUERIDA':
        return 'bg-secondary-container text-on-secondary-container';
      case 'EXCLUIDO_AUTOMATICO':
        return 'bg-error-container text-on-error-container';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container-low">
      <InstitutionalSidebar
        variant="departamento"
        onOpenConvocatoriaModal={() => setIsModalOpen(true)}
      />

      <main className="flex-1 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg max-w-6xl">
        {/* Vista: CONVOCATORIAS */}
        {screen === 'convocatorias' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — Federación Madrileña de Karate
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Gestión de Convocatorias Oficiales
                  </h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  add_circle
                </span>
                <span>Crear Convocatoria</span>
              </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {convocatorias.map((conv) => (
                <article
                  key={conv.id}
                  className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-body-sm text-on-surface-variant">
                        {conv.id}
                      </span>
                      <h2 className="font-headline text-title-lg text-on-surface">
                        {conv.titulo}
                      </h2>
                    </div>
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm shrink-0 ${
                        conv.estado === 'Abierta'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {conv.estado}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-gutter-sm border-t border-outline-variant pt-gutter-md">
                    <div>
                      <span className="block font-body text-label-sm text-on-surface-variant">
                        Fecha y Hora Examen
                      </span>
                      <span className="font-mono text-body-md text-on-surface tabular-nums">
                        {conv.fechaExamenDisplay} · {conv.horaExamenDisplay}
                      </span>
                    </div>
                    <div>
                      <span className="block font-body text-label-sm text-on-surface-variant">
                        Cierre (-35 días)
                      </span>
                      <span className="font-mono text-body-md text-primary font-bold tabular-nums">
                        {conv.fechaCierreDisplay}
                      </span>
                    </div>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Sede: {conv.sede} · {conv.rangoGrados}
                  </p>
                </article>
              ))}
            </section>
          </>
        )}

        {/* Vista: TRIBUNALES Y ACTAS */}
        {screen === 'actas' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — Federación Madrileña de Karate
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Tribunales y Actas Oficiales
                  </h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('tribunal')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  tablet_mac
                </span>
                <span>Abrir Consola Táctil</span>
              </button>
            </header>

            {(() => {
              const admittedList = expedientes.filter(
                (e) => e.estado === 'ADMITIDO'
              );
              const leadAdmitted = admittedList[0] ?? expedientes[0];
              return (
                <TatamiMap
                  tatamiName="Tatami 2"
                  tribunalName="Tribunal B"
                  akaName={leadAdmitted?.aspiranteNombre ?? 'Aspirante FMK'}
                  aoName={leadAdmitted?.ukeNombre ?? 'Uke Oficial'}
                  activeMode="Kumite"
                />
              );
            })()}

            <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-title-lg text-on-surface">
                Aspirantes Admitidos a Tribunal
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {expedientes
                  .filter((e) => e.estado === 'ADMITIDO')
                  .map((exp) => (
                    <div
                      key={exp.id}
                      className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                          {exp.id} · {exp.aspiranteLicencia}
                        </span>
                        <span className="font-body text-label-lg text-on-surface">
                          {exp.aspiranteNombre}
                        </span>
                        <KarateBelt grade={exp.gradoAspira} compact />
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {exp.estilo}
                          {exp.exentoBloqueComun ? ' · Exento Común' : ''}
                          {exp.exentoEdad41 ? ' · EXENTO_EDAD_41' : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openInTribunal(exp.id)}
                        className="px-gutter-md py-gutter-xs rounded bg-secondary text-on-secondary font-body text-label-md hover:bg-on-secondary-container shrink-0 cursor-pointer"
                      >
                        Evaluar en Sala
                      </button>
                    </div>
                  ))}
              </div>
            </section>

            <section className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-title-lg text-on-surface">
                Registro de Actas Emitidas
              </h2>
              {actas.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant">
                  Aún no hay actas oficiales emitidas en la convocatoria actual.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {actas.map((acta) => (
                    <article
                      key={acta.id}
                      className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                            {acta.codigoCsv} · {acta.fechaEmision} · {acta.tatami} (
                            {acta.tribunal})
                          </span>
                          <div className="flex flex-wrap items-center gap-gutter-sm">
                            <span className="font-headline text-title-md text-on-surface">
                              {acta.aspiranteNombre}
                            </span>
                            <KarateBelt grade={acta.grado} compact />
                            <span className="font-body text-body-sm text-on-surface-variant">
                              {acta.estilo}
                            </span>
                          </div>
                          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                            Shiai Kumite: {acta.shiaiVictorias} victoria(s) · Bono
                            repesca: +{acta.bonoRepescaAplicado.toFixed(1)} · Nota
                            técnica: {acta.notaFinalTecnica.toFixed(2)}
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
                        <div className="mt-gutter-xs p-gutter-sm rounded bg-error-container/50 border border-error/30 font-body text-body-sm text-on-error-container">
                          <strong>Informe Explicativo de Suspenso:</strong>{' '}
                          {acta.informeExplicativo}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* Vista principal: BANDEJA DE AVALES */}
        {screen === 'avales' && (
          <>
            <header className="bg-tatami-pattern text-on-secondary rounded-md p-gutter-lg border border-gold-institutional/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md shadow-md">
              <div className="flex items-center gap-gutter-md">
                <KarateEmblem size="md" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-gold-institutional uppercase tracking-wider">
                    SIGRA-FMK — Federación Madrileña de Karate
                  </span>
                  <h1 className="font-headline text-headline-lg text-on-secondary">
                    Bandeja de Avales del Entrenador
                  </h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-11 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change hover:bg-on-primary-container cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  add_circle
                </span>
                <span>Crear Convocatoria</span>
              </button>
            </header>

            {/* Barra de Filtros por Estado y Ámbito de Club */}
            <section
              aria-label="Filtros de expedientes"
              className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md shadow-sm"
            >
              <div
                className="flex flex-wrap items-center gap-gutter-sm"
                role="group"
                aria-label="Filtrar por estado"
              >
                {(
                  [
                    {
                      key: 'ALL',
                      label: `Todos (${clubScopedExpedientes.length})`,
                    },
                    {
                      key: 'PENDIENTE_AVAL_ENTRENADOR',
                      label: 'PENDIENTE_AVAL_ENTRENADOR',
                    },
                    { key: 'ADMITIDO', label: 'ADMITIDO' },
                    {
                      key: 'SUBSANACION_REQUERIDA',
                      label: 'SUBSANACION_REQUERIDA',
                    },
                    {
                      key: 'EXCLUIDO_AUTOMATICO',
                      label: 'EXCLUIDO_AUTOMATICO',
                    },
                  ] as { key: FilterOption; label: string }[]
                ).map((tab) => {
                  const active = statusFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setStatusFilter(tab.key)}
                      className={
                        active
                          ? 'px-gutter-md py-gutter-xs rounded-full bg-secondary text-on-secondary font-body text-label-md cursor-pointer'
                          : 'px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface-variant font-body text-label-md hover:bg-surface-container-high cursor-pointer'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex items-center gap-gutter-sm cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={onlyMyClub}
                  onChange={(e) => setOnlyMyClub(e.target.checked)}
                  className="rounded border-outline text-secondary focus:ring-secondary"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Solo mi club ({user.club})
                </span>
              </label>
            </section>

            {/* Tabla de Expedientes */}
            <div className="bg-surface border border-outline-variant rounded-md overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant"
                    >
                      Expediente
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant"
                    >
                      Aspirante / Club
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant"
                    >
                      Grado / Estilo
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant"
                    >
                      Estado Normativo
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant text-right"
                    >
                      Acción / Aval Digital
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {filteredExpedientes.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-on-surface-variant"
                      >
                        No hay expedientes con el filtro actual.
                      </td>
                    </tr>
                  ) : (
                    filteredExpedientes.map((exp) => (
                      <tr
                        key={exp.id}
                        className="hover:bg-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-md py-gutter-md font-mono text-mono-md text-on-surface tabular-nums">
                          <div>{exp.id}</div>
                          <div className="font-mono text-body-sm text-on-surface-variant tabular-nums">
                            {formatEuro(exp.totalAbonar)}
                          </div>
                        </td>
                        <td className="px-gutter-md py-gutter-md">
                          <div className="flex flex-col">
                            <span className="font-body text-label-lg text-on-surface">
                              {exp.aspiranteNombre}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              {exp.club}
                            </span>
                          </div>
                        </td>
                        <td className="px-gutter-md py-gutter-md">
                          <div className="flex flex-col gap-gutter-xs">
                            <KarateBelt grade={exp.gradoAspira} compact />
                            <span className="font-body text-body-sm text-on-surface-variant">
                              {exp.estilo}
                            </span>
                            {(exp.exentoBloqueComun || exp.exentoEdad41) && (
                              <span className="font-body text-body-sm text-primary font-bold">
                                {exp.exentoBloqueComun ? 'Exento Común ' : ''}
                                {exp.exentoEdad41 ? 'EXENTO_EDAD_41' : ''}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-gutter-md py-gutter-md">
                          <span
                            className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${getStatusBadgeClass(
                              exp.estado
                            )}`}
                          >
                            {exp.estado}
                          </span>
                        </td>
                        <td className="px-gutter-md py-gutter-md text-right">
                          {exp.estado === 'PENDIENTE_AVAL_ENTRENADOR' && (
                            <button
                              type="button"
                              onClick={() => handleSignHash(exp.id)}
                              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-primary text-on-primary font-body text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
                            >
                              <span
                                className="material-symbols-outlined text-body-lg"
                                aria-hidden="true"
                              >
                                verified
                              </span>
                              <span>Firmar Aval Digital (Hash)</span>
                            </button>
                          )}

                          {exp.estado === 'ADMITIDO' && (
                            <div className="inline-flex items-center gap-gutter-sm">
                              <div className="text-right">
                                <span className="block font-mono text-body-sm text-on-surface-variant">
                                  {exp.hashAval}
                                </span>
                                {exp.timestampAval && (
                                  <span className="block font-mono text-body-sm text-outline tabular-nums">
                                    {exp.timestampAval}
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => openInTribunal(exp.id)}
                                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface text-secondary font-body text-label-sm hover:bg-surface-container cursor-pointer"
                              >
                                Tribunal
                              </button>
                            </div>
                          )}

                          {exp.estado === 'SUBSANACION_REQUERIDA' && (
                            <div className="inline-flex items-center gap-gutter-sm">
                              <span className="font-body text-body-sm text-on-surface-variant">
                                {exp.observacion ?? 'Falta justificante de tasa'}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  updateExpedienteStatus(
                                    exp.id,
                                    'PENDIENTE_AVAL_ENTRENADOR'
                                  );
                                  setToastMessage(
                                    `Subsanación registrada para ${exp.id}. Listo para firma de aval digital.`
                                  );
                                }}
                                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface text-secondary font-body text-label-sm hover:bg-surface-container cursor-pointer"
                              >
                                Subsanar
                              </button>
                            </div>
                          )}

                          {exp.estado === 'EXCLUIDO_AUTOMATICO' && (
                            <span className="font-body text-body-sm text-error">
                              {exp.observacion ?? 'Carencia < 90 días'}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Notificación en página */}
        {toastMessage && (
          <div
            role="status"
            className="rounded border border-success bg-success-container text-on-success-container p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                verified
              </span>
              <span className="font-body text-body-md">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-on-success-container font-body text-label-md underline cursor-pointer shrink-0"
            >
              Cerrar
            </button>
          </div>
        )}
      </main>

      {/* Modal Crear Convocatoria con Selector Combinado (Calendario + Columnas de Horarios) */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-gutter-md overflow-y-auto"
        >
          <div className="bg-surface border border-outline-variant rounded-md w-full max-w-2xl p-gutter-xl shadow-lg flex flex-col gap-gutter-lg my-auto">
            <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
              <h2
                id="modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                Crear Nueva Convocatoria
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Cerrar modal"
                className="p-gutter-xs rounded hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <form
              className="flex flex-col gap-gutter-md"
              onSubmit={handleSaveConvocatoria}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">
                    Título Oficial de la Convocatoria
                  </span>
                  <input
                    type="text"
                    required
                    value={convTitulo}
                    onChange={(e) => setConvTitulo(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">
                    Sede Oficial del Examen
                  </span>
                  <input
                    type="text"
                    required
                    value={convSede}
                    onChange={(e) => setConvSede(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
                  />
                </label>
              </div>

              {/* Selector Combinado: Calendario + Columnas de Horarios */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface">
                  Selector Combinado de Fecha y Hora del Examen ({examDisplay} ·{' '}
                  {selectedTime})
                </span>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md border border-outline-variant rounded-md p-gutter-md bg-surface-container-low">
                  {/* Calendario mensual */}
                  <div className="md:col-span-7 flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => shiftMonth(-1)}
                        aria-label="Mes anterior"
                        className="p-gutter-xs rounded border border-outline-variant bg-surface hover:bg-surface-container cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-body-lg">
                          chevron_left
                        </span>
                      </button>
                      <span className="font-headline text-title-md text-on-surface">
                        {MONTH_NAMES[calMonth]} {calYear}
                      </span>
                      <button
                        type="button"
                        onClick={() => shiftMonth(1)}
                        aria-label="Mes siguiente"
                        className="p-gutter-xs rounded border border-outline-variant bg-surface hover:bg-surface-container cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-body-lg">
                          chevron_right
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-gutter-xs text-center">
                      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
                        <span
                          key={d}
                          className="font-body text-label-sm text-on-surface-variant py-gutter-xs"
                        >
                          {d}
                        </span>
                      ))}
                      {calendarDays.map((day, idx) =>
                        day === null ? (
                          <span key={`empty-${idx}`} />
                        ) : (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={
                              selectedDay === day
                                ? 'py-gutter-xs rounded bg-secondary text-on-secondary font-mono text-body-sm font-bold cursor-pointer'
                                : 'py-gutter-xs rounded bg-surface border border-outline-variant text-on-surface hover:border-secondary font-mono text-body-sm cursor-pointer'
                            }
                          >
                            {day}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Columnas de Horarios (Mañana / Tarde) */}
                  <div className="md:col-span-5 grid grid-cols-2 gap-gutter-sm border-t md:border-t-0 md:border-l border-outline-variant pt-gutter-sm md:pt-0 md:pl-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-sm text-secondary uppercase">
                        Mañana
                      </span>
                      {MORNING_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={
                            selectedTime === slot
                              ? 'py-gutter-xs px-gutter-sm rounded bg-primary text-on-primary font-mono text-body-sm font-bold cursor-pointer'
                              : 'py-gutter-xs px-gutter-sm rounded bg-surface border border-outline-variant text-on-surface hover:border-secondary font-mono text-body-sm cursor-pointer'
                          }
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-sm text-secondary uppercase">
                        Tarde
                      </span>
                      {AFTERNOON_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={
                            selectedTime === slot
                              ? 'py-gutter-xs px-gutter-sm rounded bg-primary text-on-primary font-mono text-body-sm font-bold cursor-pointer'
                              : 'py-gutter-xs px-gutter-sm rounded bg-surface border border-outline-variant text-on-surface hover:border-secondary font-mono text-body-sm cursor-pointer'
                          }
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-secondary-container border border-outline-variant rounded p-gutter-md flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-secondary-container">
                    Cierre Automático de Inscripciones
                  </span>
                  <span className="font-body text-body-sm text-on-secondary-container">
                    Regla normativa: 35 días naturales antes del examen
                  </span>
                </div>
                <span className="font-mono text-title-md text-secondary font-bold tabular-nums">
                  {closingDisplay}
                </span>
              </div>

              <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface font-body text-label-lg hover:bg-surface-container-low cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
                >
                  Publicar Convocatoria
                </button>
              </footer>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
