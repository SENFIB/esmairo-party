import {getApiBase} from './config.js';
import {tr} from './i18n.js';
const SESSION_KEY='esmairo_hub_admin_session';let apiOverride='';
function readSession(){try{return JSON.parse(sessionStorage.getItem(SESSION_KEY)||'{}')}catch{return{}}}
function writeSession(v){sessionStorage.setItem(SESSION_KEY,JSON.stringify(v))}
export function setBase(v){apiOverride=String(v||'').trim().replace(/\/$/,'')}
export function hasSession(){return !!readSession().token}
function uiLanguage(){return(document.documentElement.lang||'fa').slice(0,2)}
export function mapErrorMessage(error){const raw=String(error||'');const keys={invalid_credentials:'invalidCredentials',unauthorized:'unauthorized',session_expired:'sessionExpired',rate_limited:'rateLimited',csrf_invalid:'csrfInvalid',invalid_response:'invalidResponse',network_error:'networkError',export_failed:'exportFailed',http_429:'rateLimited'};return keys[raw]?tr(keys[raw],uiLanguage()):raw==='API_BASE'?raw:tr('requestFailed',uiLanguage())}
export async function rawFetch(path,{method='GET',auth=true,csrf=false,body,timeoutMs=15000,responseType='json'}={}){const base=apiOverride||getApiBase();if(!base)throw Error('API_BASE');const sess=readSession(),headers={Accept:responseType==='blob'?'text/csv, application/json':'application/json'};if(body!==undefined)headers['Content-Type']='application/json';if(auth&&sess.token)headers.Authorization='Bearer '+sess.token;if(csrf&&sess.csrfToken)headers['X-CSRF-Token']=sess.csrfToken;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeoutMs);let response;try{response=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal})}catch{throw Error(mapErrorMessage('network_error'))}finally{clearTimeout(timer)}if(responseType==='blob'&&response.ok)return response.blob();const data=await response.json().catch(()=>({ok:false,error:'invalid_response'}));if(!response.ok||data.ok===false)throw Error(mapErrorMessage(data.code||data.error||('http_'+response.status)));return data}
export async function login(adminKey){const result=await rawFetch('/admin/auth/login',{method:'POST',auth:false,body:{adminKey}});writeSession({token:result.token,csrfToken:result.csrfToken,expiresAt:result.expiresAt});return result}
export const health=()=>rawFetch('/health',{auth:false});
export const checkLicense=(key,hwid,platform)=>rawFetch('/check?'+new URLSearchParams({key,hwid,platform}),{auth:false});
export const session=()=>rawFetch('/admin/auth/session');
export const listSessions=()=>rawFetch('/admin/auth/sessions');
export const removeSession=id=>rawFetch('/admin/auth/sessions/'+encodeURIComponent(id),{method:'DELETE',csrf:true,body:{}});
export const revokeAllSessions=includeCurrent=>rawFetch('/admin/auth/revoke-all',{method:'POST',csrf:true,body:{includeCurrent:!!includeCurrent}});
export async function logout(){try{await rawFetch('/admin/auth/logout',{method:'POST',csrf:true,body:{}})}finally{sessionStorage.removeItem(SESSION_KEY)}}
export const overview=()=>rawFetch('/admin/overview');
export const listKeys=(q={})=>rawFetch('/admin/keys?'+new URLSearchParams(q));
export const getKey=k=>rawFetch('/admin/keys/'+encodeURIComponent(k));
export const createKey=b=>rawFetch('/admin/keys',{method:'POST',csrf:true,body:b});
export const patchKey=(k,b)=>rawFetch('/admin/keys/'+encodeURIComponent(k),{method:'PATCH',csrf:true,body:b});
export const keyAction=(k,a,b={})=>rawFetch('/admin/keys/'+encodeURIComponent(k)+'/'+a,{method:'POST',csrf:true,body:b});
export const deleteKey=k=>rawFetch('/admin/keys/'+encodeURIComponent(k),{method:'DELETE',csrf:true,body:{}});
export const audit=q=>rawFetch('/admin/audit?'+new URLSearchParams(q));
export const getSettings=()=>rawFetch('/admin/settings');
export const updateSettings=b=>rawFetch('/admin/settings',{method:'PATCH',csrf:true,body:b});
export const downloadExport=(fmt='json')=>rawFetch('/admin/export?format='+encodeURIComponent(fmt),{responseType:'blob'});
