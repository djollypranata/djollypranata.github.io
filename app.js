import portfolio from "./data/portfolio.json" with { type: "json" };

const $ = (selector) => document.querySelector(selector);
const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value ?? ""; };
const safe = (value = "") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function render() {
  const p = portfolio.profile;
  setText("#status", p.status);
  setText("#headline", p.headline);
  setText("#intro", p.intro);
  setText("#location", p.location);
  setText("#relocation", p.relocation);
  setText("#fullName", p.fullName);
  setText("#footerHeadline", p.footerHeadline);
  setText("#emailText", p.email);
  setText("#phoneText", p.phone);
  setText("#linkedinText", p.linkedinLabel);
  $("#linkedinLink").href = p.linkedin;
  $("#linkedFooter").href = p.linkedin;
  $("#emailCta").href = `mailto:${p.email}?subject=${encodeURIComponent(p.emailSubject)}`;
  $("#emailLink").href = `mailto:${p.email}`;
  $("#phoneLink").href = p.phoneHref;
  $("#year").textContent = new Date().getFullYear();

  $("#metrics").innerHTML = portfolio.metrics.map((m,i)=>`
    <article class="metric reveal"><div class="metric-value">${safe(m.value)}</div>
    <div class="metric-label">${safe(m.label)}</div><div class="metric-detail">${safe(m.detail)}</div></article>`).join("");

  $("#projects").innerHTML = portfolio.projects.map((project,i)=>`
    <article class="project-card reveal">
      <div class="project-top"><span class="project-no">${safe(project.number)} / 04</span><span class="project-type">${safe(project.type)}</span></div>
      <h3>${safe(project.name)}</h3><p>${safe(project.description)}</p>
      <div class="project-bottom"><div class="tags">${project.stack.slice(0,3).map(t=>`<span class="tag">${safe(t)}</span>`).join("")}</div>
      <button class="project-open" data-project="${i}">${safe(project.cta)} <span>↗</span></button></div>
    </article>`).join("");

  $("#experienceList").innerHTML = portfolio.experience.map(job=>`
    <article class="job reveal"><div class="job-date">${safe(job.period)}<small>${safe(job.location)}</small></div>
      <div><h3>${safe(job.role)}</h3><div class="job-company">${safe(job.company)}</div>
      <div class="job-projects">${safe(job.projects)}</div><ul>${job.points.map(point=>`<li>${safe(point)}</li>`).join("")}</ul></div>
    </article>`).join("");

  $("#capabilities").innerHTML = portfolio.capabilities.map((cap,i)=>`
    <article class="capability reveal"><span class="cap-index">0${i+1} / 04</span><h3>${safe(cap.title)}</h3>
    <ul>${cap.items.map(item=>`<li>${safe(item)}</li>`).join("")}</ul></article>`).join("");

  $("#languages").innerHTML = `<div class="language-list">${portfolio.languages.map(lang=>`<span>${safe(lang)}</span>`).join("")}</div>`;

  $("#credentials").innerHTML = portfolio.credentials.map(item=>`
    <article class="credential reveal"><span class="credential-date">${safe(item.date)}</span>
    <div><h3>${safe(item.title)}</h3><p>${safe(item.issuer)}</p></div><span class="credential-detail">${safe(item.detail)}</span></article>`).join("");
}

render();

const dialog = $("#caseDialog");
$("#projects").addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  const project = portfolio.projects[Number(button.dataset.project)];
  $("#dialogContent").innerHTML = `<div class="dialog-body">
    <span class="kicker">${safe(project.type)}</span><h2>${safe(project.name)}</h2>
    <p>${safe(project.description)}</p>
    <h3>THE CHALLENGE</h3><p>${safe(project.challenge)}</p>
    <h3>THE APPROACH</h3><p>${safe(project.approach)}</p>
    <h3>OUTCOMES</h3><ul>${project.outcomes.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>
    <h3>TOOLS & TECHNOLOGY</h3><div class="tags">${project.stack.map(x=>`<span class="tag">${safe(x)}</span>`).join("")}</div>
    ${project.url ? `<p><a class="text-link" href="${safe(project.url)}" target="_blank" rel="noopener">Open live application ↗</a></p>` : ""}
  </div>`;
  dialog.showModal();
});
$("#dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});

const toggle = $("#menuToggle"), nav = $("#navLinks");
toggle.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}});

const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const progress = $("#progress");
window.addEventListener("scroll",()=>{
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max>0 ? scrollY/max*100 : 0}%`;
},{passive:true});
