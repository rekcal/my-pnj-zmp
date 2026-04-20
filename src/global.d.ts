/// <reference types="vite/client" />

// Global type declarations

declare global {
  interface Window {
    zalo?: {
      getUserInfo: (options: any) => void;
      getPhoneNumber: (options: any) => void;
      openPhone: (options: any) => void;
      share: (options: any) => Promise<void>;
      navigateTo: (options: any) => void;
      navigateBack: () => void;
      showToast: (options: any) => void;
      setTitle: (title: string) => void;
      storage?: {
        getStorageSync: (key: string) => string | null;
        setStorageSync: (key: string, value: string) => void;
        removeStorageSync: (key: string) => void;
        clearStorageSync: () => void;
      };
    };
  }
}

// Vite env types
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly MODE: string;
  readonly DEV: boolean;
  readonly PROD: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
