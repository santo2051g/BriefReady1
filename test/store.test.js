import test from 'node:test';
import assert from 'node:assert/strict';
import {newProject,counts,readiness,loadProjects,saveProjects} from '../src/store.js';
import {analyzeMock,SAMPLE} from '../src/mock.js';
test('project model and confirmed share',()=>{let p=newProject('Example',SAMPLE,analyzeMock(SAMPLE));let c=counts(p);assert.equal(readiness(p),Math.round(c.Confirmed/(c.Confirmed+c.Unclear+c.Missing)*100));assert.equal(p.reviewed,false);assert.deepEqual(p.answers,{});});
test('local project repository round trip including empty workspace',()=>{let value=null;globalThis.localStorage={getItem:()=>value,setItem:(_k,v)=>{value=v}};assert.equal(loadProjects().length,3);assert.equal(saveProjects([]),true);assert.deepEqual(loadProjects(),[]);delete globalThis.localStorage;});
