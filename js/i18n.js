/* Language switch (English / Arabic). Load after the data files and before common.js.
   The <head> of each page has already set lang="ar" dir="rtl" when Arabic is chosen. */
(function(){
  const root=document.documentElement,ar=root.lang==="ar",A=window.AR;
  window.LANG=ar?"ar":"en";
  window.t=(s)=>ar&&A&&A.ui[s]||s;
  const store=(v)=>{try{localStorage.setItem("lang",v)}catch(e){}};
  const stored=()=>{try{return localStorage.getItem("lang")}catch(e){return null}};
  store(window.LANG);

  if(ar&&A){
    Object.assign(window.PROFILE,A.profile);
    (window.SKILLS||[]).forEach(s=>{
      // Keep the existing Arabic label while the English category uses more precise wording.
      const key=s.title==="API integration and Firebase"?"Networking and backend":s.title;
      s.title=A.skills[key]||s.title;
    });
    (window.PROJECTS||[]).forEach(p=>{
      const x=A.projects[p.slug]; if(!x)return;   // a project without Arabic text stays in English
      const{captions,...rest}=x;
      Object.assign(p,rest);
      (p.gallery||[]).forEach((g,i)=>{g.caption=(captions||[])[i]||g.caption});
    });
  }

  const url=()=>{ // same page in the other language
    const u=new URL(location.href);
    u.searchParams.set("lang",ar?"en":"ar");
    return u.href;
  };

  document.addEventListener("DOMContentLoaded",()=>{
    if(ar&&A){
      const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      for(let n;(n=walk.nextNode());){
        const k=n.nodeValue.trim();
        if(k&&A.ui[k])n.nodeValue=n.nodeValue.replace(k,A.ui[k]);
      }
      document.querySelectorAll("[aria-label],img[alt]").forEach(el=>["aria-label","alt"].forEach(a=>{
        const v=el.getAttribute(a); if(v&&A.ui[v])el.setAttribute(a,A.ui[v]);
      }));
      const home=!window.PROJECT_SLUG;
      if(home){
        document.title="Shehab Saber · مطوّر Flutter";
        const d=document.querySelector('meta[name="description"]');
        if(d)d.content="Shehab Saber، مطوّر Flutter من مصر. أعمل على تطوير تطبيقات موبايل باستخدام Flutter، مع التركيز على بنية التطبيقات وإدارة الحالة والتكامل مع REST APIs وFirebase.";
      }else if(window.PROJECT_SLUG){
        const descriptions={
          plantdoctor:"PlantDoctor: تطبيق Flutter لمساعدة المزارعين على تشخيص أمراض النبات دون اتصال، وحفظ البلاغات ومزامنتها، مع التكامل مع خدمات الذكاء الاصطناعي التي طوّرها الفريق.",
          ecommerce:"تطبيق متجر باستخدام Flutter يربط واجهة مستخدم جاهزة بـ DummyJSON REST API، مع تسجيل الدخول وتحميل المنتجات تدريجيًا وروابط المنتجات المباشرة.",
          notes:"تطبيق ملاحظات باستخدام Flutter يدعم تحرير النصوص المنسقة، والتخزين المحلي عبر SQLite، واللغتين العربية والإنجليزية، مع خيارات متعددة للمظهر.",
          mymap:"تطبيق خرائط باستخدام Flutter لعرض الموقع الحالي والبحث عن الأماكن عبر Geoapify وإضافة علامات على خريطة OpenStreetMap."
        };
        const description=descriptions[window.PROJECT_SLUG];
        if(description){
          const d=document.querySelector('meta[name="description"]');
          const og=document.querySelector('meta[property="og:description"]');
          if(d)d.content=description;
          if(og)og.content=description;
        }
        const ogAlt=document.querySelector('meta[property="og:image:alt"]');
        if(ogAlt)ogAlt.content="Shehab Saber، مطوّر Flutter يركّز على تطبيقات الموبايل وبنية التطبيقات والتكامل مع APIs.";
      }
    }
    const b=document.getElementById("lang-btn");
    if(b){
      const label=b.querySelector("span");
      label.textContent=ar?"English":"العربية";
      label.lang=ar?"en":"ar";
      b.addEventListener("click",()=>{store(ar?"en":"ar");location.assign(url())});
      // wide screens: just before "Download CV", which stays last. Small screens: in the top bar, outside the menu.
      const cv=document.querySelector('#nav-links [data-link="cv"]'),bar=b.parentElement,wide=window.matchMedia("(min-width:901px)");
      const place=()=>{if(wide.matches&&cv)cv.before(b);else bar.appendChild(b)};
      place(); wide.addEventListener("change",place);
    }
    root.classList.remove("i18n-wait");
    // keep Arabic in links between pages, after the page has been drawn
    if(ar)setTimeout(()=>document.querySelectorAll("a[href]").forEach(a=>{
      const h=a.getAttribute("href");
      if(!/^([a-z]+:|#)/i.test(h)&&/\.html/.test(h))a.href=h.replace(/(\?lang=\w+)?(#.*)?$/,(m,q,hash)=>"?lang=ar"+(hash||""));
    }),0);
  });
  // Back button can restore a page in the old language
  window.addEventListener("pageshow",e=>{if(e.persisted&&stored()&&stored()!==window.LANG)location.reload()});
})();
