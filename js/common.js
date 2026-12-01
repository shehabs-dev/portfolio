/* Shared helpers: icons, nav, escaping */
(function(){
  const P={
    smartphone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    "git-branch":'<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z"/>',
    database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.4-.4-2.7-1.3-3.8.3-1.2.3-2.5-.2-3.7 0 0-1.2-.3-3.5 1.3a13.4 13.4 0 0 0-7 0C6.7 2.7 5.5 3 5.5 3a5.4 5.4 0 0 0-.5 3.8A5.4 5.4 0 0 0 4 10.5c0 3.5 3 5.5 6 5.5a4.8 4.8 0 0 0-1 3.5v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>',
    linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    back:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    external:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    close:'<path d="M18 6 6 18M6 6l12 12"/>'
  };
  window.icon=(n)=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${P[n]||""}</svg>`;
  window.esc=(s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  window.ROOT=window.ROOT||"";
  window.asset=(p)=>p?window.ROOT+p:"";

  document.addEventListener("DOMContentLoaded",()=>{
    const p=window.PROFILE;
    document.querySelectorAll("[data-icon]").forEach(el=>el.insertAdjacentHTML("afterbegin",icon(el.dataset.icon)));
    document.querySelectorAll("[data-link]").forEach(el=>{
      const k=el.dataset.link; let v=p[k]; if(!v)return;
      if(k==="email")v="mailto:"+v; else if(k==="phone")v="tel:"+v.replace(/\s/g,""); else if(k==="cv")v=asset(v);
      el.href=v;
      if(/^https?:/.test(v)){el.target="_blank";el.rel="noopener noreferrer";}
    });
    document.querySelectorAll("[data-text]").forEach(el=>{el.textContent=p[el.dataset.text]||""});
    document.querySelectorAll("[data-root-href]").forEach(el=>{el.href=asset(el.dataset.rootHref)});
    const btn=document.getElementById("menu-btn"),links=document.getElementById("nav-links");
    if(btn&&links){
      const set=o=>{links.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.innerHTML=icon(o?"close":"menu");};
      set(false);
      btn.addEventListener("click",()=>set(!links.classList.contains("open")));
      links.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
      document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
    }
    const y=document.getElementById("year"); if(y)y.textContent=new Date().getFullYear();
  });
})();

/* Page transitions: pages fade and slide in, and fade out before the next page loads. */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const root=document.documentElement;
  root.classList.add("page-enter");
  window.addEventListener("animationend",e=>{if(e.animationName==="pageIn")root.classList.remove("page-enter")},{once:true});
  document.addEventListener("click",e=>{
    const a=e.target.closest&&e.target.closest("a[href]");
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if((a.target&&a.target!=="_self")||a.hasAttribute("download"))return;
    let u; try{u=new URL(a.href,location.href)}catch(_){return}
    if(u.protocol!==location.protocol||u.host!==location.host)return;      // external, mailto:, tel:
    if(u.pathname===location.pathname&&u.search===location.search)return;  // same page / #hash link
    e.preventDefault();
    root.classList.add("page-leave");
    setTimeout(()=>{location.href=a.href},230);
  });
  window.addEventListener("pageshow",e=>{if(e.persisted){root.classList.remove("page-leave");root.classList.add("page-enter")}});  // back button restore
})();
