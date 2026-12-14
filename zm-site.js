/* Zayne Miller site — loaded by one line in a Carrd Embed:
   <script src="https://zaynemillerart-max.github.io/zaynemillerart.github.io/zm-site.js"></script>
   Edit the CONTENT block below, upload this file to GitHub again, and the site updates (allow a few minutes). */
(function(){
if(document.getElementById('zm'))return;
var f=document.createElement('link');f.rel='stylesheet';f.href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400&display=swap";document.head.appendChild(f);
document.body.insertAdjacentHTML('beforeend',"<style>\n/* VOICE quiet, confident, a director's reel: the work does the talking\n   IDEA a film leader: grain and timecode first, then a white screening room\n   PICTURE one strong still on the about page; stills everywhere else\n   COLOUR and TYPE white / near-black, links underlined; Instrument Sans + IBM Plex Mono for metadata\n   LAYOUT name top left, nav top right, one centred column per page */\n#zm{--bg:#ffffff;--ink:#111110;--mute:#6d6c68;--line:#111110;color-scheme:light;min-height:100vh;background:var(--bg);color:var(--ink);font:15px/1.6 \"Instrument Sans\",system-ui,sans-serif;letter-spacing:.02em;overflow-x:clip;text-align:left}\n#zm *{box-sizing:border-box;min-width:0}\n#zm p,#zm h1,#zm ul,#zm figure,#zm dl,#zm dd{margin:0;padding:0}\n#zm img{max-width:none;border-radius:0;box-shadow:none}\n#zm.carrd{position:fixed;inset:0;z-index:10000;overflow-y:auto;-webkit-overflow-scrolling:touch}\nbody:has(#zm.carrd){overflow:hidden}\n#zm a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}\n#zm a:hover{opacity:.6}\n#zm .mono{font:12.5px/1.7 \"IBM Plex Mono\",ui-monospace,monospace;letter-spacing:.04em}\n#zm button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}\n#zm :focus-visible{outline:1px solid var(--ink);outline-offset:4px}\n@media (prefers-reduced-motion:reduce){#zm *,#zm *::before,#zm *::after{animation:none!important;transition:none!important}}\n</style>\n<div id=\"zm\">\n\n<!-- ============ LOADER ============ -->\n<style>\n#zm #loader{position:fixed;inset:0;z-index:50;background:#0a0a09;color:#ecebe7;cursor:default;transition:opacity .9s ease}\n#zm #loader.gone{opacity:0;pointer-events:none}\n#zm #loader canvas,#zm #loader video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#zm #loader video{opacity:0;transition:opacity 1s}#zm #loader video.on{opacity:1}\n#zm #loader .hud{position:absolute;inset:auto 0 0 0;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding:22px max(4vw,18px);text-shadow:0 1px 8px rgba(0,0,0,.55)}\n#zm #tc{white-space:pre}\n#zm #loader .name{font-size:15px;letter-spacing:.32em}\n#zm #enter{min-height:44px;padding:0 4px;font:12.5px \"IBM Plex Mono\",monospace;letter-spacing:.2em;opacity:0;transition:opacity .6s}\n#zm #loader.ready #enter{opacity:1;animation:zm-pulse 2.4s ease-in-out infinite}\n#zm #loader.ready{cursor:pointer}\n@keyframes zm-pulse{50%{opacity:.35}}\n@media(max-width:600px){#zm #loader .hud{flex-direction:column;align-items:flex-start}}\n</style>\n<div id=\"loader\" role=\"dialog\" aria-label=\"Loading\">\n  <canvas id=\"grain\"></canvas>\n  <video id=\"introVid\" muted loop playsinline preload=\"auto\"></video>\n  <div class=\"hud\">\n    <div><div class=\"name\">ZAYNE MILLER</div><div class=\"mono\" id=\"tc\">&nbsp;</div></div>\n    <div class=\"mono\" id=\"prog\">loading 0%</div>\n    <button id=\"enter\" type=\"button\">ENTER</button>\n  </div>\n</div>\n\n<!-- ============ HEADER ============ -->\n<style>\n#zm header{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:10px 40px;padding:30px max(3vw,18px) 0}\n#zm .brand{font-size:16px;letter-spacing:.3em;text-decoration:none;white-space:nowrap}\n#zm nav{display:flex;gap:6px 36px;flex-wrap:wrap}\n#zm nav a{text-decoration:none;padding:6px 0;border-bottom:1px solid transparent}\n#zm nav a[aria-current=page]{border-bottom-color:var(--line)}\n#zm main{min-height:calc(100vh - 140px)}\n#zm .view{display:none;padding:clamp(40px,9vh,110px) max(5vw,18px) 60px;animation:zm-in .5s ease}\n#zm .view.on{display:block}\n@keyframes zm-in{from{opacity:0}}\n#zm footer{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:8px 24px;padding:24px max(3vw,18px) 30px;color:var(--mute)}\n#zm footer a{color:var(--ink)}\n</style>\n<header>\n  <a class=\"brand\" href=\"#about\">ZAYNE MILLER</a>\n  <nav class=\"mono\" aria-label=\"Main\">\n    <a href=\"#about\" data-nav=\"about\">about</a>\n    <a href=\"#works\" data-nav=\"works\">selected works</a>\n    <a href=\"#scrapbook\" data-nav=\"scrapbook\">scrapbook</a>\n  </nav>\n</header>\n\n<main>\n<!-- ============ ABOUT (landing) ============ -->\n<style>\n#zm .about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(28px,6vw,96px);align-items:center;max-width:1080px;margin:0 auto}\n#zm .about figure{margin:0;justify-self:end;width:min(100%,400px)}\n#zm .about img{display:block;width:100%;aspect-ratio:640/784;object-fit:cover;background:#1b1a18}\n#zm .about figcaption{margin-top:8px;color:var(--mute)}#zm .about figcaption:empty{display:none}\n#zm .bio{font-size:clamp(17px,1.6vw,19px);line-height:1.55;letter-spacing:.06em;max-width:31em;text-wrap:pretty}\n#zm .bio p{margin:0 0 1.2em}\n#zm .contact a{margin-right:1.1em}\n#zm .draft{color:var(--mute);margin-top:28px}\n@media(max-width:760px){#zm .about{grid-template-columns:1fr}#zm .about figure{justify-self:start;width:min(100%,340px)}}\n</style>\n<section class=\"view\" id=\"v-about\" aria-label=\"About\">\n  <div class=\"about\">\n    <figure><img id=\"heroImg\" alt=\"Film still: a shadow falling across a crosswalk\"><figcaption class=\"mono\"></figcaption></figure>\n    <div>\n      <div class=\"bio\" id=\"bio\"></div>\n      <div class=\"bio contact\" id=\"contact\"></div>\n      \n    </div>\n  </div>\n</section>\n\n<!-- ============ SELECTED WORKS ============ -->\n<style>\n#zm .works{display:grid;grid-template-columns:minmax(0,230px) minmax(0,230px) minmax(0,1fr);gap:clamp(24px,4vw,64px);max-width:1180px;margin:0 auto}\n#zm .col h2{font-weight:400;color:var(--mute);margin:0 0 6px}\n#zm .list{list-style:none;margin:0;padding:0}\n#zm .list a{display:block;text-decoration:none;padding:12px 0 14px}\n#zm .list .t{display:inline;border-bottom:1px solid var(--line);padding-bottom:2px}\n#zm .list .c{display:block;color:var(--mute);margin-top:4px}\n#zm .peek{position:sticky;top:30px;align-self:start;margin-top:32px;aspect-ratio:16/9;border:1px solid var(--line);overflow:hidden}\n#zm .peek img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#zm .peek #peekImg{opacity:0;transition:opacity .25s}\n#zm .peek img.on{opacity:1}\n@media(max-width:1000px){#zm .works{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#zm .peek{grid-column:1/-1;grid-row:1;max-width:560px;margin-top:0}}\n@media(max-width:600px){#zm .works{grid-template-columns:1fr}#zm .peek{display:none}#zm .list a{padding:10px 0}}\n</style>\n<section class=\"view\" id=\"v-works\" aria-label=\"Selected works\">\n  <div class=\"works\">\n    <div class=\"col\"><h2 class=\"mono\">personal</h2><ul class=\"list mono\" id=\"listP\"></ul></div>\n    <div class=\"col\"><h2 class=\"mono\">commercial</h2><ul class=\"list mono\" id=\"listC\"></ul></div>\n    <div class=\"peek\" aria-hidden=\"true\"><img id=\"peekDefault\" alt=\"\"><img id=\"peekImg\" alt=\"\"></div>\n  </div>\n</section>\n\n<!-- ============ FILM PAGE ============ -->\n<style>\n#zm .film{display:grid;grid-template-columns:110px minmax(0,760px) 110px;justify-content:center;gap:0 clamp(12px,3vw,40px);align-items:start}\n#zm .step{align-self:center;justify-self:center;min-height:44px;display:flex;align-items:center;text-decoration:none}\n#zm .player{position:relative;aspect-ratio:16/9;background:#111;overflow:hidden}\n#zm .player img,#zm .player iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}\n#zm .play{position:absolute;inset:0;display:grid;place-items:center;color:#fff;text-decoration:none;background:linear-gradient(transparent 55%,rgba(0,0,0,.35))}\n#zm .play span{width:68px;height:68px;border-radius:50%;border:1px solid rgba(255,255,255,.85);display:grid;place-items:center;backdrop-filter:blur(3px)}\n#zm .play span::before{content:\"\";border-left:15px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:4px}\n#zm .meta{grid-column:2;padding-top:48px;max-width:640px}\n#zm .meta h1{font-size:17px;font-weight:600;letter-spacing:.08em;margin:0 0 14px;text-wrap:balance}\n#zm .meta h1 .yr{font-weight:400}\n#zm .meta p{margin:0 0 12px}\n#zm .credBtn{display:flex;gap:10px;align-items:center;min-height:44px;margin-top:6px}\n#zm .credBtn i{font-style:normal;display:inline-block;width:14px;transition:transform .25s}\n#zm .credBtn[aria-expanded=true] i{transform:rotate(45deg)}\n#zm .creds{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}\n#zm .creds.open{grid-template-rows:1fr}\n#zm .creds>div{overflow:hidden}\n#zm .creds dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 24px;margin:6px 0 10px}\n#zm .creds dt{color:var(--mute)}#zm .creds dd{margin:0}\n@media(max-width:760px){#zm .film{grid-template-columns:1fr 1fr}#zm .player{grid-column:1/-1;grid-row:1}#zm .step{grid-row:2;padding-top:10px}#zm .step.prev{justify-self:start}#zm .step.next{justify-self:end}#zm .meta{grid-column:1/-1;padding-top:28px}}\n</style>\n<section class=\"view\" id=\"v-film\" aria-label=\"Film\">\n  <div class=\"film\" id=\"film\"></div>\n</section>\n\n<!-- ============ SCRAPBOOK ============ -->\n<style>\n#zm .scrap{display:flex;flex-direction:column;align-items:center;gap:14px}\n#zm .flip{width:min(100%,620px);aspect-ratio:16/9;position:relative;cursor:pointer;background:#111}\n#zm .flip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#zm .cap{display:flex;justify-content:space-between;width:min(100%,620px);gap:16px;color:var(--mute)}\n#zm .cap b{font-weight:400;color:var(--ink)}\n#zm .tools{display:flex;gap:28px}#zm .tools button{min-height:44px;text-decoration:underline;text-underline-offset:4px}\n#zm .grid{display:none;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;width:100%;max-width:1100px}\n#zm .grid.on{display:grid}\n#zm .grid figure{margin:0}#zm .grid img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}\n#zm .grid figcaption{color:var(--mute);margin-top:4px}\n#zm .note{color:var(--mute);max-width:620px;text-align:center}\n</style>\n<section class=\"view\" id=\"v-scrapbook\" aria-label=\"Scrapbook\">\n  <div class=\"scrap\">\n    <div class=\"flip\" id=\"flip\" role=\"img\" aria-label=\"Rapid slideshow of stills; click to pause\"><img id=\"flipImg\" alt=\"\"></div>\n    <div class=\"cap mono\"><span id=\"flipCap\"></span><span id=\"flipN\"></span></div>\n    <div class=\"tools mono\"><button id=\"pauseBtn\" type=\"button\">pause</button><button id=\"indexBtn\" type=\"button\">index</button></div>\n    <div class=\"grid mono\" id=\"grid\"></div>\n    <p class=\"note mono\" id=\"inspoNote\">Inspiration slots are empty: add other artists' stills, with their name, to the INSPIRATION list in the script and they'll mix into the loop.</p>\n  </div>\n</section>\n</main>\n\n<footer class=\"mono\">\n  <span id=\"foot\"></span>\n</footer>\n\n</div>");
})();
{
/* ---------- CONTENT: edit everything here ---------- */
const CONTACT = {
  email: 'zaynemillerart@gmail.com',
  instagram: 'https://instagram.com/filmsbyzayne',
  youtube: 'https://www.youtube.com/@STILLLATENT'
};
// Optional: drop a short, slow, textured clip next to index.html named intro.mp4
// and the loader plays it; without it, the loader animates your own stills.
const INTRO_VIDEO = 'intro.mp4';

// Where images load from. './' = next to this file (GitHub Pages or any host).
// The Carrd version uses your GitHub Pages address instead.
const IMG_BASE = 'https://zaynemillerart-max.github.io/zaynemillerart.github.io/';
// Your portfolio stills already in the repo: "PORTFOLIO00 Large.jpeg" … "PORTFOLIO41 Large.jpeg".
const PORTFOLIO_COUNT = 42;
// Change this number whenever you replace an image on GitHub (e.g. 2 -> 3),
// so visitors' browsers fetch the new version instead of an old saved copy.
const IMAGE_VERSION = 2;
// Still shown beside the selected works list when nothing is hovered.
// '' = portfolio still 05. Or a full image link, e.g. IMG_BASE+'img/aros.jpg'.
const WORKS_DEFAULT_IMG = '';

// Works in the order they appear (also the previous/next order).
// type:'commercial' puts a work in the commercial column; everything else is personal.
// Years marked ~ are estimated from YouTube upload dates: check them.
const WORKS = [
 {id:'milks-gone-bad',  t:"Milk's Gone Bad in Monowi", client:'latent pictures', yr:'2026~', yt:'kkEzkcHAv8I', img:'milk',
  desc:'Short film.', credits:[['director','Zayne Miller'],['production','Latent Pictures']]},
 {id:'wyw-wyn', type:'commercial',         t:'WYW WYN', client:'murrahj', artist:'Murrahj', yr:'2025~', yt:'QUlv2bngceA', img:'murrahj',
  desc:'Official music video.', credits:[['artist','Murrahj'],['director / dp / editor','Zayne Miller']]},
 {id:'gas-pedal', type:'commercial',       t:'Gas Pedal', client:'dawn ali', artist:'Dawn Ali', yr:'2025~', yt:'67pEEow5yl0', img:'dawn',
  desc:'Music video.', credits:[['artist','Dawn Ali'],['director / dp / editor','Zayne Miller']]},
 {id:'eric-solitude', type:'commercial',   t:'Eric Solitude', client:'aros', artist:'AROS', yr:'2025~', yt:'7COmE6hTv94', img:'aros',
  desc:'Promo visualizer.', credits:[['artist','AROS'],['director / dp / editor','Zayne Miller']]},
 {id:'lies-as-convincing', t:'Lies as Convincing as Truths', client:'personal', yr:'2026~', yt:'TY9T0zx5lGk', img:'lies',
  desc:'Experimental short.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'housefly',        t:'Housefly in a Pint Glass', client:'personal', yr:'2026', yt:'1LL1iZLi7K4', img:'housefly',
  desc:'Experimental short.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'slivers-of-sun',  t:'Slivers of Sun', client:'personal', yr:'2025', yt:'spoY4qel9Kk', img:'slivers',
  desc:'Experimental short, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'is-there-a-heaven', t:'Is There a Heaven?', client:'personal', yr:'2025~', yt:'tiCJ4MedkeU', img:'heaven',
  desc:'Short, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'catch-the-wind',  t:'Trying to Catch the Wind', client:'personal', yr:'2025~', yt:'DkQiwaE05-4', img:'wind',
  desc:'Creative short film, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'the-end-is-built', t:'The End Is Built Into the Beginning', client:'personal', yr:'2024~', yt:'O2yTelxzrWU', img:'end',
  desc:'Experimental short, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'same-sky',        t:'Same Sky', client:'personal', yr:'2024~', yt:'0PsxSWzggD0', img:'samesky',
  desc:'Creative short, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]},
 {id:'opportunity-knockin', t:'Opportunity Knockin', client:'personal', yr:'2024~', yt:'MUoNQg1KEXM', img:'opp',
  desc:'Short, shot on the Sony FX30.', credits:[['director / dp / editor','Zayne Miller']]}
];

// Bio: [text], [text, work id] to link one of your film pages,
// or [text, 'https://...'] to link another website (opens in a new tab).
const BIO = [
 ['Zayne Miller is an Ohio born and Chicago-based director, cinematographer and editor. Worked commercially with: '],
 ['Chicago Fire Department Foundation','https://www.youtube.com/watch?v=0VFimlFOgMU'],[', '],
 ['True Chicago','https://www.instagram.com/p/De2aQlUBoiK/'],[', '],
 ['KNDRD','https://www.instagram.com/p/Dgiahhsu6e3/'],[', '],
 ['Lululemon','https://www.instagram.com/p/DS5QA-1jugr/?hl=en'],['.']
];

// Extra stills for the scrapbook only (your own).
const SCRAPS = [['soap','square shaped soap bubbles'],['ants','ants at the feet of'],['jamaica',"we'll find our way"],
 ['curry','curry goat'],['bitter','bittersweet']];
// Other artists' work that inspires you: ['img/file.jpg','artist name — work title']
const INSPIRATION = [];

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=k=>IMG_BASE+'img/'+k+'.jpg?v='+IMAGE_VERSION;
const pf=n=>IMG_BASE+'PORTFOLIO'+String(n).padStart(2,'0')+'%20Large.jpeg?v='+IMAGE_VERSION;
const zm=$('#zm');if(!/^\.?\/?$/.test(IMG_BASE))zm.classList.add('carrd');
$('#heroImg').src=src('hero');
const byId=Object.fromEntries(WORKS.map((w,i)=>[w.id,i]));
const yrText=y=>esc(y.replace('~',''));
// YouTube can't play inside Claude's preview frame; there the play button links out instead.
const canEmbed=!/claude|anthropic/i.test(location.hostname);

/* ---------- about + footer ---------- */
$('#bio').innerHTML='<p>'+BIO.map(([s,id])=>!id?esc(s):/^https?:/.test(id)?`<a href="${esc(id)}" target="_blank" rel="noopener">${esc(s)}</a>`:`<a href="#w-${id}">${esc(s)}</a>`).join('')+'</p>';
const links=`<a href="mailto:${esc(CONTACT.email)}" title="${esc(CONTACT.email)}">email</a><a href="${esc(CONTACT.instagram)}" target="_blank" rel="noopener">instagram</a><a href="${esc(CONTACT.youtube)}" target="_blank" rel="noopener">youtube</a>`;
$('#contact').innerHTML='<p>contact : '+links+'</p><p class="mono" style="color:var(--mute);margin-top:-10px">'+esc(CONTACT.email)+'</p>';
$('#foot').innerHTML=links.replace(/<\/a><a/g,'</a> &nbsp; <a');

/* ---------- selected works ---------- */
const li=w=>`<li><a href="#w-${w.id}" data-img="${w.img}"><span class="t">${esc(w.t.toLowerCase())}</span>${w.client&&w.client!=='personal'?`<span class="c">${esc(w.client)}</span>`:''}</a></li>`;
$('#listC').innerHTML=WORKS.filter(w=>w.type==='commercial').map(li).join('');
$('#listP').innerHTML=WORKS.filter(w=>w.type!=='commercial').map(li).join('');
$('#peekDefault').src=WORKS_DEFAULT_IMG||pf(5);
const peek=$('#peekImg');
const over=e=>{const a=e.target.closest('a');if(!a)return;peek.src=src(a.dataset.img);peek.classList.add('on')};
const out=()=>peek.classList.remove('on');
document.querySelectorAll('#zm .list').forEach(l=>{l.addEventListener('pointerover',over);l.addEventListener('pointerleave',out);l.addEventListener('focusin',over);l.addEventListener('focusout',out)});

/* ---------- film page ---------- */
function renderFilm(i){
  const w=WORKS[i],n=WORKS.length,p=WORKS[(i-1+n)%n],x=WORKS[(i+1)%n];
  const yt='https://www.youtube.com/watch?v='+encodeURIComponent(w.yt);
  const head=(w.artist?esc(w.artist)+' — ':'')+'"'+esc(w.t)+'"';
  $('#film').innerHTML=`
   <a class="step prev mono" href="#w-${p.id}" aria-label="Previous: ${esc(p.t)}">previous</a>
   <div class="player" id="player"><img src="${src(w.img)}" alt="Still from ${esc(w.t)}">
     <a class="play" id="playBtn" href="${yt}" target="_blank" rel="noopener" aria-label="Play ${esc(w.t)}"><span></span></a></div>
   <a class="step next mono" href="#w-${x.id}" aria-label="Next: ${esc(x.t)}">next</a>
   <div class="meta">
     <h1>${head} <span class="yr">(${yrText(w.yr)})</span></h1>
     <p class="mono">${esc(w.desc)}</p>
     <p class="mono"><a href="${yt}" target="_blank" rel="noopener">watch on youtube</a></p>
     <button class="credBtn mono" id="credBtn" type="button" aria-expanded="false" aria-controls="creds"><i>+</i>credits</button>
     <div class="creds" id="creds"><div><dl class="mono">${w.credits.map(([r,nm])=>`<dt>${esc(r)}</dt><dd>${esc(nm)}</dd>`).join('')}</dl></div></div>
   </div>`;
  $('#credBtn').onclick=e=>{const b=e.currentTarget,o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);$('#creds').classList.toggle('open',o)};
  if(canEmbed)$('#playBtn').onclick=e=>{e.preventDefault();$('#player').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.yt)}?autoplay=1&rel=0" title="${esc(w.t)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`};
  document.title=w.t+' — Zayne Miller';
}

/* ---------- scrapbook ---------- */
const deck=[...WORKS.map(w=>[src(w.img),w.t.toLowerCase()+', z.m.']),...SCRAPS.map(([k,t])=>[src(k),t+', z.m.']),...[...Array(PORTFOLIO_COUNT)].map((_,n)=>[pf(n),'portfolio still '+String(n).padStart(2,'0')+', z.m.']),...INSPIRATION];
for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
if(INSPIRATION.length)$('#inspoNote').hidden=true;
$('#grid').innerHTML=deck.map(([s,c])=>`<figure><img src="${esc(s)}" alt="" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('');
let fi=0,flipTimer=null,paused=false;
const ready=new Set();let warmed=false;
const warm=()=>{if(warmed)return;warmed=true;deck.forEach(([s])=>{const im=new Image();im.onload=()=>ready.add(s);im.src=s})};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const showFlip=()=>{for(let k=0;k<deck.length&&ready.size&&!ready.has(deck[fi%deck.length][0]);k++)fi++;const [s,c]=deck[fi%deck.length];$('#flipImg').src=s;$('#flipCap').innerHTML='<b>'+esc(c)+'</b>';$('#flipN').textContent=String(fi%deck.length+1).padStart(2,'0')+' / '+deck.length;};
const startFlip=()=>{warm();stopFlip();showFlip();if(paused||reduce)return;flipTimer=setInterval(()=>{fi++;showFlip()},140)};
const stopFlip=()=>{clearInterval(flipTimer);flipTimer=null};
const togglePause=()=>{paused=!paused;$('#pauseBtn').textContent=paused?'play':'pause';paused?stopFlip():startFlip()};
$('#flip').onclick=togglePause;$('#pauseBtn').onclick=togglePause;
if(reduce){paused=true;$('#pauseBtn').textContent='next';$('#pauseBtn').onclick=()=>{fi++;showFlip()}}
$('#indexBtn').onclick=e=>{const on=$('#grid').classList.toggle('on');e.target.textContent=on?'close index':'index'};

/* ---------- router (#about, #works, #scrapbook, #w-<id>) ---------- */
function route(){
  const h=location.hash.slice(1)||'about';
  let view=h, nav=h;
  if(h.startsWith('w-')&&h.slice(2) in byId){view='film';nav='works';renderFilm(byId[h.slice(2)])}
  else if(!['about','works','scrapbook'].includes(h)){view='about';nav='about'}
  if(view!=='film')document.title=view==='about'?'Zayne Miller':(view==='works'?'Selected works':'Scrapbook')+' — Zayne Miller';
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+view));
  document.querySelectorAll('nav a').forEach(a=>a.dataset.nav===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  view==='scrapbook'?startFlip():stopFlip();
  zm.scrollTop=0;window.scrollTo(0,0);
}
addEventListener('hashchange',route);route();
addEventListener('keydown',e=>{if(!location.hash.startsWith('#w-')||e.target.closest('input,textarea'))return;
  if(e.key==='ArrowLeft')$('.step.prev').click();if(e.key==='ArrowRight')$('.step.next').click()});

/* ---------- loader: slow, grainy loop while stills preload ---------- */
const L=$('#loader'),cv=$('#grain'),cx=cv.getContext('2d');
let seen=false;try{seen=sessionStorage.getItem('zm-entered')==='1'}catch(e){}
if(seen){L.remove()}else{
  const frames=['lies','wind','housefly','samesky'].map(k=>{const im=new Image();im.src=src(k);return im});
  // pre-render a few grain plates
  const plates=[...Array(4)].map(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);
    for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=38}g.putImageData(d,0,0);return c});
  let W=0,H=0;const fit=()=>{const r=Math.min(devicePixelRatio||1,1.5);W=cv.width=innerWidth*r;H=cv.height=innerHeight*r};fit();
  const ro=new ResizeObserver(fit);ro.observe(L);
  const t0=performance.now();let raf,last=0;
  const draw=now=>{
    raf=requestAnimationFrame(draw);
    if(now-last<1000/24)return;last=now; // 24 fps, like film
    const t=Math.max(0,now-t0)/1000,seg=7,k=Math.floor(t/seg)%frames.length,f=(t%seg)/seg;
    cx.fillStyle='#0a0a09';cx.fillRect(0,0,W,H);
    const paint=(im,alpha,z)=>{if(!im.complete||!im.naturalWidth)return;const s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*z,w=im.naturalWidth*s,h=im.naturalHeight*s;
      cx.globalAlpha=alpha;cx.drawImage(im,(W-w)/2+Math.sin(t*.13)*W*.01,(H-h)/2,w,h)};
    cx.filter='saturate(.55) contrast(1.08) blur(1.2px)';
    paint(frames[k],1,1.06+f*.08);
    if(f>.75)paint(frames[(k+1)%frames.length],(f-.75)/.25,1.06);
    cx.filter='none';cx.globalAlpha=1;
    const p=plates[(Math.random()*4)|0];cx.fillStyle=cx.createPattern(p,'repeat');
    cx.save();cx.translate(Math.random()*256,Math.random()*256);cx.fillRect(-256,-256,W+512,H+512);cx.restore();
    const v=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');cx.fillStyle=v;cx.fillRect(0,0,W,H);
  };
  raf=requestAnimationFrame(draw);
  // visitor's current time in Chicago (handles CST/CDT automatically)
  const clockFmt=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true});
  const clock=()=>{$('#tc').textContent=clockFmt.format(new Date())+'  CHICAGO'};
  clock();const clockTimer=setInterval(clock,1000);
  // try the real intro clip
  const vid=$('#introVid');vid.src=IMG_BASE+INTRO_VIDEO;vid.playbackRate=.75;
  vid.addEventListener('playing',()=>vid.classList.add('on'));vid.play().catch(()=>{});
  // preload every still, with real progress
  const all=[...new Set(['hero',...WORKS.map(w=>w.img),...SCRAPS.map(s=>s[0])])].map(src).concat(INSPIRATION.map(x=>x[0]));
  let done=0;const minShow=2600,start=performance.now();
  const tick=()=>{done++;$('#prog').textContent='loading '+Math.round(done/all.length*100)+'%';
    if(done===all.length)setTimeout(()=>{L.classList.add('ready');$('#prog').textContent='';$('#enter').focus({preventScroll:true})},Math.max(0,minShow-(performance.now()-start)))};
  all.forEach(s=>{const im=new Image();im.onload=im.onerror=tick;im.src=s});
  const enter=()=>{if(!L.classList.contains('ready')||L.classList.contains('gone'))return;L.classList.add('gone');try{sessionStorage.setItem('zm-entered','1')}catch(e){}
    setTimeout(()=>{cancelAnimationFrame(raf);clearInterval(clockTimer);ro.disconnect();vid.pause();L.remove()},950)};
  L.addEventListener('click',enter);addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')enter()});
}
// warm up the scrapbook stills in the background
setTimeout(warm,seen?800:5000);
}
