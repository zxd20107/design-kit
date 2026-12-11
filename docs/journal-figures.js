"use strict";

const pairings = [
  {label: "预报与估计范围", Nature: "R9-GEN-2", Science: "R9-COAL-2"},
  {label: "各地的时间趋势", Nature: "R9-GLACIER-2", Science: "R9-COAL-4"},
  {label: "跨面板定位", Nature: "R9-GLACIER-1", Science: "R9-AGING-6"}
];
const tasks = document.querySelector(".tasks");
const spread = document.querySelector(".spread");

function makePlate(journal, records, onChange) {
  const plate = document.getElementById("plate").content.firstElementChild.cloneNode(true);
  const picker = plate.querySelector("select");
  const frame = plate.querySelector(".frame");
  const image = frame.querySelector("img");
  const zoom = plate.querySelector(".zoom");
  plate.setAttribute("aria-label", journal + " 图版");
  plate.querySelector(".mast strong").textContent = journal;
  picker.setAttribute("aria-label", "选择 " + journal + " 图版");
  const entries = new Map(records.filter(r => r.paper.journal === journal).map(r => [r.id, r]));
  for (const r of entries.values()) picker.add(new Option("Fig. " + r.paper.figure + " · " + r.title, r.id));
  let current;
  function draw(detail) {
    const {width, height, crop} = current.reading;
    const [x, y, w, h] = detail ? crop : [0, 0, 1, 1];
    frame.style.setProperty("--ratio", width * w / (height * h));
    Object.assign(image.style, {width: 100 / w + "%", left: -100 * x / w + "%", top: -100 * y / h + "%"});
    image.alt = current.title + (detail ? "，局部：" + current.reading.detail : "，完整图版");
    image.src = detail ? current.preview.url : current.preview.thumbnail;
    zoom.textContent = detail ? "返回全图" : "放大 · " + current.reading.detail;
    zoom.setAttribute("aria-pressed", String(detail));
  }
  function select(id) {
    current = entries.get(id);
    picker.value = id;
    const pub = current.paper;
    plate.querySelector(".version").textContent = pub.version;
    plate.querySelector("h2").textContent = current.title;
    plate.querySelector(".observation").textContent = current.learn;
    plate.querySelector(".boundary").textContent = current.reading.limit;
    plate.querySelector("cite").textContent = pub.article_title;
    plate.querySelector(".credit").textContent = current.creator + " · " + pub.online_date + " · Fig. " + pub.figure;
    plate.querySelector(".doi").href = current.attribution_url;
    plate.querySelector(".caption").href = current.url;
    plate.querySelector(".original").href = current.preview.url;
    draw(false);
  }
  zoom.addEventListener("click", () => draw(zoom.getAttribute("aria-pressed") !== "true"));
  picker.addEventListener("change", () => { select(picker.value); onChange(); });
  spread.append(plate);
  return {picker, select, entries};
}

async function init() {
  const response = await fetch("catalog.json", {cache: "no-cache"});
  if (!response.ok) throw Error("catalog");
  const records = (await response.json()).records.filter(r => r.batch === "v0.9");
  const journals = ["Nature", "Science"];
  const plates = new Map();
  const url = new URL(location.href);
  function sync() {
    for (const [index, button] of [...tasks.children].entries()) {
      const chosen = journals.every(j => plates.get(j).picker.value === pairings[index][j]);
      button.setAttribute("aria-pressed", String(chosen));
    }
    for (const [journal, plate] of plates) url.searchParams.set(journal.toLowerCase(), plate.picker.value);
    history.replaceState(null, "", url);
  }
  for (const journal of journals) {
    const plate = makePlate(journal, records, sync);
    plates.set(journal, plate);
    const selected = url.searchParams.get(journal.toLowerCase());
    plate.select(plate.entries.has(selected) ? selected : pairings[0][journal]);
  }
  for (const pair of pairings) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = pair.label;
    button.addEventListener("click", () => {
      for (const journal of journals) plates.get(journal).select(pair[journal]);
      sync();
    });
    tasks.append(button);
  }
  sync();
  tasks.hidden = false;
  document.getElementById("status").textContent = "";
}
init().catch(() => {
  document.getElementById("status").textContent = "论文图版索引加载失败。可从页首的来源清单打开原图。";
});
