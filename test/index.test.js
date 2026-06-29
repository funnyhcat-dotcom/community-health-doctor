import test from 'node:test';
import assert from 'node:assert/strict';
import { auditCommunityHealth, formatReport } from '../src/index.js';
test('passes complete strict repo',()=>{const r=auditCommunityHealth('examples/good',{profile:'strict',failOnWarning:true}); assert.equal(r.ok,true); assert.equal(r.grade,'A')});
test('fails missing readme and license',()=>{const r=auditCommunityHealth('examples/bad'); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/README/); assert.match(r.errors.join('\n'),/LICENSE/) });
test('warns missing templates and workflows',()=>{const r=auditCommunityHealth({root:'/tmp/x',has:(...p)=>['README.md','LICENSE'].includes(p.join('/')),list:()=>[],read:()=>''}); assert.match(r.warnings.join('\n'),/issue templates/); assert.match(r.warnings.join('\n'),/workflows/) });
test('strict expects bug template',()=>{const r=auditCommunityHealth({root:'/tmp/x',has:(...p)=>['README.md','LICENSE','SECURITY.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','.github/pull_request_template.md'].includes(p.join('/')),list:(...p)=>p.join('/')==='.github/workflows'?['ci.yml']:[],read:(...p)=>p.join('/')==='README.md'?'# X\nUsage npx x license':''},{profile:'strict'}); assert.match(r.warnings.join('\n'),/bug report/) });
test('formats reports',()=>{const r=auditCommunityHealth('examples/good'); assert.doesNotThrow(()=>JSON.parse(formatReport(r,'json'))); assert.match(formatReport(r,'markdown'),/Community Health Doctor Report/) });
