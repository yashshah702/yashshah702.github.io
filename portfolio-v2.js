(function () {
  'use strict';
  const data = globalThis.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  function design() { /*
    html { scroll-behavior:smooth; scroll-padding-top:94px }
    .site-header { box-shadow:0 5px 24px #07172719 }
    .hero { background:radial-gradient(ellipse at 75% 32%,#254b61 0%,#112b40 38%,#0b1726 78%) }
    .hero::after { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,#49d9c5,#c58d64,transparent); pointer-events:none }
    .project-card,.panel,.credential,.quote-card,.interest-card,.role,.highlight-card { transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease }
    .project-card:hover,.panel:hover,.credential:hover,.quote-card:hover,.interest-card:hover,.highlight-card:hover { transform:translateY(-4px); border-color:#43a99b; box-shadow:0 12px 30px #10283b19 }
    .project-card:focus-within,.quote-card:focus-within,.role:focus-within { outline:2px solid #39bba9; outline-offset:3px }
    #site-nav a { position:relative; transition:color .2s,background .2s }
    #site-nav a:hover,#site-nav a[aria-current] { color:#62e4d0 }
    #site-nav a[aria-current]::after { content:''; position:absolute; bottom:-8px; height:2px; left:12%; right:12%; border-radius:3px; background:#52d8c4 }
    section[id] { scroll-margin-top:12px }
    section.is-current > .container > .eyebrow,section.is-current.section > .eyebrow { color:#238878 }
    section.personal.is-current > .container > .eyebrow,section.contact.is-current .eyebrow { color:#65dfcc }
    .section-head h2 { letter-spacing:-.045em }
    .project-art { position:relative; overflow:hidden }
    .project-art::after { content:''; width:130px; height:130px; position:absolute; right:-30px; top:-55px; border:1px solid #69d9c9; border-radius:50%; box-shadow:0 0 0 16px #69d9c91c,0 0 0 33px #69d9c91a,0 0 0 50px #69d9c914; pointer-events:none }
    .case-button { font-weight:700; text-underline-offset:4px }
    #case-dialog { width:min(1100px,calc(100% - 36px)); max-width:none; max-height:92vh; border:0; border-radius:22px; overflow:auto; box-shadow:0 28px 100px #07172766 }
    #case-dialog .dialog-content { padding:0 }
    #case-dialog .case-hero { background:radial-gradient(ellipse at 85% 15%,#24546a,#0b1c2c 70%); color:#f3f8f7; padding:clamp(26px,5vw,62px); position:relative; overflow:hidden }
    #case-dialog .case-hero::after { content:''; position:absolute; right:3%; top:15%; width:140px; aspect-ratio:1; border:1px solid #55cbb4; border-radius:50%; box-shadow:0 0 0 18px #55cbb41c,0 0 0 36px #55cbb414; pointer-events:none }
    #case-dialog .case-hero h2 { font-size:clamp(30px,4.6vw,54px); letter-spacing:-.045em; line-height:1.1; margin:12px 0; max-width:78%; padding:0 }
    #case-dialog .case-hero p { color:#c1d8dd; max-width:700px; position:relative; z-index:1 }
    #case-dialog .case-hero .eyebrow { color:#66dfcb; letter-spacing:.14em; font-size:12px }
    #case-dialog .close-dialog { z-index:3; position:sticky; float:right; top:12px; margin:12px 12px -46px 0; background:#e2f5f0; width:38px; height:38px }
    .case-reading { padding:clamp(22px,4vw,48px) }
    .case-columns { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:18px }
    .case-block { border:1px solid #d6e3e0; background:#f4f8f6; border-radius:14px; padding:20px }
    .case-block h3 { font-size:18px; margin:0 0 8px!important; color:#123245 }
    .case-block p,.case-block li { font-size:15px; line-height:1.65; color:#395563 }
    .case-block ul { padding-left:19px; margin:0 }
    .case-reading .chips { margin:16px 0 }
    .case-nav { display:flex; justify-content:space-between; gap:12px; border-top:1px solid #d6e3e0; padding-top:18px; margin-top:20px }
    .case-nav button,.photo-action { border:1px solid #429486; background:transparent; color:#176b60; border-radius:9px; padding:9px 15px; font:inherit; font-weight:650; cursor:pointer }
    .case-nav button:hover,.photo-action:hover { background:#d7eee7 }
    .role { border-radius:10px; padding:23px 14px; border-bottom:1px solid #bfd0ce }
    .role:hover { background:#ffffff9c; box-shadow:0 4px 20px #1232450c }
    .role-body details { margin-top:12px }
    .role-body summary { cursor:pointer; font-weight:700; color:#176b60 }
    .role-body li { margin:7px 0; line-height:1.55 }
    .recommendation-grid,.quote-card { min-width:0 }
    .quote-card blockquote { font-size:15px; line-height:1.7; margin:14px 0 20px }
    .quote-person { display:flex; gap:12px; align-items:center; margin-top:auto }
    .quote-avatar,.photo-placeholder { display:grid; place-items:center; flex-shrink:0; border-radius:50%; color:#165c55; background:linear-gradient(140deg,#c8eee4,#e8d7c3); font-weight:750; width:46px; height:46px; overflow:hidden }
    .quote-avatar img,.photo-placeholder img { width:100%; height:100%; object-fit:cover }
    .quote-avatar canvas { width:100%; height:100%; image-rendering:auto }
    .quote-person figcaption { margin:0; padding:0; border:0 }
    .hero-portrait { display:block; width:min(100%,420px); aspect-ratio:4/5; object-fit:cover; object-position:center; margin:auto; border-radius:24px; border:1px solid #5bcdbb; box-shadow:0 18px 55px #07172766 }
    .photo-studio { margin-top:24px; padding:20px; border:1px solid #4e6b76; border-radius:15px; display:flex; align-items:center; gap:18px; background:#ffffff08 }
    .photo-placeholder { width:76px; height:76px; font-size:24px }
    .photo-studio h3 { margin:0 0 4px; color:#e7f5f1 }
    .photo-studio p { margin:0 0 8px; font-size:13px; color:#c2d1db }
    .photo-studio .photo-action { display:inline-block; color:#b7f1e4; border-color:#59988e }
    .photo-studio .photo-action:hover { background:#224d4b }
    .photo-studio input { position:absolute; width:1px; height:1px; opacity:0 }
    .photo-studio input:focus-visible + label { outline:2px solid #76e7d5; outline-offset:3px }
    @media(max-width:650px) { .case-columns { grid-template-columns:1fr } #case-dialog { width:calc(100% - 16px); max-height:94vh; border-radius:14px } #case-dialog .case-hero::after { opacity:.35 } .photo-studio { align-items:flex-start } }
    @media(prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto!important; animation-duration:.01ms!important; transition-duration:.01ms!important } }
  */ }
  const style = make('style'); style.textContent = design.toString().split('/*')[1].split('*/')[0]; document.head.append(style);
  const detail = {
    automation: { label:'From manual entry to guided review', steps:['Mapped the RF datasheet workflow and identified repeated design-data entry.','Translated engineering needs into requirements, user stories and validation rules.','Partnered with architecture, development and QA on pre-population, bulk creation and review.','Coordinated demonstrations, user acceptance and release handover.'], result:'Users could review pre-populated designs and complete datasheets with less manual entry.' },
    migration: { label:'A consistent path to a new platform', steps:['Coordinated migration of a large RF dataset from a legacy platform to a new platform.','Generated reports that helped users identify records requiring cleanup.','Aligned cleanup guidance with client-defined standards across national workflows.','Worked with stakeholders to review progress and resolve data-quality questions.'], result:'Reporting supported a consistent, standards-based approach to cleanup and migration.' },
    readiness: { label:'E911 readiness without failures', steps:['Coordinated emergency-service readiness preparation and site-data validation.','Worked with local engineering teams to identify and clean up inconsistent records.','Reviewed readiness information across site types and coordinated updates.','Supported validation through site integration and on-air readiness.'], result:'E911 readiness support completed with no failures or escalations during the four-year period.' },
    delivery: { label:'Coordinating design across markets', steps:['Organized RF design documentation across macro, small-cell and mid-cell sites.','Managed assignments and tracked delivery with engineering colleagues.','Reviewed construction drawings, site information and port matrices.','Coordinated updates and supported consistent documentation across markets.'], result:'Supported coordinated RF design delivery across participating markets.' },
    portfolio: { label:'An AI-assisted professional portfolio', steps:['Defined the audience and organized resume, project and LinkedIn information.','Used AI assistance to explore the visual design and develop responsive interactions.','Reviewed content for accuracy and removed confidential details.','Iterated on case studies, navigation and presentation as the site evolved.'], result:'A public portfolio connecting professional experience, technical interests and personal context.' }
  };
  const dialog = $('#case-dialog'); let active = 0, opener;
  function show(index, button) {
    active = (index + data.projects.length) % data.projects.length; if (button) opener = button;
    const p = data.projects[active], d = detail[p.id]; if (!d) return; const old=$('.case-hero'); if(old) old.replaceWith($('#case-category'),$('#case-title'));
    const content = $('#case-content'); content.replaceChildren();
    const title = $('#case-title'), category = $('#case-category');
    const hero = make('div','case-hero'); category.textContent = p.category + ' · ' + (active+1) + ' / ' + data.projects.length; title.textContent = p.title;
    hero.append(category,title,make('p','',d.label));
    const body = $('.dialog-content'); body.insertBefore(hero,content);
    const reading = make('div','case-reading'), cols = make('div','case-columns');
    function block(h, text) { const b=make('article','case-block'); b.append(make('h3','',h),make('p','',text)); return b; }
    cols.append(block('The challenge',p.context),block('My contribution',p.contribution));
    const approach=make('article','case-block'), list=make('ul'); d.steps.forEach(s=>list.append(make('li','',s))); approach.append(make('h3','','How the work progressed'),list);
    cols.append(approach,block('Outcome',d.result)); reading.append(cols);
    const tags=make('div','chips'); p.tags.forEach(t=>tags.append(make('span','',t))); reading.append(tags);
    const nav=make('div','case-nav'); [['← Previous',-1],['Next case study →',1]].forEach(([label,delta])=>{const b=make('button','',label); b.type='button'; b.addEventListener('click',()=>show(active+delta)); nav.append(b);}); reading.append(nav); content.append(reading);
    if (!dialog.open) dialog.showModal(); dialog.scrollTop=0; $('.close-dialog').focus();
  }
  all('.case-button').forEach((b,i)=>b.addEventListener('click',e=>{e.preventDefault(); e.stopImmediatePropagation(); show(i,b);},true));
  dialog.addEventListener('close',()=>{ const old=$('.case-hero'); if(old) old.replaceWith($('#case-category'),$('#case-title')); if(opener) opener.focus(); });
  const expanded = [
    ['Owned roadmap scope, quarterly priorities, backlog refinement and sprint planning with stakeholders.','Translated RF engineering needs into business requirements, user stories and acceptance criteria.','Supported RF datasheet, equipment, cluster, CIQ, port matrix and E911 workflows.','Defined source-data pre-population, rule-based bulk creation and review steps with engineering teams.','Documented workflows in Confluence and Lucidchart and coordinated Jira delivery with front-end, back-end and QA teams.','Coordinated feature checks, demonstrations, UAT, release and support handover.','Built Grafana usage dashboards and shared updates in knowledge sessions.','Used Claude, Cursor and Copilot to assist with meeting notes, draft tickets, UAT plans, guides and early mockups.'],
    ['Supported new builds and modifications for macro, rooftop, small-cell, mid-cell and temporary sites.','Reviewed site surveys, preliminary and final RF design sheets, construction drawings, CIQ and on-air validation.','Coordinated E911 readiness and site-data cleanup with local teams, with no failures or escalations during the four-year period.','Worked with local teams to resolve duplicate CGI records and validate site information.','Coordinated multi-market RF design assignments and reviewed construction drawings, port matrices and site justifications.','Supported Nokia and Ericsson site modifications and capacity and coverage planning using Atoll, IMNOS and Tec Insight.','Performed feasibility walks and drive testing for LTE and UMTS planning.'],
    ['Produced site design documentation for Nokia and Ericsson equipment, including bulk and manual design tasks.','Assisted with drive-test data collection and KPI validation for single-site verification.'],
    ['Conducted site walks and surveys, recording site photographs, signal measurements and antenna orientation.','Analyzed drive logs using ActixOne and Analyzer and prepared single-site reports.','Reviewed 4G and 5G single-site KPIs with OneData and IMNOS and supported pre-drive parameter checks.','Supported small-cell capacity and coverage design and compared performance before and after changes to tilt, angle and power.'],
    ['Assisted guests, followed operating procedures and supported daily tasks.','Collaborated with colleagues on customer service and sanitation.']
  ];
  all('.role').forEach((r,i)=>{const ul=r.querySelector('ul'); if(ul && expanded[i]) {ul.replaceChildren(...expanded[i].map(t=>make('li','',t))); const s=r.querySelector('summary'); if(s) s.textContent='Responsibilities & contributions';}});
  const portraits = ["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"];
  const titles = ["Project Manager | Certified Agile Professional","Senior Radio Frequency Engineer at Amdocs","AI driven product Management and Strategy | Enterprise SaaS & Agile Delivery | Scaling Strategic Alliances & Business Development"];
  function portrait(encoded) { const img=make("img"); img.src="data:image/jpeg;base64,"+encoded; img.alt=""; return img; }
  const quotes = [
    'I highly recommend Yash Shah! Partnering with him as a Project Manager while he served as Product Owner was an excellent experience. Yash possesses a unique advantage: a strong foundation in RF Engineering paired with sharp product instincts. He has a brilliant ability to manage stakeholder expectations, foster cross-functional collaboration, and stay composed under pressure to drive successful delivery. Decisive, solution-oriented, and highly collaborative. He is incredibly proactive—consistently identifying underlying issues early and taking immediate ownership to get them fixed. He leaves a lasting impact on both the team culture and product delivery. Yash is a rare talent who bridges the gap between deep engineering and strategic product leadership; he will be an invaluable asset to any team he joins.',
    'Having worked alongside Yash Shah as a peer, I saw firsthand his ability to manage stakeholder expectations, foster cross-functional collaboration, and stay composed under pressure to drive successful delivery. What sets him apart is his clarity, decisiveness, and ability to remain solution-oriented in the most demanding situations. His contributions have left a lasting impact on both the team and the outcomes we achieved together. Working with him has been a truly rewarding professional experience.',
    'I am pleased to recommend Yash for his exceptional work in RF engineering. With a strong command of wireless technologies and hands-on experience working in RF design, Yash excels in diverse and complex areas of technology. His unwavering professionalism, go-getter attitude, and dedication to meeting customer needs ensure timely project execution. Yash is not only technically proficient but also a collaborative team player. I wholeheartedly recommend him for any related engineering and project management roles and confident in his continued success.'
  ];
  all('.quote-card').forEach((card,i)=>{const item=data.recommendations[i]; card.querySelector('blockquote').textContent='“'+quotes[i]+'”'; const caption=card.querySelector('figcaption'); const person=make('div','quote-person'); const avatar=make('div','quote-avatar',item.name.split(' ').map(w=>w[0]).join('')); avatar.setAttribute('aria-hidden','true'); avatar.replaceChildren(portrait(portraits[i])); caption.querySelector('span').textContent=titles[i]; card.append(person); person.append(avatar,caption);});
  const recIntro=$('#recommendations .section-head p'); if(recIntro) recIntro.textContent='Full recommendations shared by colleagues on LinkedIn.';
  const win=make('article','highlight-card'); win.append(make('span','index-number','04'),make('h3','','E911 readiness'),make('p','','Supported E911 readiness with no failures or escalations over four years.')); $('#highlights').append(win);
  // Set this to the published portrait filename when Yash provides the image.
  const profilePhoto = '';
  if (profilePhoto) {
    const visual=$('.hero-visual'), img=make('img','hero-portrait');
    img.src=profilePhoto; img.alt='Professional portrait of Yash Shah';
    visual.removeAttribute('aria-hidden'); visual.replaceChildren(img);
  }
  const sections=all('main section[id]'); let queued=false;
  function mark() { let current=sections[0]; const top=$('.site-header').offsetHeight+65; sections.forEach(s=>{if(s.getBoundingClientRect().top<=top) current=s;}); sections.forEach(s=>s.classList.toggle('is-current',s===current)); queued=false; }
  window.addEventListener('scroll',()=>{if(!queued){queued=true; requestAnimationFrame(mark);}}, {passive:true}); window.addEventListener('resize',mark); mark();
  all('a[download][href$="Yash_Shah_Public_Resume.pdf"]').forEach(a=>{a.removeAttribute('download'); a.href='#experience'; a.textContent='View experience ↗';});
})();

