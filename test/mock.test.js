import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyzeMock,SAMPLE} from '../src/mock.js';
test('sample has each classification and grounded evidence',()=>{const r=analyzeMock(SAMPLE);for(const s of ['Confirmed','Unclear','Missing'])assert.ok(r.requirements.some(x=>x.status===s));for(const x of r.requirements)if(x.evidence)assert.ok(SAMPLE.includes(x.evidence));assert.equal(r.brief.timeline,'To be confirmed');assert.ok(r.checklist.every(c=>r.requirements.some(x=>x.id===c.id&&x.status==='Confirmed')));});
test('custom input does not invent payment features',()=>{const r=analyzeMock('Build a portfolio website with a contact form.');assert.ok(!r.requirements.some(x=>x.title.includes('Payment')));assert.ok(r.requirements.some(x=>x.title==='Contact form'));});
test('blank input rejected',()=>assert.throws(()=>analyzeMock(' ')));
