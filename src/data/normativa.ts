import {
  ActaOficial,
  Convocatoria,
  ExamBlockName,
  Expediente,
  KarateStyleInfo,
  RubricScore,
  UserProfile,
  UserRole,
} from '../types/sigra';

export const FMK_CREST_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDITUsUzlAKvI4q2BJt-x3G_NNJJ1LcmE2dEjW30gaWozxndPjmpfsIxjIkZr5a49uxtLoVGHRxWy6GMcrSzuMLOSEXS5a331BN5QqchWsyo_lTaZo9vpPpbUgzQ23VyfXfVedB8_Z-6vqHU9NNj5M5yFfsqAPcGEQSEG0nUZ9ZIHvAIryyFZpltejWc3kx_GODyFUblaJCaxiE0lA2AlxZwGJM_xGJQMfyj4cmPBxr3LkcXA';

export const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'aspirante', label: 'Aspirante (Karateca)' },
  { value: 'entrenador', label: 'Entrenador' },
  { value: 'juez', label: 'Juez (Tribunal)' },
  { value: 'arbitro', label: 'Árbitro' },
  { value: 'departamento', label: 'Departamento de Grados (Admin)' },
];

export const SEED_ACCOUNTS: UserProfile[] = [
  {
    id: 'usr-aspirante-1',
    nombre: 'Carlos Mendoza Ruiz',
    iniciales: 'CM',
    identificador: '51049283L',
    licenciaFmk: 'FMK-28-04192',
    club: 'Club Karate Bushido Madrid',
    estilo: 'Shotokan',
    gradoActual: '1.er Dan',
    email: 'carlos.mendoza@fmk.es',
    password: 'FMK-2026-SIGRA',
    rol: 'aspirante',
    rolLabel: 'Aspirante (Karateca)',
    fechaNacimiento: '2002-05-14',
    fechaObtencionCN: '2021-06-12',
    temporadas: 7,
    rangoTemporadas: 'Ininterrumpidas (2020 – 2026)',
    homologacionRfek: 'Homologado RFEK desde 14/06/2023',
  },
  {
    id: 'usr-entrenador-1',
    nombre: 'M.ª Luisa Serrano',
    iniciales: 'ML',
    identificador: '09412841K',
    licenciaFmk: 'FMK-28-00941',
    club: 'Club Karate Bushido Madrid',
    estilo: 'Shotokan',
    gradoActual: '6.º Dan',
    email: 'ml.serrano@fmk.es',
    password: 'FMK-2026-SIGRA',
    rol: 'entrenador',
    rolLabel: 'Entrenador',
    fechaNacimiento: '1977-03-22',
    fechaObtencionCN: '1995-06-18',
    temporadas: 22,
    rangoTemporadas: 'Ininterrumpidas (2005 – 2026)',
    homologacionRfek: 'Entrenador Nacional RFEK Nivel III',
  },
  {
    id: 'usr-juez-1',
    nombre: 'Fernando Morales Vega',
    iniciales: 'FM',
    identificador: '22091844M',
    licenciaFmk: 'FMK-TB-00214',
    club: 'Tribunal B · Grados FMK',
    estilo: 'Shito-Ryu',
    gradoActual: '6.º Dan',
    email: 'f.morales@fmk.es',
    password: 'FMK-2026-SIGRA',
    rol: 'juez',
    rolLabel: 'Juez (Tribunal)',
    fechaNacimiento: '1975-09-10',
    fechaObtencionCN: '1994-12-03',
    temporadas: 25,
    rangoTemporadas: 'Ininterrumpidas (2002 – 2026)',
    homologacionRfek: 'Juez Nacional Tribunal de Grados',
  },
  {
    id: 'usr-arbitro-1',
    nombre: 'Isabel Castro Pardo',
    iniciales: 'IC',
    identificador: '47119022B',
    licenciaFmk: 'FMK-AR-00381',
    club: 'Comité de Arbitraje FMK',
    estilo: 'Goju-Ryu',
    gradoActual: '4.º Dan',
    email: 'i.castro@fmk.es',
    password: 'FMK-2026-SIGRA',
    rol: 'arbitro',
    rolLabel: 'Árbitro',
    fechaNacimiento: '1984-11-02',
    fechaObtencionCN: '2004-06-20',
    temporadas: 18,
    rangoTemporadas: 'Ininterrumpidas (2009 – 2026)',
    homologacionRfek: 'Árbitro Nacional WKF / RFEK',
  },
  {
    id: 'usr-admin-1',
    nombre: 'Departamento de Grados FMK',
    iniciales: 'DG',
    identificador: 'FMK-ADMIN-01',
    licenciaFmk: 'FMK-DG-00001',
    club: 'Federación Madrileña de Karate',
    estilo: 'Shotokan',
    gradoActual: '5.º Dan',
    email: 'grados@fmk.es',
    password: 'FMK-2026-SIGRA',
    rol: 'departamento',
    rolLabel: 'Departamento de Grados (Admin)',
    fechaNacimiento: '1980-01-15',
    fechaObtencionCN: '1997-05-12',
    temporadas: 20,
    rangoTemporadas: 'Sede Electrónica Oficial',
    homologacionRfek: 'Administrador Normativo FMK',
  },
];