;(function(){
  'use strict';
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const style=document.createElement('style');
  function rules(){/*
    html{scroll-behavior:smooth;scroll-snap-type:y proximity}
    main>section[id]{scroll-snap-align:start;scroll-margin-top:8px}
    .highlight-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
    .project-card{position:relative;cursor:pointer;transition:transform .22s,box-shadow .22s,border-color .22s;border:1px solid #b9d4ce}
    .project-card:hover,.project-card:focus-within{transform:translateY(-5px);border-color:#2b9a88;box-shadow:0 14px 34px #0b283528}
    .project-card .case-button{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0}
    .project-card .project-copy{padding-bottom:24px}
    .project-card:focus-within{outline:none}
    .project-card:has(.case-button:focus-visible){outline:3px solid #269e8c;outline-offset:3px}
    .project-art{min-height:92px;background:linear-gradient(115deg,#103044,#216359)!important}
    .role{border:1px solid #bfd0ce;margin:0 0 10px;padding:18px 20px;cursor:pointer;transition:background .2s,border-color .2s}
    .role:hover,.role:focus-within,.role:has(details[open]){background:#f5faf7;border-color:#399c8c}
    .role summary{cursor:pointer;color:#176e60}
    .role:has(details[open]) .role-meta{color:#176e60}
    .radio-scene{width:100%;max-width:540px;margin:auto;display:block;overflow:visible}
    .radio-scene .signal{stroke-dasharray:9 7;animation:radio-flow 3s linear infinite}
    .radio-scene .skill-light{animation:skill-glow 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
    @keyframes radio-flow{to{stroke-dashoffset:-64}}
    @keyframes skill-glow{0%,100%{opacity:.55}45%{opacity:1}}
    .award-feature{border:1px solid #c59b72;border-radius:16px;padding:20px;margin:24px 0;background:linear-gradient(120deg,#f9eee0,#f4faf6);color:#203c45}
    .award-feature summary{cursor:pointer;font-weight:700}
    .award-feature p{margin:8px 0 0}
    #certificates{margin-bottom:24px}
    @media(max-width:850px){.highlight-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
    @media(max-width:480px){.highlight-grid{grid-template-columns:1fr!important}}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto;scroll-snap-type:none}.radio-scene *{animation:none!important}.project-card,.role{transition:none!important}}
  */}
  style.textContent=rules.toString().split('/*')[1].split('*/')[0]; document.head.append(style);
  all('.case-button').forEach(b=>{b.textContent='';});
  let pointer=false; document.addEventListener('pointerdown',()=>{pointer=true;},true);
  document.addEventListener('keydown',()=>{pointer=false;},true);
  $('#case-dialog').addEventListener('close',()=>{if(pointer && document.activeElement.matches('.case-button')) document.activeElement.blur();});
  const roles=all('.role');
  roles.forEach((r,i)=>{const d=r.querySelector('details'); if(!d)return; d.name='career-progression'; if(i===0)d.open=true;
    d.addEventListener('toggle',()=>{if(d.open)roles.forEach(other=>{const x=other.querySelector('details');if(x && x!==d)x.open=false;});});
    r.addEventListener('click',e=>{if(!e.target.closest('details,a,button'))d.open=!d.open;});
  });
  const cert=$('#certificates'), rec=$('#recommendations .container')||$('#recommendations');
  if(cert && rec){const heading=cert.previousElementSibling; if(heading)rec.append(heading); rec.append(cert);}
  const title=$('#recommendations-title'); if(title)title.textContent='Recognition & recommendations';
  const award=$('#award'); if(award && rec){const feature=document.createElement('details');feature.className='award-feature';
    const summary=document.createElement('summary');summary.textContent='🏆  WoW in the Spotlight · Individual Award';feature.append(summary);
    const p=document.createElement('p');p.textContent='Recognition recorded in November 2023.';feature.append(p);rec.insertBefore(feature,rec.firstChild);award.hidden=true;
  }
  all('a').filter(a=>a.textContent.trim()==='View experience ↗').forEach(a=>{a.href='Yash_Shah_Public_Resume.pdf';a.download='Yash_Shah_Public_Resume.pdf';a.textContent='Download résumé ↓';});
  const visual=$('.hero-visual'); if(visual){visual.innerHTML='<svg class="radio-scene" viewBox="0 0 520 440" role="img" aria-label="Animated 5G tower with signals connecting RF engineering, automation and product delivery"><defs><linearGradient id="towerfade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#63e2c9"/><stop offset="1" stop-color="#c58d64"/></linearGradient><pattern id="radio-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#78b6b1" opacity=".16"/></pattern></defs><rect x="4" y="4" width="512" height="432" rx="22" fill="url(#radio-grid)"/><g fill="none" stroke="#54d7bd" stroke-width="2" opacity=".8"><path class="signal" d="M220 108Q260 66 300 108"/><path class="signal" d="M195 89Q260 20 325 89"/><path class="signal" d="M169 68Q260 -12 351 68"/></g><g fill="none" stroke="url(#towerfade)" stroke-width="3" stroke-linejoin="round"><path d="M260 108L205 350H315L260 108Z M244 175H276 M232 225H288 M219 282H301 M205 350L301 282 232 225 276 175 260 108 M315 350L219 282 288 225 244 175"/><path d="M185 351H335 M260 108V90"/></g><g fill="#74e7cf"><circle cx="260" cy="90" r="5"/></g><g fill="none" stroke="#79bcae" stroke-width="1.5" stroke-dasharray="4 5"><path d="M233 202L104 168 M286 193L411 155 M302 278L414 285"/></g><g font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="#d3f5e9"><g class="skill-light"><rect x="24" y="139" width="119" height="34" rx="9" fill="#123b48" stroke="#52c5b3"/><text x="36" y="161">RF engineering</text></g><g class="skill-light" style="animation-delay:1.3s"><rect x="373" y="126" width="120" height="34" rx="9" fill="#123b48" stroke="#52c5b3"/><text x="389" y="148">AI tools</text></g><g class="skill-light" style="animation-delay:2.6s"><rect x="371" y="268" width="132" height="34" rx="9" fill="#123b48" stroke="#c58d64"/><text x="382" y="290">Automation</text></g></g><text x="24" y="409" fill="#8dc9bd" font-family="monospace" font-size="12">FIG. 05 / 5G SIGNAL LAB</text></svg>';visual.removeAttribute('aria-hidden');}
})();


