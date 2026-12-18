import {h} from '../utils.js';
export function createLicensesView({onUpdated}={}){const root=h('section',{'data-view':'licenses'});if(onUpdated)root.addEventListener('view:updated',onUpdated);return root}
