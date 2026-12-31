import {DefaultLoadingManager} from 'three';
const el=n=>document.querySelector('script[data-f="'+n+'"]');
if(document.querySelector('script[data-f]')){const U={},by=n=>{const e=el(n);if(!e)return null;const s=atob(e.textContent.trim()),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b},T={jpg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain;charset=utf-8'};
 const url=n=>{if(U[n])return U[n];const b=by(n);return b?U[n]=URL.createObjectURL(new Blob([b],{type:T[n.split('.').pop()]||''})):n};DefaultLoadingManager.setURLModifier(u=>el(u)?url(u):u);
 const f0=globalThis.fetch.bind(globalThis);globalThis.fetch=(u,o)=>{const e=typeof u=='string'&&el(u);if(!e)return f0(u,o);return Promise.resolve(new Response(e.dataset.t?e.textContent:by(u)))};const a=document.querySelector('a[href="licenze.txt"]');if(a)a.href=url('licenze.txt')}
