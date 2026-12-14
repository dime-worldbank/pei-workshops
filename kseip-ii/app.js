/* Renders the agenda pages from agenda.js. */

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderNav(current) {
  const items = [{ id: "overview", label: "Agenda", sub: "All four days" }]
    .concat(DAYS.map(d => ({ id: "day-" + d.n, label: "Day " + d.n, sub: d.short })));
  document.getElementById("days").innerHTML = items.map(i =>
    `<a href="#${i.id}"${i.id === current ? ' aria-current="page"' : ""}>${i.label}<span>${i.sub}</span></a>`).join("");
}

const linkOr = (url, label) => url
  ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`
  : "";

/* A SLIDES or MATERIALS entry is either one URL, or a list of { label, url } for several links. */
const links = (v, label) => Array.isArray(v)
  ? v.map(x => linkOr(x.url, esc(x.label))).join("<br>")
  : linkOr(v, label);

function slidesCell(r) {
  if (r.pause || r.recap || !r.num) return "";
  if (r.nodeck) return "";
  return links(SLIDES[r.num], "Slides");
}

function materialsCell(r, d) {
  if (r.pause) return "";
  if (r.recap) {
    const prev = d.n - 1;
    return CHECKLISTS[prev]
      ? `<a href="${esc(CHECKLISTS[prev])}" target="_blank" rel="noopener">Day ${prev} checklist</a>`
      : "";
  }
  if (!r.num) return "";
  return links(MATERIALS[r.num], "Materials");
}

function renderDay(d) {
  const outs = d.rows.filter(r => r.out);
  const rows = d.rows.map(r => {
    if (r.pause) return `<tr class="pause"><td class="num"></td><td class="time">${esc(r.time)}</td><td><p class="s-title">${esc(r.title)}</p></td><td class="who"></td><td class="slides"></td><td class="slides"></td></tr>`;
    return `<tr>
      <td class="num">${r.num ? `<span class="badge">${r.num}</span>` : ""}</td>
      <td class="time">${esc(r.time)}</td>
      <td>${r.kind ? `<span class="kind">${esc(r.kind)}</span>` : ""}<p class="s-title">${esc(r.title)}</p><p class="s-content">${esc(r.content)}</p>${r.out ? `<p class="s-out"><b>Output:</b> ${esc(r.out)}</p>` : ""}</td>
      <td class="who">${esc(r.who)}</td>
      <td class="slides">${slidesCell(r)}</td>
      <td class="slides">${materialsCell(r, d)}</td></tr>`;
  }).join("");
  const prev = d.n === 1 ? { id: "overview", label: "Agenda" } : { id: "day-" + (d.n - 1), label: "Day " + (d.n - 1) };
  const next = d.n < DAYS.length ? { id: "day-" + (d.n + 1), label: "Day " + (d.n + 1) } : null;
  return `
    <h2>Day ${d.n}, ${d.date}</h2>
    <p class="theme">${esc(d.theme)}</p>
    <h3>Schedule</h3>
    <div class="sched-wrap"><table class="sched">
      <thead><tr><th>#</th><th>Time</th><th>Session</th><th>Presenter(s)</th><th>Slides</th><th>Materials</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <div class="panel leave checklist"><h3>Day ${d.n} checklist</h3>
      <ul>${(CHECK_ITEMS[d.n]
        ? CHECK_ITEMS[d.n].map(t => typeof t === "string"
            ? `<li><span class="box" aria-hidden="true"></span><span>${esc(t)}</span></li>`
            : `<li><span class="box" aria-hidden="true"></span><span>${esc(t.text)}<ul class="sub">${t.sub.map(s => `<li>${esc(s)}</li>`).join("")}</ul></span></li>`)
        : outs.map(r => `<li><span class="box" aria-hidden="true"></span><span><b>${r.num}</b> ${esc(r.out)}</span></li>`)).join("")}</ul>
      ${CHECKLISTS[d.n] ? `<p class="print">${linkOr(CHECKLISTS[d.n], `Printable Day ${d.n} checklist`)}</p>` : ""}
    </div>
    <div class="pager">
      <a href="#${prev.id}">Previous: ${prev.label}</a>
      ${next ? `<a href="#${next.id}">Next: ${next.label}</a>` : "<span></span>"}
    </div>`;
}

function renderOverview() {
  return `
    <section>
      <h2>Agenda</h2>
      <p class="theme">16 sessions over four days. Open a day for times, presenters and slides.</p>
      <div class="glance">${DAYS.map(d => `
        <a class="day" href="#day-${d.n}">
          <div class="d">Day ${d.n}, ${d.date}</div>
          <div class="t">${esc(d.theme)}</div>
          <ol>${d.rows.filter(r => r.num).map(r => `<li><b>${r.num}</b><span>${esc(r.title)}</span></li>`).join("")}</ol>
        </a>`).join("")}
      </div>
    </section>`;
}

function route() {
  const id = (location.hash || "#overview").slice(1);
  const day = DAYS.find(d => "day-" + d.n === id);
  renderNav(day ? id : "overview");
  document.getElementById("view").innerHTML = day ? renderDay(day) : renderOverview();
  document.title = day ? `Day ${day.n} | EIP (KSEIP-II) Phase 1 Workshop` : "EIP (KSEIP-II) Phase 1 Workshop";
}
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
route();
