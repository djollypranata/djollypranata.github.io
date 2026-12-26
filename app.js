import portfolio from "./data/portfolio.json" with { type: "json" };
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DIMS={"/public/images/ess-attendance.jpg":[467,864],"/public/images/ess-login.jpg":[461,822],"/public/images/ess-payslip-redacted.jpg":[484,867],"/public/images/gate-login.jpg":[1024,488],"/public/images/gate-transactions-redacted.jpg":[1917,942],"/public/images/certificates/belajarlagi-ai-agent-automation-2026.jpg":[1400,990],"/public/images/certificates/bsi-iso-9001-internal-auditor-2016.jpg":[1400,989],"/public/images/certificates/efset-english-c1-2022.jpg":[1241,1755],"/public/images/certificates/iai-brevet-pajak-ab-2022.jpg":[1275,1650],"/public/images/certificates/taalenta-power-bi-2026.jpg":[1400,990],"/public/images/certificates/xero-l1-certified-associate-2026.jpg":[1400,990],"/public/images/certificates/xero-l2-certified-professional-2026.jpg":[1400,990]};
const dimAttr=src=>{const d=DIMS[src];return d?` width="${d[0]}" height="${d[1]}"`:"";};
const p=portfolio.profile;
$("#status").textContent=p.status;
$("#year").textContent=new Date().getFullYear();
$("#contactEmail").href=`mailto:${p.email}?subject=${encodeURIComponent(p.emailSubject||"Opportunity to work together")}`;
$("#emailText").href=`mailto:${p.email}`;$("#emailText").textContent=p.email;
$("#phoneText").href=p.phoneHref;$("#phoneText").setAttribute("aria-label",`WhatsApp ${p.phone}`);
$("#headerWa").href=p.phoneHref;$("#heroWa").href=p.phoneHref;
$("#linkedin").href=p.linkedin;$("#linkedinText").href=p.linkedin;$("#headerIn").href=p.linkedin;$("#heroIn").href=p.linkedin;
if(window.lottie){
 const canAnimate=!matchMedia("(prefers-reduced-motion: reduce)").matches;
 document.querySelectorAll("[data-lottie]").forEach(el=>{
  window.lottie.loadAnimation({container:el,renderer:"svg",loop:false,autoplay:canAnimate,path:el.dataset.lottie});
 });
}

$("#heroRoles").innerHTML=(p.targetRoles||[]).map(r=>`
 <button type="button" class="role-pill mono" data-role-jump="${esc(r.filter)}">${esc(r.label)}</button>`).join("");

$("#metrics").innerHTML=portfolio.metrics.map(m=>`
 <article class="metric reveal"><strong>${esc(m.value)}</strong><h3>${esc(m.label)}</h3><p>${esc(m.detail)}</p></article>`).join("");

const roleTabs=[
 {id:"all",label:"All Capabilities"},
 {id:"accounting",label:"Accountant & Cost Control"},
 {id:"treasury",label:"Treasury & Cash"},
 {id:"payroll",label:"Payroll & HRIS"},
 {id:"systems",label:"Business Process & BI"},
 {id:"automation",label:"AI & Automation"}
];
let activeRole="all";
function renderCapabilities(filter){
 activeRole=filter;
 $("#roleTabs").innerHTML=roleTabs.map(t=>`
  <button type="button" class="role-tab mono${t.id===activeRole?" active":""}" role="tab" id="tab-${esc(t.id)}" aria-selected="${t.id===activeRole}" aria-controls="solutions" tabindex="${t.id===activeRole?0:-1}" data-tab="${esc(t.id)}">${esc(t.label)}</button>`).join("");
 const list=activeRole==="all"?portfolio.capabilities:portfolio.capabilities.filter(c=>c.category===activeRole);
 $("#solutions").innerHTML=list.map(c=>`
  <article class="solution">
   <div class="solution-top"><span class="num">${esc(c.number)} / 05</span><span class="role-badge mono">${esc(c.roleTag)}</span></div>
   <h3>${esc(c.title)}</h3>
   <p>${esc(c.summary)}</p>
   <ul class="cap-list">${c.items.map(item=>`<li>${esc(item)}</li>`).join("")}</ul>
   <div class="deliverables">${c.tools.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
   <button type="button" class="cap-case-btn mono" data-open-case="${Number(c.projectIndex)}">VIEW MATCHING CASE STUDY ↗</button>
  </article>`).join("");
}
renderCapabilities("all");
$("#roleTabs").addEventListener("keydown",e=>{const tabs=[...$("#roleTabs").querySelectorAll("[role=tab]")],i=tabs.indexOf(document.activeElement);if(i<0)return;let n=-1;if(e.key==="ArrowRight")n=(i+1)%tabs.length;else if(e.key==="ArrowLeft")n=(i-1+tabs.length)%tabs.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=tabs.length-1;if(n<0)return;e.preventDefault();tabs[n].click();const a=$('#roleTabs [aria-selected="true"]');a&&a.focus()});
$("#roleTabs").addEventListener("click",e=>{const btn=e.target.closest("[data-tab]");if(btn)renderCapabilities(btn.dataset.tab)});
$("#heroRoles").addEventListener("click",e=>{
 const btn=e.target.closest("[data-role-jump]");
 if(!btn)return;
 renderCapabilities(btn.dataset.roleJump);
 $("#capabilities")?.scrollIntoView({behavior:"smooth"});
});
$("#solutions").addEventListener("click",e=>{const btn=e.target.closest("[data-open-case]");if(btn)openProject(Number(btn.dataset.openCase))});

