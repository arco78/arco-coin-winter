export interface TelegramWebAppUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TelegramWebAppInstance {
  initData?: string;
  initDataUnsafe?: {
    user?: TelegramWebAppUser;
  };
  ready?: () => void;
  expand?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebAppInstance;
    };
  }
}

export function initTelegramMiniApp(): {
  isTelegram: boolean;
  initData: string;
  telegramUser: TelegramWebAppUser | null;
} {
  if (typeof window === 'undefined') {
    return { isTelegram: false, initData: '', telegramUser: null };
  }

  const tg = window.Telegram?.WebApp;
  if (tg) {
    try {
      tg.ready?.();
      tg.expand?.();
      tg.setHeaderColor?.('#040B18');
      tg.setBackgroundColor?.('#020612');
    } catch {
      // Ignore WebApp theming errors on older Telegram clients
    }
    const initData = typeof tg.initData === 'string' ? tg.initData : '';
    const user = tg.initDataUnsafe?.user ?? null;
    if (initData || user) {
      return {
        isTelegram: true,
        initData,
        telegramUser: user,
      };
    }
  }

  return { isTelegram: false, initData: '', telegramUser: null };
}

const CLIENT_ID_KEY = 'arco_web_client_id';

export function getOrCreateWebClientId(): string {
  if (typeof window === 'undefined') return 'server_preview';
  try {
    const existing = localStorage.getItem(CLIENT_ID_KEY);
    if (existing && existing.length >= 6) return existing;
    const generated =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
        : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(CLIENT_ID_KEY, generated);
    return generated;
  } catch {
    return 'guest_browser';
  }
}
