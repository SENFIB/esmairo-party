import {h} from '../utils.js';
export function pageHeader(title,description,actions=null){const row=h('div',{class:'page-head'},h('div',{},h('h1',{},title),description?h('p',{},description):null));if(actions)row.append(actions);return row}
export function titledCard(title,content,actions=null){const card=h('section',{class:'card'}),head=h('div',{class:'card-title'},h('h2',{},title));if(actions)head.append(actions);card.append(head,content);return card}
export function field(label,control,opts={}){const wrap=h('label',{class:`field${opts.full?' full':''}`},h('span',{},label),control);return wrap}
export function actionsRow(...children){return h('div',{class:'quick-actions'},...children)}
