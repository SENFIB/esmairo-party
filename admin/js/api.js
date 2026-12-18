import {API_BASE} from './config.js';
let token=sessionStorage.getItem('sen-lic-token')||'',csrf=sessionStorage.getItem('sen-lic-csrf')||'';
export function setBase(v){localStorage.setItem('sen-license-api',v.replace(/\/$/,''))}
export function hasSession(){return !!token}
async function req(path,{method='GET',body,write=false}={}){const base=localStorage.getItem('sen-license-api')||API_BASE;if(!base)throw Error('API_BASE');const h={'Accept':'application/json'};if(token)h.Authorization='Bearer '+token;if(write){h['Content-Type']='application/json';h['X-CSRF-Token']=csrf}const r=await fetch(base+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body)});const j=await r.json().catch(()=>({ok:false,error:'Invalid JSON'}));if(!r.ok||j.ok===false)throw Error(j.error||j.code||('HTTP '+r.status));return j}
export async function login(adminKey){const r=await req('/admin/auth/login',{method:'POST',body:{adminKey},write:true});token=r.token;csrf=r.csrfToken;sessionStorage.setItem('sen-lic-token',token);sessionStorage.setItem('sen-lic-csrf',csrf);return r}
export async function session(){return req('/admin/auth/session')}
export async function logout(){try{await req('/admin/auth/logout',{method:'POST',body:{},write:true})}finally{token=csrf='';sessionStorage.removeItem('sen-lic-token');sessionStorage.removeItem('sen-lic-csrf')}}
export const overview=()=>req('/admin/overview');
export const listKeys=(q={})=>req('/admin/keys?'+new URLSearchParams(q));
export const getKey=k=>req('/admin/keys/'+encodeURIComponent(k));
export const createKey=b=>req('/admin/keys',{method:'POST',body:b,write:true});
export const patchKey=(k,b)=>req('/admin/keys/'+encodeURIComponent(k),{method:'PATCH',body:b,write:true});
export const keyAction=(k,a,b={})=>req('/admin/keys/'+encodeURIComponent(k)+'/'+a,{method:'POST',body:b,write:true});
export const deleteKey=k=>req('/admin/keys/'+encodeURIComponent(k),{method:'DELETE',body:{},write:true});
export const audit=q=>req('/admin/audit?'+new URLSearchParams(q));
export const getSettings=()=>req('/admin/settings');
export const updateSettings=b=>req('/admin/settings',{method:'PATCH',body:b,write:true});
export const exportUrl=fmt=>{const base=localStorage.getItem('sen-license-api')||API_BASE;return base+'/admin/export?format='+encodeURIComponent(fmt)};
export const authHeaders=()=>({Authorization:'Bearer '+token});