;(function(){
  document.querySelectorAll('a').forEach(a=>{if(a.textContent.trim()==='Download résumé ↓'){a.href='Yash_Shah_CV.pdf';a.download='Yash_Shah_CV.pdf';}});
})();
;(function(){
  'use strict';
  const portrait=new Image();portrait.alt='Yash Shah';
  portrait.onload=()=>{
    const mark=document.querySelector('.brand-mark');if(mark){const mini=portrait.cloneNode();mini.alt='';mini.className='brand-photo';mark.replaceChildren(mini);}
    const intro=document.querySelector('.hero-copy h1');if(intro){const img=portrait.cloneNode();img.className='intro-photo';intro.before(img);}
  };
  portrait.src='YS.jpg';
  const award=new Image();award.alt='WoW in the Spotlight individual awards';
  award.onload=()=>{const feature=document.querySelector('.award-feature');if(!feature)return;
    const link=document.createElement('a');link.href='wow.jpg';link.target='_blank';link.rel='noopener';link.textContent='Open award image ↗';
    award.className='award-image';feature.append(award,link);
  };award.src='wow.jpg';
  const css=document.createElement('style');css.textContent='.brand-photo{width:100%;height:100%;object-fit:cover;border-radius:50%}.intro-photo{width:76px;height:76px;object-fit:cover;border-radius:50%;border:2px solid #54d7bd;margin:0 0 14px}.award-image{display:block;width:min(100%,640px);height:auto;border-radius:10px;margin:14px 0}.award-feature a{color:#176b60;font-weight:700}';document.head.append(css);
})();

