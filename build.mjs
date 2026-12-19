import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { apps, statuses, checked } from "./apps.mjs";

const repo = "https://github.com/larrasket/areweoverelectronyet";
const title = "Are we over Electron yet?";
// Mixed apps count once in other exits.
function category(app) {
  return app.status === "left" && app.replacement === "native" ? "native" : app.status;
}
const groups = ["native", "left", "moving", "still"].map(status => ({
  status, entries: apps.filter(app => category(app) === status)
}));
const native = groups[0].entries.length;
const completed = native + groups[1].entries.length;
const percentage = (100 * completed / apps.length).toFixed(1);

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
function time(value) {
  if (!value) return "<span>Current build</span>";
  const opts = { timeZone: "UTC", year: "numeric", month: "short" };
  if (value.length === 10) opts.day = "numeric";
  return `<time datetime="${value}">${new Date(value).toLocaleDateString("en-US", opts)}</time>`;
}
function sources(links) {
  return `<div class="sources">${links.map(([text, url]) =>
    `<a href="${escape(url)}">${escape(text)} ↗</a>`).join("")}</div>`;
}

function progress() {
  const ordered = groups.flatMap(group => group.entries);
  return `<section class="progress" aria-label="Migration progress">
    <div class="reading">
      <div id="caption"><strong>${completed} of ${apps.length}</strong> apps left Electron. <strong class="green">${native} went native.</strong></div>
      <span id="inspection" hidden></span>
      <span class="percentage">${percentage}%</span>
    </div>
    <progress class="sr-only" aria-label="Apps that left Electron" value="${completed}" max="${apps.length}">${percentage}%</progress>
    <div class="bar" role="group" aria-label="App histories. Use the arrow keys to explore.">
      ${ordered.map((app, i) => `<a class="block ${category(app)}" href="#${app.id}" tabindex="${i === 0 ? 0 : -1}"
        aria-label="${escape(app.name)}, ${statuses[category(app)]}" data-caption="${escape(app.name)} · ${escape(app.stack)}"></a>`).join("\n")}
    </div>
  </section>`;
}

function row(app) {
  const {id, name, platforms, stack, note, history} = app;
  const group = category(app);
  const label = group === "left" ? ({webview: "Webview", "native webview": "Mixed", other: "Other exit"}[app.replacement] ?? "Other exit") : statuses[group];
  const search = [name, platforms, stack, note, label, ...(app.aliases ?? [])].join(" ");
  return `<details class="app" id="${id}" data-status="${group}" data-replacement="${app.replacement ?? ""}" data-name="${escape(name)}" data-search="${escape(search)}">
    <summary class="grid">
      <span class="name">${escape(name)}</span>
      <span class="stack">${escape(stack)}</span>
      <span class="key ${group}">${label}</span>
      <span class="toggle" aria-hidden="true"></span>
    </summary>
    <div class="body">
      <div class="meta"><span>${escape(platforms)}</span> <a href="#${id}">Permalink</a></div>
      ${app.caveat ? `<p class="caveat">${escape(app.caveat)}</p>` : ""}
      <ol>${history.map(([date, text, ...links]) =>
        `<li>${time(date)}<div><p>${escape(text)}</p>${sources(links)}</div></li>`).join("")}</ol>
    </div>
  </details>`;
}

function tracker() {
  return `${progress()}
  <section aria-label="Desktop apps" id="apps">
    <div class="tools" hidden>
      <div class="filters" role="group" aria-label="Filter by status">
        <button data-filter="all" aria-pressed="true">All <span>${apps.length}</span></button>
        ${groups.map(({status, entries}) =>
          `<button class="key ${status}" data-filter="${status}" aria-pressed="false">${statuses[status]} <span>${entries.length}</span></button>`).join("")}
      </div>
      <label class="search">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" id="query" aria-label="Search apps" placeholder="Search" autocomplete="off" spellcheck="false">
        <kbd>/</kbd>
      </label>
    </div>
    <div class="exits" role="group" aria-label="Filter by replacement" hidden>
      <button data-kind="all" aria-pressed="true">All other exits</button>
      <button data-kind="native webview" aria-pressed="false">Mixed</button>
      <button data-kind="webview" aria-pressed="false">Webview</button>
      <button data-kind="other" aria-pressed="false">Other</button>
    </div>
    <div role="status" class="sr-only" id="result"></div>
    <div class="head grid">
      <span>App<button hidden aria-label="Sort by app name" id="sort">↕</button></span>
      <span class="stack">Desktop UI</span><span>Status</span>
    </div>
    <div id="rows">${apps.map(row).join("\n")}</div>
    <div class="empty" hidden>No matching apps. <button id="reset">Clear filters</button></div>
  </section>`;
}

function timeline() {
  const events = apps.flatMap(app => app.history.filter(([date]) => date)
    .map(([date, text, ...links]) => ({ app, date, text, links })))
    .sort((a,b) => b.date.localeCompare(a.date));
  return `<ol class="events">${events.map(({app, date, text, links}) =>
      `<li>${time(date)}<div>
        <a class="name" href="index.html#${app.id}">${escape(app.name)}</a>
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
  <meta name="description" content="A running list of desktop apps that use Electron, and what replaced it in the ones that left.">
  <link rel="icon" href="mark.svg">
  <link rel="stylesheet" href="style.css">
  <script src="main.js" defer></script>
</head>
<body>
  <a class="sr-only skip" href="#main">Skip to content</a>
  <header>
    <h1>${isTimeline ? "Timeline" : "Are we over Electron <i>yet?</i>"}</h1>
    <nav aria-label="Main">
      ${isTimeline ? '<a href="index.html">← Apps</a>' : '<a href="timeline.html">Timeline</a>'}
      <button class="about" type="button" popovertarget="about">About</button>
      <a href="${repo}">GitHub ↗</a>
    </nav>
  </header>
  <main id="main">${isTimeline ? timeline() : tracker()}</main>
  <footer><a href="#">Back to top ↑</a><span>Checked ${time(checked)}</span><a href="${repo}/issues/new">Suggest a correction ↗</a></footer>
  <aside id="about" aria-labelledby="about-title" popover>
    <button type="button" popovertarget="about" popovertargetaction="hide" aria-label="Close">×</button>
    <h2 id="about-title">How it’s counted</h2>
    <p>One block per app. A replacement counts once it becomes the default download. An optional preview doesn’t count.</p>
    <dl>
      <dt class="key native">Went native</dt><dd>The desktop interface now uses platform controls or a custom renderer like GPUI. If a team dropped a platform, the entry says so.</dd>
      <dt class="key left">Other exits</dt><dd>The app left Electron for a webview or another engine. Mixed means some screens or platforms still use a webview.</dd>
      <dt class="key moving">Migrating</dt><dd>The replacement is in testing or only some platforms have switched.</dd>
      <dt class="key still">Still Electron</dt><dd>The desktop app uses Electron, even if parts of it run native code.</dd>
    </dl>
    <p>The percentage includes both kinds of exits. It only describes the apps listed here. A version range comes from the project’s build file and can differ from the installed version.</p>
    <p>Dates refer to releases or reports. Download sizes use decimal MB. Performance figures come from the developers.</p>
  </aside>
</body>
</html>`;
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", page(false));
writeFileSync("dist/timeline.html", page(true));
