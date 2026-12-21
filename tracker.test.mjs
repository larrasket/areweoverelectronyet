import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { apps, checked, statuses } from "./apps.mjs";
import popularity, { weightForRank } from "./popularity.mjs";
import { debuts, retired, prelaunch } from "./mentions.mjs";
import { topAppsSummary } from "./build.mjs";

const home = readFileSync("dist/index.html", "utf8");
const timeline = readFileSync("dist/timeline.html", "utf8");
const mentions = readFileSync("dist/mentions.html", "utf8");
const plans = readFileSync("dist/plans.html", "utf8");
const pages = [home, timeline, mentions, plans];

test("Every page uses its production URL without www", () => {
  for (const [page, path] of [[home, ""], [timeline, "timeline"], [mentions, "mentions"], [plans, "plans"]]) {
    assert(page.includes(`<link rel="canonical" href="https://areweoverelectronyet.com/${path}">`));
  }
});

test("Browsers are excluded from the tracker and mentions", () => {
  const ids = new Set([...apps, ...debuts, ...retired, ...prelaunch].map(app => app.id));
  for (const id of ["brave", "polypane", "troy", "vieb", "poi", "lbrydesktop", "atlas"]) {
    assert(!ids.has(id), id);
  }
});

test("Popularity covers the entire catalog, every filter and each progress group", () => {
  assert.equal(new Set(popularity).size, popularity.length);
  assert.deepEqual(apps.map(a => a.id), popularity);
  const rows = [...home.matchAll(/<details class="app" id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(rows, popularity);
  for (const group of Object.keys(statuses)) {
    const expected = apps.filter(a => (a.replacement === "native" ? "native" : a.status) === group);
    const links = [...home.matchAll(/class="block (\w+)" href="#([^"]+)"/g)];
    assert.deepEqual(links.filter(m => m[1] === group).map(m => m[2]), expected.map(a => a.id));
  }
  assert.equal(apps.find(a => a.replacement === "native").id, "xbox");
});

test("Mentions and unreleased apps have sources, deep links and no progress blocks", () => {
  const ids = new Set(apps.map(a => a.id));
  for (const page of [home, plans]) {
    assert.equal(page.includes("<h2>Before launch</h2>"), prelaunch.length > 0);
  }
  for (const app of [...debuts, ...retired, ...prelaunch]) {
    const {id, name, links} = app;
    const page = prelaunch.includes(app) ? plans : mentions;
    assert(!ids.has(id), id);
    ids.add(id);
    assert(page.includes(`<article id="${id}">`), name);
    if (prelaunch.includes(app)) assert(home.includes(`<article id="${id}">`), name);
    else assert(home.includes(`href="mentions.html#${id}"`), name);
    assert(!home.includes(`href="#${id}"`), name);
    assert(links.length, name);
    for (const [label, url] of links) {
      assert(label.trim(), name);
      assert.equal(new URL(url).protocol, "https:", name);
      assert(page.includes(url), url);
      if (prelaunch.includes(app)) assert(home.includes(url), url);
    }
  }
  assert(!mentions.includes("<progress"));
});

test("Every app has a unique, stable link and a valid status", () => {
  const ids = new Set();
  const names = new Set();
  for (const app of apps) {
    assert.match(app.id, /^[a-z0-9-]+$/);
    assert(!ids.has(app.id), app.id);
    ids.add(app.id);
    assert(!names.has(app.name.toLowerCase()), app.name);
    names.add(app.name.toLowerCase());
    assert(Object.hasOwn(statuses, app.status), app.id);
    assert.equal(Boolean(app.replacement), app.status === "left", app.id);
    for (const kind of app.replacement?.split(" ") ?? []) {
      assert(["native", "webview", "other"].includes(kind), app.id);
    }
    assert(home.includes(`class="app" id="${app.id}"`), app.id);
  }
  assert.equal(home.match(/<details class="app"/g).length, apps.length);
  const allIds = [...home.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(allIds).size, allIds.length);
  for (const [, id] of timeline.matchAll(/href="index.html#([^"]+)"/g)) assert(ids.has(id), id);
});

test("Each claim has evidence and dates run newest first", () => {
  for (const { id, history } of apps) {
    assert(history.length, id);
    let last = checked;
    for (const [date, text, ...links] of history) {
      assert(text.trim() && links.length, id);
      for (const [label, link] of links) {
        assert(label.trim(), id);
        assert.equal(new URL(link).protocol, "https:", id);
      }
      if (!date) continue;
      assert.match(date, /^\d{4}-\d{2}(-\d{2})?$/);
      assert(new Date(date).toISOString().startsWith(date), id);
      assert(date <= last, id);
      last = date;
    }
  }
});

test("All dated events appear on the timeline, most recent first", () => {
  const expected = apps.flatMap(app => app.history.map(([date]) => date).filter(Boolean));
  const rendered = [...timeline.split("</main>")[0].matchAll(/datetime="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(rendered, expected.sort().reverse());
});

test("About explains the rendering criteria on every page", () => {
  for (const page of pages) {
    const table = page.split("<tbody>")[1].split("</tbody>")[0];
    const rows = [...table.matchAll(/<tr>(.*?)<\/tr>/g)];
    assert.deepEqual(rows.map(([, row]) => {
      const [framework, , native] = row.split(/<td>/).map(cell => cell.replace(/<[^>]*>/g, ""));
      return [framework, native];
    }), [
      ["SwiftUI / AppKit", "Yes"], ["React Native", "Yes"], ["GPUI / Flutter", "Yes"],
      ["Tauri", "No"], ["Electron", "No"]
    ]);
    assert.match(page, /<aside id="about"[\s\S]*?href="plans.html"/);
  }
});

test("Plans reuse dated, sourced history entries in popularity order", () => {
  const planned = apps.filter(a => a.plan);
  const rendered = [...plans.matchAll(/href="index.html#([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(rendered, planned.map(a => a.id));
  assert(planned.length > 0);
  for (const {id, history, plan, replacement} of planned) {
    assert.notEqual(replacement, "native", id);
    const updates = history.filter(([date]) => date === plan.date);
    assert.equal(updates.length, 1, id);
    assert(plan.date && plan.stage.trim(), id);
    const [, , ...links] = updates[0];
    const item = plans.split(`href="index.html#${id}"`)[1].split("</li>")[0];
    for (const [, url] of links) assert(item.includes(url.replaceAll("&", "&amp;")), id);
    for (const page of [home, timeline, plans]) {
      assert(page.includes(`<span class="phase">${plan.stage}</span>`), id);
    }
  }
  assert(!plans.includes("<progress"));
});

test("Closed rows identify native plans separately from current status and partial rollouts", () => {
  const ids = apps.filter(a => a.plan).map(a => a.id);
  assert(home.includes(`data-filter="plans" aria-pressed="false">Native plans <span>${ids.length}</span>`));
  const summaries = new Map([...home.matchAll(/<details class="app" id="([^"]+)"([^>]*)>\s*<summary[^>]*>([\s\S]*?)<\/summary>/g)]
    .map(([, id, attrs, summary]) => [id, {attrs, summary}]));
  assert.deepEqual([...summaries].filter(([, row]) => row.attrs.includes(" data-plan")).map(([id]) => id), ids);
  for (const app of apps) {
    const {summary} = summaries.get(app.id);
    assert.match(summary, /class="key /, app.id);
    const update = summary.match(/class="update">([^<]+)/)?.[1];
    if (app.plan) assert.match(update, /native/i, app.id);
    else assert.equal(update, app.scope, app.id);
  }
  assert.match(summaries.get("claude").summary, /Native Mac experiment/);
  assert.match(summaries.get("wappler").summary, /Native rewrite underway/);
  assert.match(summaries.get("discord").summary, /Native app in early access/);
  assert.match(summaries.get("screenstudio").summary, /Native app in public beta/);
  assert.match(summaries.get("loom").summary, /Native on macOS 15\+/);
});

test("The count excludes previews and counts each app once", () => {
  const left = apps.filter(a => a.status === "left").length;
  const native = apps.filter(a => a.replacement === "native").length;
  assert(home.includes(`value="${left}" max="${apps.length}">${(100 * left / apps.length).toFixed(1)}%</progress>`));
  assert(home.includes(`${native} went native.`));
  const segments = [...home.matchAll(/class="block (\w+)" href="#([^"]+)"/g)];
  assert.equal(segments.length, apps.length);
  const bar = new Map(segments.map(([, group, id]) => [id, group]));
  for (const app of apps) {
    const group = app.replacement === "native" ? "native" : app.status;
    assert.equal(bar.get(app.id), group, app.id);
    const attrs = `id="${app.id}" data-status="${group}" data-replacement="${app.replacement ?? ""}"`;
    assert(home.includes(attrs), app.id);
  }
  for (const key of Object.keys(statuses)) {
    const total = apps.filter(app => (app.replacement === "native" ? "native" : app.status) === key).length;
    assert.equal(segments.filter(m => m[1] === key).length, total);
    assert(home.includes(`${statuses[key]} <span>${total}</span>`));
  }
});

test("The native count opens About and the top apps summary sits below the bar", () => {
  const count = apps.filter(app => app.replacement === "native").length;
  const caption = home.split('id="caption">')[1].split("</div>")[0];
  assert(caption.includes(`popovertarget="about">${count} went native.</button>`));
  const summary = home.match(/<\/div>\s*<p class="top-apps">([^<]+)<\/p>\s*<details id="weights"/);
  assert.equal(summary?.[1].replaceAll("&amp;", "&"), topAppsSummary(apps));
});

test("Only fully native apps in the first 25 ranks make the summary", () => {
  const native = { name: "A", status: "left", replacement: "native" };
  const ranked = Array(25).fill({ status: "still" });
  ranked[0] = { name: "Mixed", status: "left", replacement: "native webview" };
  ranked[1] = { name: "Beta", status: "moving" };
  ranked.push({ ...native, name: "Outside" });
  assert.equal(topAppsSummary(ranked), "None of our top 25 apps went native.");
  ranked[24] = native;
  assert.equal(topAppsSummary(ranked), "Of our top 25 apps, only A went native.");
  ranked[2] = { ...native, name: "B" };
  assert.equal(topAppsSummary(ranked), "Of our top 25 apps, only B and A went native.");
  ranked[3] = { ...native, name: "C" };
  ranked[4] = { ...native, name: "D" };
  assert.equal(topAppsSummary(ranked), "4 of our top 25 apps went native.");
});

test("The initial page shows the unweighted count and keeps weighting off", () => {
  const exits = apps.filter(app => app.status === "left").length;
  const percent = (100 * exits / apps.length).toFixed(1);
  assert(home.includes('id="weight" aria-pressed="false" hidden>Weight by popularity'));
  assert(home.includes('<details id="weights" hidden>'));
  assert(home.includes(`aria-atomic="true">${percent}%</span>`));
  assert(home.includes(`<div class="bar" role="group"`));
  assert.doesNotMatch(home, /class="[^"]*\bweighted\b/);
});

test("Popularity fades gradually with no jumps at tier boundaries", () => {
  assert.deepEqual([1, 10, 11, 26, 30, 31, 51, 70, 71, 1000].map(weightForRank),
    [10, 8, 7.8, 5.5, 5, 4.9, 3.3, 2.3, 2.3, 1]);
  let previous = 100;
  for (let rank = 1; rank <= apps.length; rank++) {
    const tenths = weightForRank(rank) * 10;
    assert(Number.isInteger(tenths) && tenths >= 10 && tenths <= 100);
    assert(tenths <= previous && previous - tenths <= 3, `rank ${rank}`);
    previous = tenths;
  }
});

test("Per-app multipliers match the bar and use the overall ranking", () => {
  const blocks = new Map([...home.matchAll(/class="block \w+" href="#([^"]+)"[^>]*data-weight="(\d+(?:\.\d+)?)"/g)]
    .map(([, id, weight]) => [id, Number(weight)]));
  assert.equal(blocks.size, apps.length);
  const rows = new Map([...home.matchAll(/<details class="app" id="([^"]+)"[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>/g)]
    .map(([, id, summary]) => [id, summary]));
  for (const [index, id] of popularity.entries()) {
    const expected = weightForRank(index + 1);
    assert.equal(blocks.get(id), expected, id);
    assert(rows.get(id).includes(`<small class="weight">${expected}×</small>`), id);
  }
  const ranks = [...home.matchAll(/class="weight"> · Rank (\d+) of (\d+)</g)];
  assert.deepEqual(ranks.map(m => Number(m[1])), popularity.map((_, index) => index + 1));
  assert(ranks.every(m => Number(m[2]) === apps.length));
});

test("The weighted score counts every exit once, with a separate native share", () => {
  const total = entries => Number(entries.reduce((sum, app) => sum + app.weight, 0).toFixed(1));
  const all = total(apps);
  const native = total(apps.filter(app => app.replacement === "native"));
  const other = total(apps.filter(app => app.replacement && app.replacement !== "native"));
  const exits = Number((native + other).toFixed(1));
  assert(home.includes(`value="${exits}" max="${all}" hidden>${(100 * exits / all).toFixed(1)}%</progress>`));
  assert(home.includes(`${exits}/${all} points · ${(100 * native / all).toFixed(1)}% native`));
  for (const page of pages) assert(page.includes("every 25 places"));
});

test("The static pages only load local assets and every reference resolves", () => {
  for (const page of pages) {
    for (const [, file] of page.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      if (!file.startsWith("https://")) assert(existsSync(`dist/${file}`), file);
    }
    assert.doesNotMatch(page, /src="https?:|\u2014|<img\b/);
  }
});
