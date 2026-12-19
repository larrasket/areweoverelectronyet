import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { apps, statuses, checked } from "./apps.mjs";

const repo = "https://github.com/larrasket/areweoverelectronyet";
const title = "Are we over Electron yet?";
const counts = Object.fromEntries(Object.keys(statuses).map(key =>
  [key, apps.filter(app => app.status === key).length]));
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const svg = (path, size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const arrow = svg("M5 19 19 5M6 5h13v13", 14);
const chevron = svg("m6 9 6 6 6-6");
const linkIcon = svg("M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19", 15);
const book = svg("M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3zM12 7v14", 16);
const time = value => {
  if (!value) return '<span class="current">Current build</span>';
  const opts = { timeZone: "UTC", year: "numeric", month: "short" };
  if (value.length === 10) opts.day = "numeric";
  return `<time datetime="${value}">${new Date(value).toLocaleDateString("en-US", opts)}</time>`;
};
function logo(app) {
  const ext = ["svg","webp"].find(ext => existsSync(`public/icons/${app.id}.${ext}`));
  return ext
    ? `<img class="icon" src="icons/${app.id}.${ext}" alt="" width="28" height="28">`
    : `<span aria-hidden="true" class="icon letter ${app.id}">${app.name[0]}</span>`;
}
function sources(links) {
  return `<div class="sources">${links.map(([text, url]) =>
    `<a href="${escape(url)}">${escape(text)} ${arrow}</a>`).join("")}</div>`;
}
function row(app) {
  const {id,name,status,platforms,stack,note,history} = app;
  const search = [name, platforms, stack, note, ...(app.aliases ?? [])].join(" ");
  return `<details class="app" id="${id}" data-status="${status}" data-replacement="${app.replacement ?? ""}" data-name="${escape(name)}" data-search="${escape(search)}">
    <summary class="grid">
      <span class="name">${logo(app)}${escape(name)}</span>
      <span class="badge ${status}">${statuses[status]}</span>
      <span class="stack">${escape(stack)}</span>
      <span class="note">${escape(note)}</span>
      ${chevron}
    </summary>
    <div class="body">
      <div class="meta"><strong>${escape(platforms)}</strong>
        <span class="mobile-stack">${escape(stack)}</span>
        <a href="#${id}" class="permalink">${linkIcon} Permalink</a>
      </div>
      <ol>${history.map(([date, text, ...links]) =>
        `<li>${time(date)}<div><p>${escape(text)}</p>${sources(links)}</div></li>`).join("")}</ol>
    </div>
  </details>`;
}
function tracker() {
  return `<div class="hero">
    <div>
      <h1>Are we over<br><span>Electron<svg viewBox="0 0 370 20" aria-hidden="true" preserveAspectRatio="none"><path d="M4 12Q145 -3 361 10Q372 11 360 14Q158 9 13 19Z" fill="#b396ff"/><path d="M8 12Q127 -1 332 8" stroke="#b396ff" stroke-width="4" fill="none" stroke-linecap="round"/></svg></span> yet?</h1>
      <p><strong>${counts.left} of ${apps.length}</strong> desktop apps here have ditched Electron.</p>
    </div>
    <img class="hero-art" fetchpriority="high" src="no.webp" width="900" height="600" alt="A sweating computer says “No.”">
  </div>
  <section aria-label="Desktop apps" id="apps">
    <div class="tools" hidden>
      <div class="filters" role="group" aria-label="Filter apps by status">
        ${Object.entries({all:"All apps", ...statuses}).map(([key,label]) =>
          `<button type="button" data-filter="${key}" aria-pressed="${key === "all"}">${label} <span>${counts[key] ?? apps.length}</span></button>`).join("")}
      </div>
      <label class="search">
        ${svg("M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0")}
        <input type="search" id="query" aria-label="Search apps" placeholder="Search apps..." autocomplete="off" spellcheck="false">
        <kbd>/</kbd>
      </label>
    </div>
    <div class="exits" role="group" aria-label="Filter by replacement" hidden>
      <span>Replacement</span>
      <button data-kind="all" aria-pressed="true">All</button>
      <button data-kind="native" aria-pressed="false">Native UI</button>
      <button data-kind="webview" aria-pressed="false">Webview</button>
      <button data-kind="other" aria-pressed="false">Other</button>
    </div>
    <div role="status" class="sr-only" id="result"></div>
    <div class="directory">
      <div class="head grid">
        <span>App <button hidden aria-label="Sort by app name" id="sort">${svg("M8 20V4M4 8l4-4 4 4m4-4v16m-4-4 4 4 4-4",15)}</button></span>
        <span>Status</span><span class="stack">Desktop stack</span><span class="note">Notes</span>
      </div>
      <div id="rows">${apps.map(row).join("\n")}</div>
      <div class="empty" hidden>No matching apps. <button id="reset">Clear filters</button></div>
    </div>
  </section>`;
}
function timeline() {
  const events = apps.flatMap(app => app.history.filter(([date]) => date)
    .map(([date, text, ...links]) => ({ app, date, text, links })))
    .sort((a,b) => b.date.localeCompare(a.date));
  return `<div class="intro"><h1>Timeline</h1>
    <p>Rewrites, rollbacks and the occasional faster launch.</p></div>
    <ol class="events">${events.map(({app, date, text, links}) =>
      `<li>${time(date)}<div>
        <a class="name" href="index.html#${app.id}">${logo(app)}${escape(app.name)} ${arrow}</a>
        <p>${escape(text)}</p>${sources(links)}
      </div></li>`).join("")}</ol>`;
}
function page(isTimeline) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${isTimeline ? "Timeline | " : ""}${title}</title>
  <meta name="description" content="Which desktop apps still ship Electron? Follow the rewrites, see what replaced it and check the sources.">
  <link rel="icon" href="mark.svg">
  <link rel="stylesheet" href="style.css">
  <script src="main.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header><nav aria-label="Main">
    <a class="brand" href="index.html" aria-label="Are we over Electron yet? Home"><img src="mark.svg" width="43" height="43" alt=""></a>
    <a href="index.html" ${isTimeline ? "" : 'aria-current="page"'}>App tracker</a>
    <a href="timeline.html" ${isTimeline ? 'aria-current="page"' : ""}>Timeline</a>
    <button class="about" type="button" popovertarget="about">${book} About</button>
    <a class="github" aria-label="GitHub" href="${repo}"><img src="icons/github.svg" width="18" height="18" alt=""><span>GitHub</span>${arrow}</a>
  </nav></header>
  <main id="main">${isTimeline ? timeline() : tracker()}</main>
  <footer><span>Checked ${time(checked)}</span><a href="${repo}/issues/new">Suggest an app or correction ${arrow}</a></footer>
  <aside id="about" aria-labelledby="about-title" popover>
    <button type="button" popovertarget="about" popovertargetaction="hide" aria-label="Close">${svg("M5 5l14 14M19 5 5 19",22)}</button>
    <h2 id="about-title">What counts?</h2>
    <p>I’d like to open a notes app without starting another copy of Chromium. So I started keeping score.</p>
    <p>This is a handpicked list. Each app counts once. Open a row for platforms, dates and sources.</p>
    <dl>
      <dt class="badge still">Still Electron</dt><dd>The regular desktop build ships Electron. A native helper or a faster mobile app doesn’t change that.</dd>
      <dt class="badge moving">Migrating</dt><dd>There’s a replacement you can try or build. The default still ships Electron.</dd>
      <dt class="badge left">Left Electron</dt><dd>A released version dropped Electron or a fork of it, like Brave’s Muon. You can filter these apps by what replaced it.</dd>
    </dl>
    <p>Native UI includes platform controls and custom renderers like GPUI. Tauri and WebView2 go under Webview. WhatsApp appears in both because the Mac and Windows apps took different paths.</p>
    <p>Dates mark releases or reports. Download sizes use decimal MB. Performance figures come from the developers. A rewrite usually changes more than the framework.</p>
    <a href="${repo}/issues/new">Send a correction ${arrow}</a>
  </aside>
</body>
</html>`;
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", page(false));
writeFileSync("dist/timeline.html", page(true));
