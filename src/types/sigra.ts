export type UserRole =
  | 'aspirante'
  | 'entrenador'
  | 'juez'
  | 'arbitro'
  | 'departamento';

export type ScreenId =
  | 'auth'
  | 'karateca-inicio'
  | 'karateca-solicitud'
  | 'karateca-curriculum'
  | 'catalogo'
  | 'avales'
  | 'convocatorias'
  | 'actas'
  | 'tribunal';

export type DanGrade = 'Cinturón Negro' | '1.er Dan' | '2.º Dan' | '3.er Dan';

export type KarateStyleName =
  | 'Shotokan'
  | 'Shito-Ryu'
  | 'Goju-Ryu'
  | 'Wado-Ryu'
  | 'Kyokushinkai'
  | 'Shorin-Ryu'
  | 'Uechi-Ryu'
  | 'Kenpo Karate'
  | 'Koshiki';

export type ExpedienteStatus =
  | 'BORRADOR_ACTIVO'
  | 'PENDIENTE_AVAL_ENTRENADOR'
  | 'ADMITIDO'
  | 'SUBSANACION_REQUERIDA'
  | 'EXCLUIDO_AUTOMATICO';

export type DiscountRate = 0 | 50 | 100;

export type RubricScore = 'Insuf.' | 'Adecuado' | 'Sobres.';

export type ExamBlockName =
  | 'Kihon'
  | 'Kata'
  | 'Kihon Kumite'
  | 'Oyowaza'
  | 'Temario'
  | 'Jyu Kumite (2 min · 41+)'
  | 'Vía Kumite'
  | 'Vía Campeonatos'
  | 'Vía Técnica';

export type ShiaiOutcome = 'Pendiente' | 'Victoria' | 'Derrota';

export interface Convocatoria {
  id: string;
  titulo: string;
  rangoGrados: string;
  fechaExamenIso: string; // e.g. 2026-12-19T09:30
  fechaExamenDisplay: string; // e.g. 19/12/2026
  horaExamenDisplay: string; // e.g. 09:30
  sede: string;
  fechaCierreIso: string; // YYYY-MM-DD
  fechaCierreDisplay: string; // DD/MM/YYYY
  diasRestantes: number;
  estado: 'Abierta' | 'Cerrada';
}

export interface ExpedienteDocs {
  dniCargado: boolean;
  dniArchivo: string;
  licenciaCargada: boolean;
  licenciaArchivo: string;
  pagoCargado: boolean;
  pagoArchivo: string;
  dispensaMedicaCargada: boolean;
  dispensaMedicaArchivo: string;
}

export interface TutorLegalInfo {
  nombre: string;
  dni: string;
  telefono: string;
}

export interface NormativeConditionsInput {
  fechaNacimiento: string;
  fechaObtencionCN: string;
  fechaUltimoNoApto: string;
  repetidorSoloEspecificoCN: boolean;
  campeonMundialEuropeo: boolean;
  bonoAplazamiento15Dias: boolean;
  repetidorDentro1Anio: boolean;
  campeonEspanaMadrid: boolean;
}

export interface NormativeEvaluationResult {
  edadEnExamen: number;
  edadMinimaRequerida: number;
  cumpleEdadMinima: boolean;
  requiereTutorLegal: boolean;
  diasDesdeNoApto: number | null;
  bloqueadoCarencia90: boolean;
  exentoBloqueComun: boolean; // CN anterior a 01/01/1998
  exentoEdad41: boolean; // >= 41 años: oculta específico + añade Jyu Kumite 2 min en común
  fueraDePlazo35Dias: boolean;
  descuentoAutomatico: DiscountRate;
  motivoDescuento: string;
  tasaBase: number;
  descuentoEuros: number;
  totalAbonar: number;
  estadoResultante: ExpedienteStatus;
  motivoExclusion?: string;
}

export interface Expediente {
  id: string;
  aspiranteNombre: string;
  aspiranteDni: string;
  aspiranteLicencia: string;
  club: string;
  gradoActual: string;
  gradoAspira: DanGrade;
  estilo: KarateStyleName;
  ukeNombre: string;
  ukeLicencia: string;
  descuento: DiscountRate;
  motivoDescuento: string;
  tasaBase: number;
  totalAbonar: number;
  estado: ExpedienteStatus;
  observacion?: string;
  hashAval?: string;
  timestampAval?: string;
  fechaAval?: string;
  convocatoriaId: string;
  documentos: ExpedienteDocs;
  exentoBloqueComun: boolean;
  exentoEdad41: boolean;
  requiereTutorLegal: boolean;
  tutorLegal?: TutorLegalInfo;
  fechaNacimiento: string;
  fechaObtencionCN?: string;
  fechaUltimoNoApto?: string;
}

export interface ActaOficial {
  id: string;
  expedienteId: string;
  aspiranteNombre: string;
  aspiranteLicencia: string;
  grado: DanGrade;
  estilo: KarateStyleName;
  tatami: string;
  tribunal: string;
  veredicto: 'APTO' | 'NO APTO';
  codigoCsv: string;
  fechaEmision: string;
  evaluaciones: Partial<Record<ExamBlockName, [RubricScore, RubricScore, RubricScore]>>;
  shiaiCombates: [ShiaiOutcome, ShiaiOutcome, ShiaiOutcome];
  shiaiVictorias: number;
  repescaJyuKumiteAprobada: boolean;
  bonoRepescaAplicado: number; // 0 o 0.3
  notaFinalTecnica: number;
  informeExplicativo?: string;
}

export interface UserProfile {
  id: string;
  nombre: string;
  iniciales: string;
  identificador: string; // DNI / NIE
  licenciaFmk: string;
  club: string;
  estilo: KarateStyleName;
  gradoActual: string;
  email: string;
  password: string;
  fotoUrl?: string;
  rol: UserRole;
  rolLabel: string;
  fechaNacimiento: string;
  fechaObtencionCN: string;
  temporadas: number;
  rangoTemporadas: string;
  homologacionRfek: string;
}

export interface StyleGradeProgram {
  katas: string[];
  tecnicas: string;
  temario: string[];
}

export interface KarateStyleInfo {
  nombre: KarateStyleName;
  fundador: string;
  origen: string;
  programas: Record<DanGrade, StyleGradeProgram>;
}
