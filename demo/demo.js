// Step-by-step viewer for the demo page. First-party only: no cookies, no outside requests.
{
const root=document.documentElement,list=[...document.querySelectorAll("#steps .ds")],bk=document.getElementById("bk"),nx=document.getElementById("nx"),ct=document.getElementById("ct");
if(list.length&&bk&&nx&&ct){
root.classList.add("demo-js");
let n=0;
const show=i=>{n=Math.max(0,Math.min(list.length-1,i));list.forEach((s,k)=>s.classList.toggle("on",k===n));ct.textContent="Step "+(n+1)+" of "+list.length;bk.disabled=n===0;nx.disabled=n===list.length-1};
bk.addEventListener("click",()=>show(n-1));nx.addEventListener("click",()=>show(n+1));
document.addEventListener("keydown",e=>{if(e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|SELECT|TEXTAREA)$/.test((e.target.tagName||"")))return;if(e.key==="ArrowLeft")show(n-1);else if(e.key==="ArrowRight")show(n+1)});
show(0);
}
}
