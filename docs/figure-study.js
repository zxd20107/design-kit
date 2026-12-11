"use strict";
const paper = document.getElementById("paper");
const image = document.getElementById("figure-image");
const regions = document.getElementById("regions");
const panel = document.getElementById("panel");
const reset = document.getElementById("reset");
const title = document.getElementById("detail-title");
const detail = document.getElementById("detail-text");
const overview = {title: title.textContent, text: detail.textContent, alt: image.alt};
const width = 2325;
const height = 1468;
// Coordinates in the unmodified journal PNG. Region boundaries include axis and colour-bar labels.
const columns = [0, 578, 1168, 1782, width];
const rows = [[0, 482], [529, 1002], [1010, height]];
const indicators = ["中位速度", "平均放电率", "时间变异", "空间变异"];
const variables = ["w", "a", "b", "d"];
const panels = new Map();

for (const [row, [top, bottom]] of rows.entries()) {
  for (let col = 0; col < 4; col++) {
    const letter = String.fromCharCode(65 + row * 4 + col);
    const name = row === 0 ? indicators[col] : variables[col] + " 与 " + (row === 1 ? "G" : "σ");
    const description = row === 0
      ? "横轴为 σ，纵轴为 G。比较第一行时保留坐标位置，并逐幅读取右侧色标的刻度。"
      : "横轴为 " + (row === 1 ? "G" : "σ") + "，纵轴为 " + variables[col] + "。与同列" + (row === 1 ? "下一行" : "上一行") + "对照，观察横轴改变后色带的走向。";
    const box = {x: columns[col], y: top, w: columns[col + 1] - columns[col], h: bottom - top};
    panels.set(letter, {box, name, description});
    panel.add(new Option(letter + " · " + name, letter));
    const hit = document.createElement("button");
    hit.type = "button";
    hit.setAttribute("aria-label", "放大面板 " + letter);
    Object.assign(hit.style, {
      left: box.x / width * 100 + "%", top: top / height * 100 + "%",
      width: box.w / width * 100 + "%", height: box.h / height * 100 + "%"
    });
    hit.addEventListener("click", () => {
      display(letter);
      panel.focus({preventScroll: true});
    });
    regions.append(hit);
  }
}

function display(letter) {
  const selected = panels.get(letter);
  panel.value = letter;
  regions.hidden = Boolean(selected);
  reset.hidden = !selected;
  paper.classList.toggle("zoom", Boolean(selected));
  if (selected) {
    const {box, name, description} = selected;
    paper.style.aspectRatio = box.w + " / " + box.h;
    Object.assign(image.style, {
      width: width / box.w * 100 + "%",
      left: -box.x / box.w * 100 + "%", top: -box.y / box.h * 100 + "%"
    });
    title.textContent = "面板 " + letter + " · " + name;
    detail.textContent = description;
    image.alt = title.textContent + "。" + description;
  } else {
    paper.style.removeProperty("aspect-ratio");
    for (const key of ["width", "left", "top"]) image.style.removeProperty(key);
    title.textContent = overview.title;
    detail.textContent = overview.text;
    image.alt = overview.alt;
  }
}
panel.addEventListener("change", () => display(panel.value));
reset.addEventListener("click", () => {
  display("");
  panel.focus({preventScroll: true});
});
document.getElementById("reader-controls").hidden = false;
display("");
