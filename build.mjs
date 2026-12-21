import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { apps, statuses, checked } from "./apps.mjs";
import { debuts, retired, prelaunch } from "./mentions.mjs";

const repo = "https://github.com/larrasket/areweoverelectronyet";
const essay = "https://lr0.org/blog/p/electron/";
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
// Sum integer tenths so the displayed totals never pick up rounding noise.
const points = entries => entries.reduce((sum, app) => sum + Math.round(app.weight * 10), 0) / 10;
const totalPoints = points(apps);
const nativePoints = points(groups[0].entries);
const exitPoints = points(apps.filter(app => app.status === "left"));
const share = value => (100 * value / totalPoints).toFixed(1) + "%";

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

export function topAppsSummary(ranked) {
  const top = ranked.slice(0, 25);
  const names = top.filter(app => category(app) === "native").map(app => app.name);
  if (!names.length) return `None of our top ${top.length} apps went native.`;
  if (names.length > 3) return `${names.length} of our top ${top.length} apps went native.`;
  return `Of our top ${top.length} apps, only ${new Intl.ListFormat("en").format(names)} went native.`;
}

function progress() {
  const ordered = groups.flatMap(group => group.entries);
  return `<section class="progress" aria-label="Migration progress">
    <div class="reading">
      <div id="caption"><strong>${completed} of ${apps.length}</strong> apps left Electron. <button class="green" type="button" title="What counts as native?" popovertarget="about">${native} went native.</button></div>
      <span id="inspection" hidden></span>
      <button type="button" id="weight" aria-pressed="false" hidden>Weight by popularity</button>
      <span class="percentage" aria-live="polite" aria-atomic="true">${percentage}%</span>
    </div>
    <progress class="sr-only" aria-label="Apps that left Electron" value="${completed}" max="${apps.length}">${percentage}%</progress>
    <progress class="sr-only" aria-label="Share that left Electron, weighted by popularity" value="${exitPoints}" max="${totalPoints}" hidden>${share(exitPoints)}</progress>
    <div class="bar" role="group" aria-label="App histories. Use the arrow keys to explore.">
      ${ordered.map((app, i) => `<a class="block ${category(app)}" href="#${app.id}" tabindex="${i === 0 ? 0 : -1}"
        data-weight="${app.weight}" aria-label="${escape(app.name)}, ${statuses[category(app)]}" data-caption="${escape(app.name)} · ${escape(app.stack)}"></a>`).join("\n")}
    </div>
    <p class="top-apps">${escape(topAppsSummary(apps))}</p>
    <details id="weights" hidden>
      <summary>${exitPoints}/${totalPoints} points · ${share(nativePoints)} native <span>How it works</span></summary>
      <p>${weightExplanation}</p>
    </details>
  </section>`;
}

function byline(app) {
  return app.company ? ` <small>${escape(app.company)}</small>` : "";
}

function phase(app, date) {
  return app.plan?.date === date ? `<span class="phase">${escape(app.plan.stage)}</span>` : "";
}

const planLabels = {
  "Proposed": "Native UI proposed",
  "Mac experiment": "Native Mac experiment",
  "Prototype": "Native prototype",
  "In development": "Native rewrite underway",
  "Public beta": "Native app in public beta",
  "Early access": "Native app in early access",
  "Nightly build": "Native nightly build",
  "Experimental build": "Experimental native build",
  "On hold": "Native proposal on hold"
};

function row(app, index) {
  const {id, name, platforms, stack, note, history} = app;
  const group = category(app);
  const label = group === "left" ? ({webview: "Webview", "native webview": "Mixed", other: "Other exit"}[app.replacement] ?? "Other exit") : statuses[group];
  const update = app.plan ? planLabels[app.plan.stage] : app.scope;
  const search = [name, app.company, platforms, stack, note, label, update, app.plan && "native plans " + app.plan.stage, ...(app.aliases ?? [])].join(" ");
  return `<details class="app" id="${id}" data-status="${group}" data-replacement="${app.replacement ?? ""}" data-name="${escape(name)}" data-search="${escape(search)}"${app.plan ? " data-plan" : ""}>
    <summary class="grid">
      <span class="name">${escape(name)}${byline(app)} <small class="weight">${app.weight}×</small></span>
      <span class="stack">${escape(stack)}${update ? ` <span class="update">${escape(update)}</span>` : ""}</span>
      <span class="key ${group}">${label}</span>
      <span class="toggle" aria-hidden="true"></span>
    </summary>
    <div class="body">
      <div class="meta"><span>${escape(platforms)}<span class="weight"> · Rank ${index + 1} of ${apps.length}</span></span> <a href="#${id}">Permalink</a></div>
      ${app.caveat ? `<p class="caveat">${escape(app.caveat)}</p>` : ""}
      <ol>${history.map(([date, text, ...links]) =>
        `<li>${time(date)}<div>${phase(app, date)}<p>${escape(text)}</p>${sources(links)}</div></li>`).join("")}</ol>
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
        <button data-filter="plans" aria-pressed="false">Native plans <span>${apps.filter(app => app.plan).length}</span></button>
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
      <span id="also">Also on the site</span>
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
    ${beforeLaunch()}
    <div class="empty" hidden>No matching apps. <button id="reset">Clear filters</button></div>
  </section>`;
}