;(function(){
  'use strict';
  const visual=document.querySelector('.hero-visual');
  const css=document.createElement('style');
  function rules(){/*
    .intro-photo{display:none!important}
    .brand{gap:0!important}.brand-mark{display:grid;place-items:center;overflow:hidden}
    .portrait-trigger{border:0;background:none;padding:0;cursor:zoom-in;display:flex;align-items:center;margin-right:10px;border-radius:50%}
    .portrait-trigger:focus-visible{outline:3px solid #5bd8c3;outline-offset:4px}
    .portrait-dialog{width:min(540px,calc(100% - 30px));max-height:90vh;padding:12px;border:1px solid #426b74;border-radius:20px;background:#0b1726;color:#e9f5f1}
    .portrait-dialog::backdrop{background:#07121cbd}.portrait-dialog img{width:100%;max-height:75vh;object-fit:contain;display:block;border-radius:12px}
    .portrait-dialog button{display:block;margin:10px 0 0 auto;border:1px solid #5bd8c3;border-radius:8px;padding:8px 14px;background:#173b44;color:#e9f5f1;cursor:pointer}
    .signal-display{width:100%;max-width:540px;margin:auto;color:#c5e9df;text-align:center}
    .signal-display svg{width:100%;display:block;overflow:hidden;border-radius:22px}
    .signal-pulse{transform-origin:0 0;animation:send-signal 5s ease-out infinite;fill:none;stroke:#64ddc5;stroke-width:2}
    @keyframes send-signal{0%{transform:scale(.25);opacity:0}12%{opacity:.85}85%{opacity:.2}100%{transform:scale(4.8);opacity:0}}
    .signal-skill{min-height:84px;display:grid;align-content:center;gap:5px;border:1px solid #426b74;border-radius:14px;background:#102b3b;padding:12px;margin-top:10px}
    .signal-skill strong{font-size:clamp(20px,3vw,30px);color:#8ce6d2;animation:skill-enter 5s ease-in-out infinite}
    .signal-skill small{color:#bfd6d9;letter-spacing:.05em}
    @keyframes skill-enter{0%,100%{opacity:.25;transform:translateY(5px)}18%,80%{opacity:1;transform:translateY(0)}}
    .signal-dots{display:flex;justify-content:center;gap:7px;margin-top:10px}.signal-dots i{width:7px;height:7px;border-radius:50%;background:#456775}.signal-dots i.active{background:#6be0c5;box-shadow:0 0 9px #6be0c5}
    @media(prefers-reduced-motion:reduce){.signal-pulse,.signal-skill strong{animation:none!important}}
  */}
  css.textContent=rules.toString().split('/*')[1].split('*/')[0];document.head.append(css);
  const brand=document.querySelector('.brand'), mark=document.querySelector('.brand-mark');
  if(brand&&mark){
    const trigger=document.createElement('button');trigger.type='button';trigger.className='portrait-trigger';trigger.setAttribute('aria-label','View Yash Shah’s profile picture');
    brand.before(trigger);trigger.append(mark);
    const modal=document.createElement('dialog');modal.className='portrait-dialog';modal.setAttribute('aria-label','Yash Shah profile picture');
    const image=document.createElement('img');image.src='YS.jpg';image.alt='Professional portrait of Yash Shah';
    const close=document.createElement('button');close.type='button';close.textContent='Close';close.addEventListener('click',()=>modal.close());
    modal.append(image,close);document.body.append(modal);trigger.addEventListener('click',()=>modal.showModal());
    modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});modal.addEventListener('close',()=>trigger.focus());
  }
  if(!visual)return;
  visual.innerHTML='<div class="signal-display"><svg viewBox="0 0 520 350" role="img" aria-label="A radio tower transmitting a slow signal wave"><defs><pattern id="v6grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#75b7ac" opacity=".18"/></pattern><linearGradient id="v6tower" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#79e3ce"/><stop offset="1" stop-color="#c58d64"/></linearGradient></defs><rect width="520" height="350" rx="22" fill="url(#v6grid)"/><g transform="translate(260 93)"><circle class="signal-pulse" r="55"/></g><g fill="none" stroke="url(#v6tower)" stroke-width="3" stroke-linejoin="round"><path d="M260 93L205 310H315L260 93Z M245 152H275 M234 199H286 M221 251H299 M205 310L299 251 234 199 275 152 260 93 M315 310L221 251 286 199 245 152 M185 311H335 M260 93V73"/></g><circle cx="260" cy="73" r="5" fill="#82e9d2"/><path d="M115 311H405" stroke="#63cbb8" opacity=".5"/></svg><div class="signal-skill"><small>WIRELESS · PRODUCT · TECHNOLOGY</small><strong></strong></div><div class="signal-dots" aria-hidden="true"></div></div>';
  const skills=['5G wireless','RF engineering','AI automation','Product delivery','Platform migration','E911 readiness','Electrical engineering'];
  const label=visual.querySelector('strong'), dots=visual.querySelector('.signal-dots');
  skills.forEach(()=>dots.append(document.createElement('i')));
  let index=0;function show(){label.textContent=skills[index];Array.from(dots.children).forEach((d,i)=>d.classList.toggle('active',i===index));}
  show();const motion=window.matchMedia('(prefers-reduced-motion: reduce)');let timer;
  function sync(){clearInterval(timer);if(motion.matches){label.textContent=skills.join(' · ');}else{show();timer=setInterval(()=>{index=(index+1)%skills.length;show();},5000);}}
  sync();motion.addEventListener('change',sync);
})();

