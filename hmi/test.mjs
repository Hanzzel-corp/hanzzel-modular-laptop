import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { assess } from './assess.mjs';
const {fixtures}=JSON.parse(readFileSync(new URL('./fixtures.json',import.meta.url),'utf8'));
for(const f of fixtures){const r=assess(f.host,f.module);assert.equal(r.status,f.expected,f.name);assert.equal(r.powerAuthorized,false,f.name);console.log('PASS',f.name)}
console.log(fixtures.length+' checks passed');
