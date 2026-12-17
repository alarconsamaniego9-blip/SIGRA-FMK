import React, { useState } from 'react';
import { useSigra } from '../context/SigraContext';
import { ScreenId } from '../types/sigra';
import { KarateBelt } from './KarateBelt';
import { KarateEmblem } from './KarateEmblem';
import { ProfileModal } from './ProfileModal';

interface InstitutionalSidebarProps {
  variant: 'karateca' | 'departamento';
  onOpenConvocatoriaModal?: () => void;
}

export const InstitutionalSidebar: React.FC<InstitutionalSidebarProps> = ({
  variant,
  onOpenConvocatoriaModal,
}) => {
  const { screen, user, navigate } = useSigra();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const karatecaItems: {
    id: ScreenId;
    label: string;
    icon: string;
  }[] = [
    { id: 'karateca-inicio', label: 'Inicio', icon: 'home' },
    {
      id: 'karateca-solicitud',
      label: 'Nueva Solicitud de Examen',
      icon: 'assignment_add',
    },
    {
      id: 'karateca-curriculum',
      label: 'Mi Currículum y Licencias',
      icon: 'badge',
    },
    {
      id: 'catalogo',
      label: 'Catálogo Técnico de Estilos/Katas',
      icon: 'menu_book',
    },
  ];

  const departamentoItems: {
    id: ScreenId;
    label: string;
    icon: string;
    action?: () => void;
  }[] = [
    { id: 'avales', label: 'Bandeja de Avales', icon: 'fact_check' },
    {
      id: 'convocatorias',
      label: 'Convocatorias',
      icon: 'calendar_month',
      action: onOpenConvocatoriaModal,
    },
    { id: 'actas', label: 'Tribunales y Actas', icon: 'gavel' },
  ];

  return (
    <>
      <aside className="lg:w-64 bg-karategi-weave text-on-secondary flex flex-col justify-between shrink-0 lg:min-h-screen border-r border-gold-institutional/30">
        <div className="p-gutter-lg flex flex-col gap-gutter-xl">
          {/* Identidad SIGRA-FMK con emblema japonés 空手 */}
          <div className="flex items-center gap-gutter-sm pb-gutter-md border-b border-white/10">
            <KarateEmblem size="sm" />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-on-secondary leading-tight">
                SIGRA-FMK
              </span>
              <span className="font-body text-body-sm text-gold-institutional truncate">
                {variant === 'karateca'
                  ? 'Portal del Karateca'
                  : 'Departamento de Grados'}
              </span>
            </div>
          </div>

          {/* Navegación principal del módulo */}
          <nav
            aria-label={
              variant === 'karateca'
                ? 'Menú principal del karateca'
                : 'Menú de gestión'
            }
            className="flex flex-col gap-gutter-xs"
          >
            {variant === 'karateca'
              ? karatecaItems.map((item) => {
                  const isActive = screen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={
                        isActive
                          ? 'w-full text-left flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary text-on-primary shadow-sm cursor-pointer'
                          : 'w-full text-left flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded text-secondary-container hover:bg-white/10 transition-colors duration-state-change cursor-pointer'
                      }
                    >
                      <span
                        className="material-symbols-outlined text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-body text-label-lg">{item.label}</span>
                    </button>
                  );
                })
              : departamentoItems.map((item) => {
                  const isActive = screen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (
                          item.id === 'convocatorias' &&
                          item.action &&
                          screen === 'avales'
                        ) {
                          item.action();
                        } else {
                          navigate(item.id);
                        }
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={
                        isActive
                          ? 'w-full text-left flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary text-on-primary shadow-sm cursor-pointer'
                          : 'w-full text-left flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded text-secondary-container hover:bg-white/10 transition-colors duration-state-change cursor-pointer'
                      }
                    >
                      <span
                        className="material-symbols-outlined text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-body text-label-lg">{item.label}</span>
                    </button>
                  );
                })}
          </nav>

          {/* Acceso cruzado rápido entre módulos SIGRA-FMK */}
          <div className="pt-gutter-md border-t border-white/15 flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-gold-institutional px-gutter-sm">
              Módulos de Tatami
            </span>
            {variant === 'karateca' ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('avales')}
                  className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded text-body-sm text-secondary-container hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    fact_check
                  </span>
                  <span>Bandeja de Avales</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('tribunal')}
                  className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded text-body-sm text-secondary-container hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    tablet_mac
                  </span>
                  <span>Consola Táctil de Tribunal</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('karateca-solicitud')}
                  className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded text-body-sm text-secondary-container hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    assignment_add
                  </span>
                  <span>Portal del Karateca</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('tribunal')}
                  className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded text-body-sm text-secondary-container hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    tablet_mac
                  </span>
                  <span>Consola Táctil de Tribunal</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('catalogo')}
                  className="w-full text-left flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded text-body-sm text-secondary-container hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    menu_book
                  </span>
                  <span>Catálogo Normativo</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Tarjeta de Perfil Clicable con Cinturón Gráfico (Obi) */}
        <div className="p-gutter-md border-t border-gold-institutional/30 bg-sumi-surface/80">
          <button
            type="button"
            onClick={() => setIsProfileOpen(true)}
            aria-label="Editar perfil federativo y cerrar sesión"
            className="w-full p-gutter-sm rounded-md hover:bg-white/10 transition-colors flex flex-col gap-gutter-xs text-left cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-gutter-sm w-full">
              <div className="flex items-center gap-gutter-sm min-w-0">
                {user.fotoUrl ? (
                  <img
                    src={user.fotoUrl}
                    alt={user.nombre}
                    className="w-10 h-10 rounded-full object-cover border border-gold-institutional shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary border border-gold-institutional flex items-center justify-center font-headline text-label-lg shrink-0">
                    {user.iniciales}
                  </div>
                )}
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-label-lg text-on-secondary truncate">
                    {user.nombre}
                  </span>
                  <span className="font-mono text-body-sm text-secondary-container tabular-nums truncate">
                    {user.licenciaFmk} · {user.gradoActual}
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-body-lg text-gold-institutional opacity-80 group-hover:opacity-100 shrink-0"
                aria-hidden="true"
              >
                settings
              </span>
            </div>
            <div className="pl-12">
              <KarateBelt grade={user.gradoActual} compact showLabel={false} />
            </div>
          </button>
        </div>
      </aside>

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </>
  );
};
