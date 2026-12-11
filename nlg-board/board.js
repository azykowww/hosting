"use strict";
const byId = id => document.getElementById(id);
const map = byId("map"), world = byId("world"), viewer = byId("viewer");
const main = {el:byId("main"),x:0,y:0};
const nodes = [main];
let camera = {x:0,y:0,z:1}, layer = 2;
const windows = new Map();
const savedKey = "vector-board-layout-v1";

function openCase(index) {
  const item = cases[index];
  byId("modalBar").firstElementChild.textContent = (index+1).toString().padStart(2,"0")+" / "+item.type;
  for (const frame of windows.values()) frame.hidden = true;
  if (!windows.has(index)) {
    const frame = document.createElement("iframe");
    frame.src = "chat.html?case="+index;
    frame.title = item.title;
    viewer.append(frame);
    windows.set(index,frame);
  }
  windows.get(index).hidden = false;
  viewer.showModal();
}
cases.forEach((item,index)=>{
  const el = document.createElement("button");
  el.className = "node paper "+item.color;
  el.innerHTML = '<div class="meta">0'+(index+1)+' / '+item.type+'<span>'+item.status+'</span></div><strong>'+item.title+'</strong>'+item.summary+'<div class="visual">'+item.visual+'</div>';
  el.title = "Дважды нажмите, чтобы открыть";
  world.append(el);
  nodes.push({...item,el,index});
  el.addEventListener("click",event=>{if(event.detail===0) openCase(index)});
});
const initial = nodes.map(({x,y})=>({x,y}));
function save() {
  try {localStorage.setItem(savedKey, JSON.stringify({points:nodes.map(({x,y})=>[x,y]),folded:byId("live").hidden}))} catch {}
}
function setFold(value) {
  byId("live").hidden = value;
  byId("mini").hidden = !value;
}
try {
  const saved = JSON.parse(localStorage.getItem(savedKey));
  if (saved?.points?.length === nodes.length && saved.points.every(p=>Number.isFinite(p[0])&&Number.isFinite(p[1]))) {
    nodes.forEach((node,i)=>{[node.x,node.y]=saved.points[i]});
    setFold(!!saved.folded);
  }
} catch {}

const svg = byId("threads");
function shape(tag,attributes) {
  const element = document.createElementNS(svg.namespaceURI,tag);
  for(const [key,value] of Object.entries(attributes)) element.setAttribute(key,value);
  svg.append(element);
  return element;
}
const edges = [
  [0,1,"#86ddbb"],[1,2,"#bfa3ff"],[0,3,"#ffad75"],[2,3,"#ffad75",true],
  [0,4,"#c0a3ff",true],[4,5,"#86ddbb",true],[0,6,"#ffad75",true],[5,6,"#ffc18d",true],
  [0,2,"#ccaefe"],[0,5,"#86ddbb",true]
].map(([a,b,color,dashed])=>({
  a:nodes[a],b:nodes[b],
  path:shape("path",{fill:"none",stroke:color,"stroke-width":3,"stroke-linecap":"round","stroke-dasharray":dashed?"8 8":"none"}),
  pins:[0,1].map(()=>shape("circle",{r:7,fill:color,stroke:"#18252b","stroke-width":2}))
}));
// Intersect the line of centres with each card in its own coordinate system.
function endpoint(a,b) {
  const dx=b.x-a.x,dy=b.y-a.y;
  const factor=1/Math.max(Math.abs(dx)*2/a.w,Math.abs(dy)*2/a.h,0.00001);
  return {x:a.x+dx*factor,y:a.y+dy*factor};
}
function layout() {
  for(const n of nodes) {
    n.w=n.el.offsetWidth;n.h=n.el.offsetHeight;
    n.el.style.transform='translate('+(n.x-n.w/2)+'px,'+(n.y-n.h/2)+'px)';
  }
  for(const {a,b,path,pins} of edges) {
    const start=endpoint(a,b),end=endpoint(b,a);
    const sag=Math.min(100,Math.hypot(end.x-start.x,end.y-start.y)*.17);
    const midX=(start.x+end.x)/2, midY=(start.y+end.y)/2+sag;
    path.setAttribute("d",['M',start.x,start.y,'Q',midX,midY,end.x,end.y].join(" "));
    [start,end].forEach((point,i)=>{
      pins[i].setAttribute("cx",point.x);
      pins[i].setAttribute("cy",point.y);
    });
  }
}
function draw() {
  const {x,y,z}=camera;
  world.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
  const step = 32*z*Math.max(1,Math.ceil(.4/z));
  map.style.backgroundSize=step+'px '+step+'px';
  map.style.backgroundPosition=x+'px '+y+'px';
  byId("scale").textContent=Math.round(z*100)+"%";
}
function fit(items=nodes) {
  const left=Math.min(...items.map(n=>n.x-n.w/2)),right=Math.max(...items.map(n=>n.x+n.w/2));
  const top=Math.min(...items.map(n=>n.y-n.h/2)),bottom=Math.max(...items.map(n=>n.y+n.h/2));
  const z=Math.min(1.25,(innerWidth-32)/(right-left+48),Math.max(100,innerHeight-126)/(bottom-top+20));
  camera={x:innerWidth/2-(left+right)*z/2,y:innerHeight/2-(top+bottom)*z/2,z};
  draw();
}
function zoom(target,x=innerWidth/2,y=innerHeight/2) {
  const z=Math.max(.005,Math.min(3,target));
  camera.x=x-(x-camera.x)*z/camera.z;
  camera.y=y-(y-camera.y)*z/camera.z;
  camera.z=z;draw();
}
function toggle() {
  setFold(!byId("live").hidden);
  layout();save();
  if (!byId("live").hidden) fit([main]);
}
byId("fold").onclick=toggle;
byId("mini").onclick=event=>{if(!event.detail) toggle()};
byId("grip").onclick=event=>{if(!event.detail) toggle()};
byId("fit").onclick=()=>fit();
byId("focus").onclick=()=>{setFold(false);layout();fit([main]);save()};
byId("less").onclick=()=>zoom(camera.z/1.25);
byId("more").onclick=()=>zoom(camera.z*1.25);
byId("scale").onclick=()=>zoom(1);
byId("help").onclick=()=>byId("tips").showModal();
byId("reset").onclick=()=>{
  nodes.forEach((node,i)=>{Object.assign(node,initial[i]);node.el.style.zIndex=""});
  setFold(false);layout();fit();save();byId("tips").close();
};
for(const dialog of [viewer,byId("tips")]) {
  dialog.querySelector("button").onclick=()=>dialog.close();
  dialog.addEventListener("click",event=>{
    if(event.target===dialog && !dialog.matches(":hover")) dialog.close();
    else if(event.target===dialog) {
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();
    }
  });
}
let lastBar=0;
byId("modalBar").onpointerup=event=>{
  if(event.target.closest("button")) return;
  if(performance.now()-lastBar<350) viewer.close();
  lastBar=performance.now();
};
window.addEventListener("message",event=>{
  if(event.data==="close-view" && [...windows.values()].some(f=>!f.hidden&&f.contentWindow===event.source)) viewer.close();
});
map.addEventListener("wheel",event=>{
  event.preventDefault();
  const amount=event.deltaY*(event.deltaMode===1?16:1);
  zoom(camera.z*Math.exp(-amount*(event.ctrlKey?.009:.0015)),event.clientX,event.clientY);
},{passive:false});