function timeline(plansOnly = false) {
  const events = apps.flatMap(app => app.history
    .filter(([date]) => date && (!plansOnly || app.plan?.date === date))
    .map(([date, text, ...links]) => ({ app, date, text, links })));
  if (!plansOnly) events.sort((a, b) => b.date.localeCompare(a.date));
  const intro = plansOnly
    ? `<p class="plans-intro">These are the latest updates from the developers. Dates refer to posts and test builds. An app counts as native once the new version becomes the default on all supported desktops.</p>`
    : "";
  return `${intro}<ol class="events">${events.map(({app, date, text, links}) =>
      `<li${app.plan?.date === date ? ' class="plan-entry"' : ""}><div>${time(date)}${phase(app, date)}</div><div>
        <a class="name" href="index.html#${app.id}">${escape(app.name)}</a>
        <p>${escape(text)}</p>${sources(links)}
      </div></li>`).join("")}</ol>`;
}

function entry(app) {
  return `<article id="${app.id}">
      <div>
        <h3 class="name">${escape(app.name)}${byline(app)}</h3>
        <div class="spec"><span>${escape(app.platforms)}</span> <span>${escape(app.stack)}</span>${app.date ? time(app.date) : ""}</div>
      </div>
      <div><p>${escape(app.text)}</p>${sources(app.links)}</div>
    </article>`;
}

function beforeLaunch() {
  if (!prelaunch.length) return "";
  return `<div class="mentions prelaunch">
      <section>
        <h2>Before launch</h2>
        <p>Unreleased apps sit outside the progress bar.</p>
        ${prelaunch.map(entry).join("\n")}
      </section>
    </div>`;
}

function plans() {
  return timeline(true) + beforeLaunch();
}

function mentions() {
  return `<div class="mentions">
    <section id="started">
      <h2>Native from day one</h2>
      <p>These apps shipped a native interface in their first public release. They sit outside the progress bar.</p>
      ${debuts.map(entry).join("\n")}
    </section>
    <section id="retired">
      <h2>Retired apps</h2>
      <p>Retired apps stay out of the count.</p>
      ${retired.map(entry).join("\n")}
    </section>
  </div>`;
}

const weightExplanation = "Each app gets one point. Turn on weighting and the top app gets nine extra points. The bonus halves every 25 places. We round each weight to the nearest tenth, then divide the points for apps that left Electron by the total for all apps. The native share uses the same total. Popularity is an estimate based on name recognition and public project stats.";

