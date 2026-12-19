const directory = document.querySelector("#apps");
if (directory) setupDirectory();

function setupDirectory() {
  const list = document.querySelector("#rows");
  const rows = [...list.querySelectorAll("details")];
  const filters = [...directory.querySelectorAll("[data-filter]")];
  const exits = directory.querySelector(".exits");
  const kinds = [...exits.querySelectorAll("[data-kind]")];
  const input = document.querySelector("#query");
  const sort = document.querySelector("#sort");
  const params = new URLSearchParams(location.search);
  let selected = filters.find(b => b.dataset.filter === params.get("status"))?.dataset.filter || "all";
  let kind = kinds.find(b => b.dataset.kind === params.get("ui"))?.dataset.kind || "all";
  let order = 0;
  input.value = params.get("q") || "";
  directory.querySelector(".tools").hidden = sort.hidden = false;

  function refresh(updateURL = true) {
    const query = input.value.trim().toLowerCase();
    exits.hidden = selected !== "left";
    if (exits.hidden) kind = "all";
    for (const button of kinds) button.setAttribute("aria-pressed", button.dataset.kind === kind);
    let count = 0;
    for (const row of rows) {
      row.hidden = (selected !== "all" && row.dataset.status !== selected)
        || (kind !== "all" && !row.dataset.replacement.split(" ").includes(kind))
        || !row.dataset.search.toLowerCase().includes(query);
      if (!row.hidden) count++;
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", button.dataset.filter === selected);
    }
    directory.querySelector(".empty").hidden = count !== 0;
    document.querySelector("#result").textContent = `${count} ${count === 1 ? "app" : "apps"} found`;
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
  sort.addEventListener("click", () => {
    order = order === 0 ? 1 : order === 1 ? -1 : 0;
    const sorted = [...rows];
    if (order) sorted.sort((a, b) => order * a.dataset.name.localeCompare(b.dataset.name, "en"));
    list.replaceChildren(...sorted);
    sort.dataset.order = order;
    sort.setAttribute("aria-label", order === 1 ? "Sort Z to A" : order === -1 ? "Restore original order" : "Sort A to Z");
    document.querySelector("#result").textContent = order === 1 ? "Sorted A to Z" : order === -1 ? "Sorted Z to A" : "Original order";
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey ||
        event.target === input || document.querySelector("#about:popover-open")) return;
    event.preventDefault();
    input.select();
  });

  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches("details.app")) return;
    if (target.hidden) {
      input.value = "";
      selected = "all";
      refresh(false);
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
  addEventListener("hashchange", reveal);
  refresh(false);
  reveal();
}
