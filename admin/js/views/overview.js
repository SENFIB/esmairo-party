import {h} from '../utils.js';
export function createOverviewView({onUpdated}={}){const root=h('section',{'data-view':'overview'});if(onUpdated)root.addEventListener('view:updated',onUpdated);return root}
