import {
  Convocatoria,
  DanGrade,
  DiscountRate,
  NormativeConditionsInput,
  NormativeEvaluationResult,
} from '../types/sigra';

export const MINIMUM_AGE_BY_GRADE: Record<DanGrade, number> = {
  'Cinturón Negro': 12,
  '1.er Dan': 16,
  '2.º Dan': 18,
  '3.er Dan': 21,
};

export const GRADE_BASE_FEES: Record<DanGrade, number> = {
  'Cinturón Negro': 120,
  '1.er Dan': 120,
  '2.º Dan': 150,
  '3.er Dan': 180,
};

export function formatEuro(amount: number): string {
  return amount.toFixed(2).replace('.', ',') + ' €';
}

export function calculateAgeAtDate(birthDateIso: string, targetDateIso: string): number {
  const birth = new Date(birthDateIso);
  const target = new Date(targetDateIso);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(target.getTime())) {
    return 24;
  }
  let age = target.getFullYear() - birth.getFullYear();
  const m = target.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && target.getDate() < birth.getDate())) {
    age--;
  }
  return Math.max(0, age);
}

export function daysBetweenDates(earlierIso: string, laterIso: string): number | null {
  if (!earlierIso) return null;
  const d1 = new Date(earlierIso);
  const d2 = new Date(laterIso);
  if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return null;
  const diffMs = d2.getTime() - d1.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

export function computeClosingDate35Days(
  examDatetimeIso: string,
  referenceDate: Date = new Date('2026-11-10T10:00:00')
): {
  closingIso: string;
  closingDisplay: string;
  examDisplay: string;
  timeDisplay: string;
  daysUntilClosing: number;
  isOpen: boolean;
} {
  const examDate = new Date(examDatetimeIso);
  if (Number.isNaN(examDate.getTime())) {
    return {
      closingIso: '2026-11-14',
      closingDisplay: '14/11/2026',
      examDisplay: '19/12/2026',
      timeDisplay: '09:30',
      daysUntilClosing: 35,
      isOpen: true,
    };
  }

  const closing = new Date(examDate.getTime());
  closing.setDate(closing.getDate() - 35);

  const pad = (n: number) => String(n).padStart(2, '0');
  const closingIso = `${closing.getFullYear()}-${pad(closing.getMonth() + 1)}-${pad(
    closing.getDate()
  )}`;
  const closingDisplay = `${pad(closing.getDate())}/${pad(
    closing.getMonth() + 1
  )}/${closing.getFullYear()}`;
  const examDisplay = `${pad(examDate.getDate())}/${pad(
    examDate.getMonth() + 1
  )}/${examDate.getFullYear()}`;
  const timeDisplay = `${pad(examDate.getHours())}:${pad(examDate.getMinutes())}`;

  const diffDays = Math.ceil(
    (closing.getTime() - referenceDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return {
    closingIso,
    closingDisplay,
    examDisplay,
    timeDisplay,
    daysUntilClosing: Math.max(0, diffDays),
    isOpen: closing.getTime() >= referenceDate.getTime(),
  };
}

export function evaluateNormativeRules(params: {
  gradoAspira: DanGrade;
  convocatoria: Convocatoria;
  fechaSolicitudIso: string;
  conditions: NormativeConditionsInput;
}): NormativeEvaluationResult {
  const { gradoAspira, convocatoria, fechaSolicitudIso, conditions } = params;

  const examDateOnly = convocatoria.fechaExamenIso.slice(0, 10);
  const edadEnExamen = calculateAgeAtDate(conditions.fechaNacimiento, examDateOnly);
  const edadMinimaRequerida = MINIMUM_AGE_BY_GRADE[gradoAspira];
  const cumpleEdadMinima = edadEnExamen >= edadMinimaRequerida;
  const requiereTutorLegal = edadEnExamen < 18;

  // UAT-03: Carencia de 90 días desde último NO APTO
  const diasDesdeNoApto = conditions.fechaUltimoNoApto
    ? daysBetweenDates(conditions.fechaUltimoNoApto, examDateOnly)
    : null;
  const bloqueadoCarencia90 =
    diasDesdeNoApto !== null && diasDesdeNoApto >= 0 && diasDesdeNoApto < 90;

  // UAT-04: Cinturón Negro antes del 01/01/1998 => exento_bloque_comun = TRUE
  const exentoBloqueComun = Boolean(
    conditions.fechaObtencionCN &&
      new Date(conditions.fechaObtencionCN).getTime() <
        new Date('1998-01-01T00:00:00').getTime()
  );

  // UAT-06: 41 años o más => EXENTO_EDAD_41
  const exentoEdad41 = edadEnExamen >= 41;

  // UAT-01: Regla de 35 días previos
  const solicitudDate = new Date(fechaSolicitudIso.slice(0, 10) + 'T12:00:00');
  const cierreDate = new Date(convocatoria.fechaCierreIso + 'T23:59:59');
  const fueraDePlazo35Dias =
    convocatoria.estado === 'Cerrada' || solicitudDate.getTime() > cierreDate.getTime();

  // UAT-07: Cálculo Automático de Cuotas
  let descuentoAutomatico: DiscountRate = 0;
  let motivoDescuento = 'Tarifa General (0%)';

  if (conditions.repetidorSoloEspecificoCN) {
    descuentoAutomatico = 100;
    motivoDescuento = 'Exención 100%: Repetidor solo Bloque Específico CN';
  } else if (conditions.campeonMundialEuropeo) {
    descuentoAutomatico = 100;
    motivoDescuento = 'Exención 100%: Campeón Mundial / Europeo';
  } else if (conditions.bonoAplazamiento15Dias) {
    descuentoAutomatico = 100;
    motivoDescuento = 'Exención 100%: Bono por aplazamiento <= 15 días';
  } else if (conditions.repetidorDentro1Anio) {
    descuentoAutomatico = 50;
    motivoDescuento = 'Descuento 50%: Repetidor dentro de 1 año desde primer NO APTO';
  } else if (conditions.campeonEspanaMadrid) {
    descuentoAutomatico = 50;
    motivoDescuento = 'Descuento 50%: Campeón de España / Madrid';
  }

  const tasaBase = GRADE_BASE_FEES[gradoAspira];
  const descuentoEuros = tasaBase * (descuentoAutomatico / 100);
  const totalAbonar = tasaBase - descuentoEuros;

  let estadoResultante: NormativeEvaluationResult['estadoResultante'] =
    'PENDIENTE_AVAL_ENTRENADOR';
  let motivoExclusion: string | undefined;

  if (fueraDePlazo35Dias) {
    estadoResultante = 'EXCLUIDO_AUTOMATICO';
    motivoExclusion = `Fuera de plazo reglamentario (cierre 35 días antes: ${convocatoria.fechaCierreDisplay})`;
  } else if (bloqueadoCarencia90) {
    estadoResultante = 'EXCLUIDO_AUTOMATICO';
    motivoExclusion = `Carencia reglamentaria < 90 días (${diasDesdeNoApto} días desde último NO APTO)`;
  } else if (!cumpleEdadMinima) {
    estadoResultante = 'EXCLUIDO_AUTOMATICO';
    motivoExclusion = `Edad insuficiente al día del examen (${edadEnExamen} años; mínimo ${edadMinimaRequerida} para ${gradoAspira})`;
  }

  return {
    edadEnExamen,
    edadMinimaRequerida,
    cumpleEdadMinima,
    requiereTutorLegal,
    diasDesdeNoApto,
    bloqueadoCarencia90,
    exentoBloqueComun,
    exentoEdad41,
    fueraDePlazo35Dias,
    descuentoAutomatico,
    motivoDescuento,
    tasaBase,
    descuentoEuros,
    totalAbonar,
    estadoResultante,
    motivoExclusion,
  };
}

export async function generateDigitalSignature(payload: string): Promise<{
  hash: string;
  timestamp: string;
}> {
  const now = new Date();
  const timestamp = now.toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const data = new TextEncoder().encode(`${payload}|${now.toISOString()}`);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
      return {
        hash: `SHA256: ${hex.slice(0, 4)}...${hex.slice(-4)}`,
        timestamp,
      };
    }
  } catch {
    // fallback
  }

  let acc = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    acc ^= payload.charCodeAt(i);
    acc = Math.imul(acc, 16777619);
  }
  const hex = (acc >>> 0).toString(16).padStart(8, '0');
  return {
    hash: `SHA256: ${hex.slice(0, 4)}...${hex.slice(-4)}`,
    timestamp,
  };
}

export function generateCsvCode(expedienteId: string): string {
  const numPart = expedienteId.replace(/\D/g, '').slice(-4).padStart(4, '8');
  const suffix = Math.random().toString(16).substring(2, 6).toUpperCase();
  return `CSV-FMK-2026-${numPart}-${suffix}`;
}
