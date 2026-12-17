import {
  ActaOficial,
  Convocatoria,
  Expediente,
  ScreenId,
  UserProfile,
} from '../types/sigra';

export interface SigraDatabaseSnapshot {
  accounts: UserProfile[];
  convocatorias: Convocatoria[];
  expedientes: Expediente[];
  actas: ActaOficial[];
  selectedExpedienteIdForTribunal: string;
}

export interface SigraSessionSnapshot {
  activeUserId: string | null;
  keepSession: boolean;
  screen: ScreenId;
}

export interface ISigraRepository {
  loadDatabase(seed: SigraDatabaseSnapshot): SigraDatabaseSnapshot;
  saveDatabase(data: SigraDatabaseSnapshot): void;
  loadSession(): SigraSessionSnapshot | null;
  saveSession(session: SigraSessionSnapshot): void;
  clearSession(): void;
  clearAll(): void;
}

const DB_STORAGE_KEY = 'sigra_fmk_db_v2';
const SESSION_STORAGE_KEY = 'sigra_fmk_session_v2';

export class LocalStorageSigraRepository implements ISigraRepository {
  loadDatabase(seed: SigraDatabaseSnapshot): SigraDatabaseSnapshot {
    try {
      const raw = localStorage.getItem(DB_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw) as Partial<SigraDatabaseSnapshot>;
      return {
        accounts:
          parsed.accounts && parsed.accounts.length > 0
            ? parsed.accounts
            : seed.accounts,
        convocatorias:
          parsed.convocatorias && parsed.convocatorias.length > 0
            ? parsed.convocatorias
            : seed.convocatorias,
        expedientes:
          parsed.expedientes && parsed.expedientes.length > 0
            ? parsed.expedientes
            : seed.expedientes,
        actas: parsed.actas ?? seed.actas,
        selectedExpedienteIdForTribunal:
          parsed.selectedExpedienteIdForTribunal ??
          seed.selectedExpedienteIdForTribunal,
      };
    } catch {
      return seed;
    }
  }

  saveDatabase(data: SigraDatabaseSnapshot): void {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }

  loadSession(): SigraSessionSnapshot | null {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SigraSessionSnapshot;
      if (!parsed.keepSession) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  saveSession(session: SigraSessionSnapshot): void {
    try {
      if (session.keepSession && session.activeUserId) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }

  clearSession(): void {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  clearAll(): void {
    try {
      localStorage.removeItem(DB_STORAGE_KEY);
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}

export const sigraRepository: ISigraRepository = new LocalStorageSigraRepository();
