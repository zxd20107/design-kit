"use strict";

const byId = id => document.getElementById(id);
const targetNames = {tracks: "曲目表", notes: "唱片内页"};
const hotspot = byId("hotspot");
let previewing = false;
let selected = false;
let screen = "cover";
let destination = "tracks";

function render(message = "") {
  for (const id of ["cover", "tracks", "notes"]) {
    byId(id).hidden = id !== screen;
  }
  byId("mode").textContent = previewing ? "访客预览" : "正在编辑";
  byId("board-label").textContent = screen === "cover" ? "封面画板" : targetNames[screen];
  byId("route").textContent = "封面 → " + targetNames[destination];
  byId("options").disabled = previewing || !selected;
  byId("run").disabled = !selected;
  byId("run").hidden = previewing;
  byId("edit").hidden = !previewing;
  byId("back").hidden = screen === "cover";
  byId("instruction").textContent = previewing
    ? "按封面按钮体验跳转。你可以返回封面，或回到编辑状态修改目的地。"
    : selected ? "选择目的地，然后运行预览。" : "先在封面上选择热点，查看它将打开哪张画板。";
  hotspot.textContent = previewing ? "打开" + targetNames[destination] : selected ? "已选中封面热点" : "选择封面热点";
  if (previewing) hotspot.removeAttribute("aria-pressed");
  else hotspot.setAttribute("aria-pressed", String(selected));
  byId("status").textContent = message;
}

hotspot.addEventListener("click", () => {
  if (previewing) {
    screen = destination;
    render("已打开" + targetNames[screen]);
    byId("back").focus();
  } else {
    selected = !selected;
    render(selected ? "热点已选中" : "已取消选择");
  }
});

byId("options").addEventListener("change", event => {
  if (!selected || previewing || !Object.hasOwn(targetNames, event.target.value)) return;
  destination = event.target.value;
  render("目的地已更新为" + targetNames[destination]);
});

byId("run").addEventListener("click", () => {
  previewing = true;
  render("预览已开始");
  hotspot.focus();
});

byId("back").addEventListener("click", () => {
  screen = "cover";
  render("已返回封面");
  hotspot.focus();
});

byId("edit").addEventListener("click", () => {
  previewing = false;
  screen = "cover";
  render("已保留连线，可修改目的地");
  hotspot.focus();
});

render();
