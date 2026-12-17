import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTAS,
  INITIAL_CONVOCATORIAS,
  INITIAL_EXPEDIENTES,
  ROLE_OPTIONS,
  SEED_ACCOUNTS,
} from '../data/normativa';
import {
  computeClosingDate35Days,
  evaluateNormativeRules,
  generateCsvCode,
  generateDigitalSignature,
} from '../services/normativeEngine';
import {
  SigraDatabaseSnapshot,
  sigraRepository,
} from '../services/storageRepository';
import {
  ActaOficial,
  Convocatoria,
  DanGrade,
  ExamBlockName,
  Expediente,
  ExpedienteDocs,
  ExpedienteStatus,
  KarateStyleName,
  NormativeConditionsInput,
  RubricScore,
  ScreenId,
  ShiaiOutcome,
  TutorLegalInfo,
  UserProfile,
  UserRole,
} from '../types/sigra';

export interface CenteredNotification {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

interface ExamSubmitPayload {
  convocatoriaId: string;
  fechaSolicitudIso: string;
  gradoAspira: DanGrade;
  estilo: KarateStyleName;
  ukeNombre: string;
  ukeLicencia: string;
  documentos: ExpedienteDocs;
  conditions: NormativeConditionsInput;
  tutorLegal?: TutorLegalInfo;
}

interface RegisterPayload {
  nombre: string;
  dni: string;
  licenciaYClub: string;
  estilo: KarateStyleName;
  gradoActual: string;
  email: string;
  password: string;
  role: UserRole;
  fechaNacimiento?: string;
}

interface ProfileUpdatePayload {
  nombre: string;
  identificador: string;
  club: string;
  estilo: KarateStyleName;
  gradoActual: string;
  email: string;
  password?: string;
  fotoUrl?: string;
}

interface SigraContextValue {
  screen: ScreenId;
  user: UserProfile;
  accounts: UserProfile[];
  convocatorias: Convocatoria[];
  expedientes: Expediente[];
  actas: ActaOficial[];
  selectedExpedienteIdForTribunal: string;
  draftPrefill: { gradoAspira: DanGrade; estilo: KarateStyleName };
  centeredNotice: CenteredNotification | null;
  dismissCenteredNotice: () => void;
  showCenteredNotice: (
    message: string,
    tone?: CenteredNotification['tone']
  ) => void;
  navigate: (screen: ScreenId) => void;
  loginWithCredentials: (params: {
    role: UserRole;
    identifier: string;
    password: string;
    keepSession: boolean;
  }) => { ok: boolean; error?: string };
  registerAccount: (payload: RegisterPayload) => UserProfile;
  updateProfile: (payload: ProfileUpdatePayload) => void;
  logout: () => void;
  submitExamRequest: (payload: ExamSubmitPayload) => Expediente;
  signExpedienteHash: (
    expedienteId: string
  ) => Promise<{ hash: string; timestamp: string }>;
  updateExpedienteStatus: (
    expedienteId: string,
    status: ExpedienteStatus,
    observacion?: string
  ) => void;
  createConvocatoria: (
    titulo: string,
    fechaExamenIso: string,
    sede?: string
  ) => Convocatoria;
  setTribunalExpediente: (expedienteId: string) => void;
  emitActaOficial: (payload: {
    expedienteId: string;
    veredicto: 'APTO' | 'NO APTO';
    evaluaciones: Partial<
      Record<ExamBlockName, [RubricScore, RubricScore, RubricScore]>
    >;
    shiaiCombates: [ShiaiOutcome, ShiaiOutcome, ShiaiOutcome];
    shiaiVictorias: number;
    repescaJyuKumiteAprobada: boolean;
    bonoRepescaAplicado: number;
    notaFinalTecnica: number;
    informeExplicativo?: string;
    tatami?: string;
    tribunal?: string;
  }) => ActaOficial;
  applyCatalogToSolicitud: (grado: DanGrade, estilo: KarateStyleName) => void;
  resetDemoState: () => void;
}

const SEED_SNAPSHOT: SigraDatabaseSnapshot = {
  accounts: SEED_ACCOUNTS,
  convocatorias: INITIAL_CONVOCATORIAS,
  expedientes: INITIAL_EXPEDIENTES,
  actas: INITIAL_ACTAS,
  selectedExpedienteIdForTribunal: 'EXP-2026-0814',
};

const SigraContext = createContext<SigraContextValue | null>(null);

function getDefaultScreenForRole(role: UserRole): ScreenId {
  switch (role) {
    case 'aspirante':
      return 'karateca-solicitud';
    case 'entrenador':
    case 'departamento':
      return 'avales';
    case 'juez':
    case 'arbitro':
      return 'tribunal';
    default:
      return 'karateca-solicitud';
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || 'FM';
}

export const SigraProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [db, setDb] = useState<SigraDatabaseSnapshot>(() =>
    sigraRepository.loadDatabase(SEED_SNAPSHOT)
  );

  const initialSession = sigraRepository.loadSession();
  const initialUser =
    (initialSession?.activeUserId
      ? db.accounts.find((a) => a.id === initialSession.activeUserId)
      : undefined) ?? db.accounts[0];

  const [screen, setScreen] = useState<ScreenId>(
    initialSession?.activeUserId ? initialSession.screen : 'auth'
  );
  const [activeUserId, setActiveUserId] = useState<string>(initialUser.id);
  const [keepSession, setKeepSession] = useState<boolean>(
    initialSession?.keepSession ?? false
  );
  const [draftPrefill, setDraftPrefill] = useState<{
    gradoAspira: DanGrade;
    estilo: KarateStyleName;
  }>({
    gradoAspira: '2.º Dan',
    estilo: 'Shotokan',
  });
  const [centeredNotice, setCenteredNotice] =
    useState<CenteredNotification | null>(null);

  const user =
    db.accounts.find((a) => a.id === activeUserId) ?? db.accounts[0];

  useEffect(() => {
    sigraRepository.saveDatabase(db);
  }, [db]);

  useEffect(() => {
    if (screen !== 'auth') {
      sigraRepository.saveSession({
        activeUserId,
        keepSession,
        screen,
      });
    }
  }, [activeUserId, keepSession, screen]);

  const showCenteredNotice = (
    message: string,
    tone: CenteredNotification['tone'] = 'success'
  ) => {
    setCenteredNotice({
      id: Date.now(),
      message,
      tone,
    });
  };

  const dismissCenteredNotice = () => setCenteredNotice(null);

  const navigate = (nextScreen: ScreenId) => {
    setScreen(nextScreen);
  };

  const loginWithCredentials = (params: {
    role: UserRole;
    identifier: string;
    password: string;
    keepSession: boolean;
  }): { ok: boolean; error?: string } => {
    const normId = params.identifier.trim().toLowerCase();

    // Match user by DNI, Licencia or Email & Role (or match demo user of that role if using seeded demo password/id)
    const exactMatch = db.accounts.find(
      (acc) =>
        acc.rol === params.role &&
        (acc.identificador.toLowerCase() === normId ||
          acc.licenciaFmk.toLowerCase() === normId ||
          acc.email.toLowerCase() === normId)
    );

    const anyRoleMatch = db.accounts.find(
      (acc) =>
        acc.identificador.toLowerCase() === normId ||
        acc.licenciaFmk.toLowerCase() === normId ||
        acc.email.toLowerCase() === normId
    );

    const matchedUser =
      exactMatch ??
      (anyRoleMatch && anyRoleMatch.rol === params.role ? anyRoleMatch : undefined) ??
      db.accounts.find((acc) => acc.rol === params.role);

    if (!matchedUser) {
      return {
        ok: false,
        error: 'No se encontró una cuenta federativa para el perfil seleccionado.',
      };
    }

    // If user registered a custom password, validate it when matching exact newly created account
    if (
      exactMatch &&
      params.password &&
      exactMatch.password &&
      exactMatch.password !== params.password &&
      params.password !== 'FMK-2026-SIGRA'
    ) {
      return {
        ok: false,
        error: 'Credencial incorrecta para la cuenta seleccionada.',
      };
    }

    setActiveUserId(matchedUser.id);
    setKeepSession(params.keepSession);
    const nextScreen = getDefaultScreenForRole(params.role);
    setScreen(nextScreen);

    if (params.keepSession) {
      sigraRepository.saveSession({
        activeUserId: matchedUser.id,
        keepSession: true,
        screen: nextScreen,
      });
    } else {
      sigraRepository.clearSession();
    }

    showCenteredNotice(`¡Bienvenido, ${matchedUser.nombre}!`, 'success');
    return { ok: true };
  };

  const registerAccount = (payload: RegisterPayload): UserProfile => {
    const [licenciaRaw, clubRaw] = payload.licenciaYClub
      .split('·')
      .map((s) => s.trim());
    const roleLabel =
      ROLE_OPTIONS.find((r) => r.value === payload.role)?.label ??
      'Aspirante (Karateca)';

    const newAccount: UserProfile = {
      id: `usr-${Date.now()}`,
      nombre: payload.nombre.trim(),
      iniciales: getInitials(payload.nombre),
      identificador: payload.dni.trim(),
      licenciaFmk:
        licenciaRaw || `FMK-28-${Math.floor(10000 + Math.random() * 89999)}`,
      club: clubRaw || 'Club Karate Bushido Madrid',
      estilo: payload.estilo || 'Shotokan',
      gradoActual: payload.gradoActual || '1.er Kyu',
      email: payload.email.trim(),
      password: payload.password || 'FMK-2026-SIGRA',
      rol: payload.role,
      rolLabel: roleLabel,
      fechaNacimiento: payload.fechaNacimiento || '2001-04-15',
      fechaObtencionCN: '2023-06-14',
      temporadas: 4,
      rangoTemporadas: 'Ininterrumpidas (2023 – 2026)',
      homologacionRfek: 'Alta verificada en SIGRA-FMK',
    };

    setDb((prev) => ({
      ...prev,
      accounts: [newAccount, ...prev.accounts],
    }));

    // Requisito: mostrar notificación centrada y NO iniciar sesión automáticamente
    showCenteredNotice('Cuenta creada exitosamente', 'success');
    return newAccount;
  };

  const updateProfile = (payload: ProfileUpdatePayload) => {
    setDb((prev) => ({
      ...prev,
      accounts: prev.accounts.map((acc) => {
        if (acc.id !== activeUserId) return acc;
        return {
          ...acc,
          nombre: payload.nombre.trim() || acc.nombre,
          iniciales: getInitials(payload.nombre || acc.nombre),
          identificador: payload.identificador.trim() || acc.identificador,
          club: payload.club.trim() || acc.club,
          estilo: payload.estilo,
          gradoActual: payload.gradoActual.trim() || acc.gradoActual,
          email: payload.email.trim() || acc.email,
          password: payload.password?.trim() ? payload.password.trim() : acc.password,
          fotoUrl: payload.fotoUrl !== undefined ? payload.fotoUrl : acc.fotoUrl,
        };
      }),
    }));

    showCenteredNotice('Cambios editados correctamente', 'success');
  };

  const logout = () => {
    sigraRepository.clearSession();
    setKeepSession(false);
    setScreen('auth');
  };

  const submitExamRequest = (payload: ExamSubmitPayload): Expediente => {
    const conv =
      db.convocatorias.find((c) => c.id === payload.convocatoriaId) ??
      db.convocatorias[0];

    const evaluation = evaluateNormativeRules({
      gradoAspira: payload.gradoAspira,
      convocatoria: conv,
      fechaSolicitudIso: payload.fechaSolicitudIso,
      conditions: payload.conditions,
    });

    const newExp: Expediente = {
      id: `EXP-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      aspiranteNombre: user.nombre,
      aspiranteDni: user.identificador,
      aspiranteLicencia: user.licenciaFmk,
      club: user.club,
      gradoActual: user.gradoActual,
      gradoAspira: payload.gradoAspira,
      estilo: payload.estilo,
      ukeNombre: payload.ukeNombre,
      ukeLicencia: payload.ukeLicencia,
      descuento: evaluation.descuentoAutomatico,
      motivoDescuento: evaluation.motivoDescuento,
      tasaBase: evaluation.tasaBase,
      totalAbonar: evaluation.totalAbonar,
      estado: evaluation.estadoResultante,
      observacion: evaluation.motivoExclusion,
      convocatoriaId: conv.id,
      documentos: payload.documentos,
      exentoBloqueComun: evaluation.exentoBloqueComun,
      exentoEdad41: evaluation.exentoEdad41,
      requiereTutorLegal: evaluation.requiereTutorLegal,
      tutorLegal: payload.tutorLegal,
      fechaNacimiento: payload.conditions.fechaNacimiento,
      fechaObtencionCN: payload.conditions.fechaObtencionCN,
      fechaUltimoNoApto: payload.conditions.fechaUltimoNoApto,
    };

    setDb((prev) => {
      // Update existing expediente of this user if in draft/pending, or prepend new
      const idx = prev.expedientes.findIndex(
        (e) => e.aspiranteLicencia === user.licenciaFmk
      );
      const nextExps = [...prev.expedientes];
      if (idx >= 0) {
        newExp.id = prev.expedientes[idx].id;
        nextExps[idx] = newExp;
      } else {
        nextExps.unshift(newExp);
      }
      return {
        ...prev,
        expedientes: nextExps,
      };
    });

    if (newExp.estado === 'EXCLUIDO_AUTOMATICO') {
      showCenteredNotice(
        `Expediente marcado como EXCLUIDO_AUTOMATICO: ${newExp.observacion}`,
        'error'
      );
    } else {
      showCenteredNotice(
        `Solicitud ${newExp.id} enviada a aval del entrenador de ${newExp.club}.`,
        'success'
      );
    }

    return newExp;
  };

  const signExpedienteHash = async (
    expedienteId: string
  ): Promise<{ hash: string; timestamp: string }> => {
    const target = db.expedientes.find((e) => e.id === expedienteId);
    const { hash, timestamp } = await generateDigitalSignature(
      `${expedienteId}|${target?.aspiranteLicencia ?? ''}|${user.licenciaFmk}`
    );

    setDb((prev) => ({
      ...prev,
      expedientes: prev.expedientes.map((exp) =>
        exp.id === expedienteId
          ? {
              ...exp,
              estado: 'ADMITIDO',
              hashAval: hash,
              timestampAval: timestamp,
              fechaAval: timestamp.split(' ')[0],
              observacion: undefined,
            }
          : exp
      ),
    }));

    return { hash, timestamp };
  };

  const updateExpedienteStatus = (
    expedienteId: string,
    status: ExpedienteStatus,
    observacion?: string
  ) => {
    setDb((prev) => ({
      ...prev,
      expedientes: prev.expedientes.map((exp) =>
        exp.id === expedienteId
          ? { ...exp, estado: status, observacion }
          : exp
      ),
    }));
  };

  const createConvocatoria = (
    titulo: string,
    fechaExamenIso: string,
    sede = 'Pabellón FMK (Madrid)'
  ): Convocatoria => {
    const {
      closingIso,
      closingDisplay,
      examDisplay,
      timeDisplay,
      daysUntilClosing,
      isOpen,
    } = computeClosingDate35Days(fechaExamenIso);

    const newConv: Convocatoria = {
      id: `CONV-${Date.now().toString().slice(-4)}`,
      titulo: titulo.trim(),
      rangoGrados: 'Cinturón Negro a 3.er Dan',
      fechaExamenIso,
      fechaExamenDisplay: examDisplay,
      horaExamenDisplay: timeDisplay,
      sede,
      fechaCierreIso: closingIso,
      fechaCierreDisplay: closingDisplay,
      diasRestantes: daysUntilClosing,
      estado: isOpen ? 'Abierta' : 'Cerrada',
    };

    setDb((prev) => ({
      ...prev,
      convocatorias: [newConv, ...prev.convocatorias],
    }));

    return newConv;
  };

  const setTribunalExpediente = (expedienteId: string) => {
    setDb((prev) => ({
      ...prev,
      selectedExpedienteIdForTribunal: expedienteId,
    }));
  };

  const emitActaOficial = (payload: {
    expedienteId: string;
    veredicto: 'APTO' | 'NO APTO';
    evaluaciones: Partial<
      Record<ExamBlockName, [RubricScore, RubricScore, RubricScore]>
    >;
    shiaiCombates: [ShiaiOutcome, ShiaiOutcome, ShiaiOutcome];
    shiaiVictorias: number;
    repescaJyuKumiteAprobada: boolean;
    bonoRepescaAplicado: number;
    notaFinalTecnica: number;
    informeExplicativo?: string;
    tatami?: string;
    tribunal?: string;
  }): ActaOficial => {
    const exp =
      db.expedientes.find((e) => e.id === payload.expedienteId) ??
      db.expedientes[0];

    const codigoCsv = generateCsvCode(exp.id);
    const now = new Date();
    const fechaEmision = `${now.toLocaleDateString('es-ES')} · ${now.toLocaleTimeString(
      'es-ES',
      { hour: '2-digit', minute: '2-digit' }
    )}`;

    const acta: ActaOficial = {
      id: `ACTA-${exp.id.replace('EXP-', '')}`,
      expedienteId: exp.id,
      aspiranteNombre: exp.aspiranteNombre,
      aspiranteLicencia: exp.aspiranteLicencia,
      grado: exp.gradoAspira,
      estilo: exp.estilo,
      tatami: payload.tatami ?? 'Tatami 2',
      tribunal: payload.tribunal ?? 'Tribunal B',
      veredicto: payload.veredicto,
      codigoCsv,
      fechaEmision,
      evaluaciones: payload.evaluaciones,
      shiaiCombates: payload.shiaiCombates,
      shiaiVictorias: payload.shiaiVictorias,
      repescaJyuKumiteAprobada: payload.repescaJyuKumiteAprobada,
      bonoRepescaAplicado: payload.bonoRepescaAplicado,
      notaFinalTecnica: payload.notaFinalTecnica,
      informeExplicativo: payload.informeExplicativo,
    };

    setDb((prev) => ({
      ...prev,
      actas: [
        acta,
        ...prev.actas.filter((a) => a.expedienteId !== exp.id),
      ],
    }));

    return acta;
  };

  const applyCatalogToSolicitud = (grado: DanGrade, estilo: KarateStyleName) => {
    setDraftPrefill({ gradoAspira: grado, estilo });
    setScreen('karateca-solicitud');
  };

  const resetDemoState = () => {
    sigraRepository.clearAll();
    setDb(SEED_SNAPSHOT);
    setActiveUserId(SEED_SNAPSHOT.accounts[0].id);
    setKeepSession(false);
    setScreen('auth');
    showCenteredNotice('Datos de demostración restablecidos.', 'info');
  };

  return (
    <SigraContext.Provider
      value={{
        screen,
        user,
        accounts: db.accounts,
        convocatorias: db.convocatorias,
        expedientes: db.expedientes,
        actas: db.actas,
        selectedExpedienteIdForTribunal: db.selectedExpedienteIdForTribunal,
        draftPrefill,
        centeredNotice,
        dismissCenteredNotice,
        showCenteredNotice,
        navigate,
        loginWithCredentials,
        registerAccount,
        updateProfile,
        logout,
        submitExamRequest,
        signExpedienteHash,
        updateExpedienteStatus,
        createConvocatoria,
        setTribunalExpediente,
        emitActaOficial,
        applyCatalogToSolicitud,
        resetDemoState,
      }}
    >
      {children}
    </SigraContext.Provider>
  );
};

export function useSigra(): SigraContextValue {
  const ctx = useContext(SigraContext);
  if (!ctx) {
    throw new Error('useSigra must be used within a SigraProvider');
  }
  return ctx;
}
