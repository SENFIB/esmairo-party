import {h} from '../utils.js';
export function pageView(title,subtitle=''){const root=h('section',{class:'view-page'});root.append(h('header',{class:'sectionTitle'},h('h1',{text:title})));if(subtitle)root.append(h('p',{class:'muted',text:subtitle}));return root}
