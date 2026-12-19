import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { apps, statuses, checked } from "./apps.mjs";
import { debuts, retired } from "./mentions.mjs";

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

function byline(app) {
  return app.company ? ` <small>${escape(app.company)}</small>` : "";
}

function row(app) {
  const {id, name, platforms, stack, note, history} = app;
  const group = category(app);
  const label = group === "left" ? ({webview: "Webview", "native webview": "Mixed", other: "Other exit"}[app.replacement] ?? "Other exit") : statuses[group];
  const search = [name, app.company, platforms, stack, note, label, ...(app.aliases ?? [])].join(" ");
  return `<details class="app" id="${id}" data-status="${group}" data-replacement="${app.replacement ?? ""}" data-name="${escape(name)}" data-search="${escape(search)}">
    <summary class="grid">
      <span class="name">${escape(name)}${byline(app)}</span>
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
    <div class="related" hidden>
      <a href="mentions.html#started" id="started-link">Native from day one ↗</a>
      <span id="also">In mentions</span>
      ${[...debuts, ...retired].map(a => `<a hidden data-match="${escape([a.name, a.company, a.platforms, a.stack].join(" "))}" href="mentions.html#${a.id}">${escape(a.name)} ↗</a>`).join("\n      ")}
    </div>
    <div role="status" class="sr-only" id="result"></div>
    <div class="head grid">
      <span>App
        <select hidden aria-label="Sort apps by" id="sort">
          <option value="popular">Popularity</option>
          <option value="az">A to Z</option>
          <option value="za">Z to A</option>
        </select>
      </span>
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

function mentions() {
  function entry(app) {
    return `<article id="${app.id}">
      <div>
        <h3 class="name">${escape(app.name)}${byline(app)}</h3>
        <div class="spec"><span>${escape(app.platforms)}</span> <span>${escape(app.stack)}</span></div>
      </div>
      <div><p>${escape(app.text)}</p>${sources(app.links)}</div>
    </article>`;
  }
  return `<div class="mentions">
    <section id="started">
      <h2>Native from day one</h2>
      <p>These apps shipped a native interface in their first public release. They sit outside the progress bar.</p>
      ${debuts.map(entry).join("\n")}
    </section>
    <section id="retired">
      <h2>Retired apps</h2>
      <p>These desktop apps are gone. We’ve kept their history here.</p>
      ${retired.map(entry).join("\n")}
    </section>
  </div>`;
}

function page(view) {
  const heading = {apps: "Are we over Electron <i>yet?</i>", timeline: "Timeline", mentions: "Honorable mentions"}[view];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${view === "apps" ? "" : heading + " | "}${title}</title>
  <meta name="description" content="A running list of desktop apps that use Electron, and what replaced it in the ones that left.">
  <link rel="icon" href="mark.svg">
  <link rel="stylesheet" href="style.css">
  <script src="main.js" defer></script>
</head>
<body>
  <a class="sr-only skip" href="#main">Skip to content</a>
  <header>
    <h1>${heading}</h1>
    <nav aria-label="Main">
      ${view === "apps" ? '<a href="timeline.html">Timeline</a>' : '<a href="index.html">← Apps</a>'}
      ${view === "mentions" ? '<a href="timeline.html">Timeline</a>' : '<a href="mentions.html">Mentions</a>'}
      <button class="about" type="button" popovertarget="about">About</button>
      <a href="${repo}">GitHub ↗</a>
    </nav>
  </header>
  <main id="main">${({ apps: tracker, timeline, mentions })[view]()}</main>
  <footer><a href="#">Back to top ↑</a><span>Checked ${time(checked)}</span><a href="${repo}/issues/new">Suggest a correction ↗</a></footer>
  <aside id="about" aria-labelledby="about-title" popover>
    <button type="button" popovertarget="about" popovertargetaction="hide" aria-label="Close">×</button>
    <h2 id="about-title">How it’s counted</h2>
    <p>One block per app. A replacement counts once it becomes the default download. An optional preview doesn’t count.</p>
    <dl>
      <dt class="key native">Went native</dt><dd>The desktop interface now uses platform controls or a custom renderer like GPUI. If a team dropped a platform, the entry says so.</dd>
      <dt class="key left">Other exits</dt><dd>The app left Electron for a webview or another engine. Mixed means some screens or platforms still use a webview.</dd>
      <dt class="key moving">Migrating</dt><dd>The replacement is in testing or covers only some screens or platforms.</dd>
      <dt class="key still">Still Electron</dt><dd>The desktop app uses Electron, even if parts of it run native code.</dd>
    </dl>
    <p>The percentage covers both kinds of exits among the apps listed here. Honorable mentions stay out of the count.</p>
    <p>Popularity is an estimate. We rank familiar products by name recognition. For smaller projects we use GitHub stars, then downloads of the latest release to break ties. We place apps without public repositories alongside similar products.</p>
    <p>Dates refer to releases or reports. Download sizes use decimal MB. Performance figures come from the developers. Versions in build files can differ from installed versions.</p>
  </aside>
</body>
</html>`;
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", page("apps"));
writeFileSync("dist/timeline.html", page("timeline"));
writeFileSync("dist/mentions.html", page("mentions"));
