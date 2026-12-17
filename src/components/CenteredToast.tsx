import React, { useEffect } from 'react';
import { useSigra } from '../context/SigraContext';

export const CenteredToast: React.FC = () => {
  const { centeredNotice, dismissCenteredNotice } = useSigra();

  useEffect(() => {
    if (!centeredNotice) return;
    const timer = window.setTimeout(() => {
      dismissCenteredNotice();
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [centeredNotice, dismissCenteredNotice]);

  if (!centeredNotice) return null;

  const toneStyles =
    centeredNotice.tone === 'error'
      ? 'border-error bg-error-container text-on-error-container'
      : centeredNotice.tone === 'warning'
        ? 'border-warning bg-warning-container text-on-warning-container'
        : centeredNotice.tone === 'info'
          ? 'border-secondary bg-secondary-container text-on-secondary-container'
          : 'border-success bg-success-container text-on-success-container';

  const iconName =
    centeredNotice.tone === 'error'
      ? 'error'
      : centeredNotice.tone === 'warning'
        ? 'warning'
        : centeredNotice.tone === 'info'
          ? 'info'
          : 'check_circle';

  return (
    <div
      role="status"
      aria-live="assertive"
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center p-gutter-md"
    >
      <div
        className={`pointer-events-auto max-w-md w-full rounded-md border-2 p-gutter-lg shadow-xl flex items-center justify-between gap-gutter-md ${toneStyles}`}
      >
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-headline-md shrink-0" aria-hidden="true">
            {iconName}
          </span>
          <p className="font-headline text-title-md">{centeredNotice.message}</p>
        </div>
        <button
          type="button"
          onClick={dismissCenteredNotice}
          aria-label="Cerrar notificación"
          className="p-gutter-xs rounded hover:bg-on-surface/10 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>
    </div>
  );
};
