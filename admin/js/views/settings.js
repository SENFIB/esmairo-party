import {h} from '../utils.js';
export function createSettingsView({onUpdated}={}){const root=h('section',{'data-view':'settings'});if(onUpdated)root.addEventListener('view:updated',onUpdated);return root}
