import {h} from '../utils.js';
export function createLicensesView({t,onUpdated=()=>{}}){const root=h('section',{class:'licenses-view'});root.append(h('h1',{text:t('licenses')}));root.addEventListener('licenses:updated',onUpdated);return root}