;(function(){
  const display=document.querySelector('.signal-display');if(!display)return;
  const tower=display.querySelector(':scope > svg');if(!tower)return;
  const atlas=document.createElement('div');atlas.className='atlas';
  atlas.innerHTML='<img src="signal-atlas.svg" alt="Wireless systems globe" width="560" height="500"><svg class="pulse-orbit" viewBox="0 0 560 500" fill="none" aria-hidden="true"><ellipse cx="280" cy="248" rx="180" ry="61" transform="rotate(-27 280 248)"/></svg>';
  tower.replaceWith(atlas);
  const wave=document.createElementNS('http://www.w3.org/2000/svg','svg');wave.setAttribute('class','wave');wave.setAttribute('viewBox','0 0 360 30');wave.setAttribute('preserveAspectRatio','none');wave.setAttribute('aria-hidden','true');
  wave.innerHTML='<path d="M0 15H30L37 9L44 22L52 3L61 26L70 11L78 15H125L133 9L140 22L148 3L157 26L166 11L174 15H221L229 9L236 22L244 3L253 26L262 11L270 15H360"/>';
  atlas.after(wave);
  const css=document.createElement('style');css.textContent='.signal-display .atlas .pulse-orbit{position:absolute;inset:0;width:100%;height:100%;overflow:visible;border-radius:0}.signal-display .wave{width:100%;display:block;border-radius:0;overflow:visible}';document.head.append(css);
})();


