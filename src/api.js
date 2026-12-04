import {analyzeMock} from './mock.js';
export const MOCK_MODE = import.meta.env.VITE_USE_MOCK !== 'false';
export async function analyzeRequest(request){
 if(MOCK_MODE){await new Promise(resolve=>setTimeout(resolve,450));return analyzeMock(request);}
 const base=(import.meta.env.VITE_API_BASE_URL||'http://localhost:8000').replace(/\/$/,'');
 const response=await fetch(`${base}/api/analyze`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({request})});
 if(!response.ok)throw new Error(`Analysis failed (${response.status}). Please retry.`);
 const result=await response.json();
 if(!Array.isArray(result.requirements)||!result.brief||!Array.isArray(result.checklist)||!Array.isArray(result.questions))throw new Error('Unexpected analysis response. Check backend API contract.');
 return {...result,request,mode:'api'};
}
