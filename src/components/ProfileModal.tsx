import React, { useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { KARATE_STYLES } from '../data/normativa';
import { KarateStyleName } from '../types/sigra';
import { KarateBelt } from './KarateBelt';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GRADE_OPTIONS = [
  '1.er Kyu (Marrón)',
  'Cinturón Negro',
  '1.er Dan',
  '2.º Dan',
  '3.er Dan',
  '4.º Dan',
  '5.º Dan',
  '6.º Dan',
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, updateProfile, logout } = useSigra();

  const [nombre, setNombre] = useState(user.nombre);
  const [identificador, setIdentificador] = useState(user.identificador);
  const [club, setClub] = useState(user.club);
  const [estilo, setEstilo] = useState<KarateStyleName>(user.estilo);
  const [gradoActual, setGradoActual] = useState(user.gradoActual);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [fotoUrl, setFotoUrl] = useState<string | undefined>(user.fotoUrl);

  if (!isOpen) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      nombre,
      identificador,
      club,
      estilo,
      gradoActual,
      email,
      password,
      fotoUrl,
    });
    onClose();
  };

  const handleLogout = () => {
    onClose();
    logout();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/65 flex items-center justify-center p-gutter-md overflow-y-auto"
    >
      <div className="bg-surface border border-gold-institutional/40 rounded-md w-full max-w-xl overflow-hidden shadow-xl flex flex-col my-auto">
        <header className="bg-karategi-weave text-on-secondary px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-sm border-b border-gold-institutional/40">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-gold-institutional uppercase tracking-wider">
              {user.rolLabel}
            </span>
            <h2
              id="profile-modal-title"
              className="font-headline text-headline-md text-on-secondary"
            >
              Perfil Federativo y Cinturón
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal de perfil"
            className="p-gutter-xs rounded hover:bg-white/10 text-on-secondary cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form onSubmit={handleSave} className="p-gutter-xl flex flex-col gap-gutter-md">
          {/* Foto de perfil + vista previa del Cinturón */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-md rounded bg-surface-container-low border border-outline-variant">
            <div className="flex items-center gap-gutter-md min-w-0">
              {fotoUrl ? (
                <img
                  src={fotoUrl}
                  alt={nombre}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold-institutional shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-sumi-bg text-gold-institutional border-2 border-gold-institutional flex items-center justify-center font-headline text-title-lg shrink-0">
                  {user.iniciales}
                </div>
              )}
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-body text-label-md text-on-surface">
                  Foto de Perfil Federativo
                </span>
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <label className="px-gutter-sm py-gutter-xs rounded border border-outline-variant bg-surface font-body text-label-sm text-on-surface hover:border-primary cursor-pointer">
                    <span>Subir Fotografía</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </label>
                  {fotoUrl && (
                    <button
                      type="button"
                      onClick={() => setFotoUrl(undefined)}
                      className="font-body text-body-sm text-error hover:underline cursor-pointer"
                    >
                      Restablecer iniciales
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <KarateBelt grade={gradoActual} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                Nombre Completo
              </span>
              <input
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                DNI / NIE
              </span>
              <input
                type="text"
                required
                value={identificador}
                onChange={(e) => setIdentificador(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-mono text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                Club Adscrito
              </span>
              <input
                type="text"
                required
                value={club}
                onChange={(e) => setClub(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                Estilo de Karate (9 Oficiales)
              </span>
              <select
                value={estilo}
                onChange={(e) => setEstilo(e.target.value as KarateStyleName)}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                Grado Actual
              </span>
              <select
                value={gradoActual}
                onChange={(e) => setGradoActual(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-on-surface">
                Correo Electrónico Oficial
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-on-surface">
              Nueva Contraseña (dejar en blanco para mantener la actual)
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Introduzca nueva contraseña si desea cambiarla"
              className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>

          <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-error text-error font-body text-label-lg hover:bg-error-container/40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                logout
              </span>
              <span>Cerrar Sesión</span>
            </button>

            <div className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface font-body text-label-lg hover:bg-surface-container-low cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
              >
                Guardar Cambios
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
};
