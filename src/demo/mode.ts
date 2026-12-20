/**
 * Without VITE_API_URL there is no backend, so the app runs as a demo: sample
 * data, no passwords, and changes saved only in this browser. Set VITE_API_URL
 * at build time to use the real API instead.
 */
export const DEMO = !import.meta.env.VITE_API_URL;
