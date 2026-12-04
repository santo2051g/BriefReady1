import {analyzeMock,EXAMPLES} from './mock.js';
const KEY='briefready.studio.v2';
export const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
export function newProject(title,request,result){return {id:uid(),title,request,result,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),archived:false,answers:{},reviewed:false};}
export function loadProjects(){try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(Array.isArray(parsed))return parsed;}}catch{}return EXAMPLES.map((e,i)=>({...newProject(e.name,e.text,analyzeMock(e.text)),id:`demo-${i+1}`,updatedAt:new Date(Date.now()-i*86400000).toISOString()}));}
export function saveProjects(projects){try{localStorage.setItem(KEY,JSON.stringify(projects));return true;}catch{return false;}}
export const counts=p=>Object.fromEntries(['Confirmed','Unclear','Missing'].map(s=>[s,p.result?.requirements.filter(r=>r.status===s).length||0]));
export const readiness=p=>{const c=counts(p),total=c.Confirmed+c.Unclear+c.Missing;return total?Math.round(c.Confirmed/total*100):0;};
export const dateLabel=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
