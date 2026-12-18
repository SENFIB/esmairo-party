import {h} from '../utils.js';
export function createAuditView({t,onUpdated=()=>{}}){const root=h('section',{class:'audit-view'});root.append(h('h1',{text:t('audit')}));root.addEventListener('audit:updated',onUpdated);return root}