// Five illustrated disciplines for the hero.
(function () {
  const icons = [
    ['Telecom & Wireless', '<path d="M12 22V9m-5 13 5-13 5 13M8 17h8M5 4a10 10 0 0 0 0 10m14-10a10 10 0 0 1 0 10M8 7a6 6 0 0 0 0 5m8-5a6 6 0 0 1 0 5"/><circle cx="12" cy="7" r="1.5"/>'],
    ['RF Engineering', '<path d="M2 12h3l3-7 4 14 4-14 3 7h3"/><circle cx="12" cy="12" r="10"/>'],
    ['Electrical & Electronics', '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3m-9-7-3 5h4l-1 4 4-6h-4z"/>'],
    ['AI & Automation', '<path d="M7 5l5-3 5 3 4 5-2 7-7 5-7-5-2-7zM7 5l5 7 5-7m-14 5 9 2 9-2m-16 7 7-5 7 5m-7-5v10"/><circle cx="12" cy="12" r="2"/>'],
    ['Product Ownership', '<path d="M3 20h18M5 17v-4m5 4V9m5 8V6m5 11V3M3 10l6-5 5 2 7-5"/>']
  ];
  function mount() {
    const display = document.querySelector('.signal-display');
    const atlas = display && display.querySelector('.atlas');
    if (!atlas || display.querySelector('.discipline-icons')) return;
    const list = document.createElement('ul');
    list.className = 'discipline-icons';
    list.setAttribute('aria-label', 'Engineering and product disciplines');
    icons.forEach(function (item, index) {
      const li = document.createElement('li');
      li.style.setProperty('--i', index);
      const badge = document.createElement('span');
      badge.className = 'discipline-badge';
      badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + item[1] + '</svg>';
      const label = document.createElement('span');
      label.textContent = item[0];
      li.append(badge, label);
      list.append(li);
    });
    atlas.after(list);
  }
  const style = document.createElement('style');
  style.textContent = [
    '.signal-display .atlas{height:clamp(190px,21vw,275px)}',
    '.signal-display .atlas img,.signal-display .atlas .pulse-orbit{width:100%;height:100%;object-fit:contain}',
    '.discipline-icons{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;list-style:none;padding:0;margin:0 0 6px;text-align:center}',
    '.discipline-icons li{display:flex;align-items:center;flex-direction:column;gap:7px;color:#b9d9df;font-size:11px;line-height:1.25;font-weight:600;padding:7px 2px;border-radius:12px;transition:background .25s,color .25s}',
    '.discipline-icons li:hover{background:#3eb6b51c;color:#fff}',
    '.discipline-badge{display:grid;place-items:center;width:44px;height:44px;border:1px solid #47929b;border-radius:14px;color:#72e1dc;background:#113344;animation:discipline-glow 12s ease-in-out infinite;animation-delay:calc(var(--i)*2.4s)}',
    '.discipline-badge svg{width:24px;height:24px}',
    '@keyframes discipline-glow{0%,18%,100%{box-shadow:0 0 0 transparent;border-color:#47929b}7%{box-shadow:0 0 18px #54d3cc66;border-color:#83f1e7}}',
    '.signal-display .wave{height:20px}',
    '@media(max-width:600px){.discipline-icons li{font-size:10px;gap:5px}.discipline-badge{width:36px;height:36px;border-radius:10px}.discipline-badge svg{width:21px;height:21px}}',
    '@media(prefers-reduced-motion:reduce){.discipline-badge{animation:none}.discipline-icons li{transition:none}}'
  ].join('');
  document.head.append(style);
  function start() {
    if (document.querySelector('.signal-display .atlas')) { mount(); return; }
    const observer = new MutationObserver(function () {
      if (document.querySelector('.signal-display .atlas')) { observer.disconnect(); mount(); }
    });
    observer.observe(document.documentElement, {childList:true, subtree:true});
  }
  start();
})();


