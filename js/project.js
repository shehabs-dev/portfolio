/* Renders a case-study page. window.PROJECT_SLUG is set by each page stub. */
document.addEventListener("DOMContentLoaded",()=>{
  const J=window.PROJECTS,P=window.PROFILE;
  const i=J.findIndex(p=>p.slug===window.PROJECT_SLUG);
  const app=document.getElementById("app");
  if(i<0){app.innerHTML=`<section><div class="container"><h1>${t("Project not found")}</h1><p><a class="chip-link" href="${asset("index.html#projects")}">${t("Back to projects")}</a></p></div></section>`;return;}
  const p=J[i],next=J[(i+1)%J.length];
  document.title=`${p.name} · ${P.shortName}`;
  const list=a=>`<ul class="bullets">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  const links=[
    p.github&&`<a class="btn btn-primary" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github")} ${esc(p.githubLabel||t("View code on GitHub"))}</a>`,
    p.demo&&`<a class="btn btn-ghost" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">${icon("external")} ${t("Live demo")}</a>`
  ].filter(Boolean).join("");

  let h=`
  <header class="cs-head"><div class="container">
    <a class="back" href="${asset("index.html#projects")}">${icon("back")} ${t("All projects")}</a>
    <span class="badge">${t("Case study")}</span>
    <h1>${esc(p.name)}</h1>
    <p class="tagline">${esc(p.tagline)}</p>
    <dl class="meta-grid">
      <div><dt>${t("Role")}</dt><dd>${esc(p.role)}</dd></div>
      <div><dt>${t("Period")}</dt><dd>${esc(p.period)}</dd></div>
      ${p.team?`<div><dt>${t("Team")}</dt><dd>${esc(p.team)}</dd></div>`:""}
      <div><dt>${t("Stack")}</dt><dd><bdi dir="ltr">${esc(p.stack.join(", "))}</bdi></dd></div>
    </dl>
    ${links?`<div class="cta-row">${links}</div>`:""}
    ${p.cover?`<figure class="cs-cover"><img src="${asset(p.cover)}" alt="${esc(p.name)} ${t("screens")}" width="1200" height="675" data-zoom data-caption="${esc(p.name)}" tabindex="0" role="button" aria-label="${t("Open")} ${esc(p.name)} ${t("cover image")}"></figure>`:""}
  </div></header>
  <div class="container cs-body">
    <section><h2>${t("Overview")}</h2><p>${esc(p.overview)}</p></section>
    <section><div class="two-col">
      <div><h3>${t("Problem")}</h3><p>${esc(p.problem)}</p></div>
      <div><h3>${t("Solution")}</h3><p>${esc(p.solution)}</p></div>
    </div></section>`;

  if(p.ownership&&!p.architecture){
    h+=`<section><h2>${t("My role and responsibilities")}</h2><div class="own-grid">
      <div class="card own-mine">${list(p.ownership.mine)}</div>
      <div class="card"><div class="eyebrow">${t("Built by teammates")}</div>${p.ownership.teammates.map(t=>`<div class="team-row"><b>${esc(t.who)}</b><span>${esc(t.what)}</span></div>`).join("")}</div>
    </div></section>`;
  }
  if(p.architecture){
    const a=p.architecture;
    h+=`<section><h2>${t("My role in the project")}</h2><div class="arch">
      <div class="card arch-mine"><h3>${esc(a.mine.title)}</h3><ul>${a.mine.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="arch-others">${a.others.map(o=>`<div class="arch-node"><h3>${esc(o.title)}</h3><span class="owner">${esc(o.owner)}</span><ul>${o.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
    </div><p class="arch-note">${esc(a.note)}</p></section>`;
  }
  if(!p.architecture)h+=`<section><h2>${t("What I implemented")}</h2>${list(p.features)}</section>`;
  h+=`<section><h2>${t("Engineering decisions")}</h2><div class="decision-grid">${p.decisions.map(d=>`<article class="card"><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></article>`).join("")}</div></section>`;
  if(p.gallery)h+=`<section><h2>${t("Screenshots")}</h2>
    <div class="gallery-wrap" id="gallery-wrap">
      <div class="gallery" id="gallery" tabindex="0" role="group" aria-label="${esc(p.name)} ${t("screenshots")}">${p.gallery.map(g=>`<figure><img src="${asset(g.src)}" alt="${esc(p.name)}: ${esc(g.caption)}" width="720" height="1369" loading="lazy" draggable="false" data-zoom data-caption="${esc(g.caption)}" tabindex="0" role="button" aria-label="${t("Open image")}: ${esc(g.caption)}"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>
      <div class="g-controls">
        <button class="g-btn g-prev" type="button" aria-label="${t("Previous screenshot")}">${icon("back")}</button>
        <div class="g-progress" aria-hidden="true"><span></span></div>
        <button class="g-btn g-next" type="button" aria-label="${t("Next screenshot")}">${icon("arrow")}</button>
      </div>
    </div></section>`;
  h+=`<section><a class="next-card${next.cover?"":" no-cover"}" href="${asset("projects/"+next.slug+"/index.html")}">
    ${next.cover?`<div class="thumb"><img src="${asset(next.cover)}" alt="" width="1200" height="675" loading="lazy"></div>`:""}
    <div class="body"><div class="eyebrow">${t("Next project")}</div><h3>${esc(next.name)}</h3><p>${esc(next.short)}</p><span class="card-link">${t("View project")} ${icon("arrow")}</span></div>
  </a></section></div>`;
  app.innerHTML=h;
  initGallery();
  initLightbox();
});

const RTL=document.documentElement.dir==="rtl"?-1:1;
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
    bar.style.transform=`translateX(${a*100*RTL}%)`;
  };
  prev.addEventListener("click",()=>goTo(active()-1));
  next.addEventListener("click",()=>goTo(active()+1));
  g.addEventListener("keydown",e=>{
    if(e.target!==g)return;
    if(e.key===(RTL<0?"ArrowLeft":"ArrowRight")){e.preventDefault();goTo(active()+1)}
    if(e.key===(RTL<0?"ArrowRight":"ArrowLeft")){e.preventDefault();goTo(active()-1)}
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
  lb.className="lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label",t("Image viewer"));
  lb.innerHTML=`<button class="lb-btn lb-close" type="button" aria-label="${t("Close image")}">${icon("close")}</button>
    <button class="lb-btn lb-prev" type="button" aria-label="${t("Previous image")}">${icon("back")}</button>
    <figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-count" dir="ltr"></span></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="${t("Next image")}">${icon("arrow")}</button>`;
  document.body.appendChild(lb);
  const big=lb.querySelector("img"),cap=lb.querySelector(".lb-cap"),cnt=lb.querySelector(".lb-count");
  const bPrev=lb.querySelector(".lb-prev"),bNext=lb.querySelector(".lb-next"),bClose=lb.querySelector(".lb-close");
  let idx=0,opener=null;
  // Size the viewer to the part of the screen that is really visible (mobile browsers hide
  // part of 100vh behind their address bar and bottom toolbar)
  const fit=()=>{const vv=window.visualViewport;lb.style.setProperty("--lb-h",Math.round(vv?vv.height:window.innerHeight)+"px")};
  window.addEventListener("resize",fit);
  if(window.visualViewport)window.visualViewport.addEventListener("resize",fit);
  /* Pictures are loaded and decoded BEFORE they are shown, so changing picture never flashes the old one.
     Everything is preloaded when the viewer opens (next / previous first), because the page's own images are lazy. */
  const ready=new Map(),done=new Set(); let token=0;
  const srcOf=i=>{const im=imgs[(i+imgs.length)%imgs.length];return im.currentSrc||im.src};
  const prep=src=>{
    if(!ready.has(src)){
      const im=new Image(); im.decoding="async"; im.src=src;
      ready.set(src,(im.decode?im.decode():new Promise(r=>{im.onload=im.onerror=r})).catch(()=>{}).then(()=>{done.add(src)}));
    }
    return ready.get(src);
  };
  const preloadAll=from=>{const n=imgs.length;for(let k=0;k<n;k++){const j=k===0?0:(k%2?(k+1)/2:-k/2);prep(srcOf(from+j))}};
  const show=i=>{
    idx=(i+imgs.length)%imgs.length; const im=imgs[idx],src=srcOf(idx),t=++token;
    if(im.complete&&im.naturalWidth)done.add(src);          // the page already has this one on screen
    const swap=()=>{
      lb.classList.remove("loading");
      big.src=src; big.alt=im.alt; cap.textContent=im.dataset.caption||"";
      cnt.textContent=imgs.length>1?`${idx+1} / ${imgs.length}`:"";
      bPrev.hidden=bNext.hidden=imgs.length<2;
      big.classList.remove("in"); void big.offsetWidth; big.classList.add("in");
      resetZoom();
    };
    if(done.has(src))swap();
    else{lb.classList.add("loading");prep(src).then(()=>{if(t===token)swap()})}   // old picture stays (dimmed) until the new one is ready
    preloadAll(idx);
  };
  const open=i=>{opener=document.activeElement;fit();show(i);lb.classList.add("open");document.body.classList.add("lb-lock");bClose.focus();};
  const close=()=>{resetZoom();lb.classList.remove("open");document.body.classList.remove("lb-lock");if(opener&&opener.focus)opener.focus();};
  imgs.forEach((im,i)=>{
    im.addEventListener("click",e=>{if(dragged){e.preventDefault();return}open(i)});
    im.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(i)}});
  });
  bClose.addEventListener("click",close);
  bPrev.addEventListener("click",()=>show(idx-1)); bNext.addEventListener("click",()=>show(idx+1));
  lb.addEventListener("click",e=>{if(suppress)return;if(e.target===lb||e.target.classList.contains("lb-fig"))close()});
  document.addEventListener("keydown",e=>{
    if(!lb.classList.contains("open"))return;
    if(e.key==="Escape")close();
    else if(e.key==="ArrowRight")show(idx+RTL);
    else if(e.key==="ArrowLeft")show(idx-RTL);
    else if(e.key==="Tab"){ // keep focus inside the viewer
      const f=[...lb.querySelectorAll("button:not([hidden])")],first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  /* ---- Zoom inside the viewer: pinch, drag, double-tap / double-click, mouse wheel ----
     The browser's own page zoom is switched off for the viewer (touch-action:none in the CSS
     plus the touchmove / gesture handlers below), so zooming never moves the page or the buttons. */
  const MAX=5; let sc=1,px=0,py=0,g=null,suppress=false,lastTap={t:0,x:0,y:0},multi=false,tx=0;
  const ptrs=new Map();
  const apply=()=>{big.style.transform=(sc===1&&!px&&!py)?"":`translate(${px}px,${py}px) scale(${sc})`;lb.classList.toggle("zoomed",sc>1)};
  function resetZoom(){sc=1;px=py=0;g=null;ptrs.clear();big.style.transition="";apply()}
  const centre=()=>{const r=big.getBoundingClientRect();return{x:r.left+r.width/2-px,y:r.top+r.height/2-py}}; // image centre without the current pan
  const limit=()=>{ // keep the zoomed image from being dragged away from the screen
    const mx=Math.max(0,(big.offsetWidth*sc-big.offsetWidth)/2),my=Math.max(0,(big.offsetHeight*sc-big.offsetHeight)/2);
    px=Math.min(mx,Math.max(-mx,px));py=Math.min(my,Math.max(-my,py));
  };
  // zoom to newScale so the picture point under (cx,cy) stays under that screen point
  const zoomAt=(cx,cy,newScale,animate)=>{
    const c=centre(),s2=Math.min(MAX,Math.max(1,newScale)),qx=(cx-c.x-px)/sc,qy=(cy-c.y-py)/sc;
    sc=s2;px=cx-c.x-s2*qx;py=cy-c.y-s2*qy;
    if(sc<1.02){sc=1;px=py=0}else limit();
    if(animate){big.style.transition="transform .2s ease";setTimeout(()=>{big.style.transition=""},230)}
    apply();
  };
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const startGesture=()=>{
    const pts=[...ptrs.values()];
    if(pts.length>=2){const a=pts[0],b=pts[1],m=mid(a,b),c=centre();g={type:"pinch",d0:dist(a,b)||1,s0:sc,qx:(m.x-c.x-px)/sc,qy:(m.y-c.y-py)/sc,moved:true}}
    else if(pts.length===1&&sc>1){g={type:"pan",x0:pts[0].x,y0:pts[0].y,px0:px,py0:py,moved:false}}
    else g={type:"tap",x0:pts[0]?.x||0,y0:pts[0]?.y||0,moved:false};
  };
  lb.addEventListener("pointerdown",e=>{
    if(e.target.closest(".lb-btn"))return;
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});startGesture();
  });
  lb.addEventListener("pointermove",e=>{
    if(!ptrs.has(e.pointerId))return; ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(!g)return; const pts=[...ptrs.values()];
    if(g.type==="pinch"&&pts.length>=2){
      const m=mid(pts[0],pts[1]),c=centre(),s2=Math.min(MAX,Math.max(1,g.s0*dist(pts[0],pts[1])/g.d0));
      sc=s2;px=m.x-c.x-s2*g.qx;py=m.y-c.y-s2*g.qy;limit();apply();
    }else if(g.type==="pan"&&pts.length===1){
      px=g.px0+(pts[0].x-g.x0);py=g.py0+(pts[0].y-g.y0);limit();apply();
      if(Math.hypot(pts[0].x-g.x0,pts[0].y-g.y0)>6)g.moved=true;
    }else if(g.type==="tap"&&pts[0]&&Math.hypot(pts[0].x-g.x0,pts[0].y-g.y0)>10)g.moved=true;
  });
  const endPointer=e=>{
    if(!ptrs.has(e.pointerId))return;
    const was=g,at={x:e.clientX,y:e.clientY}; ptrs.delete(e.pointerId);
    if(was&&was.moved){suppress=true;setTimeout(()=>{suppress=false},60)}   // a drag must not count as a click on the dark background
    if(sc<1.02){sc=1;px=py=0;apply()}
    if(ptrs.size>0){startGesture();return}
    g=null;
    if(was&&(was.type==="tap"||was.type==="pan")&&!was.moved&&e.type==="pointerup"&&e.target===big){  // double-tap / double-click on the picture
      const now=Date.now();
      if(now-lastTap.t<320&&Math.hypot(at.x-lastTap.x,at.y-lastTap.y)<30){zoomAt(at.x,at.y,sc>1?1:2.5,true);lastTap={t:0,x:0,y:0}}
      else lastTap={t:now,x:at.x,y:at.y};
    }
  };
  lb.addEventListener("pointerup",endPointer); lb.addEventListener("pointercancel",endPointer);
  lb.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,sc*Math.exp(-e.deltaY*(e.ctrlKey?0.01:0.0015)))},{passive:false});
  // belt and braces for browsers that ignore touch-action: never let the browser zoom or scroll the page under the viewer
  lb.addEventListener("touchmove",e=>{if(e.touches.length>1||sc>1)e.preventDefault()},{passive:false});
  ["gesturestart","gesturechange","gestureend"].forEach(n=>lb.addEventListener(n,e=>e.preventDefault()));
  // swipe left/right to change picture (only when not zoomed and not part of a pinch)
  lb.addEventListener("touchstart",e=>{if(e.touches.length>1)multi=true;else{multi=false;tx=e.changedTouches[0].clientX}},{passive:true});
  lb.addEventListener("touchend",e=>{
    if(e.touches.length)return; const was=multi; multi=false;
    const dx=e.changedTouches[0].clientX-tx;
    if(!was&&sc===1&&Math.abs(dx)>50&&imgs.length>1)show(idx+(dx<0?1:-1)*RTL);
  },{passive:true});
}