export const INITIAL_CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'CONV-2026-DIC',
    titulo: 'Convocatoria Ordinaria Diciembre 2026',
    rangoGrados: 'Cinturón Negro a 3.er Dan',
    fechaExamenIso: '2026-12-19T09:30',
    fechaExamenDisplay: '19/12/2026',
    horaExamenDisplay: '09:30',
    sede: 'Pabellón FMK (Madrid)',
    fechaCierreIso: '2026-11-14',
    fechaCierreDisplay: '14/11/2026',
    diasRestantes: 35,
    estado: 'Abierta',
  },
  {
    id: 'CONV-2026-OCT-CERRADA',
    titulo: 'Convocatoria Extraordinaria Octubre 2026 (Plazo Cerrado)',
    rangoGrados: 'Cinturón Negro a 3.er Dan',
    fechaExamenIso: '2026-10-24T10:00',
    fechaExamenDisplay: '24/10/2026',
    horaExamenDisplay: '10:00',
    sede: 'Pabellón FMK (Madrid)',
    fechaCierreIso: '2026-09-19',
    fechaCierreDisplay: '19/09/2026',
    diasRestantes: 0,
    estado: 'Cerrada',
  },
];

export const INITIAL_EXPEDIENTES: Expediente[] = [
  {
    id: 'EXP-2026-0814',
    aspiranteNombre: 'Carlos Mendoza Ruiz',
    aspiranteDni: '51049283L',
    aspiranteLicencia: 'FMK-28-04192',
    club: 'Club Karate Bushido Madrid',
    gradoActual: '1.er Dan',
    gradoAspira: '2.º Dan',
    estilo: 'Shotokan',
    ukeNombre: 'Javier Ortega Blanco',
    ukeLicencia: 'FMK-28-03810',
    descuento: 0,
    motivoDescuento: 'Tarifa General (0%)',
    tasaBase: 150,
    totalAbonar: 150,
    estado: 'PENDIENTE_AVAL_ENTRENADOR',
    convocatoriaId: 'CONV-2026-DIC',
    exentoBloqueComun: false,
    exentoEdad41: false,
    requiereTutorLegal: false,
    fechaNacimiento: '2002-05-14',
    fechaObtencionCN: '2021-06-12',
    documentos: {
      dniCargado: true,
      dniArchivo: 'dni_mendoza_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: false,
      pagoArchivo: 'Pendiente de adjuntar (PDF/JPG)',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    },
  },
  {
    id: 'EXP-2026-0819',
    aspiranteNombre: 'Lucía Fernández Vega',
    aspiranteDni: '48291032R',
    aspiranteLicencia: 'FMK-28-05204',
    club: 'Club Karate Bushido Madrid',
    gradoActual: '1.er Kyu',
    gradoAspira: '1.er Dan',
    estilo: 'Shito-Ryu',
    ukeNombre: 'Marcos Prieto Gil',
    ukeLicencia: 'FMK-28-04411',
    descuento: 0,
    motivoDescuento: 'Tarifa General (0%)',
    tasaBase: 120,
    totalAbonar: 120,
    estado: 'PENDIENTE_AVAL_ENTRENADOR',
    convocatoriaId: 'CONV-2026-DIC',
    exentoBloqueComun: false,
    exentoEdad41: false,
    requiereTutorLegal: false,
    fechaNacimiento: '2006-08-20',
    fechaObtencionCN: '2024-06-01',
    documentos: {
      dniCargado: true,
      dniArchivo: 'dni_fernandez_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: true,
      pagoArchivo: 'justificante_tasa_0819.pdf',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    },
  },
  {
    id: 'EXP-2026-0792',
    aspiranteNombre: 'Álvaro Domínguez Gil',
    aspiranteDni: '12904412P',
    aspiranteLicencia: 'FMK-28-02180',
    club: 'CDE Karate Pozuelo',
    gradoActual: '2.º Dan',
    gradoAspira: '3.er Dan',
    estilo: 'Goju-Ryu',
    ukeNombre: 'Raúl Velasco Martín',
    ukeLicencia: 'FMK-28-02719',
    descuento: 50,
    motivoDescuento: 'Descuento 50%: Campeón de España / Madrid',
    tasaBase: 180,
    totalAbonar: 90,
    estado: 'ADMITIDO',
    hashAval: 'SHA256: 9f4a...c81e',
    timestampAval: '10/11/2026 18:42:11',
    fechaAval: '10/11/2026',
    convocatoriaId: 'CONV-2026-DIC',
    exentoBloqueComun: true,
    exentoEdad41: false,
    requiereTutorLegal: false,
    fechaNacimiento: '1979-02-11',
    fechaObtencionCN: '1997-06-15',
    documentos: {
      dniCargado: true,
      dniArchivo: 'dni_dominguez_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: true,
      pagoArchivo: 'tasa_dan_0792.pdf',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    },
  },
  {
    id: 'EXP-2026-0805',
    aspiranteNombre: 'Beatriz Romero Sanz',
    aspiranteDni: '53091288W',
    aspiranteLicencia: 'FMK-28-06033',
    club: 'Club Deportivo Leganés',
    gradoActual: '1.er Kyu',
    gradoAspira: '1.er Dan',
    estilo: 'Wado-Ryu',
    ukeNombre: 'Sergio Morales Díaz',
    ukeLicencia: 'FMK-28-05109',
    descuento: 0,
    motivoDescuento: 'Tarifa General (0%)',
    tasaBase: 120,
    totalAbonar: 120,
    estado: 'SUBSANACION_REQUERIDA',
    observacion: 'Falta justificante de tasa',
    convocatoriaId: 'CONV-2026-DIC',
    exentoBloqueComun: false,
    exentoEdad41: false,
    requiereTutorLegal: false,
    fechaNacimiento: '2004-04-09',
    documentos: {
      dniCargado: true,
      dniArchivo: 'dni_romero_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: false,
      pagoArchivo: 'Pendiente de subsanación',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    },
  },
  {
    id: 'EXP-2026-0788',
    aspiranteNombre: 'Diego Navarro León',
    aspiranteDni: '51982231T',
    aspiranteLicencia: 'FMK-28-04917',
    club: 'Escuela Karate Getafe',
    gradoActual: '1.er Dan',
    gradoAspira: '2.º Dan',
    estilo: 'Kyokushinkai',
    ukeNombre: 'Héctor Rubio Campos',
    ukeLicencia: 'FMK-28-04200',
    descuento: 0,
    motivoDescuento: 'Tarifa General (0%)',
    tasaBase: 150,
    totalAbonar: 150,
    estado: 'EXCLUIDO_AUTOMATICO',
    observacion: 'Carencia < 90 días',
    convocatoriaId: 'CONV-2026-DIC',
    exentoBloqueComun: false,
    exentoEdad41: false,
    requiereTutorLegal: false,
    fechaNacimiento: '1999-11-28',
    fechaObtencionCN: '2022-06-18',
    fechaUltimoNoApto: '2026-10-25',
    documentos: {
      dniCargado: true,
      dniArchivo: 'dni_navarro_2026.pdf',
      licenciaCargada: true,
      licenciaArchivo: 'licencia_fmk_2026.pdf',
      pagoCargado: true,
      pagoArchivo: 'tasa_0788.pdf',
      dispensaMedicaCargada: false,
      dispensaMedicaArchivo: 'Opcional (solo lesión acreditada)',
    },
  },
];

