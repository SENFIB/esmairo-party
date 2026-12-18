export const APP_NAME='SENParty';
export const DEFAULT_WORKER_URL='';
export const API_BASE=(document.querySelector('meta[name="api-base"]')?.content||localStorage.getItem('sen-license-api')||DEFAULT_WORKER_URL).replace(/\/$/,'');
