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
    ${p.cover?`<figure class="cs-cover"><img src="${asset(p.cover)}" alt="${esc(p.name)} screens" width="1200" height="675" data-zoom data-caption="${esc(p.name)}" tabindex="0" role="button" aria-label="Open ${esc(p.name)} cover image"></figure>`:""}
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
      <div class="gallery" id="gallery" tabindex="0" role="group" aria-label="${esc(p.name)} screenshots">${p.gallery.map(g=>`<figure><img src="${asset(g.src)}" alt="${esc(p.name)}: ${esc(g.caption)}" loading="lazy" draggable="false" data-zoom data-caption="${esc(g.caption)}" tabindex="0" role="button" aria-label="Open image: ${esc(g.caption)}"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>
      <div class="g-controls">
        <button class="g-btn g-prev" type="button" aria-label="Previous screenshot">${icon("back")}</button>
        <div class="g-progress" aria-hidden="true"><span></span></div>
        <button class="g-btn g-next" type="button" aria-label="Next screenshot">${icon("arrow")}</button>
      </div>
    </div></section>`;
  h+=`<section><div class="card next-card"><div><div class="eyebrow">Next project</div><h3>${esc(next.name)}</h3></div><a class="btn btn-ghost" href="${asset("projects/"+next.slug+"/index.html")}">View ${icon("arrow")}</a></div></section></div>`;
  app.innerHTML=h;
  initReveal();
  initGallery();
  initLightbox();
});

/* Sections fade up as they scroll into view */
function initReveal(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
  const secs=[...document.querySelectorAll(".cs-body section")].filter(el=>el.getBoundingClientRect().top>innerHeight*0.9);
  secs.forEach(el=>el.classList.add("reveal"));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px",threshold:0.05});
  secs.forEach(el=>io.observe(el));
}

let dragged=false;   // true right after a mouse drag, so a drag does not count as a click

/* Gallery: the current screenshot is centred; arrows, mouse drag, progress bar */
function initGallery(){
  const wrap=document.getElementById("gallery-wrap"); if(!wrap)return;
  const g=document.getElementById("gallery"),bar=wrap.querySelector(".g-progress span");
  const figs=[...g.querySelectorAll("figure")];
  const prev=wrap.querySelector(".g-prev"),next=wrap.querySelector(".g-next");
  const active=()=>{ // figure whose centre is closest to the gallery centre
    const mid=g.scrollLeft+g.clientWidth/2; let best=0,bd=1e9;
    figs.forEach((f,i)=>{const d=Math.abs(f.offsetLeft+f.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});
    return best;
  };
  const goTo=i=>{
    i=Math.max(0,Math.min(figs.length-1,i)); const f=figs[i];
    g.scrollTo({left:f.offsetLeft+f.offsetWidth/2-g.clientWidth/2,behavior:"smooth"});
  };
  const update=()=>{
    const max=g.scrollWidth-g.clientWidth,a=active();
    wrap.classList.toggle("no-scroll",figs.length<2||max<=2);
    figs.forEach((f,i)=>f.classList.toggle("is-active",i===a));
    prev.disabled=a<=0; next.disabled=a>=figs.length-1;
    bar.style.width=(100/figs.length)+"%";
    bar.style.transform=`translateX(${a*100}%)`;
  };
  prev.addEventListener("click",()=>goTo(active()-1));
  next.addEventListener("click",()=>goTo(active()+1));
  g.addEventListener("keydown",e=>{
    if(e.target!==g)return;
    if(e.key==="ArrowRight"){e.preventDefault();goTo(active()+1)}
    if(e.key==="ArrowLeft"){e.preventDefault();goTo(active()-1)}
  });
  g.addEventListener("scroll",()=>requestAnimationFrame(update),{passive:true});
  window.addEventListener("resize",()=>{goTo(active());update()});
  g.querySelectorAll("img").forEach(i=>i.addEventListener("load",update));
  // mouse drag (touch already scrolls natively)
  let down=false,startX=0,startLeft=0,moved=0;
  g.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;down=true;moved=0;startX=e.clientX;startLeft=g.scrollLeft;});
  g.addEventListener("pointermove",e=>{
    if(!down)return; const dx=e.clientX-startX; moved=Math.max(moved,Math.abs(dx));
    if(moved>6){if(!g.classList.contains("dragging")){g.classList.add("dragging");g.setPointerCapture(e.pointerId)}g.scrollLeft=startLeft-dx}
  });
  const end=()=>{
    if(!down)return; down=false;
    if(moved>6){dragged=true;setTimeout(()=>dragged=false,0)}
    g.classList.remove("dragging");   // snap settles on the nearest screenshot
  };
  g.addEventListener("pointerup",end);g.addEventListener("pointercancel",end);
  update();
}

