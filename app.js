import portfolio from "./data/portfolio.json" with { type: "json" };
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const p=portfolio.profile;
$("#status").textContent=p.status;
$("#year").textContent=new Date().getFullYear();
$("#contactEmail").href=`mailto:${p.email}?subject=${encodeURIComponent(p.emailSubject||"Opportunity to work together")}`;
$("#emailText").href=`mailto:${p.email}`;$("#emailText").textContent=p.email;
$("#phoneText").href=p.phoneHref;$("#phoneText").textContent=p.phone;
$("#linkedin").href=p.linkedin;$("#linkedinText").href=p.linkedin;

$("#metrics").innerHTML=portfolio.metrics.map(m=>`
 <article class="metric reveal"><strong>${esc(m.value)}</strong><h3>${esc(m.label)}</h3><p>${esc(m.detail)}</p></article>`).join("");

$("#solutions").innerHTML=portfolio.solutions.map((s,i)=>`
 <article class="solution reveal"><span class="num">${esc(s.number)} / 04</span><h3>${esc(s.title)}</h3><p>${esc(s.provide)}</p>
 <div class="deliverables">${s.deliverables.map(x=>`<span>${esc(x)}</span>`).join("")}</div></article>`).join("");

const other=portfolio.projects.filter(x=>x.number!=="01");
$("#otherProjects").innerHTML=other.map((x,i)=>`
 <article class="project-row reveal" role="button" tabindex="0" data-project="${portfolio.projects.indexOf(x)}"><span class="num">0${i+2}</span><h4>${esc(x.name)}</h4><p>${esc(x.description)}</p><span class="arrow">↗</span></article>`).join("");

$("#engagements").innerHTML=portfolio.engagements.map(e=>`
 <article class="engagement-card reveal"><span>${esc(e.type)}</span><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p></article>`).join("");

$("#experience").innerHTML=portfolio.experience.map(j=>`
 <article class="experience-item reveal"><div class="experience-date">${esc(j.period)}<small>${esc(j.location)}</small></div><div><h3>${esc(j.role)}</h3><div class="experience-company">${esc(j.company)}</div><div class="experience-projects">${esc(j.projects)}</div><ul>${j.points.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></div></article>`).join("");

$("#languages").innerHTML=portfolio.languages.map(v=>`<span>${esc(v)}</span>`).join("");
$("#credentials").innerHTML=portfolio.credentials.map((c,i)=>c.preview?`
 <article class="credential has-preview" role="button" tabindex="0" data-cert="${i}"><time>${esc(c.date)}</time><div><h4>${esc(c.title)}</h4><p>${esc(c.issuer)} · ${esc(c.detail)}</p></div><span class="cert-preview-pill mono">PREVIEW ↗</span></article>`:`
 <article class="credential"><time>${esc(c.date)}</time><div><h4>${esc(c.title)}</h4><p>${esc(c.issuer)} · ${esc(c.detail)}</p></div></article>`).join("");

const dialog=$("#projectDialog");
function openProject(index){
 const x=portfolio.projects[index];if(!x)return;
 $("#dialogBody").innerHTML=`<div class="dialog-content"><span class="label">${esc(x.type)} / CASE STUDY</span><h2>${esc(x.name)}</h2><p>${esc(x.description)}</p>
 <h3>THE CHALLENGE</h3><p>${esc(x.challenge)}</p><h3>WHAT WAS BUILT</h3><p>${esc(x.approach)}</p>
 <h3>BUSINESS OUTCOMES</h3><ul>${x.outcomes.map(v=>`<li>${esc(v)}</li>`).join("")}</ul>
 <h3>TOOLS & TECHNOLOGY</h3><div class="stack">${x.stack.map(v=>`<span>${esc(v)}</span>`).join("")}</div>
 ${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">OPEN LIVE APPLICATION ↗</a>`:""}</div>`;
 dialog.showModal();
}
function openCert(index){
 const c=portfolio.credentials[index];if(!c||!c.preview)return;
 $("#dialogBody").innerHTML=`<div class="dialog-content"><span class="label">VERIFIED CREDENTIAL · ${esc(c.date)}</span><h2>${esc(c.title)}</h2><p>${esc(c.issuer)} · ${esc(c.detail)}</p>
 <div class="cert-preview-wrap"><img class="cert-preview-img" src="${esc(c.preview)}" alt="${esc(c.title)} certificate preview"></div>
 ${c.pdf?`<a href="${esc(c.pdf)}" target="_blank" rel="noopener">OPEN ORIGINAL PDF ↗</a>`:""}</div>`;
 dialog.showModal();
}
$("#otherProjects").addEventListener("click",e=>{const row=e.target.closest("[data-project]");if(row)openProject(Number(row.dataset.project))});
$("#otherProjects").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-project]")){e.preventDefault();openProject(Number(e.target.dataset.project))}});
$("#credentials").addEventListener("click",e=>{const row=e.target.closest("[data-cert]");if(row)openCert(Number(row.dataset.cert))});
$("#credentials").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-cert]")){e.preventDefault();openCert(Number(e.target.dataset.cert))}});
$("#closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const nav=$("#nav");$("#menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))nav.classList.remove("open")});
const revealEls=[...document.querySelectorAll(".reveal")];
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.01,rootMargin:"0px 0px 80px 0px"});
revealEls.forEach(el=>io.observe(el));
function revealInView(){revealEls.forEach(el=>{if(!el.classList.contains("visible")&&el.getBoundingClientRect().top<=innerHeight+80){el.classList.add("visible");io.unobserve(el)}})}
revealInView();
window.addEventListener("hashchange",()=>setTimeout(revealInView,80));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;$("#progress").style.width=`${max>0?scrollY/max*100:0}%`;revealInView()},{passive:true});
