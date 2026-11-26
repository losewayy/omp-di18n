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

test('translates native number-step and action labels without changing stored values', () => {
  const input = { k: 'prefs', p: { sections: [{ rows: [
    { id: 'paste.lines', control: { k: 'number', value: 100, labels: { '0': 'Unlimited', '100': '100 lines' } } },
    { id: 'provider.limits', control: { k: 'action', label: 'Edit…', act: 'edit' } },
    { id: 'unknown', control: { k: 'number', value: 1, labels: { '1': 'Unknown setting' } } },
  ] }] } };
  const original = structuredClone(input);
  const dict = { Unlimited: '无限制', '100 lines': '100 行', 'Edit…': '编辑…' };
  const rows = translateNativePrefs(input, text => dict[text] ?? text).p.sections[0].rows;
  assert.deepEqual(rows[0].control, { k: 'number', value: 100, labels: { '0': '无限制', '100': '100 行' } });
  assert.deepEqual(rows[1].control, { k: 'action', label: '编辑…', act: 'edit' });
  assert.deepEqual(rows[2].control, { k: 'number', value: 1, labels: { '1': 'Unknown setting' } });
  assert.deepEqual(input, original);
});

test('translates an active environment-variable note without changing its variable name', () => {
  const input = { k: 'prefs', p: { sections: [{ rows: [
    { hint: 'Enable feature. $OMP_FEATURE overrides this setting while it is set.' },
    { hint: 'Choose a value. Unset, it falls back to $OMP_DEFAULT.' },
  ] }] } };
  const dict = { 'Enable feature.': '启用功能。', 'Choose a value.': '选择一个值。' };
  const rows = translateNativePrefs(input, text => dict[text] ?? text).p.sections[0].rows;
  assert.equal(rows[0].hint, '启用功能。设置了 $OMP_FEATURE 时，该环境变量会覆盖此设置。');
  assert.equal(rows[1].hint, '选择一个值。未设置此项时，使用环境变量 $OMP_DEFAULT。');
  assert.equal(input.p.sections[0].rows[0].hint, 'Enable feature. $OMP_FEATURE overrides this setting while it is set.');
});

test('translates lowercase choice labels while keeping the values used by actions', () => {
  const input = { k: 'prefs', p: { sections: [{ rows: [{
    id: 'tui.hyperlinks', defaultLabel: 'Default', control: {
      k: 'choice', value: 'auto', options: [{ value: 'auto', label: 'auto' }, { value: 'off', label: 'off' }],
    },
  }, {
    id: 'theme.dark', control: { k: 'choice', value: 'auto', options: [{ value: 'auto', label: 'auto' }] },
  }, {
    id: 'task.maxEffort', control: { k: 'choice', value: 'minimal', options: [{ value: 'minimal', label: 'min' }] },
  }] }] } };
  const dict = { Auto: '自动', Off: '关闭', Default: '默认' };
  const row = translateNativePrefs(input, text => dict[text] ?? text).p.sections[0].rows[0];
  assert.equal(row.defaultLabel, '默认');
  assert.equal(row.control.value, 'auto');
  assert.deepEqual(row.control.options.map(({ value, label }) => ({ value, label })),
    [{ value: 'auto', label: '自动' }, { value: 'off', label: '关闭' }]);
  const rows = translateNativePrefs(input, text => dict[text] ?? text).p.sections[0].rows;
  assert.equal(rows[1].control.options[0].label, 'auto');
  assert.equal(rows[2].control.value, 'minimal');
  assert.equal(rows[2].control.options[0].label, '极低');
  assert.equal(input.p.sections[0].rows[0].control.options[0].label, 'auto');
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
