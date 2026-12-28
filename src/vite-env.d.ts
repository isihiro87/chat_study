/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN: string;
  readonly VITE_FIREBASE_PROJECT_ID: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string;
  readonly VITE_FIREBASE_APP_ID: string;
  readonly VITE_FIREBASE_MEASUREMENT_ID: string;
  readonly VITE_LINE_LOGIN_CHANNEL_ID: string;
  readonly VITE_LINE_AUTH_FN_URL: string;
  readonly VITE_PREMIUM_CHECKOUT_FN_URL?: string;
  readonly VITE_PREMIUM_PROMO_END_AT?: string;
  readonly VITE_CONTACT_FN_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface StudyActivity {
  stop(completed?: boolean): void;
  pause(paused: boolean): void;
  touch(): void;
  step(position: number, count: number, id?: string): void;
  answer(choice: number, correct: number): void;
  action(
    name: 'back' | 'audio' | 'speed' | 'auto' | 'reveal' | 'skip',
    value?: number | boolean
  ): void;
}
interface Window {
  studyMetrics?: {
    begin(
      kind: 'chat' | 'typing' | 'quiz',
      unit: string,
      mode?: string
    ): StudyActivity;
  };

  gtag: (...args: unknown[]) => void;
  dataLayer: unknown[];
}
