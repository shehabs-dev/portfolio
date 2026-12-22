/* Renders the homepage sections from /data */
document.addEventListener("DOMContentLoaded",()=>{
  const P=window.PROFILE,S=window.SKILLS,J=window.PROJECTS;
  const $=id=>document.getElementById(id);

  // Keep the homepage structure consistent in both languages.
  if(window.LANG !== "ar"){
    const intro=document.querySelector(".hero .intro");
    if(intro) intro.textContent="I build cross-platform Flutter apps, from app architecture and state management to REST API and Firebase integration.";
  }

  const run=(label,fn,boxId)=>{try{fn()}catch(e){
    console.error("Could not render "+label,e);
    const box=boxId&&$(boxId); if(box)box.innerHTML=`<p class="load-error">${t("This section could not load. Please refresh the page, or see the CV for the full details.")}</p>`;
  }};
  run("profile",()=>{
  $("hero-stack").innerHTML=P.heroStack.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  $("about-text").innerHTML=P.about.map(t=>`<p>${esc(t)}</p>`).join("");
  $("about-points").innerHTML=P.aboutPoints.map(t=>`<li>${icon("check")}<span>${esc(t)}</span></li>`).join("");

  },"about-text");
  run("skills",()=>{
  $("skills-grid").innerHTML=S.map(c=>`<div class="skill-row"><dt>${esc(c.title)}</dt><dd>${c.items.map(i=>`<span class="tag">${esc(i)}</span>`).join("")}</dd></div>`).join("");

  },"skills-grid");
  run("projects",()=>{
  const link=(p)=>asset(`projects/${p.slug}/index.html`);
  const tags=(p,n)=>p.stack.slice(0,n||99).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  const hero=J.find(p=>p.featured)||J[0];
  const rest=J.filter(p=>p!==hero);

  const featured=`
    <article class="project-featured">
      <div class="media ${hero.cover?"media-cover":"media-phones"}"${hero.coverEdge?` style="background:linear-gradient(180deg,${esc(hero.coverEdge[0])} 50%,${esc(hero.coverEdge[1])} 50%)"`:""}>${hero.cover?`<img src="${asset(hero.cover)}" alt="${esc(hero.name)} ${t("app screens")}" width="1200" height="675" loading="lazy">`:(hero.gallery||[]).slice(0,3).map(g=>`<img src="${asset(g.src)}" alt="${esc(hero.name)}: ${esc(g.caption)}" loading="lazy">`).join("")}</div>
      <div class="body">
        <span class="badge">${t("Featured project")}</span>
        <h3>${esc(hero.name)}</h3>
        <p class="tagline">${esc(hero.tagline)}</p>
        <p>${esc(hero.short)}</p>
        <div class="metrics">${(hero.metrics||[]).map(m=>`<div><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join("")}</div>
        <div class="meta-line"><span>${esc(hero.role)}</span><span>${esc(hero.period)}</span><span>${esc(hero.team||"")}</span></div>
        <div class="tags" style="display:flex;flex-wrap:wrap;gap:6px">${tags(hero)}</div>
        <div class="project-actions">
          <a class="btn btn-primary" href="${link(hero)}">${t("Read case study")} ${icon("arrow")}</a>
          ${hero.github?`<a class="btn btn-ghost" href="${esc(hero.github)}" target="_blank" rel="noopener noreferrer">${icon("github")} ${esc(hero.githubLabel||"GitHub")}</a>`:""}
        </div>
      </div>
    </article>`;

  const cards=rest.map(p=>`
    <a class="project-card" href="${link(p)}">
      <div class="thumb">${p.cover?`<img src="${asset(p.cover)}" alt="${esc(p.name)} ${t("preview")}" width="1200" height="675" loading="lazy">`:""}</div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <div class="meta-line"><span>${esc(p.period)}</span></div>
        <p>${esc(p.short)}</p>
        <div class="tags">${tags(p,4)}</div>
        <span class="card-link">${t("View details")} ${icon("arrow")}</span>
      </div>
    </a>`).join("");
  $("projects-list").innerHTML=featured+`<div class="project-grid">${cards}</div>`;

  },"projects-list");
  run("profile details",()=>{
  if($("eng-grid")){
    $("eng-grid").innerHTML=P.engineering.map(e=>`
      <article class="card eng-card"><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><div class="ex">${esc(e.example)}</div></article>`).join("");
  }

  const ed=P.education,tr=P.training;
  const head=(i,label)=>`<div class="edu-head"><span class="edu-icon">${icon(i)}</span><span class="edu-label">${label}</span></div>`;
  $("edu-grid").innerHTML=`
    <article class="card edu-card">${head("cap",t("Education"))}<h3>${esc(ed.degree)}</h3><p>${esc(ed.school)}</p>
      <ul class="edu-facts">${ed.detail.split(" · ").map(d=>`<li>${esc(d)}</li>`).join("")}</ul><span class="date">${esc(ed.date)}</span></article>
    <article class="card edu-card">${head("code",t("Training"))}<h3>${esc(tr.name)}</h3><p>${esc(tr.org)}</p><span class="date">${esc(tr.date)}</span></article>
    <article class="card edu-card">${head("globe",t("Languages"))}
      <dl class="edu-langs">${P.languages.map(l=>`<div><dt>${esc(l.name)}</dt><dd>${esc(l.level)}</dd></div>`).join("")}</dl></article>`;

  },"edu-grid");

  // Highlight current section in nav
  const links=[...document.querySelectorAll('#nav-links a[href^="#"]')];
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting)links.forEach(a=>a.setAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id))
    }),{rootMargin:"-45% 0px -50% 0px"});
    links.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));s&&io.observe(s)});
  }
});
