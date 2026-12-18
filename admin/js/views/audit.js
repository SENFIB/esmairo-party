import {h} from '../utils.js';
export function createAuditView({onUpdated}={}){const root=h('section',{'data-view':'audit'});if(onUpdated)root.addEventListener('view:updated',onUpdated);return root}
