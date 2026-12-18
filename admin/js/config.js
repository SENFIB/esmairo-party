export const APP_NAME='SENParty';
export const APP_VERSION='2.0.1';
export const DEFAULT_WORKER_URL='';
export function getApiBase(){return (document.querySelector('meta[name="esmairo-api-base"]')?.content||DEFAULT_WORKER_URL).trim().replace(/\/$/,'')}