// v11: a larger, two-row discipline display.
(function () {
  function mountCards() {
    const list = document.querySelector('.discipline-icons');
    if (!list || list.children.length !== 5) return;
    const card = document.createElement('li');
    card.style.setProperty('--i', 5);
    const badge = document.createElement('span');
    badge.className = 'discipline-badge';
    badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-6"/></svg>';
    const label = document.createElement('span');
    label.textContent = 'Delivery & Planning';
    card.append(badge, label);
    list.append(card);
  }
  const style = document.createElement('style');
  style.textContent = [
    '.signal-display .atlas{width:180px;height:135px;margin:0 auto 8px}',
    '.signal-display .atlas img,.signal-display .atlas .pulse-orbit{width:100%;height:100%;object-fit:contain}',
    '.discipline-icons{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 8px}',
    '.discipline-icons li{position:relative;overflow:hidden;justify-content:center;gap:9px;min-height:104px;padding:12px 6px;font-size:13px;line-height:1.25;color:#d4e9eb;background:linear-gradient(145deg,#15384a,#102938);border:1px solid #315766;border-radius:16px;transition:transform .25s,border-color .25s,box-shadow .25s}',
    '.discipline-icons li:hover{transform:translateY(-3px);border-color:#71ddd4;box-shadow:0 8px 22px #061b2b66}',
    '.discipline-badge{position:relative;width:48px;height:48px;border-radius:15px;animation:card-signal 18s ease-in-out infinite;animation-delay:calc(var(--i)*3s)}',
    '.discipline-badge svg{width:27px;height:27px}',
    '.discipline-badge::after{content:"";position:absolute;inset:-4px;border:1px solid #72e1dc;border-radius:18px;opacity:0;animation:card-ring 18s ease-out infinite;animation-delay:calc(var(--i)*3s);pointer-events:none}',
    '@keyframes card-signal{0%,13%,100%{box-shadow:0 0 0 transparent;border-color:#47929b;color:#72e1dc}5%{box-shadow:0 0 22px #54d3cc77;border-color:#9af4e7;color:#c1fff4}}',
    '@keyframes card-ring{0%,13%,100%{opacity:0;transform:scale(.95)}4%{opacity:.7;transform:scale(1)}9%{opacity:0;transform:scale(1.2)}}',
    '@media(max-width:600px){.signal-display .atlas{width:140px;height:105px}.discipline-icons{gap:7px}.discipline-icons li{min-height:88px;font-size:11px;gap:6px;padding:8px 3px}.discipline-badge{width:38px;height:38px;border-radius:11px}.discipline-badge svg{width:23px;height:23px}}',
    '@media(prefers-reduced-motion:reduce){.discipline-badge,.discipline-badge::after{animation:none}.discipline-icons li{transition:none}.discipline-icons li:hover{transform:none}}'
  ].join('');
  document.head.append(style);
  if (document.querySelector('.discipline-icons')) mountCards();
  else {
    const observer = new MutationObserver(function () {
      if (document.querySelector('.discipline-icons')) { observer.disconnect(); mountCards(); }
    });
    observer.observe(document.documentElement, {childList:true, subtree:true});
  }
})();


