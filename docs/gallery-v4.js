
"use strict";
const $=s=>document.querySelector(s);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const a=(url,txt)=>{const n=el("a",null,txt);n.href=url;n.target="_blank";n.rel="noopener noreferrer";return n};
const validHttp=url=>{try{return ["http:","https:"].includes(new URL(url).protocol)}catch{return false}};
const categories={interface:"软件界面",experience:"交互流程",chart:"数据表达",diagram:"架构图",science:"科研绘图",presentation:"演示文档",graphic:"平面设计"};
const labels={capture:"原站操作实截 · 本站采集",pack:"上游原图 · 本地",upstream:"上游预览",related:"同项目相关图","local-file":"上游原图 · 本地",schematic:"结构示意 · 非原站图"};
const key="design-kit-ref-v3";let prefs={};try{const v=JSON.parse(localStorage.getItem(key)||"{}");if(v&&typeof v==="object"&&!Array.isArray(v))prefs=v}catch{}
let all=[],collection=[...document.querySelectorAll("[data-collection]")].some(tab => "#"+tab.dataset.collection===location.hash)?location.hash.slice(1):"modern",page=1,observer=null;const perPage=24,packCache=new Map();
const sourceSelect=$("#source"),categorySelect=$("#category"),typeSelect=$("#preview-type"),query=$("#q"),grid=$("#grid"),count=$("#count"),more=$("#more"),dialog=$("#viewer");
function schematic(v){
const W=480,H=300,ink="#53657e",lite="#dce4ef",blue="#5d87cf",green="#8aab9d",bg="#f5f7fb";
const rect=(x,y,w,h,fill=lite,stroke="none",r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const line=(x,y,X,Y,c=ink,w=2)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const text=(x,y,t,s=10,c=ink)=>'<text x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="'+s+'" fill="'+c+'">'+t+'</text>';
let s=rect(24,22,432,256,"white","#d5dce6",9);
function top(t){s+=rect(24,22,432,30,"#e8edf5","none",8)+text(39,41,t,10)}
function rows(x,y,w,n){for(let i=0;i<n;i++)s+=rect(x,y+i*26,w,16,i===1?"#dbe8fb":"#e8edf5")+rect(x+8,y+5+i*26,w*.48,5,"#a9bad0", "none",2)}
function graph(x,y,w,h){s+=line(x,y+h,x+w,y+h,"#b8c5d5",1)+line(x,y,x,y+h,"#b8c5d5",1);s+='<path d="M'+x+' '+(y+h*.8)+' L'+(x+w*.19)+' '+(y+h*.5)+' L'+(x+w*.36)+' '+(y+h*.66)+' L'+(x+w*.58)+' '+(y+h*.25)+' L'+(x+w*.75)+' '+(y+h*.42)+' L'+(x+w)+' '+(y+h*.12)+'" stroke="'+blue+'" stroke-width="3" fill="none"/>'}
if(["sidebar","nav","tree","detail","menu","combobox"].includes(v)){
top(v==="combobox"?"SEARCH / SELECT":v==="detail"?"MASTER / DETAIL":"NAVIGATION / FOCUS");
s+=rect(36,64,114,200,"#eef2f7");rows(46,79,94,6);s+=rect(164,64,278,200,"#fafbfd","#e6ebf2");
if(v==="combobox"){s+=rect(192,86,218,31,"white",blue)+text(203,106,"Search…",12);rows(192,128,218,4)}
else if(v==="menu"){rows(180,83,244,6);s+=rect(293,123,122,103,"white","#9aaec9");rows(305,135,98,3)}
else if(v==="detail"){rows(178,81,117,6);s+=rect(308,81,119,169,"#dce8f9");graph(322,108,90,95)}
else {rows(180,81,244,6)}
}else if(["board","tasks","check","steps"].includes(v)){
top(v==="steps"?"PROGRESS / STEP":v==="check"?"REVIEW / SUBMIT":"WORKFLOW / STATUS");
if(v==="board"){for(let i=0;i<3;i++){s+=rect(38+i*139,70,126,191,"#eef2f7");for(let j=0;j<3;j++)s+=rect(47+i*139,90+j*50,108,40,"white","#dce4ef")+rect(54+i*139,102+j*50,70,6,lite)}}
else if(v==="steps"){for(let i=0;i<4;i++){if(i<3)s+=line(94+i*96,130,190+i*96,130,blue);s+='<circle cx="'+(94+i*96)+'" cy="130" r="17" fill="'+(i<2?blue:lite)+'"/>';s+=text(90+i*96,134,String(i+1),12,i<2?"white":ink)}s+=rect(78,180,324,50,"#e9eef7")}
else {rows(49,76,382,5);s+=rect(335,222,96,27,blue)+text(354,239,"CONTINUE",10,"white")}
}else if(["overview","brush","charts","flow","polar"].includes(v)){
top(v==="brush"?"SELECT / LINK":v==="overview"?"OVERVIEW / DETAIL":"VISUAL ENCODING");
if(v==="overview"){graph(62,72,350,102);graph(62,198,350,49);s+=rect(154,196,134,54,"#a4bce6","none",2).replace("/>",' opacity=".35"/>')}
else if(v==="brush"){for(let i=0;i<26;i++){const x=64+(i*61)%340,y=82+(i*37)%145;s+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+(i%4===0?blue:"#c6d2e3")+'"/>'}s+=rect(154,107,118,94,"none",blue,1)}
else if(v==="flow"){s+=rect(52,104,78,55,blue)+rect(201,95,78,72,green)+rect(350,103,78,54,lite);s+=line(130,131,201,131,blue,8)+line(279,131,350,131,green,5)}
else if(v==="polar"){s+='<circle cx="240" cy="162" r="78" fill="#e9eff8"/><path d="M240 162 L240 77 A85 85 0 0 1 319 130 Z" fill="'+blue+'"/><path d="M240 162 L310 172 A72 72 0 0 1 246 234 Z" fill="'+green+'"/><path d="M240 162 L190 198 A61 61 0 0 1 187 131 Z" fill="#b6c9e6"/>'}
else {graph(48,80,176,145);for(let i=0;i<5;i++)s+=rect(270+i*29,226-[80,112,59,134,94][i],19,[80,112,59,134,94][i],i===3?blue:"#bbcde8", "none",2)}
}else if(["science","panels","colors","slide","poster","layout"].includes(v)){
top(v==="slide"?"PRESENTATION":v==="poster"?"COMPOSITION":v==="colors"?"COLOR ENCODING":"LAYOUT / FIGURE");
if(v==="colors"){for(let i=0;i<8;i++)s+=rect(49+i*48,107,48,45,["#e2e9f4","#c5d4ed","#a4bde4","#7c9fd6","#5785c7","#3a68ae","#2f5186","#243c63"][i],"none",0);for(let i=0;i<8;i++)s+=rect(49+i*48,175,48,45,["#bf8585","#cda0a0","#e1c2bc","#f1e7df","#e0e8ee","#b5cce1","#7d9fc4","#4e719d"][i],"none",0)}
else if(v==="poster"||v==="layout"){s+=rect(48,69,168,170,"#dbe5f3")+rect(67,91,105,12,ink)+rect(67,113,125,7,blue);s+='<circle cx="327" cy="144" r="64" fill="#c2d3ec"/>';s+=rect(267,221,118,7,ink)}
else if(v==="slide"){s+=rect(48,70,378,20,ink)+rect(48,99,238,7,blue);graph(65,126,210,104);rows(307,132,114,4)}
else {for(let i=0;i<4;i++){let x=45+(i%2)*201,y=68+Math.floor(i/2)*100;s+=rect(x,y,190,89,"#f4f7fb","#dce4ef")+text(x+8,y+15,String.fromCharCode(65+i));graph(x+22,y+20,145,56)}}
}
return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><rect width="480" height="300" fill="'+bg+'"/>'+s+'</svg>');
}
function fallbackVariant(r){return ({interface:"detail",experience:"tasks",chart:"charts",diagram:"flow",science:"science",presentation:"slide",graphic:"layout"})[r.category]||"layout"}
function pack(path){if(!packCache.has(path)){packCache.set(path,fetch(path).then(r=>{if(!r.ok)throw Error("preview pack "+r.status);return r.json()}).catch(e=>{packCache.delete(path);throw e}))}return packCache.get(path)}
async function imageSrc(r, thumbnail){const p=r.preview;if(thumbnail && p.thumbnail)return p.thumbnail;if(p.type==="pack"){const doc=await pack(p.pack),src=doc.images?.[p.asset]?.data_uri;if(!src||!/^data:image\/(?:png|webp|jpeg);base64,/.test(src))throw Error("missing preview");return src}if(p.type==="schematic")return schematic(p.variant);if(["local-file","capture"].includes(p.type))return p.url;if((p.type==="upstream"||p.type==="related")&&validHttp(p.url))return p.url;throw Error("invalid preview")}
async function loadPreview(r,img,tag,thumbnail=false){try{const src=await imageSrc(r,thumbnail);img.onerror=()=>{img.onerror=null;img.src=schematic(fallbackVariant(r));if(tag)tag.textContent="原图加载失败 · 结构示意";img.dataset.fallback="true"};img.src=src}catch{img.src=schematic(fallbackVariant(r));img.dataset.fallback="true";if(tag)tag.textContent="原图加载失败 · 结构示意"}}
function prefText(){const n=Object.keys(prefs).length;$("#pref-count").textContent=n+" 条本地反馈";$("#export").disabled=n===0}
function togglePref(r,choice,like,skip){if(prefs[r.id]?.choice===choice)delete prefs[r.id];else prefs[r.id]={asset_id:r.id,choice,scope:"this-reference",created_at:new Date().toISOString()};try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}like.setAttribute("aria-pressed",String(prefs[r.id]?.choice==="like"));skip.setAttribute("aria-pressed",String(prefs[r.id]?.choice==="skip"));prefText()}
function studyLink(r) {
  const studies = {
    "R7-PENPOT-boards": ["board-study.html", "体验本站画板原型 →"],
    "R8-PLOS-heatmaps": ["figure-study.html", "进入读图实验 →"]
  };
  let study = studies[r.id];
  if (r.batch === "v0.9" && r.paper) {
    const params = new URLSearchParams({[r.paper.journal.toLowerCase()]: r.id});
    study = ["journal-figures.html?" + params, "对照阅读这幅图 →"];
  }
  if (!study) return null;
  const link = el("a", null, study[1]);
  link.href = study[0];
  return link;
}
function evidence(r) {
  const parts = [];
  if (r.era) parts.push(r.era);
  if (["source-image-visually-reviewed", "visual-inspected"].includes(r.review)) parts.push("有逐图观察记录");
  if (r.motion_url) parts.push("附原站操作录像");
  return parts.join(" · ");
}
function sourceAction(r, label) {
  return a(r.operation?.url || r.url, label);
}
function noticeLink(r) {
  const link = el("a", null, "本站署名与修改说明");
  link.href = r.notice;
  return link;
}
function show(r) {
  $("#viewer-title").textContent = r.title;
  const caption = el("span", null, r.creator + " / " + labels[r.preview.type]);
  $("#viewer-caption").replaceChildren(caption);
  const frame = $("#viewer-img");
  const img = el("img");
  img.alt = r.title;
  img.referrerPolicy = "no-referrer";
  frame.replaceChildren(img);
  const foot = $("#viewer-foot");
  foot.replaceChildren();
  if (r.operation) {
    const controls = el("div", "capture-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "查看实测操作状态");
    for (const state of r.operation.states) {
      const button = el("button", null, state.label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(state.url === r.preview.url));
      button.onclick = () => {
        for (const item of controls.children) item.setAttribute("aria-pressed", String(item === button));
        img.alt = r.title + " · " + state.label;
        img.src = state.url;
      };
      controls.append(button);
    }
    img.alt = r.title + " · " + r.operation.states.find(state => state.url === r.preview.url).label;
    foot.append(controls, el("span", null, r.operation.steps.join(" ")));
  }
  loadPreview(r, img, caption);
  foot.append(sourceAction(r, r.kind === "demo" ? "前往原站体验 ↗" : "查看原始资料 ↗"));
  if (r.source_file && validHttp(r.source_file)) foot.append(a(r.source_file, "上游图像 ↗"));
  if (r.license_url && validHttp(r.license_url)) foot.append(a(r.license_url, "许可与权利 ↗"));
  if (r.notice) foot.append(noticeLink(r));
  if (r.motion_url && validHttp(r.motion_url)) foot.append(a(r.motion_url, "原站操作录像 ↗"));
  foot.append(el("span", null, r.rights || "未完成素材权利核查。"));
  const study = studyLink(r);
  if (study) foot.append(study);
  dialog.showModal();
}
function card(r){const art=el("article","card"),preview=el("button","preview");preview.type="button";preview.dataset.type=r.preview.type;preview.setAttribute("aria-label","放大 "+r.title);const img=el("img");img.alt=r.title+" — "+labels[r.preview.type];img.decoding="async";img.loading="lazy";img.referrerPolicy="no-referrer";const tag=el("span","preview-label",labels[r.preview.type]);preview.append(img,tag);preview.addEventListener("click",()=>show(r));const body=el("div","body"),top=el("div","topline");top.append(el("span",null,r.creator),el("span",null,categories[r.category]||r.category));const title=el("h2",null,r.title),desc=el("p","description",r.learn);const actions=el("div","actions");actions.append(sourceAction(r,r.kind==="demo"?"原站体验 ↗":"原站资料 ↗"));const like=el("button",null,"值得参考"),skip=el("button",null,"不适合我");like.type=skip.type="button";like.setAttribute("aria-pressed",String(prefs[r.id]?.choice==="like"));skip.setAttribute("aria-pressed",String(prefs[r.id]?.choice==="skip"));like.onclick=()=>togglePref(r,"like",like,skip);skip.onclick=()=>togglePref(r,"skip",like,skip);actions.append(like,skip);const details=el("details","detail"),summary=el("summary",null,"出处与使用边界");details.append(summary,el("p",null,r.id+" · "+(r.style||"基础研究参考")),el("p",null,r.rights||"未完成素材权利核查。"));if(r.source_file&&validHttp(r.source_file))details.append(a(r.source_file,"原始预览文件 ↗"));if(r.license_url&&validHttp(r.license_url)){details.append(el("p",null,""),a(r.license_url,"来源许可 ↗"))}if(r.motion_url&&validHttp(r.motion_url)){details.append(el("p",null,""),a(r.motion_url,"原站操作录像 ↗"));}if(r.notice)details.append(el("p",null,""),noticeLink(r));
if(r.operation){
  details.append(el("p",null,r.operation.tested_on+" · "+r.operation.environment),el("p",null,r.operation.steps.join(" ")),a(r.url,"上游模式说明 ↗"));
}else if(r.kind==="demo"){
  details.append(el("p",null,"提供上游体验入口，独立任务验证待补。"));
}
const note=evidence(r);if(note)details.append(el("p",null,note));const study=studyLink(r);if(study)actions.prepend(study);body.append(top,title,desc,actions,details);art.append(preview,body);if(observer){preview._load=()=>loadPreview(r,img,tag,true);observer.observe(preview)}else loadPreview(r,img,tag,true);return art}
function roundRobin(xs){const groups=new Map();for(const r of xs){if(!groups.has(r.creator))groups.set(r.creator,[]);groups.get(r.creator).push(r)}const out=[];while(groups.size){for(const [k,v] of groups){out.push(v.shift());if(!v.length)groups.delete(k)}}return out}
function visible(){const needle=query.value.trim().toLowerCase(),cat=categorySelect.value,src=sourceSelect.value,type=typeSelect.value;return all.filter(r=>(collection==="all"||r.batch&&collection==="batch-"+r.batch.replace(".","")||collection==="batch-v07"&&r.id.startsWith("R7-")||collection==="demos"&&r.kind==="demo"||collection==="liked"&&prefs[r.id]?.choice==="like"||r.collection===collection)&&(!cat||r.category===cat)&&(!src||r.creator===src)&&(!type||type==="original"&&r.preview.type!=="schematic"||type==="local"&&["pack","local-file"].includes(r.preview.type)||r.preview.type===type)&&(!needle||[r.title,r.creator,r.learn,r.style,r.category,r.id,r.paper?.journal,r.paper?.article_title,r.paper?.doi].join(" ").toLowerCase().includes(needle)))}
function render(reset=true){if(reset)page=1;if(observer)observer.disconnect();observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);e.target._load?.()}},{rootMargin:"240px"}):null;const rows=roundRobin(visible());grid.replaceChildren();for(const r of rows.slice(0,page*perPage))grid.append(card(r));if(!rows.length)grid.append(el("div","empty","没有匹配的条目。试试其他类别或关键词。"));count.textContent=rows.length+" 个匹配 / "+all.length+" 个条目";more.hidden=rows.length<=page*perPage;more.textContent="继续浏览 · "+Math.max(0,rows.length-page*perPage)+" 个剩余";for(const b of document.querySelectorAll("[data-collection]"))b.setAttribute("aria-pressed",String(b.dataset.collection===collection));prefText()}
function options(node,values){for(const [value,label] of values){const op=el("option",null,label);op.value=value;node.append(op)}}
async function init(){try{const res=await fetch("catalog.json",{cache:"no-cache"});if(!res.ok)throw Error("catalog "+res.status);const data=await res.json();all=data.records;if(!Array.isArray(all)||all.some(r=>!r.id||!r.preview||!r.collection))throw Error("invalid catalog");$("#stat-total").textContent=all.length;$("#stat-modern").textContent=all.filter(r=>r.collection==="modern").length;$("#stat-local").textContent=all.filter(r=>["pack","local-file"].includes(r.preview.type)).length;options(categorySelect,Object.entries(categories));options(sourceSelect,[...new Set(all.map(r=>r.creator))].sort().map(x=>[x,x]));function selectCollection(value) {
  collection = value;
  sourceSelect.value = categorySelect.value = typeSelect.value = query.value = "";
  render();
}
function choose(value) {
  selectCollection(value);
  const url = new URL(location.href);
  if (value.startsWith("batch-")) url.hash = value;
  else if (url.hash.startsWith("#batch-")) url.hash = "";
  if (url.href !== location.href) history.replaceState(null, "", url);
}
for (const tab of document.querySelectorAll("[data-collection]")) {
  tab.onclick = () => choose(tab.dataset.collection);
}
window.addEventListener("hashchange", () => {
  const tab = [...document.querySelectorAll("[data-collection]")].find(node => "#" + node.dataset.collection === location.hash);
  if (tab) selectCollection(tab.dataset.collection);
  else if (!location.hash) selectCollection("modern");
});
$("#batch-link").addEventListener("click", e => {
  e.preventDefault();
  const tab = document.querySelector('[data-collection="' + e.currentTarget.hash.slice(1) + '"]');
  tab.click();
  tab.focus();
  document.getElementById("catalog").scrollIntoView({block:"start"});
});for(const node of [categorySelect,sourceSelect,typeSelect])node.addEventListener("change",()=>render());query.addEventListener("input",()=>render());more.addEventListener("click",()=>{page++;render(false)});$("#clear").addEventListener("click",()=>{choose("all")});$("#close-viewer").onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});$("#export").onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({private:true,records:Object.values(prefs)},null,2)],{type:"application/json"}));const download=el("a");download.href=url;download.download="design-kit-reference-feedback.json";download.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};render()}catch(e){grid.replaceChildren(el("div","error","资源索引加载失败。请使用 GitHub Pages 地址或在本地通过 HTTP 服务打开；不要直接用 file:// 打开新版首页。"));count.textContent=String(e.message)}}
init();
