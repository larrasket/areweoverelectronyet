import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { apps, checked, statuses } from "./apps.mjs";
import "./build.mjs";

const home = readFileSync("dist/index.html", "utf8");
const timeline = readFileSync("dist/timeline.html", "utf8");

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
  assert.equal(home.match(/<details /g).length, apps.length);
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

test("The static pages only load local assets and every reference resolves", () => {
  for (const page of [home, timeline]) {
    for (const [, file] of page.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      if (!file.startsWith("https://")) assert(existsSync(`dist/${file}`), file);
    }
    assert.doesNotMatch(page, /src="https?:|\u2014|<img\b/);
  }
});
