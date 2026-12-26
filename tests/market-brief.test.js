// The market as cards (js/market-brief.js, at the owner's request, 2026-12-26): a number, a few words and a small chart
// first, the sentence one press away; and no word of the register on a page people read.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {figure, among, ruler, cardsOf, briefHTML} from '../js/market-brief.js';
import {LUT} from '../js/shell/market.js';
import {describeStatus} from '../js/profile-model.js';
import {statusPill} from '../js/panel.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('a finding opens with its number; “at least” is a plus, none is a zero', () => {
  assert.deepEqual(figure('2,605 คนงานโรงงาน'), {num: '2,605', unit: 'คนงานโรงงาน'});
  assert.deepEqual(figure('อย่างน้อย 14 สาขาอื่น'), {num: '14+', unit: 'สาขาอื่น'});
  assert.deepEqual(figure('At least 14 other branches'), {num: '14+', unit: 'other branches'});
  assert.deepEqual(figure('−6%'), {num: '−6%', unit: ''});
  assert.deepEqual(figure('ยังไม่พบสาขาอื่นที่มีพิกัด'), {num: '0', unit: 'สาขาอื่น'});
});

test('a place among its peers is said the way people say it: under the middle it is “fewer than”', () => {
  const of = ['สาขาในจังหวัด', 'branches in the province'];
  assert.equal(among(96, of, 'th'), 'มากกว่า 96% ของสาขาในจังหวัด'); assert.equal(among(35, of, 'th'), 'น้อยกว่า 65% ของสาขาในจังหวัด');
  assert.equal(among(50, of, 'th'), 'ราวกลาง ๆ ของสาขาในจังหวัด'); assert.equal(among(35, of, 'en'), 'fewer than 65% of branches in the province');
  assert.equal(among(100, of, 'th'), 'มากกว่าเกือบทุกสาขาในจังหวัด'); assert.equal(among(null, of, 'th'), '');
});

test('the scale of peers is the whole LDS table, in its own order and its own colours', () => {
  const html = ruler(96), colours = [...html.matchAll(/background:(#[0-9A-F]{6})/g)].map(m => m[1]);
  assert.equal(colours.length, 41); assert.deepEqual(colours, [...LUT.count]); assert.match(html, /inset-inline-start:96\.0%/); assert.equal(ruler(null), '');
});

/** A point with ten thousand made-up workers near it, and what the shell would find there. */
const set = n => ({n, lat: Array.from({length: n}, (_, i) => 13 + i * 1e-4), lon: Array.from({length: n}, () => 100), w: Array.from({length: n}, () => 100)});
const model = (verdict = {}) => ({id: 'bank', level: 'S', reach: 1000, self: true, loose: true, area: 'แขวงทดสอบ', cfg: {mode: 'market', th: 'ธนาคาร', en: 'Banks', unitTh: 'สาขา', unitEn: 'branches'}, index: {scale: {}},
  rec: {pt: {y: [2018, 2026], y0: [10, 9], y1: [60, 50], y2: [30, 41]}, pf: {y: 2030, t: [90, 94, 98]}}, points: {memo: new Map(), sets: {bank: set(40), factory: set(40)}, edge: {}},
  point: {rivals: {n: 14, m: 10, p: 50}, near: [], around: [{id: 'factory', group: 'fw', n: 22, w: 2605, p: 96}], none: false},
  verdict: {opportunity: [{id: 'day-factory', to: 'around', strength: 1, pre: '', lead: '2,605 คนงานโรงงาน', line: 'ใน 1 กม. มากกว่า 96%'}], obstacle: [], risk: [{id: 'ahead-t', to: 'change', strength: 1, pre: 'คนอยู่ในแขวงทดสอบ', lead: '−6%', line: 'เหลือราว 94 คน'}, {id: 'register', to: 'rivals', strength: 0.2, pre: '', lead: 'อย่างน้อย 14 สาขา', line: 'ทะเบียนยังเก็บเพิ่มอยู่'}], flip: '', ...verdict}});

test('one card a finding, each with a picture; what only says the register is unfinished is no risk; the rivals are always there', () => {
  const cards = cardsOf(model(), 'th');
  assert.deepEqual(cards.map(c => [c.kind, c.id, c.num]), [['opportunity', 'day-factory', '2,605'], ['risk', 'ahead-t', '−6%'], ['fact', 'rivals', '14+']]);
  assert.equal(cards[0].what, 'คนงานโรงงาน ใน 1 กม.'); assert.match(cards[0].chart, /mb-ruler/); assert.match(cards[1].chart, /mb-line/); assert.match(cards[2].chart, /mb-ruler/);
  for (const c of cards) assert.ok(c.what.length <= 60, `${c.id}: a few words, not a sentence`);
});

test('the long text is folded: a closed card shows its number, its words and its chart, and opens on the sentence', () => {
  const html = briefHTML(model(), {lang: 'th', title: 'อ่านตลาดรอบจุดนี้'});
  assert.equal((html.match(/<details class="mb-card/g) || []).length, 3); assert.doesNotMatch(html, /<details[^>]* open/);
  for (const card of html.split('<details').slice(1)) { const [face, more] = card.split('</summary>'); assert.doesNotMatch(face, /ที่เทียบ|ประมาณการ/); assert.match(more, /class="mb-more"/); assert.match(more, /data-mk="go"/); }
  assert.match(briefHTML(model(), {lang: 'th', open: new Set(['ahead-t'])}), /data-id="ahead-t" open/, 'a card the reader opened stays open when the page writes again');
  assert.doesNotMatch(briefHTML(model(), {lang: 'en', title: 'Read'}).replace(/แขวงทดสอบ|คนงานโรงงาน|คนอยู่ใน|ใน 1 กม\. มากกว่า 96%|เหลือราว 94 คน/g, ''), /[ก-๙]/, 'the words of this file are in English');
});

test('a branch that serves customers carries no status word; what the reader must know is still said', () => {
  assert.equal(statusPill(describeStatus({cohort: 'listed', status: 'source_listed_not_field_verified'})), '');
  assert.match(statusPill(describeStatus({cohort: 'review', review: 'held'})), /รอตรวจ/); assert.match(statusPill(describeStatus({cohort: 'review', review: 'closed'})), /ปิดถาวร/);
});

test('no word of the register or of another trade is on the page', () => {
  const files = ['index.html', ...readdirSync(new URL('../js/', import.meta.url)).filter(f => f.endsWith('.js')).map(f => `js/${f}`)];
  const words = /ผ่านเกณฑ์นับ|เกณฑ์นับของชีต|จุดร้าน|กลุ่มร้าน|อาคารบริบท|อาคารของหมุด|นอกย่านในทะเบียน|รายการในทะเบียนวิจัย/;
  for (const f of files) for (const [i, line] of read(f).split('\n').entries()) if (!/^\s*(\*|\/\/|\/\*)/.test(line)) assert.doesNotMatch(line, words, `${f}:${i + 1}`);
});
