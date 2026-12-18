import {h} from '../utils.js';
export function createLoginView({t,onSubmit}){const card=h('section',{id:'login',class:'login card'}),form=h('form',{id:'loginForm'});card.append(h('h1',{text:t('loginTitle')}),h('p',{class:'muted',text:t('loginDesc')}));form.addEventListener('submit',onSubmit);card.append(form);return card}
