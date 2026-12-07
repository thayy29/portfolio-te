/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree form id (the part after /f/). When missing, the contact form falls back to mailto. */
  readonly VITE_FORMSPREE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
