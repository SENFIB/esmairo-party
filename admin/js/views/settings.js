import {h} from '../utils.js';
export function createSettingsView({t,onUpdated=()=>{}}){const root=h('section',{class:'settings-view'});root.append(h('h1',{text:t('settings')}));root.addEventListener('settings:updated',onUpdated);return root}
