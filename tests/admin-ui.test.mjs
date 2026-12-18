import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {DICT,LANGS} from '../admin/js/i18n.js';

test('all UI translation entries have non-empty EN/FA/AR values',()=>{
  assert.deepEqual(LANGS,['en','fa','ar']);
  for(const [key,value] of Object.entries(DICT)){
    assert.ok(Array.isArray(value),`${key} must be an array`);
    assert.equal(value.length,3,`${key} must define three languages`);
    value.forEach((text,index)=>assert.equal(typeof text,'string',`${key}/${LANGS[index]} must be text`));
    value.forEach((text,index)=>assert.ok(text.trim(),`${key}/${LANGS[index]} must not be empty`));
  }
});

test('admin shell uses same-origin scripts and a self-hosted font policy',async()=>{
  const html=await readFile(new URL('../admin/index.html',import.meta.url),'utf8');
  assert.match(html,/script-src 'self'/);
  assert.match(html,/font-src 'self'/);
  assert.match(html,/name="esmairo-api-base"/);
  assert.match(html,/<div id="root"/);
});

test('admin JavaScript does not use unsafe HTML injection or dynamic evaluation',async()=>{
  const {readdir}=await import('node:fs/promises');
  async function walk(dir){const out=[],url=new URL(`../admin/${dir}/`,import.meta.url);for(const entry of await readdir(url,{withFileTypes:true})){const relative=`${dir}/${entry.name}`;if(entry.isDirectory())out.push(...await walk(relative));else if(entry.name.endsWith('.js'))out.push(await readFile(new URL(`../admin/${relative}`,import.meta.url),'utf8'))}return out}
  const sources=await walk('js');
  for(const source of sources){assert.doesNotMatch(source,/\.innerHTML\s*=/);assert.doesNotMatch(source,/\beval\s*\(|\bnew\s+Function\s*\(/)}
});

test('session token is stored in the required sessionStorage record only',async()=>{
  const source=await readFile(new URL('../admin/js/api.js',import.meta.url),'utf8');
  assert.match(source,/esmairo_hub_admin_session/);
  assert.doesNotMatch(source,/localStorage/);
  assert.match(source,/X-CSRF-Token/);
});
