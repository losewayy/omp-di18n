import test from 'node:test';
import assert from 'node:assert/strict';
import { translateNativePrefs } from '../omp-di18n/omp-di18n.ts';

test('translates only display text in native settings and preserves actions and private input', () => {
  const node = { k:'prefs', key:'settings', p: {
    title:'Settings', lead:'Intro', page:'general', query:'private search',
    editing:{row:'model.key',draft:'secret draft'},
    pages:[{id:'general',label:'General',group:'Core'}],
    sections:[{id:'sec',title:'Display',rows:[{id:'model.key',label:'Mode',hint:'Hint',warning:'Warning',
      control:{k:'choice',value:'Keep',options:[{value:'do-not-change',label:'Rebuild',detail:'Hint'}]}}]}]
  }, c:[{k:'text',p:{text:'private chat'}}] };
  const dict={Settings:'设置',Intro:'介绍',General:'通用',Core:'核心',Display:'显示',Mode:'模式',Hint:'提示',Warning:'警告',Rebuild:'重建'};
  const original=structuredClone(node);
  const out=translateNativePrefs(node, s => dict[s] ?? s);
  assert.equal(out.p.title,'设置');
  assert.equal(out.p.pages[0].label,'通用');
  assert.equal(out.p.sections[0].title,'显示');
  const row=out.p.sections[0].rows[0];
  assert.equal(row.label,'模式');
  assert.equal(row.hint,'提示');
  assert.equal(row.control.options[0].label,'重建');
  assert.equal(row.control.options[0].detail,'提示');
  assert.equal(row.id,'model.key');
  assert.equal(row.control.value,'Keep');
  assert.equal(row.control.options[0].value,'do-not-change');
  assert.equal(out.p.query,'private search');
  assert.equal(out.p.editing.draft,'secret draft');
  assert.equal(out.c[0].p.text,'private chat');
  assert.deepEqual(node,original);
});

test('leaves other native views and unmatched text unchanged', () => {
  const text={k:'text',p:{text:'Settings'}};
  assert.equal(translateNativePrefs(text, () => 'wrong'),text);
  const input={k:'prefs',p:{title:'Unknown text',sections:[],pages:[]}};
  assert.equal(translateNativePrefs(input, x=>x).p.title,'Unknown text');
});
