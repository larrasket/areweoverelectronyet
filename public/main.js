const about = document.querySelector("#about");
if (about.showPopover) {
  function syncAbout() {
    if (location.hash === "#about") about.showPopover();
    else if (about.matches(":popover-open")) about.hidePopover();
  }
  about.addEventListener("toggle", ({newState}) => {
    if (newState === "open") about.scrollTop = 0;
    const url = new URL(location.href);
    if (newState === "open" && !url.hash) url.hash = "about";
    else if (newState === "closed" && url.hash === "#about") url.hash = "";
    else return;
    history.replaceState(null, "", url);
  });
  addEventListener("hashchange", syncAbout);
  syncAbout();
}

const directory = document.querySelector("#apps");
if (directory) setupDirectory();

function setupDirectory() {
  const list = document.querySelector("#rows");
  const rows = [...list.querySelectorAll("details")];
  const bar = document.querySelector(".bar");
  const blocks = [...bar.querySelectorAll(".block")];
  const byId = new Map(blocks.map(b => [b.hash.slice(1), b]));
  const filters = [...directory.querySelectorAll("[data-filter]")];
  const exits = directory.querySelector(".exits");
  const kinds = [...exits.querySelectorAll("[data-kind]")];
  const input = document.querySelector("#query");
  const sort = document.querySelector("#sort");
  const params = new URLSearchParams(location.search);
  const toggle = document.querySelector("#weight");
  const explanation = document.querySelector("#weights");
  const [appProgress, weightedProgress] = document.querySelectorAll(".progress progress");
  const percentage = document.querySelector(".percentage");
  function setWeighted(on) {
    toggle.setAttribute("aria-pressed", on);
    directory.classList.toggle("weighted", on);
    bar.classList.toggle("weighted", on);
    appProgress.hidden = on;
    weightedProgress.hidden = explanation.hidden = !on;
    percentage.textContent = (on ? weightedProgress : appProgress).textContent;
    for (const block of blocks) {
      block.style.flexGrow = on ? block.dataset.weight : "";
    }
  }
  // Older preview links carried this preference in the URL.
  if (params.has("weight")) {
    const url = new URL(location.href);
    url.searchParams.delete("weight");
    history.replaceState(null, "", url);
  }
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    setWeighted(toggle.getAttribute("aria-pressed") !== "true");
  });
  let selected = filters.find(b => b.dataset.filter === params.get("status"))?.dataset.filter || "all";
  let kind = kinds.find(b => b.dataset.kind === params.get("ui"))?.dataset.kind || "all";
  const related = directory.querySelector(".related");
  const matches = [...related.querySelectorAll("[data-match]")];
  const prelaunch = directory.querySelector(".prelaunch");
  const previews = [...directory.querySelectorAll(".prelaunch article")].map(article => ({
    article,
    search: ["native plans", article.querySelector(".name").textContent, article.querySelector(".spec").textContent]
      .join(" ").toLowerCase()
  }));
  input.value = params.get("q") || "";
  directory.querySelector(".tools").hidden = sort.hidden = false;

  function refresh(updateURL = true) {
    const query = input.value.trim().toLowerCase();
    exits.hidden = selected !== "left";
    if (exits.hidden) kind = "all";
    for (const button of kinds) button.setAttribute("aria-pressed", button.dataset.kind === kind);
    let count = 0;
    for (const row of rows) {
      const matchesFilter = selected === "plans" ? row.hasAttribute("data-plan")
        : selected === "all" || row.dataset.status === selected;
      row.hidden = !matchesFilter
        || (kind !== "all" && row.dataset.replacement !== kind)
        || !row.dataset.search.toLowerCase().includes(query);
      if (!row.hidden) count++;
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", button.dataset.filter === selected);
    }
    let mentions = 0;
    for (const link of matches) {
      link.hidden = !query || !link.dataset.match.toLowerCase().includes(query);
      if (!link.hidden) mentions++;
    }
    let unreleased = 0;
    for (const {article, search} of previews) {
      article.hidden = (selected !== "all" && selected !== "plans") || !search.includes(query);
      if (!article.hidden) unreleased++;
    }
    if (prelaunch) prelaunch.hidden = !unreleased;
    directory.querySelector(".head").hidden = !count && !!unreleased;
    const showDebuts = selected === "native" && !query;
    related.hidden = !showDebuts && !mentions;
    related.querySelector("#started-link").hidden = !showDebuts;
    related.querySelector("#also").hidden = !mentions;
    directory.querySelector(".empty").hidden = count + mentions + unreleased !== 0;
    document.querySelector("#result").textContent = `${count} ${count === 1 ? "app" : "apps"} found`
      + (unreleased ? `, plus ${unreleased} unreleased` : "")
      + (mentions ? `, plus ${mentions} elsewhere on the site` : "");
    if (updateURL) {
      const url = new URL(location.href);
      url.hash = "";
      if (query) url.searchParams.set("q", input.value);
      else url.searchParams.delete("q");
      if (selected !== "all") url.searchParams.set("status", selected);
      else url.searchParams.delete("status");
      if (kind !== "all") url.searchParams.set("ui", kind);
      else url.searchParams.delete("ui");
      history.replaceState(null, "", url);
    }
  }
  for (const button of filters) {
    button.addEventListener("click", () => {
      selected = button.dataset.filter;
      refresh();
    });
  }
  for (const button of kinds) {
    button.addEventListener("click", () => {
      kind = button.dataset.kind;
      refresh();
    });
  }
  input.addEventListener("input", () => refresh());
  document.querySelector("#reset").addEventListener("click", () => {
    selected = "all";
    input.value = "";
    refresh();
    input.focus();
  });
  sort.addEventListener("change", () => {
    const order = {popular: 0, az: 1, za: -1}[sort.value];
    const sorted = [...rows];
    if (order) sorted.sort((a, b) => order * a.dataset.name.localeCompare(b.dataset.name, "en"));
    list.replaceChildren(...sorted);
    document.querySelector("#result").textContent = "Sorted by " + sort.selectedOptions[0].textContent;
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey ||
        event.target === input || document.querySelector("#about:popover-open")) return;
    event.preventDefault();
    input.select();
  });

  const caption = document.querySelector("#caption");
  const inspection = document.querySelector("#inspection");
  function inspect(block) {
    caption.hidden = !!block;
    inspection.hidden = !block;
    inspection.textContent = block?.dataset.caption ?? "";
    if (block && !weightedProgress.hidden) inspection.textContent += ` · ${block.dataset.weight}×`;
    for (const row of list.querySelectorAll(".highlight")) row.classList.remove("highlight");
    if (block) document.getElementById(block.hash.slice(1)).classList.add("highlight");
  }
  bar.addEventListener("pointerover", e => {
    if (e.pointerType === "mouse") inspect(e.target.closest(".block"));
  });
  bar.addEventListener("mouseleave", () => inspect(null));
  bar.addEventListener("focusin", e => {
    if (e.target.matches(":focus-visible")) inspect(e.target);
  });
  bar.addEventListener("focusout", () => inspect(null));
  bar.addEventListener("keydown", e => {
    const index = blocks.indexOf(e.target);
    const to = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: blocks.length - 1}[e.key];
    if (!Number.isInteger(to)) return;
    e.preventDefault();
    const next = blocks[Math.max(0, Math.min(blocks.length - 1, to))];
    e.target.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  });
  for (const row of rows) {
    const block = byId.get(row.id);
    row.addEventListener("mouseenter", () => block.classList.add("highlight"));
    row.addEventListener("mouseleave", () => block.classList.remove("highlight"));
  }

  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches("details.app")) return;
    if (target.hidden) {
      input.value = "";
      selected = "all";
      refresh(false);
      const url = new URL(location.href);
      for (const param of ["q", "status", "ui"]) url.searchParams.delete(param);
      history.replaceState(null, "", url);
    }
    target.open = true;
    target.scrollIntoView({ block: "start" });
  }
  list.addEventListener("click", event => {
    const summary = event.target.closest("summary");
    if (!summary) return;
    const item = summary.parentElement;
    const url = new URL(location.href);
    url.hash = item.open ? "" : item.id;
    history.replaceState(null, "", url);
  });
  bar.addEventListener("click", e => {
    const block = e.target.closest(".block");
    // On touch screens each app's tick is too narrow to hit reliably.
    if (block && e.pointerType === "touch") {
      e.preventDefault();
      filters.find(button => block.classList.contains(button.dataset.filter))?.click();
    } else if (block && block.hash === location.hash) reveal();
    inspect(null);
  });
  addEventListener("hashchange", reveal);
  refresh(false);
  reveal();
}