export const COMMON_BLOCKS: ExamBlockName[] = [
  'Kihon',
  'Kata',
  'Kihon Kumite',
  'Oyowaza',
  'Temario',
];

export const SPECIFIC_BLOCKS: ExamBlockName[] = [
  'Vía Kumite',
  'Vía Campeonatos',
  'Vía Técnica',
];

export const DEFAULT_BLOCK_SCORES: Record<
  ExamBlockName,
  [RubricScore, RubricScore, RubricScore]
> = {
  Kihon: ['Adecuado', 'Sobres.', 'Adecuado'],
  Kata: ['Adecuado', 'Adecuado', 'Sobres.'],
  'Kihon Kumite': ['Adecuado', 'Adecuado', 'Adecuado'],
  Oyowaza: ['Adecuado', 'Adecuado', 'Adecuado'],
  Temario: ['Sobres.', 'Adecuado', 'Adecuado'],
  'Jyu Kumite (2 min · 41+)': ['Adecuado', 'Adecuado', 'Adecuado'],
  'Vía Kumite': ['Adecuado', 'Adecuado', 'Adecuado'],
  'Vía Campeonatos': ['Adecuado', 'Adecuado', 'Adecuado'],
  'Vía Técnica': ['Adecuado', 'Adecuado', 'Adecuado'],
};