// Header contact shortcuts and focused hero actions.
(function () {
  function updateActions() {
    const resume = document.querySelector('.header-resume');
    if (resume && !document.querySelector('.header-contact-links')) {
      const links = document.createElement('div');
      links.className = 'header-contact-links';
      const entries = [
        ['Email me', 'mailto:yashshah702@yahoo.in', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>'],
        ['LinkedIn', 'https://www.linkedin.com/in/yshah1/', '<span class="linkedin-mark" aria-hidden="true">in</span>']
      ];
      entries.forEach(function (entry) {
        const link = document.createElement('a');
        link.href = entry[1];
        link.setAttribute('aria-label', entry[0]);
        link.title = entry[0];
        link.innerHTML = entry[2] + '<span class="header-link-label">' + entry[0] + '</span>';
        links.append(link);
      });
      resume.before(links);
    }
    const actions = document.querySelector('.hero-actions');
    if (actions) {
      const primary = actions.querySelector('a[href="#work"]');
      if (primary) {
        const experience = document.createElement('a');
        experience.className = 'button button-outline';
        experience.href = '#experience';
        experience.textContent = 'View experience';
        actions.replaceChildren(primary, experience);
      }
    }
  }
  const style = document.createElement('style');
  style.textContent = [
    '.header-contact-links{display:flex;align-items:center;gap:6px;flex-shrink:0}',
    '.header-contact-links a{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:34px;padding:5px 8px;border:1px solid #385566;border-radius:9px;color:#a9e8e3;text-decoration:none;font-size:12px;font-weight:650;white-space:nowrap}',
    '.header-contact-links a:hover,.header-contact-links a:focus-visible{color:#fff;border-color:#74ded4;background:#1c4351}',
    '.header-contact-links svg{width:16px;height:16px}.linkedin-mark{font-size:15px;font-weight:800;line-height:1}',
    '@media(max-width:1250px){.header-link-label{display:none}.header-contact-links a{width:32px;padding:4px}.header-contact-links{gap:4px}}',
    '@media(max-width:600px){.header-contact-links a{width:29px;min-height:30px}.header-contact-links{gap:3px}}'
  ].join('');
  document.head.append(style);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateActions, {once:true});
  else updateActions();
})();
