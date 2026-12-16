// Lunafare AI shared behaviour: header menus, contents highlighting, free-scan form. No cookies, no third-party code.
{
const head=document.querySelector(".sh"),items=[...document.querySelectorAll(".mi")],burger=document.querySelector(".mb");
const shut=keep=>items.forEach(m=>{if(m!==keep){m.classList.remove("open");m.querySelector("button").setAttribute("aria-expanded","false")}});
const set=(m,on)=>{shut(m);m.classList.toggle("open",on);m.querySelector("button").setAttribute("aria-expanded",String(on))};
const hover=matchMedia("(hover:hover) and (min-width:941px)");
for(const m of items){
  let timer,opened=0;
  m.querySelector("button").addEventListener("click",()=>{if(Date.now()-opened<350)return;set(m,!m.classList.contains("open"))});
  m.addEventListener("pointerenter",e=>{if(hover.matches&&e.pointerType==="mouse"){clearTimeout(timer);if(!m.classList.contains("open")){opened=Date.now();set(m,true)}}});
  m.addEventListener("pointerleave",e=>{if(hover.matches&&e.pointerType==="mouse")timer=setTimeout(()=>set(m,false),180)});
  m.addEventListener("focusout",e=>{if(hover.matches&&e.relatedTarget&&!m.contains(e.relatedTarget))set(m,false)});
}
const menu=on=>{head.classList.toggle("open",on);burger.setAttribute("aria-expanded",String(on));if(!on)shut()};
if(burger)burger.addEventListener("click",()=>menu(!head.classList.contains("open")));
document.addEventListener("click",e=>{if(head&&!head.contains(e.target)){shut();menu(false)}});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const o=items.find(m=>m.classList.contains("open"));if(o){set(o,false);o.querySelector("button").focus()}else if(head.classList.contains("open")){menu(false);burger.focus()}});

// contents list: mark the section being read
const links=[...document.querySelectorAll(".toc a")];
if(links.length){
  const spots=links.map(a=>document.getElementById(a.hash.slice(1)));
  const mark=()=>{let i=0;spots.forEach((s,n)=>{if(s&&s.getBoundingClientRect().top<160)i=n});links.forEach((a,n)=>a.classList.toggle("at",n===i))};
  addEventListener("scroll",mark,{passive:true});mark();
}

// platform table: folded on phones, open on wider screens
const fold=document.getElementById("ptable");
if(fold){const wide=matchMedia("(min-width:701px)");const open=()=>{if(wide.matches)fold.open=true};wide.addEventListener("change",open);open()}

// free-scan form: posts JSON to data-endpoint
const form=document.getElementById("form");
if(form){
  const $=id=>document.getElementById(id);
  const agree=$("ag"),go=form.querySelector("[type=submit]");
  const gate=()=>{go.disabled=!agree.checked};agree.addEventListener("change",gate);gate();
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  form.addEventListener("submit",async ev=>{
    ev.preventDefault();const err=$("ferr"),btn=form.querySelector("[type=submit]");err.textContent="";
    const fd=new FormData(form),data={name:fd.get("name").trim(),email:fd.get("email").trim(),company:fd.get("company").trim(),role:fd.get("role"),source:fd.get("source")||""};
    if(!agree.checked){err.textContent="Please accept the scan user agreement.";agree.focus();return}
    data.agreement=form.dataset.agreement;data.accepted_at=new Date().toISOString();
    if(!data.name){err.textContent="Please add your name.";$("fn").focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)){err.textContent="Please add a valid work email.";$("fe").focus();return}
    if(!data.company){err.textContent="Please add your company.";$("fc").focus();return}
    // Web3Forms needs its public access key in the body
    const body={access_key:form.dataset.accessKey,subject:"Lunafare AI free scan request: "+data.name+(data.company?" ("+data.company+")":""),from_name:"lunafare.ai",replyto:data.email,...data};
    let sent=false;btn.disabled=true;
    try{const r=await fetch(form.dataset.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(body)});sent=r.ok}catch(e){}
    btn.disabled=false;
    if(!sent){err.textContent="That didn't go through. Please try again in a moment.";return}
    const done=document.createElement("div");done.className="card";done.tabIndex=-1;done.innerHTML=`<h3>Thanks, ${esc(data.name.split(" ")[0])}.</h3><p class="mut">You're on the list. We send links in small batches, so it may take a while.</p>`;form.replaceWith(done);done.focus();
  });
}
}
