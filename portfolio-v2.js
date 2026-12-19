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
  const studio=make('div','photo-studio'); const preview=make('div','photo-placeholder','YS'); const info=make('div'); info.append(make('h3','','Profile photo preview'),make('p','','Choose a photo to preview it on this device. Publishing it for visitors requires adding the image to the site repository.'));
  const input=make('input'); input.type='file'; input.accept='image/*'; input.id='profile-preview'; const label=make('label','photo-action','Choose photo'); label.htmlFor=input.id; info.append(input,label); studio.append(preview,info); $('#personal .container').append(studio);
  let objectUrl; input.addEventListener('change',()=>{const f=input.files[0]; if(!f || !f.type.startsWith('image/')) return; if(objectUrl) URL.revokeObjectURL(objectUrl); objectUrl=URL.createObjectURL(f); const img=make('img'); img.src=objectUrl; img.alt='Your photo preview'; preview.replaceChildren(img);});
  const sections=all('main section[id]'); let queued=false;
  function mark() { let current=sections[0]; const top=$('.site-header').offsetHeight+65; sections.forEach(s=>{if(s.getBoundingClientRect().top<=top) current=s;}); sections.forEach(s=>s.classList.toggle('is-current',s===current)); queued=false; }
  window.addEventListener('scroll',()=>{if(!queued){queued=true; requestAnimationFrame(mark);}}, {passive:true}); window.addEventListener('resize',mark); mark();
  all('a[download][href$="Yash_Shah_Public_Resume.pdf"]').forEach(a=>{a.removeAttribute('download'); a.href='#experience'; a.textContent='View experience ↗';});
})();
