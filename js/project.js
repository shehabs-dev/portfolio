/* Renders a case-study page. window.PROJECT_SLUG is set by each page stub. */
document.addEventListener("DOMContentLoaded",()=>{
  const J=window.PROJECTS,P=window.PROFILE;
  const i=J.findIndex(p=>p.slug===window.PROJECT_SLUG);
  const app=document.getElementById("app");
  if(i<0){app.innerHTML=`<section><div class="container"><h1>Project not found</h1><p><a class="chip-link" href="${asset("index.html#projects")}">Back to projects</a></p></div></section>`;return;}
  const p=J[i],next=J[(i+1)%J.length];
  document.title=`${p.name} · ${P.shortName}`;
  const list=a=>`<ul class="bullets">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  const links=[
    p.github&&`<a class="btn btn-primary" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github")} ${esc(p.githubLabel||"View code on GitHub")}</a>`,
    p.demo&&`<a class="btn btn-ghost" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")} Live demo</a>`
  ].filter(Boolean).join("");

  let h=`
  <header class="cs-head"><div class="container">
    <a class="back" href="${asset("index.html#projects")}">${icon("back")} All projects</a>
    <span class="badge">Case study</span>
    <h1>${esc(p.name)}</h1>
    <p class="tagline">${esc(p.tagline)}</p>
    <dl class="meta-grid">
      <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
      <div><dt>Period</dt><dd>${esc(p.period)}</dd></div>
      ${p.team?`<div><dt>Team</dt><dd>${esc(p.team)}</dd></div>`:""}
      <div><dt>Stack</dt><dd>${esc(p.stack.join(", "))}</dd></div>
    </dl>
    ${links?`<div class="cta-row">${links}</div>`:""}
    ${p.cover?`<figure class="cs-cover"><img src="${asset(p.cover)}" alt="${esc(p.name)} screens" width="1200" height="690"></figure>`:""}
  </div></header>
  <div class="container cs-body">
    <section><h2>Overview</h2><p>${esc(p.overview)}</p></section>
    <section><div class="two-col">
      <div><h3>Problem</h3><p>${esc(p.problem)}</p></div>
      <div><h3>Solution</h3><p>${esc(p.solution)}</p></div>
    </div></section>`;

  if(p.ownership){
    h+=`<section><h2>My role and responsibilities</h2><div class="own-grid">
      <div class="card own-mine"><h3 class="sr-only">Built by me</h3>${list(p.ownership.mine)}</div>
      <div class="card"><div class="eyebrow">Built by teammates</div>${p.ownership.teammates.map(t=>`<div class="team-row"><b>${esc(t.who)}</b><span>${esc(t.what)}</span></div>`).join("")}</div>
    </div></section>`;
  }
  if(p.architecture){
    const a=p.architecture;
    h+=`<section><h2>System architecture</h2><div class="arch">
      <div class="card arch-mine"><h3>${esc(a.mine.title)}</h3><ul>${a.mine.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="arch-others">${a.others.map(o=>`<div class="arch-node"><h3>${esc(o.title)}</h3><span class="owner">${esc(o.owner)}</span><ul>${o.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
    </div><p class="arch-note">${esc(a.note)}</p></section>`;
  }
  h+=`<section><h2>What I implemented</h2>${list(p.features)}</section>`;
  h+=`<section><h2>Engineering decisions</h2><div class="decision-grid">${p.decisions.map(d=>`<article class="card"><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></article>`).join("")}</div></section>`;
  if(p.gallery)h+=`<section><h2>Screenshots</h2>
    <div class="gallery-wrap" id="gallery-wrap">
      <button class="g-btn g-prev" type="button" aria-label="Previous screenshots">${icon("back")}</button>
      <div class="gallery" id="gallery" tabindex="0" role="group" aria-label="${esc(p.name)} screenshots">${p.gallery.map(g=>`<figure><img src="${asset(g.src)}" alt="${esc(p.name)}: ${esc(g.caption)}" loading="lazy" draggable="false"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>
      <button class="g-btn g-next" type="button" aria-label="Next screenshots">${icon("arrow")}</button>
      <div class="g-progress" aria-hidden="true"><span></span></div>
    </div></section>`;
  h+=`<section><div class="card next-card"><div><div class="eyebrow">Next project</div><h3>${esc(next.name)}</h3></div><a class="btn btn-ghost" href="${asset("projects/"+next.slug+"/index.html")}">View ${icon("arrow")}</a></div></section></div>`;
  app.innerHTML=h;
  initGallery();
});

/* Smooth gallery: arrow buttons, mouse drag, edge fade, progress bar */
function initGallery(){
  const wrap=document.getElementById("gallery-wrap"); if(!wrap)return;
  const g=document.getElementById("gallery"),bar=wrap.querySelector(".g-progress span");
  const prev=wrap.querySelector(".g-prev"),next=wrap.querySelector(".g-next");
  const update=()=>{
    const max=g.scrollWidth-g.clientWidth;
    wrap.classList.toggle("no-scroll",max<=2);
    wrap.classList.toggle("at-start",g.scrollLeft<=2);
    wrap.classList.toggle("at-end",g.scrollLeft>=max-2);
    prev.disabled=g.scrollLeft<=2; next.disabled=g.scrollLeft>=max-2;
    bar.style.width=(g.clientWidth/g.scrollWidth*100)+"%";
    bar.style.transform=`translateX(${g.scrollLeft/g.clientWidth*100}%)`;
  };
  const step=()=>Math.max(220,Math.round(g.clientWidth*0.8));
  prev.addEventListener("click",()=>g.scrollBy({left:-step(),behavior:"smooth"}));
  next.addEventListener("click",()=>g.scrollBy({left:step(),behavior:"smooth"}));
  g.addEventListener("scroll",()=>requestAnimationFrame(update),{passive:true});
  window.addEventListener("resize",update);
  g.querySelectorAll("img").forEach(i=>i.addEventListener("load",update));
  // mouse drag (touch already scrolls natively)
  let down=false,startX=0,startLeft=0;
  g.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;down=true;startX=e.clientX;startLeft=g.scrollLeft;g.classList.add("dragging");g.setPointerCapture(e.pointerId);});
  g.addEventListener("pointermove",e=>{if(down)g.scrollLeft=startLeft-(e.clientX-startX);});
  const end=()=>{if(!down)return;down=false;g.classList.remove("dragging");};
  g.addEventListener("pointerup",end);g.addEventListener("pointercancel",end);
  update();
}