const other=portfolio.projects.filter(x=>x.number!=="01"&&x.number!=="02");
$("#otherProjects").innerHTML=other.map(x=>`
 <article class="project-row reveal" role="button" tabindex="0" data-project="${portfolio.projects.indexOf(x)}"><span class="num">${esc(x.number)}</span><div><h3>${esc(x.name)}</h3>${x.impact?`<span class="project-impact mono">${esc(x.impact)}</span>`:""}</div><p>${esc(x.description)}</p><span class="arrow">↗</span></article>`).join("");

$("#engagements").innerHTML=portfolio.engagements.map(e=>`
 <article class="engagement-card reveal"><span>${esc(e.type)}</span><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p></article>`).join("");

$("#experience").innerHTML=portfolio.experience.map(j=>`
 <article class="experience-item reveal"><div class="experience-date">${esc(j.period)}<small>${esc(j.location)}</small></div><div><h3>${esc(j.role)}</h3><div class="experience-company">${esc(j.company)}</div><div class="experience-projects">${esc(j.projects)}</div>${j.tags?`<div class="exp-tags">${j.tags.map(t=>`<span class="mono">${esc(t)}</span>`).join("")}</div>`:""}<ul>${j.points.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></div></article>`).join("");

$("#languages").innerHTML=portfolio.languages.map(v=>`<span>${esc(v)}</span>`).join("");
$("#credentials").innerHTML=portfolio.credentials.map((c,i)=>c.preview?`
 <article class="credential has-preview" role="button" tabindex="0" data-cert="${i}"><time>${esc(c.date)}</time><div><h3>${esc(c.title)}</h3><p>${esc(c.issuer)} · ${esc(c.detail)}</p></div><span class="cert-preview-pill mono">PREVIEW ↗</span></article>`:`
 <article class="credential"><time>${esc(c.date)}</time><div><h3>${esc(c.title)}</h3><p>${esc(c.issuer)} · ${esc(c.detail)}</p></div></article>`).join("");