function page(view) {
  const heading = {apps: "Are we over Electron <i>yet?</i>", timeline: "Timeline", plans: "Native plans", mentions: "Honorable mentions"}[view];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${view === "apps" ? "" : heading + " | "}${title}</title>
  <link rel="canonical" href="https://areweoverelectronyet.com/${view === "apps" ? "" : view}">
  <meta name="description" content="A running list of desktop apps that use Electron, and what replaced it in the ones that left.">
  <link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="icon" href="favicon.svg" type="image/svg+xml" sizes="any">
  <link rel="stylesheet" href="style.css">
  <script src="main.js" defer></script>
</head>
<body>
  <a class="sr-only skip" href="#main">Skip to content</a>
  <header>
    <div>
      <h1>${heading}</h1>
      ${view === "apps" ? `<a class="essay" href="${essay}">Why I’m keeping count ↗</a>` : ""}
    </div>
    <nav aria-label="Main">
      ${view === "apps" ? "" : '<a href="index.html">← Apps</a>'}
      ${view === "timeline" ? "" : '<a href="timeline.html">Timeline</a>'}
      ${view === "plans" ? "" : '<a href="plans.html">Plans</a>'}
      ${view === "mentions" ? "" : '<a href="mentions.html">Mentions</a>'}
      <button class="about" type="button" popovertarget="about">About</button>
      <a href="${repo}">GitHub ↗</a>
    </nav>
  </header>
  <main id="main">${({ apps: tracker, timeline, plans, mentions })[view]()}</main>
  <footer><a href="#">Back to top ↑</a><span>Checked ${time(checked)}</span><a href="${repo}/issues/new">Suggest a correction ↗</a></footer>
  <aside id="about" aria-labelledby="about-title" popover>
    <div class="about-heading">
      <h2 id="about-title">What counts as native?</h2>
      <button type="button" popovertarget="about" popovertargetaction="hide" aria-label="Close">×</button>
    </div>
    <p>We look at <strong>what draws the main desktop interface</strong>. Platform controls count. So do custom renderers that draw the UI without a web engine.</p>
    <table>
      <caption class="sr-only">How we classify desktop UI frameworks</caption>
      <thead><tr><th scope="col">Technology</th><th scope="col">How it renders</th><th scope="col">Native UI?</th></tr></thead>
      <tbody>
        <tr><th scope="row"><a href="https://developer.apple.com/documentation/swiftui">SwiftUI</a> / <a href="https://developer.apple.com/documentation/appkit">AppKit</a></th><td>Apple platform controls</td><td>Yes</td></tr>
        <tr><th scope="row"><a href="https://microsoft.github.io/react-native-windows/docs/new-architecture/">React Native</a></th><td>Native views or platform graphics APIs</td><td>Yes</td></tr>
        <tr><th scope="row"><a href="https://zed.dev/blog/zed-1-0">GPUI</a> / <a href="https://docs.flutter.dev/resources/architectural-overview">Flutter</a></th><td>Custom rendering, usually on the GPU</td><td>Yes</td></tr>
        <tr><th scope="row"><a href="https://v2.tauri.app/reference/webview-versions/">Tauri</a></th><td>System webview</td><td>No</td></tr>
        <tr><th scope="row"><a href="https://www.electronjs.org/docs/latest/why-electron">Electron</a></th><td>Bundled Chromium</td><td>No</td></tr>
      </tbody>
    </table>
    <p>React Native lets JavaScript drive native controls, as in Xbox for Windows. If an app uses React Native to wrap a website, we count it as a webview. A Rust backend doesn’t make Tauri’s web UI native either.</p>
    <h3>How to read the bar</h3>
    <p>Each block is one app. We leave browsers off the list. The percentage includes both kinds of exits. We count a switch when the replacement ships by default on all supported desktops.</p>
    <p>${weightExplanation}</p>
    <dl>
      <dt class="key native">Went native</dt><dd>The main interface meets the test above. An optional browser for opening websites is fine.</dd>
      <dt class="key left">Other exits</dt><dd>Electron is gone, but the UI still uses web technology. We label an app Mixed if a built-in feature or one desktop version still uses a webview.</dd>
      <dt class="key moving">Migrating</dt><dd>The team is building a replacement, running a beta or rolling it out on some screens or platforms.</dd>
      <dt class="key still">Still Electron</dt><dd>Electron is still the default. We keep proposals and one-off experiments here.</dd>
    </dl>
    <p>The Native plans filter shows <a href="plans.html">developer updates ↗</a> across all statuses. A user request alone doesn’t qualify. Apps in <a href="mentions.html">Honorable mentions ↗</a> sit outside the count.</p>
    <details class="method">
      <summary>Popularity, dates and measurements</summary>
      <p>We rank familiar apps by name recognition. For lesser-known open source apps, we use a cutoff of 2,000 GitHub stars on the main project. We sort those apps by stars and break ties with downloads of the latest release. We place apps without public repositories alongside similar products.</p>
      <p>Dates refer to releases or reports. Download sizes use decimal MB. Performance figures come from the developers. Versions in build files can differ from installed versions.</p>
    </details>
    <h3>From my blog</h3>
    <p><a href="${essay}">The Electron excuse shouldn't stay around in the LLMs era ↗</a></p>
  </aside>
</body>
</html>`;
}
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", page("apps"));
writeFileSync("dist/timeline.html", page("timeline"));
writeFileSync("dist/plans.html", page("plans"));
writeFileSync("dist/mentions.html", page("mentions"));
