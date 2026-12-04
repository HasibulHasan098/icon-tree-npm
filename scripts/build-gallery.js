// Builds a self-contained gallery page for a converted variant.
// Usage: node scripts/build-gallery.js [icons-folder] [output.html]
const fs = require("fs");
const path = require("path");

const dir = path.resolve(process.argv[2] || "./icons-duotone");
const out = path.resolve(process.argv[3] || "./gallery-duotone.html");
const title = path.basename(dir).replace("icons-", "");

const data = {};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  data[f.replace(/\.json$/, "")] = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Icon Tree ${title} gallery</title>
<style>
:root{--bg:#f6f3ee;--card:#fff;--fg:#2b2823;--mut:#8a8478}
@media(prefers-color-scheme:dark){:root{--bg:#1d1b18;--card:#27241f;--fg:#ece7de;--mut:#8f887b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:14px system-ui,sans-serif}
header{position:sticky;top:0;z-index:2;background:var(--bg);padding:14px 16px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
h1{font-size:16px;margin:0 8px 0 0}
input[type=search]{flex:1;min-width:160px;padding:8px 12px;border-radius:999px;border:1px solid var(--mut);background:var(--card);color:var(--fg)}
label{display:flex;gap:6px;align-items:center;color:var(--mut)}
#grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;padding:0 16px 24px}
.c{background:var(--card);border-radius:18px;padding:14px 6px 8px;text-align:center;cursor:pointer}
.i{margin:0 auto;width:var(--s,48px);height:var(--s,48px)}
.n{margin-top:8px;font-size:11px;color:var(--mut);word-break:break-all}
</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
</head><body>
<header><h1>${title} icons <span id="count" style="color:var(--mut);font-weight:400"></span></h1>
<input id="q" type="search" placeholder="Search icons…">
<label>Color <input id="col" type="color" value="#2477d4"></label>
<label>Size <input id="sz" type="range" min="24" max="96" value="48"></label>
<label><input id="loop" type="checkbox"> Loop all</label></header>
<div id="grid"></div>
<script>
const DATA=${JSON.stringify(data)};
const grid=document.getElementById('grid'),q=document.getElementById('q'),col=document.getElementById('col'),sz=document.getElementById('sz'),loop=document.getElementById('loop');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).concat(1);
function recolor(j,c){const o=JSON.parse(JSON.stringify(j)),a=hex(c);
 (function w(l){for(const s of l){if((s.ty==='fl'||s.ty==='st')&&s.c&&s.c.k)s.c.k=a;if(s.it)w(s.it);if(s.shapes)w(s.shapes)}})(o.layers);return o}
const anims=new Map();
const io=new IntersectionObserver(es=>{for(const e of es){const el=e.target;
 if(e.isIntersecting&&!anims.has(el)){const a=lottie.loadAnimation({container:el.querySelector('.i'),renderer:'svg',loop:loop.checked,autoplay:false,animationData:recolor(DATA[el.dataset.n],col.value)});a.goToAndStop(a.totalFrames-1,true);anims.set(el,a)}
 else if(!e.isIntersecting&&anims.has(el)){anims.get(el).destroy();anims.delete(el)}}},{rootMargin:'200px'});
function render(){for(const a of anims.values())a.destroy();anims.clear();io.disconnect();grid.innerHTML='';
 const t=q.value.trim().toLowerCase(),names=Object.keys(DATA).filter(n=>n.toLowerCase().includes(t));
 document.getElementById('count').textContent='('+names.length+')';
 for(const n of names){const c=document.createElement('div');c.className='c';c.dataset.n=n;c.innerHTML='<div class="i"></div><div class="n"></div>';c.querySelector('.n').textContent=n;
  c.onmouseenter=c.onclick=()=>{const a=anims.get(c);if(a){a.loop=false;a.goToAndPlay(0,true)}};grid.append(c);io.observe(c)}}
sz.oninput=()=>grid.style.setProperty('--s',sz.value+'px');
col.oninput=loop.onchange=render;q.oninput=render;render();
</script></body></html>`;
fs.writeFileSync(out, html);
console.log(`Wrote ${out} (${(html.length / 1048576).toFixed(1)} MB, ${Object.keys(data).length} icons)`);
