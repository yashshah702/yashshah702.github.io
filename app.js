(function () {
  "use strict";
  var data = globalThis.PORTFOLIO;
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function byId(id) { return document.getElementById(id); }
  function chips(items) {
    var list = el("div", "chips");
    items.forEach(function (item) { list.append(el("span", "", item)); });
    return list;
  }
  var icons = {
    gaming: '<path d="M8 12h16c3 0 5 3 6 8l1 5c0 3-3 5-6 3l-5-4h-8l-5 4c-3 2-6 0-6-3l1-5c1-5 3-8 6-8Z"/><path d="M10 16v7m-3-3h6"/><circle cx="23" cy="17" r="1.5"/><circle cx="27" cy="21" r="1.5"/>',
    sports: '<path d="M7 28 22 13m-4-4 5-6 6 6-6 5-5-5Z"/><circle cx="9" cy="10" r="4"/><path d="m7 6 4 8"/>',
    tabletop: '<rect x="4" y="7" width="17" height="22" rx="3"/><path d="m19 5 9 3 3 16-8 2"/><circle cx="10" cy="14" r="1"/><circle cx="15" cy="22" r="1"/>',
    music: '<path d="M13 24V8l15-3v16M13 12l15-3"/><ellipse cx="9" cy="25" rx="4" ry="3"/><ellipse cx="24" cy="22" rx="4" ry="3"/>',
    tech: '<rect x="4" y="6" width="24" height="17" rx="2"/><path d="M10 28h12m-6-5v5m-7-12 4-4 4 5 5-7"/>',
    automation: '<rect x="4" y="6" width="10" height="20" rx="2"/><rect x="21" y="6" width="8" height="20" rx="2"/><path d="M7 11h4m-4 4h4m4 3h5m-2-2 2 2-2 2m5-9h3m-3 4h3"/>',
    migration: '<ellipse cx="8" cy="8" rx="5" ry="2"/><path d="M3 8v15c0 3 10 3 10 0V8m-10 8c0 3 10 3 10 0m3 0h10m-4-4 4 4-4 4"/><path d="M29 8v16"/>',
    readiness: '<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="7"/><path d="m16 16 10-10m-10 6v8m-4-4h8"/>',
    delivery: '<path d="M4 25h24M8 24V13l8-7 8 7v11m-13-6h10m-5-8v14"/>',
    portfolio: '<rect x="3" y="6" width="26" height="21" rx="3"/><path d="M3 12h26m-22-3h2m4 0h2m-7 9h10m-10 4h15"/>'
  };
  function icon(key) {
    var holder = el("div", "icon");
    holder.setAttribute("aria-hidden", "true");
    holder.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (icons[key] || "") + '</svg>';
    return holder;
  }
  byId("hero-role").textContent = data.title;
  byId("hero-intro").textContent = data.introduction;
  byId("location").textContent = data.location;
  byId("email-link").href = "mailto:" + data.email;
  byId("linkedin-link").href = data.linkedin;
  byId("year").textContent = new Date().getFullYear();
  data.highlights.forEach(function (item, index) {
    var card = el("article", "highlight-card");
    card.append(el("span", "index-number", "0" + (index + 1)), el("h3", "", item.label), el("p", "", item.text));
    byId("highlights").append(card);
  });
  var dialog = byId("case-dialog");
  var trigger;
  function openCase(project, button) {
    trigger = button;
    byId("case-category").textContent = project.category;
    byId("case-title").textContent = project.title;
    var body = byId("case-content");
    body.replaceChildren();
    [["Context", project.context], ["Contribution", project.contribution], ["Outcome", project.outcome]].forEach(function (part) {
      body.append(el("h3", "", part[0]), el("p", "", part[1]));
    });
    body.append(chips(project.tags));
    dialog.showModal();
  }
  data.projects.forEach(function (project) {
    var card = el("article", "project-card");
    var top = el("div", "project-art");
    top.append(icon(project.id), el("span", "", project.category));
    var copy = el("div", "project-copy");
    var button = el("button", "case-button", "Read case study ↗");
    button.type = "button";
    button.setAttribute("aria-label", "Read case study: " + project.title);
    button.addEventListener("click", function () { openCase(project, button); });
    copy.append(el("h3", "", project.title), el("p", "", project.summary), button);
    card.append(top, copy);
    byId("projects").append(card);
  });
  document.querySelector(".close-dialog").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (trigger) trigger.focus(); });
  data.roles.forEach(function (role) {
    var row = el("article", "role");
    var meta = el("div", "role-meta");
    meta.append(el("span", "", role.dates), el("span", "", role.company));
    var body = el("div", "role-body");
    var details = el("details");
    details.append(el("summary", "", "Responsibilities"));
    var list = el("ul");
    role.details.forEach(function (item) { list.append(el("li", "", item)); });
    details.append(list);
    body.append(el("h3", "", role.title), el("p", "", role.summary), details);
    row.append(meta, body);
    byId("roles").append(row);
  });
  data.skills.forEach(function (group) {
    var card = el("article", "panel");
    card.append(el("h3", "", group.title), chips(group.items));
    byId("skills-grid").append(card);
  });
  data.education.forEach(function (item) {
    var card = el("article", "panel");
    card.append(el("p", "small-label", item.dates), el("h3", "", item.degree), el("p", "", item.school));
    byId("education").append(card);
  });
  data.academics.forEach(function (item) {
    var card = el("article", "panel");
    card.append(el("p", "small-label", item.date), el("h3", "", item.title), el("p", "", item.text));
    byId("academics").append(card);
  });
  data.credentials.forEach(function (item) {
    var row = el("article", "credential");
    row.append(el("h4", "", item.name), el("p", "", item.issuer + " · " + item.date));
    if (item.expired) row.append(el("span", "expired", "Expired " + item.expired));
    byId("certificates").append(row);
  });
  byId("award").append(el("h3", "", "Recognition"), el("p", "", data.award.title), el("p", "small-label", data.award.date));
  data.languages.forEach(function (language) { byId("languages").append(el("li", "", language)); });
  data.recommendations.forEach(function (item) {
    var card = el("figure", "quote-card");
    card.append(el("blockquote", "", "“" + item.quote + "”"));
    var caption = el("figcaption");
    caption.append(el("strong", "", item.name), el("span", "", item.role));
    card.append(caption);
    byId("recommendation-grid").append(card);
  });
  document.querySelector(".linkedin-link").href = data.linkedin;
  data.interests.forEach(function (item) {
    var card = el("article", "interest-card");
    card.append(icon(item.icon), el("h3", "", item.title), el("p", "", item.text));
    byId("interests").append(card);
  });
  var nav = byId("site-nav");
  ;(function(){var s=document.createElement('script');s.src='portfolio-v2.js?v=9';document.head.append(s);})();
  var links = Array.from(nav.querySelectorAll("a"));
  var sections = links.map(function (link) { return document.querySelector(link.getAttribute("href")); });
  function closeMenu() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (event) { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 1000) closeMenu(); });
  var pending = false;
  function updateActive() {
    var current = 0;
    var offset = document.querySelector(".site-header").offsetHeight + 35;
    sections.forEach(function (section, index) { if (section.getBoundingClientRect().top <= offset) current = index; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
    links.forEach(function (link, index) {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    pending = false;
  }
  window.addEventListener("scroll", function () {
    if (!pending) { pending = true; window.requestAnimationFrame(updateActive); }
  }, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();
})();

// Load the versioned portfolio experience after the base page renders.
;(function(){var s=document.createElement('script');s.src='portfolio-v2.js?v=7';document.head.append(s);})();