let gesture=null, previousTap=null, singleTimer;
const pointers=new Map();
const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
function pinch() {
  const [a,b]=pointers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,length:Math.max(1,distance(a,b))};
}
map.addEventListener("pointerdown",e=>{
  if(e.button!==0 || e.target.closest("#fold")) return;
  map.setPointerCapture(e.pointerId);
  const start={x:e.clientX,y:e.clientY};
  pointers.set(e.pointerId,start);
  if(pointers.size>1) {
    gesture={pinch:pinch(),moved:true};
    previousTap=null;
    return;
  }
  const node=nodes.find(n=>n.el.contains(e.target));
  if(node) node.el.style.zIndex=++layer;
  gesture={node,start,origin:{x:(node||camera).x,y:(node||camera).y},moved:false};
});
map.addEventListener("pointermove",e=>{
  if(!gesture || !pointers.has(e.pointerId)) return;
  const point={x:e.clientX,y:e.clientY};
  pointers.set(e.pointerId,point);
  if(gesture.pinch) {
    if(pointers.size<2) return;
    const prev=gesture.pinch,next=pinch();
    camera.x+=next.x-prev.x;camera.y+=next.y-prev.y;
    zoom(camera.z*next.length/prev.length,next.x,next.y);
    gesture.pinch=next;return;
  }
  const {start,origin,node}=gesture;
  if(!gesture.moved && distance(start,point)<4) return;
  gesture.moved=true;
  document.body.classList.add("dragging");
  const target=node||camera,ratio=node?camera.z:1;
  target.x=origin.x+(point.x-start.x)/ratio;
  target.y=origin.y+(point.y-start.y)/ratio;
  if(node) layout();else draw();
});
function finish(e) {
  if(!pointers.delete(e.pointerId)||!gesture||pointers.size) return;
  document.body.classList.remove("dragging");
  const {node,start,moved}=gesture;
  gesture=null;
  if(!moved && node && e.type==="pointerup") {
    const now=performance.now();
    if(previousTap?.node===node && now-previousTap.time<380 && distance(start,previousTap.start)<24) {
      clearTimeout(singleTimer);
      previousTap=null;
      if(node===main) toggle();else openCase(node.index);
    } else {
      previousTap={node,start,time:now};
      if(node===main && !byId("live").hidden) {
        clearTimeout(singleTimer);
        singleTimer=setTimeout(()=>byId("live").querySelector("iframe").contentWindow.postMessage("overview","*"),390);
      }
    }
  } else previousTap=null;
  if(moved) save();
}
for(const type of ["pointerup","pointercancel","lostpointercapture"]) map.addEventListener(type,finish);
window.addEventListener("resize",()=>fit());
layout();fit();
