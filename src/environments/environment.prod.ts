// Entorno de producción (ng build). Sustituye a environment.ts, ver angular.json.
export const environment = {
  production: true,
  apiUrl: '/api',
  sessionMinutes: 60,
  mockDelayMs: 500,
  encryptionSecret: 'clave-de-produccion',
};
