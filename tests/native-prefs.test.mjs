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

test('translates real 18.17 settings descriptions without changing their controls', async () => {
  const { readFile } = await import('node:fs/promises');
  const dict = JSON.parse(await readFile(new URL('../omp-di18n/omp-di18n.zh-CN.json', import.meta.url), 'utf8'));
  const lead = 'Thinking, sampling, the system prompt, retries and the helper models.';
  const hint = 'Keep finished thinking blocks expanded instead of collapsing them when the turn ends';
  const input = { k: 'prefs', p: { lead, sections: [{ rows: [{ id: 'thinking.expand', hint, control: { k: 'switch', on: false } }] }] } };
  const out = translateNativePrefs(input, text => dict[text] ?? text);
  assert.equal(out.p.lead, '思考、采样、系统提示词、重试和辅助模型。');
  assert.equal(out.p.sections[0].rows[0].hint, '在本轮结束后保持已完成的思考块展开，而不是将其折叠');
  assert.deepEqual(out.p.sections[0].rows[0].control, { k: 'switch', on: false });
  assert.equal(input.p.lead, lead);
});
