import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../src/weeks.js'
import {bmiValue,bmiCategory,total,drawCode,dueTasks,escapeMarkup} from '../src/logic.js'
test('17 unique weeks',()=>assert.deepEqual(weeks.map(w=>w.n),Array.from({length:17},(_,i)=>i+1)))
test('BMI valid and invalid',()=>{assert.equal(bmiValue(170,65),22.5);assert.equal(bmiCategory(22.5),'正常範圍');assert.equal(bmiValue(0,65),null);assert.equal(bmiValue(-1,5),null);assert.equal(bmiValue('x',65),null);assert.equal(bmiValue(301,65),null);assert.equal(bmiValue(170,501),null);assert.equal(bmiValue(0.5,65),null);assert.equal(bmiValue(170,0.5),null);assert.notEqual(bmiValue(300,500),null)})
test('array total',()=>assert.equal(total([{qty:2,price:50},{qty:1,price:90}]),190))
test('draw boundaries',()=>{const codes=['S01','S20'];assert.equal(drawCode(codes,()=>0),'S01');assert.equal(drawCode(codes,()=>.999),'S20');assert.equal(drawCode([]),null)})
test('reminder only upcoming and incomplete',()=>assert.deepEqual(dueTasks([{name:'due',date:'2027-01-03',done:false},{name:'past',date:'2026-12-30',done:false},{name:'done',date:'2027-01-01',done:true},{name:'future',date:'2027-01-07',done:false}],new Date('2027-01-01T12:00:00')).map(t=>t.name),['due']))
test('markup safe',()=>assert.equal(escapeMarkup('<script>'),'&lt;script&gt;'))
