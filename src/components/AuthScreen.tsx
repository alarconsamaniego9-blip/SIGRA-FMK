import React, { useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { KARATE_STYLES, ROLE_OPTIONS } from '../data/normativa';
import { KarateStyleName, UserRole } from '../types/sigra';
import { FmkCrest } from './FmkCrest';
import { KarateEmblem } from './KarateEmblem';

export const AuthScreen: React.FC = () => {
  const {
    convocatorias,
    loginWithCredentials,
    registerAccount,
    navigate,
    showCenteredNotice,
  } = useSigra();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('aspirante');
  const [identifier, setIdentifier] = useState('51049283L');
  const [password, setPassword] = useState('FMK-2026-SIGRA');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSession, setKeepSession] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [regNombre, setRegNombre] = useState('');
  const [regDni, setRegDni] = useState('');
  const [regLicenciaClub, setRegLicenciaClub] = useState('');
  const [regEstilo, setRegEstilo] = useState<KarateStyleName>('Shotokan');
  const [regGrado, setRegGrado] = useState('1.er Kyu');
  const [regFechaNac, setRegFechaNac] = useState('2001-04-15');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const activeConvocatoria =
    convocatorias.find((c) => c.estado === 'Abierta') ?? convocatorias[0];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = loginWithCredentials({
      role,
      identifier,
      password,
      keepSession,
    });
    if (!res.ok && res.error) {
      setLoginError(res.error);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = registerAccount({
      nombre: regNombre,
      dni: regDni,
      licenciaYClub: regLicenciaClub,
      estilo: regEstilo,
      gradoActual: regGrado,
      email: regEmail,
      password: regPassword,
      role,
      fechaNacimiento: regFechaNac,
    });

    setIdentifier(created.identificador);
    setPassword(created.password);
    setRole(created.rol);
    setRegNombre('');
    setRegDni('');
    setRegLicenciaClub('');
    setRegEmail('');
    setRegPassword('');
    setLoginError(null);
    setAuthTab('login');
  };

  const handleRecover = (e: React.MouseEvent) => {
    e.preventDefault();
    showCenteredNotice(
      'Se ha enviado un enlace de recuperación de credencial al correo asociado a su licencia FMK.',
      'info'
    );
  };

  const handleQuickDemo = (targetRole: UserRole, demoId: string) => {
    loginWithCredentials({
      role: targetRole,
      identifier: demoId,
      password: 'FMK-2026-SIGRA',
      keepSession: true,
    });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-sumi-bg">
      {/* Panel Izquierdo: Estética Marcial Sumi-e + Textura Tatami/Karategi + Emblema 空手 */}
      <aside className="lg:col-span-5 bg-tatami-pattern text-on-secondary p-gutter-xl lg:p-section flex flex-col justify-between gap-gutter-xl border-b lg:border-b-0 lg:border-r border-gold-institutional/30">
        <div className="flex flex-col gap-gutter-xl">
          {/* Cabecera Marcial Oficial */}
          <div className="flex items-center gap-gutter-md">
            <KarateEmblem size="lg" />
            <div className="w-12 h-12 rounded bg-surface p-1 flex items-center justify-center shrink-0 border border-gold-institutional">
              <FmkCrest className="w-full h-full object-contain rounded-sm" />
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-body text-label-sm text-gold-institutional uppercase tracking-wider">
                道場 · Sede Oficial de Grados
              </span>
              <h1 className="font-headline text-headline-md text-on-secondary text-balance leading-tight">
                SIGRA-FMK — Federación Madrileña de Karate
              </h1>
              <p className="font-body text-body-sm text-secondary-container">
                Sistema Integral de Gestión de Grados · Cinturón Negro y Dan
              </p>
            </div>
          </div>

          {/* Franja simbólica de honor marcial (rojo bermellón + oro) */}
          <div className="h-1 w-full rounded-full bg-gradient-to-r from-primary via-gold-institutional to-primary/20" />

          {/* Estado de Convocatorias Activas */}
          <section
            aria-labelledby="convocatorias-heading"
            className="bg-sumi-surface/90 border border-gold-institutional/30 rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-lg"
          >
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <h2
                id="convocatorias-heading"
                className="font-headline text-title-lg text-on-secondary flex items-center gap-gutter-sm"
              >
                <span
                  className="material-symbols-outlined text-gold-institutional"
                  aria-hidden="true"
                >
                  event_available
                </span>
                <span>Convocatorias en Tatami</span>
              </h2>
              <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-gold-institutional/20 border border-gold-institutional/50 text-gold-container font-body text-label-sm">
                {activeConvocatoria?.rangoGrados ?? 'Cinturón Negro a 3.er Dan'}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {convocatorias.slice(0, 2).map((conv) => (
                <div
                  key={conv.id}
                  className="bg-sumi-bg/85 border border-white/10 text-on-secondary rounded p-gutter-md flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-lg text-on-secondary">
                      {conv.titulo}
                    </span>
                    <span className="font-body text-body-sm text-secondary-container tabular-nums">
                      {conv.fechaExamenDisplay} · {conv.sede}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm shrink-0 ${
                      conv.estado === 'Abierta'
                        ? 'bg-success text-on-success'
                        : 'bg-primary text-on-primary'
                    }`}
                  >
                    {conv.estado}
                  </span>
                </div>
              ))}

              <div className="bg-sumi-bg/85 border border-gold-institutional/30 text-on-secondary rounded p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-gold-container">
                    Cierre de Inscripción y Avales
                  </span>
                  <span className="font-body text-body-sm text-secondary-container tabular-nums">
                    Regla de 35 días previos:{' '}
                    {activeConvocatoria?.fechaCierreDisplay ?? '14/11/2026'}
                  </span>
                </div>
                <span className="font-mono text-mono-md text-gold-institutional font-bold tabular-nums">
                  {activeConvocatoria?.diasRestantes ?? 35}d
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Aviso de Seguridad RGPD / LOPDP */}
        <footer className="border-t border-white/15 pt-gutter-lg flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-gold-institutional shrink-0"
            aria-hidden="true"
          >
            verified_user
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-label-md text-on-secondary">
              Aviso de Seguridad RGPD / LOPDGDD
            </p>
            <p className="font-body text-body-sm text-secondary-container text-pretty">
              Sus datos federativos, historial de licencias y certificados médicos son
              tratados por la FMK conforme al Reglamento (UE) 2016/679 (RGPD) y la
              LOPDGDD 3/2018 con trazabilidad oficial mediante código CSV.
            </p>
          </div>
        </footer>
      </aside>

      {/* Panel Derecho: Autenticación y Registro */}
      <main className="lg:col-span-7 bg-surface p-gutter-xl lg:p-section flex items-center justify-center">
        <div className="w-full max-w-lg flex flex-col gap-gutter-lg">
          <header className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-serif text-title-md text-primary font-bold">
                空手道
              </span>
              <span className="font-body text-label-md text-primary uppercase tracking-wider">
                Sede Electrónica de Grados FMK
              </span>
            </div>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Acceso e Identidad Federativa
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              Seleccione su perfil institucional e identifíquese con su licencia FMK o
              DNI.
            </p>
          </header>

          {/* Pestañas Iniciar Sesión / Registrar Cuenta */}
          <div
            role="tablist"
            aria-label="Modo de acceso"
            className="grid grid-cols-2 bg-surface-container p-gutter-xs rounded border border-outline-variant"
          >
            <button
              id="tab-login"
              type="button"
              role="tab"
              aria-selected={authTab === 'login'}
              aria-controls="panel-login"
              onClick={() => {
                setAuthTab('login');
                setLoginError(null);
              }}
              className={
                authTab === 'login'
                  ? 'py-gutter-sm px-gutter-md rounded-sm font-body text-label-lg bg-sumi-bg text-on-secondary shadow-sm transition-colors duration-state-change cursor-pointer'
                  : 'py-gutter-sm px-gutter-md rounded-sm font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer'
              }
            >
              Iniciar Sesión
            </button>
            <button
              id="tab-register"
              type="button"
              role="tab"
              aria-selected={authTab === 'register'}
              aria-controls="panel-register"
              onClick={() => {
                setAuthTab('register');
                setLoginError(null);
              }}
              className={
                authTab === 'register'
                  ? 'py-gutter-sm px-gutter-md rounded-sm font-body text-label-lg bg-sumi-bg text-on-secondary shadow-sm transition-colors duration-state-change cursor-pointer'
                  : 'py-gutter-sm px-gutter-md rounded-sm font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer'
              }
            >
              Registrar Cuenta
            </button>
          </div>

          {/* Selector de Rol Institucional */}
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="role-select"
              className="font-body text-label-md text-on-surface"
            >
              Perfil / Rol Federativo
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-gutter-md top-1/2 -translate-y-1/2 text-primary pointer-events-none"
                aria-hidden="true"
              >
                badge
              </span>
              <select
                id="role-select"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Panel Iniciar Sesión */}
          {authTab === 'login' ? (
            <form
              id="panel-login"
              role="tabpanel"
              aria-labelledby="tab-login"
              className="flex flex-col gap-gutter-md"
              onSubmit={handleLoginSubmit}
            >
              <label className="flex flex-col gap-gutter-xs">
                <span className="text-label-md text-on-surface">
                  DNI / NIE, Correo o N.º de Licencia FMK
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-gutter-md text-outline text-title-lg pointer-events-none"
                  >
                    person
                  </span>
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Ej. 51049283L o FMK-28-04192"
                    className="w-full rounded border border-outline-variant bg-surface pl-10 pr-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="text-label-md text-on-surface">
                  Credencial de Acceso
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-gutter-md text-outline text-title-lg pointer-events-none"
                  >
                    lock
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Introduzca su contraseña federativa"
                    className="w-full rounded border border-outline-variant bg-surface pl-10 pr-10 py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Mostrar u ocultar contraseña"
                    className="absolute right-gutter-sm text-outline hover:text-on-surface p-gutter-xs cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-title-lg"
                      aria-hidden="true"
                    >
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={keepSession}
                    onChange={(e) => setKeepSession(e.target.checked)}
                    className="rounded border-outline text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    Mantener sesión activa
                  </span>
                </label>
                <a
                  href="#recuperar"
                  onClick={handleRecover}
                  className="font-body text-label-md text-on-surface hover:text-primary underline underline-offset-2"
                >
                  ¿Olvidó su credencial?
                </a>
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="rounded border border-error bg-error-container text-on-error-container p-gutter-sm font-body text-body-sm"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  login
                </span>
                <span>Acceder a SIGRA-FMK</span>
              </button>
            </form>
          ) : (
            /* Panel Registrar Cuenta */
            <form
              id="panel-register"
              role="tabpanel"
              aria-labelledby="tab-register"
              className="flex flex-col gap-gutter-md"
              onSubmit={handleRegisterSubmit}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Nombre y Apellidos
                  </span>
                  <input
                    type="text"
                    required
                    value={regNombre}
                    onChange={(e) => setRegNombre(e.target.value)}
                    placeholder="Ej. Elena Navarro Soto"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">DNI / NIE</span>
                  <input
                    type="text"
                    required
                    value={regDni}
                    onChange={(e) => setRegDni(e.target.value)}
                    placeholder="Ej. 51049283L"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Estilo de Karate
                  </span>
                  <select
                    value={regEstilo}
                    onChange={(e) =>
                      setRegEstilo(e.target.value as KarateStyleName)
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
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Fecha de Nacimiento
                  </span>
                  <input
                    type="date"
                    required
                    value={regFechaNac}
                    onChange={(e) => setRegFechaNac(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    N.º Licencia FMK y Club
                  </span>
                  <input
                    type="text"
                    required
                    value={regLicenciaClub}
                    onChange={(e) => setRegLicenciaClub(e.target.value)}
                    placeholder="FMK-28-04192 · Club Karate Bushido Madrid"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Grado Actual
                  </span>
                  <select
                    value={regGrado}
                    onChange={(e) => setRegGrado(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="1.er Kyu">1.er Kyu (Marrón)</option>
                    <option value="Cinturón Negro">Cinturón Negro</option>
                    <option value="1.er Dan">1.er Dan</option>
                    <option value="2.º Dan">2.º Dan</option>
                    <option value="3.er Dan">3.er Dan</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Correo Electrónico Oficial
                  </span>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="elena.navarro@fmk.es"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="text-label-md text-on-surface">
                    Contraseña Federativa
                  </span>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Mín. 6 caracteres"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-sumi-bg text-on-secondary border border-gold-institutional/50 font-body text-label-lg transition-colors duration-state-change hover:bg-sumi-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg text-gold-institutional" aria-hidden="true">
                  how_to_reg
                </span>
                <span>Registrar Cuenta</span>
              </button>
            </form>
          )}

          {/* Accesos Directos por Perfil */}
          <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-body text-label-sm text-on-surface-variant">
              Acceso rápido de demostración al tatami por perfil
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleQuickDemo('aspirante', '51049283L')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Aspirante
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Portal del Karateca
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('entrenador', '09412841K')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Entrenador
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Bandeja de Avales
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('juez', '22091844M')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Juez / Tribunal
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Consola en Sala
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('arbitro', '47119022B')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Árbitro
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Consola Tatami
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('departamento', 'FMK-ADMIN-01')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Dpto. Grados
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Admin y Convocatorias
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('catalogo')}
                className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface-container-low hover:border-primary text-left transition-colors cursor-pointer"
              >
                <span className="block font-body text-label-md text-on-surface">
                  Normativa
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  Catálogo de Estilos
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