export const RUBRIC_CRITERIA: string[] = [
  '1. Kime, potencia y control de impacto',
  '2. Precisión técnica y posiciones (Dachi)',
  '3. Ritmo, respiración y Zanshin',
];

export const INITIAL_ACTAS: ActaOficial[] = [
  {
    id: 'ACTA-2026-0792',
    expedienteId: 'EXP-2026-0792',
    aspiranteNombre: 'Álvaro Domínguez Gil',
    aspiranteLicencia: 'FMK-28-02180',
    grado: '3.er Dan',
    estilo: 'Goju-Ryu',
    tatami: 'Tatami 1',
    tribunal: 'Tribunal A',
    veredicto: 'APTO',
    codigoCsv: 'CSV-FMK-2026-7194-3E1B',
    fechaEmision: '19/12/2026 · 10:15',
    evaluaciones: { ...DEFAULT_BLOCK_SCORES },
    shiaiCombates: ['Victoria', 'Victoria', 'Pendiente'],
    shiaiVictorias: 2,
    repescaJyuKumiteAprobada: false,
    bonoRepescaAplicado: 0,
    notaFinalTecnica: 8.5,
  },
];

export const KARATE_STYLES: KarateStyleInfo[] = [
  {
    nombre: 'Shotokan',
    fundador: 'Gichin Funakoshi',
    origen: 'Okinawa / Tokio (1936)',
    programas: {
      'Cinturón Negro': {
        katas: ['Heian Shodan – Godan', 'Tekki Shodan', 'Bassai Dai'],
        tecnicas:
          'Fundamentos básicos en Zenkutsu-dachi, Kokutsu-dachi y Kiba-dachi; Gohon Kumite y Kihon Ippon Kumite a jodan y chudan.',
        temario: [
          'Historia básica del Karate-Do y los principios del Dojo Kun.',
          'Nomenclatura japonesa oficial de técnicas de puño, defensa y pierna.',
          'Normativa elemental de seguridad y etiqueta en sala de examen.',
        ],
      },
      '1.er Dan': {
        katas: ['Heian Godan', 'Tekki Shodan', 'Bassai Dai', 'Kanku Dai'],
        tecnicas:
          'Desplazamientos básicos en Zenkutsu-dachi, Kokutsu-dachi y Kiba-dachi; Sanbon Kumite y Jiyu Ippon Kumite a 3 ataques reglamentarios.',
        temario: [
          'Orígenes del Shotokan-Ryu y los 20 principios del Niju Kun.',
          'Fundamentos biomecánicos del Hikite, la rotación de cadera y el Kime.',
          'Reglamento de competición WKF / RFEK (categorías, puntuaciones y faltas).',
        ],
      },
      '2.º Dan': {
        katas: ['Bassai Sho', 'Kanku Sho', 'Jitte', 'Tekki Nidan'],
        tecnicas:
          'Combinaciones de desplazamiento en Zenkutsu-dachi y Kokutsu-dachi con encadenamiento de Uchi-waza y Keri-waza, Jiyu Ippon Kumite a distancia media y aplicaciones Bunkai de kata superior.',
        temario: [
          'Historia del estilo y evolución técnica en Okinawa y Japón.',
          'Principios biomecánicos del Kime, centros de gravedad y respiración.',
          'Reglamento oficial de arbitraje WKF / RFEK y protocolo de tribunal.',
        ],
      },
      '3.er Dan': {
        katas: ['Empi', 'Sochin', 'Nijushiho', 'Unsu'],
        tecnicas:
          'Encadenamientos libres en múltiples direcciones con cambios de guardia, Jiyu Kumite táctico con contraataque anticipado (Sen no Sen) y Bunkai avanzado frente a múltiples agresores.',
        temario: [
          'Metodología de la enseñanza y progresión pedagógica en Dojo.',
          'Fisiología del esfuerzo en artes marciales y prevención de lesiones.',
          'Normativa de grados FMK / RFEK y criterios de evaluación de tribunal.',
        ],
      },
    },
  },
  {
    nombre: 'Shito-Ryu',
    fundador: 'Kenwa Mabuni',
    origen: 'Okinawa / Osaka (1934)',
    programas: {
      'Cinturón Negro': {
        katas: ['Pinan Shodan – Godan', 'Naifanchin Shodan', 'Bassai Dai'],
        tecnicas:
          'Posiciones fundamentales Shiko-dachi y Zenkutsu-dachi, defensas básicas y Yakusoku Kumite reglamentario.',
        temario: [
          'Introducción a las líneas Shuri-te y Naha-te en Shito-Ryu.',
          'Nomenclatura técnica básica y principios de respiración.',
          'Etiqueta de Dojo y normativa general FMK.',
        ],
      },
      '1.er Dan': {
        katas: ['Pinan Godan', 'Bassai Dai', 'Kosokun Dai', 'Saifa'],
        tecnicas:
          'Transiciones fluidas entre Shiko-dachi y Nekoashi-dachi, defensas circulares de Naha-te y desplazamientos lineales de Shuri-te en Yakusoku Kumite.',
        temario: [
          'Fusión Shuri-te y Naha-te en la escuela de Kenwa Mabuni.',
          'Concepto de los cinco principios de defensa (Uke no Go Gensoku).',
          'Reglamento oficial RFEK y nomenclatura técnica tradicional.',
        ],
      },
      '2.º Dan': {
        katas: ['Matsumura Bassai', 'Seienchin', 'Nipaipo', 'Kosokun Sho'],
        tecnicas:
          'Trabajo técnico de corta y media distancia con controles articulares (Kansetsu-waza), cambios de altura de cadera y aplicaciones Bunkai con proyecciones cortas.',
        temario: [
          'Linaje técnico Itosu e Higaonna dentro del currículum Shito-Ryu.',
          'Análisis respiratorio Ibuki y control del eje corporal en desplazamientos.',
          'Protocolo de examen de grados y criterios de arbitraje federativo.',
        ],
      },
      '3.er Dan': {
        katas: ['Suparinpei', 'Chatanyara Kushanku', 'Kururunfa', 'Chinte'],
        tecnicas:
          'Ejecución de katas superiores con dominio del ritmo lento-rápido, defensa libre ante agarres y golpes encadenados, y explicación pedagógica de Bunkai.',
        temario: [
          'Pedagogía de katas superiores y preservación del Budo tradicional.',
          'Planificación de entrenamiento de alto rendimiento y salud deportiva.',
          'Funciones del Juez de Tribunal y responsabilidad federativa.',
        ],
      },
    },
  },
  {
    nombre: 'Goju-Ryu',
    fundador: 'Chojun Miyagi',
    origen: 'Naha, Okinawa (1930)',
    programas: {
      'Cinturón Negro': {
        katas: ['Gekisai Dai Ichi', 'Gekisai Dai Ni', 'Saifa'],
        tecnicas:
          'Trabajo básico en Sanchin-dachi y Shiko-dachi, bloqueos circulares y Sandan Gi controlado.',
        temario: [
          'Concepto básico Go (duro) y Ju (suave).',
          'Respiración abdominal inicial y postura correcta.',
          'Normativa de examen de cinturón negro FMK.',
        ],
      },
      '1.er Dan': {
        katas: ['Gekisai Dai Ichi', 'Gekisai Dai Ni', 'Saifa', 'Sanchin'],
        tecnicas:
          'Respiración abdominal Ibuki en Sanchin-dachi, técnicas circulares Kakie de corta distancia y Sandan Gi con control de centro.',
        temario: [
          'Dualidad Go (duro) y Ju (suave) en la tradición de Chojun Miyagi.',
          'Principios de enraizamiento en Sanchin-dachi y tensión dinámica.',
          'Normativa de grados FMK y seguridad en la práctica.',
        ],
      },
      '2.º Dan': {
        katas: ['Saifa', 'Seiyunchin', 'Shisochin', 'Sanseiru'],
        tecnicas:
          'Encadenamiento de Kakie Kumite con desequilibrios (Kuzushi), luxaciones de muñeca y codo en Bunkai de Seiyunchin y golpes de mano abierta.',
        temario: [
          'Influencia del Naha-te de Kanryo Higaonna y raíces de Fujian.',
          'Fisiología de la respiración Ibuki y Nogare aplicada al combate.',
          'Reglamento de arbitraje RFEK y protocolo oficial de sala.',
        ],
      },
      '3.er Dan': {
        katas: ['Sepai', 'Kururunfa', 'Sesan', 'Suparinpei'],
        tecnicas:
          'Demostración de Bunkai avanzado de distancia cuerpo a cuerpo con proyecciones y controles, junto a Jiyu Kumite adaptado a la distancia corta.',
        temario: [
          'Teoría de los puntos vitales (Kyusho) y aplicación segura en Dojo.',
          'Diseño de sesiones técnicas y preparación física específica.',
          'Dirección técnica de clubes y ética del Tribunal de Grados.',
        ],
      },
    },
  },
  {
    nombre: 'Wado-Ryu',
    fundador: 'Hironori Otsuka',
    origen: 'Tokio (1934)',
    programas: {
      'Cinturón Negro': {
        katas: ['Pinan Shodan – Godan', 'Kushanku', 'Naihanchi'],
        tecnicas:
          'Desplazamientos con esquiva básica (Tai Sabaki) y Kihon Kumite 1 a 3.',
        temario: [
          'Orígenes del Wado-Ryu y su relación con el Jujutsu tradicional.',
          'Principios básicos de esquiva y control de distancia.',
          'Reglamento general de grados FMK.',
        ],
      },
      '1.er Dan': {
        katas: ['Pinan Godan', 'Kushanku', 'Naihanchi', 'Seishan'],
        tecnicas:
          'Principios de Tai Sabaki (esquiva corporal), Kihon Kumite 1 a 5 y aplicación de esquivas con contraataque simultáneo (Nagasu, Inasu, Noru).',
        temario: [
          'Síntesis entre Shindo Yoshin-Ryu Jujutsu y el Karate de Funakoshi.',
          'Principio de economía de movimiento y abandono de la línea de ataque.',
          'Reglamento general WKF / RFEK y protocolo de examen.',
        ],
      },
      '2.º Dan': {
        katas: ['Kushanku', 'Naihanchi', 'Seishan', 'Chinto'],
        tecnicas:
          'Ejecución de Kihon Kumite 6 a 10, Ohyo Kumite de distancia dinámica y proyecciones suaves de Idori / Tanto Dori adaptadas al programa.',
        temario: [
          'Conceptos de Nagasu, Inasu y Noru en la defensa sin choque.',
          'Biomecánica del centro de masas y desplazamiento fluido sin telegrafía.',
          'Reglamento oficial de competición y actuación como miembro de tribunal.',
        ],
      },
      '3.er Dan': {
        katas: ['Bassai', 'Wanshu', 'Rohai', 'Jion'],
        tecnicas:
          'Dominio completo de Kihon Kumite y Tantodori, combate libre técnico enfatizando el control de distancia (Ma-ai) y el tiempo (Hyoshi).',
        temario: [
          'Filosofía del "Camino de la Armonía" y evolución histórica del Wado-Ryu.',
          'Metodología didáctica para niveles Kyu y Dan.',
          'Normativa disciplinaria y de grados de la FMK.',
        ],
      },
    },
  },
  {
    nombre: 'Kyokushinkai',
    fundador: 'Masutatsu Oyama',
    origen: 'Tokio (1964)',
    programas: {
      'Cinturón Negro': {
        katas: ['Taikyoku Sono Ichi – San', 'Pinan Sono Ichi – Go', 'Yantsu'],
        tecnicas:
          'Kihon de potencia básica, defensas circulares y Kumite reglamentario.',
        temario: [
          'El Dojo Kun de Masutatsu Oyama y valores del Kyokushinkai.',
          'Nomenclatura técnica y preparación física elemental.',
          'Normativa de seguridad en sala de examen.',
        ],
      },
      '1.er Dan': {
        katas: ['Pinan Sono Go', 'Yantsu', 'Tsuki no Kata', 'Gekisai Dai'],
        tecnicas:
          'Kihon de potencia continua en Sanchin y Kokutsu, combinaciones de Mawashi Geri a tres alturas y Kumite reglamentario con resistencia física.',
        temario: [
          'Fundación del Kyokushinkai por Sosai Masutatsu Oyama y Dojo Kun.',
          'Preparación física, acondicionamiento y control respiratorio en combate.',
          'Reglamento deportivo RFEK y prevención de traumatismos.',
        ],
      },
      '2.º Dan': {
        katas: ['Pinan Sono Yon', 'Yantsu', 'Tsuki no Kata', 'Gekisai Dai'],
        tecnicas:
          'Encadenamientos de puño-pierna a ritmo sostenido, defensas circulares de antebrazo con contraataque inmediato y Kumite técnico multi-oponente.',
        temario: [
          'Historia del estilo y fusión de Shotokan y Goju-Ryu en Kyokushin.',
          'Principios biomecánicos de generación de impacto desde el suelo.',
          'Arbitraje de contacto pleno y protocolo de tribunal federativo.',
        ],
      },
      '3.er Dan': {
        katas: ['Gekisai Sho', 'Saifa', 'Seienchin', 'Kanku'],
        tecnicas:
          'Ejecución de katas superiores con alta exigencia física, defensa personal ante agarres y golpes, y combate táctico de larga duración.',
        temario: [
          'Dirección pedagógica de entrenamiento de resistencia y técnica.',
          'Primeros auxilios deportivos y gestión de seguridad en sala.',
          'Responsabilidad institucional en tribunales de cinturón negro.',
        ],
      },
    },
  },
  {
    nombre: 'Shorin-Ryu',
    fundador: 'Choshin Chibana',
    origen: 'Shuri, Okinawa (1933)',
    programas: {
      'Cinturón Negro': {
        katas: ['Fukyu Gata', 'Pinan Shodan – Godan', 'Naihanchi Shodan'],
        tecnicas:
          'Posiciones naturales okinawenses, desplazamientos ágiles y Yakusoku Kumite básico.',
        temario: [
          'Raíces del Shuri-te tradicional en Okinawa.',
          'Papel fundamental de la serie Naihanchi.',
          'Normativa general de grados FMK.',
        ],
      },
      '1.er Dan': {
        katas: ['Pinan Godan', 'Naihanchi Shodan', 'Passai Sho', 'Kusanku Sho'],
        tecnicas:
          'Posiciones naturales altas, desplazamientos ágiles en línea lateral (Naihanchi-dachi) y Yakusoku Kumite tradicional okinawense.',
        temario: [
          'Raíces del Shuri-te y legado de Anko Itosu a Choshin Chibana.',
          'Importancia de la serie Naihanchi en la defensa de corta distancia.',
          'Normativa de grados FMK y estructura federativa.',
        ],
      },
      '2.º Dan': {
        katas: ['Passai Sho', 'Kusanku Sho', 'Chinto', 'Gojushiho'],
        tecnicas:
          'Aplicaciones Bunkai de Naihanchi Nidan y Sandan con barridos cortos y atrapes, trabajo de cadera rápida (Koshi) y golpes de mano abierta.',
        temario: [
          'Evolución del Shorin-Ryu Kobayashi y diferencias con Matsubayashi.',
          'Principio de velocidad angular, ligereza de pies y Kime instantáneo.',
          'Reglamento oficial de arbitraje y protocolo de evaluación.',
        ],
      },
      '3.er Dan': {
        katas: ['Passai Dai', 'Kusanku Dai', 'Chinto', 'Gojushiho'],
        tecnicas:
          'Demostración integral de katas mayores con Bunkai práctico frente a agarres y ataques armados simulados, más Kumite libre técnico.',
        temario: [
          'Relación histórica entre Karate de Okinawa y Kobudo tradicional.',
          'Didáctica avanzada para instructores de club.',
          'Criterios de homologación RFEK / FMK.',
        ],
      },
    },
  },
  {
    nombre: 'Uechi-Ryu',
    fundador: 'Kanbun Uechi',
    origen: 'Fujian / Okinawa (1924)',
    programas: {
      'Cinturón Negro': {
        katas: ['Sanchin', 'Kanshiwa', 'Kanshu'],
        tecnicas:
          'Postura Sanchin-dachi básica, bloqueos circulares Wa-uke y Kote Kitae progresivo.',
        temario: [
          'Orígenes del Pangai-noon en Fujian y llegada a Okinawa.',
          'Importancia del kata Sanchin como base del sistema.',
          'Normativa general de grados y seguridad.',
        ],
      },
      '1.er Dan': {
        katas: ['Sanchin', 'Kanshiwa', 'Kanshu', 'Seichin'],
        tecnicas:
          'Kote Kitae (acondicionamiento controlado), ataques con Shoken y Nukite desde Sanchin-dachi, y defensa circular Wa-uke.',
        temario: [
          'Historia del Pangai-noon de Fujian y su desarrollo por Kanbun Uechi.',
          'Los tres katas fundamentales: Sanchin, Seisan y Sanseiryu.',
          'Normativa federativa de seguridad y grados.',
        ],
      },
      '2.º Dan': {
        katas: ['Sanchin', 'Kanshiwa', 'Seichin', 'Seisan'],
        tecnicas:
          'Combinaciones en Sanchin y Shiko-dachi con Sokusen-geri (punta de dedos del pie), agarres de palma y Yakusoku Kumite de corta distancia.',
        temario: [
          'Significado técnico de "mitad duro, mitad suave" (Pangai-noon).',
          'Biomecánica de la postura Sanchin, alineación vertebral y respiración.',
          'Reglamento oficial y protocolo de tribunal de grados.',
        ],
      },
      '3.er Dan': {
        katas: ['Seiryu', 'Kanchin', 'Sanseiryu', 'Sanchin'],
        tecnicas:
          'Ejecución de Sanseiryu con Bunkai aplicado de luxaciones y golpes cortos, Jiyu Kumite técnico y dirección de ejercicios Kote Kitae.',
        temario: [
          'Transmisión pedagógica del sistema Uechi-Ryu de Kanei Uechi.',
          'Anatomía aplicada al acondicionamiento progresivo sin lesión.',
          'Evaluación objetiva en tribunales autonómicos.',
        ],
      },
    },
  },
  {
    nombre: 'Kenpo Karate',
    fundador: 'Tradición Kenpo',
    origen: 'Hawái / EE. UU. (1950)',
    programas: {
      'Cinturón Negro': {
        katas: ['Forma Corta 1', 'Forma Corta 2', 'Pinan Nidan'],
        tecnicas:
          'Desplazamientos básicos en ángulo de 45°, bloqueos encadenados y defensa personal elemental.',
        temario: [
          'Historia básica del Kenpo y principios de línea central.',
          'Conceptos fundamentales de ángulo y distancia.',
          'Normativa general del Departamento de Kenpo FMK.',
        ],
      },
      '1.er Dan': {
        katas: ['Pinan Nidan', 'Naihanchi Shodan', 'Forma Corta 1', 'Forma Larga 1'],
        tecnicas:
          'Encadenamientos fluidos de bloqueos y contraataques múltiples en ángulo de 45°, desplazamientos rápidos en arco y defensas ante agarres.',
        temario: [
          'Orígenes del Kenpo y evolución de los principios de flujo continuo.',
          'Conceptos de línea central, ángulos de salida y economía de tiempo.',
          'Reglamento oficial FMK / RFEK de Departamento de Kenpo.',
        ],
      },
      '2.º Dan': {
        katas: ['Pinan Nidan', 'Naihanchi Shodan', 'Bassai Dai', 'Kanku'],
        tecnicas:
          'Aplicaciones dinámicas frente a ataques combinados de puño-pierna, transición inmediata a controles y barridos manteniendo el equilibrio.',
        temario: [
          'Principios físicos de masa, velocidad y par de fuerzas en Kenpo.',
          'Teoría de las cinco fases de respuesta ante agresión múltiple.',
          'Protocolo de examen de grados y normativa de arbitraje.',
        ],
      },
      '3.er Dan': {
        katas: ['Forma Larga 3', 'Naihanchi Nidan', 'Bassai', 'Kanku Dai'],
        tecnicas:
          'Defensa espontánea frente a ataques no anunciados, combinaciones libres de alta velocidad con control milimétrico y Bunkai creativo.',
        temario: [
          'Metodología de enseñanza de técnicas de defensa personal.',
          'Gestión del estrés y toma de decisiones bajo presión.',
          'Normativa de grados superiores y tribunal.',
        ],
      },
    },
  },
  {
    nombre: 'Koshiki',
    fundador: 'Masayuki Hisataka',
    origen: 'Tokio (1980)',
    programas: {
      'Cinturón Negro': {
        katas: ['Sanchin', 'Pinan Shodan – Godan', 'Seisan'],
        tecnicas:
          'Desplazamientos verticales y rotatorios básicos y combate controlado con Anzen Bogu.',
        temario: [
          'Introducción al sistema Koshiki y equipamiento de protección.',
          'Principios de torsión corporal y control de impacto.',
          'Normativa oficial FMK de examen.',
        ],
      },
      '1.er Dan': {
        katas: ['Sanchin', 'Seisan', 'Kusanku', 'Pinan Godan'],
        tecnicas:
          'Técnicas de ataque en movimiento vertical y rotatorio (Shime-waza), desplazamientos dinámicos para combate con protecciones Anzen Bogu.',
        temario: [
          'Historia del Shorinjiryu Kenkokan y creación del sistema Koshiki.',
          'Seguridad integral con equipamiento protector y control de impacto.',
          'Reglamento oficial de competición Koshiki y normativa FMK.',
        ],
      },
      '2.º Dan': {
        katas: ['Sanchin', 'Seisan', 'Kusanku', 'Chinto'],
        tecnicas:
          'Combinaciones en desplazamiento rápido con patadas giratorias controladas, proyecciones desde agarre de solapa y defensa en distancia media.',
        temario: [
          'Biomecánica del cuerpo en torsión vertical para generar potencia.',
          'Estrategia táctica en combate deportivo con marcador.',
          'Protocolo de arbitraje y actuación en tribunal de grados.',
        ],
      },
      '3.er Dan': {
        katas: ['Nijushiho', 'Bassai', 'Chinto', 'Gojushiho'],
        tecnicas:
          'Ejecución integral de katas tradicionales y su traducción táctica al combate con protecciones, más defensa personal avanzada.',
        temario: [
          'Pedagogía del Karate tradicional aplicado al deporte seguro.',
          'Planificación de temporada para competidores y practicantes.',
          'Criterios oficiales de calificación de tribunal.',
        ],
      },
    },
  },
];