/* Image viewer: click any image on this page to open it large (arrows, Esc, swipe) */
function initLightbox(){
  const imgs=[...document.querySelectorAll("img[data-zoom]")]; if(!imgs.length)return;
  const lb=document.createElement("div");
  lb.className="lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","Image viewer");
  lb.innerHTML=`<button class="lb-btn lb-close" type="button" aria-label="Close image">${icon("close")}</button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous image">${icon("back")}</button>
    <figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next image">${icon("arrow")}</button>`;
  document.body.appendChild(lb);
  const big=lb.querySelector("img"),cap=lb.querySelector(".lb-cap"),cnt=lb.querySelector(".lb-count");
  const bPrev=lb.querySelector(".lb-prev"),bNext=lb.querySelector(".lb-next"),bClose=lb.querySelector(".lb-close");
  let idx=0,opener=null;
  // Size the viewer to the part of the screen that is really visible (mobile browsers hide
  // part of 100vh behind their address bar and bottom toolbar)
  const fit=()=>{const vv=window.visualViewport;lb.style.setProperty("--lb-h",Math.round(vv?vv.height:window.innerHeight)+"px")};
  window.addEventListener("resize",fit);
  if(window.visualViewport)window.visualViewport.addEventListener("resize",fit);
  const show=i=>{
    idx=(i+imgs.length)%imgs.length; const im=imgs[idx];
    big.src=im.currentSrc||im.src; big.alt=im.alt; cap.textContent=im.dataset.caption||"";
    cnt.textContent=imgs.length>1?`${idx+1} / ${imgs.length}`:"";
    bPrev.hidden=bNext.hidden=imgs.length<2;
    big.classList.remove("in"); void big.offsetWidth; big.classList.add("in");
  };
  const open=i=>{opener=document.activeElement;fit();show(i);lb.classList.add("open");document.body.classList.add("lb-lock");bClose.focus();};
  const close=()=>{lb.classList.remove("open");document.body.classList.remove("lb-lock");if(opener&&opener.focus)opener.focus();};
  imgs.forEach((im,i)=>{
    im.addEventListener("click",e=>{if(dragged){e.preventDefault();return}open(i)});
    im.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(i)}});
  });
  bClose.addEventListener("click",close);
  bPrev.addEventListener("click",()=>show(idx-1)); bNext.addEventListener("click",()=>show(idx+1));
  lb.addEventListener("click",e=>{if(e.target===lb||e.target.classList.contains("lb-fig"))close()});
  document.addEventListener("keydown",e=>{
    if(!lb.classList.contains("open"))return;
    if(e.key==="Escape")close();
    else if(e.key==="ArrowRight")show(idx+1);
    else if(e.key==="ArrowLeft")show(idx-1);
    else if(e.key==="Tab"){ // keep focus inside the viewer
      const f=[...lb.querySelectorAll("button:not([hidden])")],first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  let tx=0; // swipe left/right on touch screens
  lb.addEventListener("touchstart",e=>{tx=e.changedTouches[0].clientX},{passive:true});
  lb.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50&&imgs.length>1)show(idx+(dx<0?1:-1))},{passive:true});
}
