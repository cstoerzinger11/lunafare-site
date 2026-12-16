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

// free-scan form: posts JSON to data-endpoint
const form=document.getElementById("form");
if(form){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const chips=(el,name,list)=>{$(el).innerHTML=list.map((v,i)=>`<label class="chip"><input type="checkbox" name="${name}" value="${esc(v)}" id="${el}${i}"><span>${esc(v)}</span></label>`).join("")};
  chips("fp","platforms",["Salesforce","ServiceNow","Workday","Microsoft 365","Slack","HubSpot","Zendesk","Atlassian","SAP","NetSuite","Other"]);
  chips("fa","agents",["Claude","ChatGPT","Microsoft Copilot","Agentforce","Gemini","In-house agent","None yet"]);
  form.addEventListener("submit",async ev=>{
    ev.preventDefault();const err=$("ferr"),btn=form.querySelector("[type=submit]");err.textContent="";
    const fd=new FormData(form),data={name:fd.get("name").trim(),email:fd.get("email").trim(),company:fd.get("company").trim(),role:fd.get("role"),platforms:fd.getAll("platforms"),agents:fd.getAll("agents"),timeline:fd.get("timeline"),source:fd.get("source")||"",kit:!!fd.get("kit"),note:fd.get("note").trim()};
    if(!data.name){err.textContent="Please add your name.";$("fn").focus();return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)){err.textContent="Please add a valid work email.";$("fe").focus();return}
    if(!data.platforms.length){err.textContent="Pick at least one platform, so we know where to start.";$("fp0").focus();return}
    // Web3Forms needs its public access key in the body; joined lists read better in the email
    const body={access_key:form.dataset.accessKey,subject:"Lunafare AI free scan request: "+data.name+(data.company?" ("+data.company+")":""),from_name:"lunafare.ai",replyto:data.email,...data,platforms:data.platforms.join(", "),agents:data.agents.join(", "),kit:data.kit?"yes":"no"};
    let sent=false;btn.disabled=true;
    try{const r=await fetch(form.dataset.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(body)});sent=r.ok}catch(e){}
    btn.disabled=false;
    if(!sent){err.textContent="That didn't go through. Please try again in a moment.";return}
    const done=document.createElement("div");done.className="card";done.tabIndex=-1;done.innerHTML=`<h3>Thanks, ${esc(data.name.split(" ")[0])}.</h3><p class="mut">We have your request. We're still updating the scan, and we'll contact you when yours is ready.</p>`;form.replaceWith(done);done.focus();
  });
}
}