const dialog=$("#projectDialog");
function openProject(index){
 const x=portfolio.projects[index];if(!x)return;
 $("#dialogBody").innerHTML=`<div class="dialog-content"><span class="label">${esc(x.type)} / CASE STUDY</span><h2>${esc(x.name)}</h2><p>${esc(x.description)}</p>
 ${x.images?.length?`<div class="modal-gallery">${x.images.map((img,idx)=>`<figure class="zoomable" role="button" tabindex="0" data-lightbox-group="${index}" data-lightbox-index="${idx}"><img src="${esc(img.src)}" srcset="${esc(img.src)} 1917w" sizes="(max-width:760px) 90vw, 1200px"${dimAttr(img.src)} alt="${esc(img.alt||x.name)}"><figcaption class="mono">${esc(img.caption||"")}</figcaption></figure>`).join("")}</div>`:""}
 <h3>THE CHALLENGE</h3><p>${esc(x.challenge)}</p><h3>WHAT WAS BUILT</h3><p>${esc(x.approach)}</p>
 <h3>BUSINESS OUTCOMES</h3><ul>${x.outcomes.map(v=>`<li>${esc(v)}</li>`).join("")}</ul>
 <h3>TOOLS & TECHNOLOGY</h3><div class="stack">${x.stack.map(v=>`<span>${esc(v)}</span>`).join("")}</div>
 ${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">OPEN LIVE APPLICATION ↗</a>`:""}</div>`;
 dialog.showModal();
}
const lb=$("#lightboxDialog");
let lbImages=[],lbIndex=0,lbTitle="";
function renderLightbox(){
 if(!lbImages.length)return;
 const item=lbImages[lbIndex];
 $("#lbImg").src=item.src;const dm=DIMS[item.src];$("#lbImg").width=dm?dm[0]:0;$("#lbImg").height=dm?dm[1]:0;
 $("#lbImg").alt=item.alt||item.caption||lbTitle;
 $("#lbCaption").textContent=item.caption||"";
 $("#lbTitle").textContent=lbTitle;
 $("#lbCounter").textContent=`${lbIndex+1} / ${lbImages.length}`;
 const multi=lbImages.length>1;
 $("#lbPrev").hidden=!multi;$("#lbNext").hidden=!multi;
}
function openLightbox(projectIndex,imageIndex){
 const x=portfolio.projects[projectIndex];
 if(!x||!x.images?.length)return;
 lbImages=x.images;
 lbTitle=x.name;
 lbIndex=((imageIndex%lbImages.length)+lbImages.length)%lbImages.length;
 renderLightbox();
 if(!lb.open)lb.showModal();
}
function stepLightbox(delta){
 if(lbImages.length<=1)return;
 lbIndex=(lbIndex+delta+lbImages.length)%lbImages.length;
 renderLightbox();
}
document.addEventListener("click",e=>{
 const item=e.target.closest("[data-lightbox-group]");
 if(item)openLightbox(Number(item.dataset.lightboxGroup),Number(item.dataset.lightboxIndex||0));
});
document.addEventListener("keydown",e=>{
 if(lb.open){
  if(e.key==="ArrowLeft"){e.preventDefault();stepLightbox(-1);}
  else if(e.key==="ArrowRight"){e.preventDefault();stepLightbox(1);}
  return;
 }
 if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-lightbox-group]")){
  e.preventDefault();
  openLightbox(Number(e.target.dataset.lightboxGroup),Number(e.target.dataset.lightboxIndex||0));
 }
});
$("#lbPrev").addEventListener("click",()=>stepLightbox(-1));
$("#lbNext").addEventListener("click",()=>stepLightbox(1));
$("#closeLightbox").addEventListener("click",()=>lb.close());
lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});
let touchStartX=0;
lb.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0]?.clientX||0},{passive:true});
lb.addEventListener("touchend",e=>{const dx=(e.changedTouches[0]?.clientX||0)-touchStartX;if(Math.abs(dx)>40)stepLightbox(dx<0?1:-1)},{passive:true});
function openCert(index){
 const c=portfolio.credentials[index];if(!c||(!c.preview&&!c.gallery?.length))return;
 const items=c.gallery?.length?c.gallery:[{label:"",preview:c.preview,pdf:c.pdf}];
 $("#dialogBody").innerHTML=`<div class="dialog-content"><span class="label">VERIFIED CREDENTIAL · ${esc(c.date)}</span><h2>${esc(c.title)}</h2><p>${esc(c.issuer)} · ${esc(c.detail)}</p>
 ${items.map(it=>`<div class="cert-preview-wrap">${it.label?`<div class="cert-sublabel mono">${esc(it.label)}</div>`:""}<img class="cert-preview-img" src="${esc(it.preview)}"${dimAttr(it.preview)} alt="${esc(it.label||c.title)} certificate preview">${it.pdf?`<a href="${esc(it.pdf)}" target="_blank" rel="noopener">OPEN ORIGINAL PDF ↗</a>`:""}</div>`).join("")}</div>`;
 dialog.showModal();
}
$("#otherProjects").addEventListener("click",e=>{const row=e.target.closest("[data-project]");if(row)openProject(Number(row.dataset.project))});
$("#otherProjects").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-project]")){e.preventDefault();openProject(Number(e.target.dataset.project))}});
$("#credentials").addEventListener("click",e=>{const row=e.target.closest("[data-cert]");if(row)openCert(Number(row.dataset.cert))});
$("#credentials").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-cert]")){e.preventDefault();openCert(Number(e.target.dataset.cert))}});
$("#closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const nav=$("#nav"),tg=$("#menuToggle");tg.setAttribute("aria-controls","nav");tg.setAttribute("aria-expanded","false");tg.addEventListener("click",()=>{const o=nav.classList.toggle("open");tg.setAttribute("aria-expanded",String(o));tg.setAttribute("aria-label",o?"Close navigation":"Open navigation")});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");tg.setAttribute("aria-expanded","false")}});
const revealEls=[...document.querySelectorAll(".reveal")];
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.01,rootMargin:"0px 0px 80px 0px"});
revealEls.forEach(el=>io.observe(el));
function revealInView(){revealEls.forEach(el=>{if(!el.classList.contains("visible")&&el.getBoundingClientRect().top<=innerHeight+80){el.classList.add("visible");io.unobserve(el)}})}
revealInView();
window.addEventListener("hashchange",()=>setTimeout(revealInView,80));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;$("#progress").style.width=`${max>0?scrollY/max*100:0}%`;revealInView()},{passive:true});
