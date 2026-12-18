export function h(tag,attrs={},...children){const node=document.createElement(tag);for(const [key,value]of Object.entries(attrs||{})){if(key==='class')node.className=value;else if(key==='text')node.textContent=value;else if(key.startsWith('on')&&typeof value==='function')node.addEventListener(key.slice(2).toLowerCase(),value);else if(value!==undefined&&value!==null)node.setAttribute(key,String(value))}for(const child of children.flat()){if(child instanceof Node)node.append(child);else if(child!==undefined&&child!==null)node.append(document.createTextNode(String(child)))}return node}
export function clear(node){node.replaceChildren();return node}
export function ltr(value){return h('bdi',{dir:'ltr'},String(value??''))}
export function fmtDateTime(value,lang='fa'){if(!value)return'—';try{return new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeStyle:'short'}).format(new Date(value))}catch{return String(value)}}
export function statusBadge(status,text){return h('span',{class:`badge ${status||''}`,'data-status':status},text||status||'—')}
export async function copyToClipboard(value){await navigator.clipboard.writeText(String(value));return true}
export function debounce(fn,wait=250){let timer;return(...args)=>{clearTimeout(timer);timer=setTimeout(()=>fn(...args),wait)}}
