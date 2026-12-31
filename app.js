{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// ---------- saving files: a normal download on the web, the Claude save prompt inside Claude
const inClaude=!!(window.claude&&claude.use),dl=inClaude?claude.use('downloads').catch(()=>null):null;
// Alerts show at the bottom of the screen. Copy alerts pass the pressed button, and show right under it (or above it when there is no room)
let tt,tb,tap;addEventListener('click',e=>tap=e.target.closest?.('button'),true);
const near=()=>{const t=$('#toast'),r=tb?.isConnected&&tb.getBoundingClientRect();if(!r?.width||r.bottom<0||r.top>innerHeight){t.classList.remove('near');t.style.left=t.style.top='';return}
  t.classList.add('near');const w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.max(12,Math.min(r.left+r.width/2-w/2,document.documentElement.clientWidth-w-12))+'px';t.style.top=(r.bottom+8+h>innerHeight-8?r.top-8-h:r.bottom+8)+'px'};
const toast=(m,b)=>{const t=$('#toast');($('dialog[open]')||document.body).append(t);t.textContent=m;tb=b;near();t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{t.classList.remove('on')},b?2000:4200)};
addEventListener('scroll',()=>tb&&$('#toast').classList.contains('on')&&near(),{passive:true,capture:true});addEventListener('resize',()=>tb&&near());
async function save(blob,name){
  if(inClaude){const d=await Promise.race([dl,new Promise(r=>setTimeout(()=>r(null),4000))]);
    if(!d)return toast('Downloads are off in this preview. They work on the hub\'s own web address.');
    try{await d.save({filename:name,data:blob});toast(name+' saved')}catch(e){if(e.code!=='declined')toast('That file could not be saved. Please try again.')}return}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Downloading '+name)}
const run=f=>async e=>{const b=e?.currentTarget;if(b)b.disabled=true;try{await f(e)}catch(x){console.error(x);toast('Something went wrong with that file. Please try again.')}finally{if(b)b.disabled=false}};
const copy=async(t,m)=>{const b=tap;try{await navigator.clipboard.writeText(t);if(m)toast(m,b);return true}catch{toast('Copy was blocked by your browser.',b)}};
// Email buttons turn teal with a check and "Copied" for 2 seconds
const copied=b=>{clearTimeout(b.t);if(!b.old){b.old=b.innerHTML;b.lab=b.ariaLabel;b.style.minWidth=b.offsetWidth+'px';b.style.minHeight=b.offsetHeight+'px'}b.classList.add('ok');b.ariaLabel='Copied';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span><b>Copied</b></span>';b.t=setTimeout(()=>{b.innerHTML=b.old;b.old='';b.ariaLabel=b.lab;b.style.minWidth=b.style.minHeight='';b.classList.remove('ok')},2000)};
// Projects come from the hub's database (see the end of data.js). A project's own text files are inside it, so get() looks there first
let PROJECTS=[],mine=null,pub=null,pdb,pstate='wait';
// drawings packed in vectors.js: vec() gives an <img> address for one, get() reads it like any other file
const vec=f=>VEC[f]?'data:image/svg+xml,'+encodeURIComponent(VEC[f]):f;
const get=async f=>{if(VEC[f])return new Response(VEC[f],{headers:{'Content-Type':'image/svg+xml'}});for(const p of PROJECTS)for(const x of p.docs||[])if(x.path===f)return new Response(x.text);const r=await fetch(f);if(!r.ok)throw Error(f);return r};
// svgOf: the vector file to download. Posts show a .png preview and carry their .svg separately
const isSvg=x=>x.file.endsWith('.svg'),svgOf=x=>x.svg||(isSvg(x)?x.file:''),base=x=>x.file.split('/').pop().replace(/\.\w+$/,'')+(x.old?'-v1':'');
// ---------- SVG or PNG source to PNG/JPEG at any width
const loadImg=async blob=>{const i=new Image(),u=URL.createObjectURL(blob);i.src=u;await i.decode();i.done=()=>URL.revokeObjectURL(u);return i};
async function raster(x,w,bg,type){
  let img,W,H;
  if(isSvg(x)){let s=await(await get(x.file)).text();const[,a,b]=s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);W=Math.round(w);H=Math.round(w*b/a);s=s.replace(/<svg width="[\d.]+" height="[\d.]+"/,`<svg width="${W}" height="${H}"`);img=await loadImg(new Blob([s],{type:'image/svg+xml'}))}
  else{img=await loadImg(await(await get(x.file)).blob());W=Math.round(w);H=Math.round(w*img.naturalHeight/img.naturalWidth)}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingQuality='high';
  if(bg||type==='jpeg'){g.fillStyle=bg||'#fff';g.fillRect(0,0,W,H)}g.drawImage(img,0,0,W,H);img.done();
  return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(Error('canvas')),'image/'+type,.93))}
const width=x=>x.px?Math.min(x.w,x.px[0]):x.w;
const KEY='br-hub-recent';
const recent=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const drawRecent=()=>{const l=recent().map(f=>ASSETS.find(x=>x.file===f)).filter(Boolean);$('#recent').hidden=!l.length;$('#rlist').innerHTML=l.map(x=>`<button ${x.photo?'data-f="jpeg" data-get':'data-open'}="${ASSETS.indexOf(x)}"><span style="background:${x.bg}"><img src="${x.thumb||vec(x.file)}" alt=""></span>${esc(x.name)}</button>`).join('')};
const note=x=>{try{localStorage.setItem(KEY,JSON.stringify([x.file,...recent().filter(f=>f!==x.file)].slice(0,6)))}catch{}};
async function grab(x,f,w=width(x),bg=''){
  note(x);
  if(x.photo&&f==='jpeg'&&Math.round(w)===x.px[0])return save(await(await get(x.file)).blob(),base(x)+'.jpg');
  if(f==='svg')return save(await(await get(svgOf(x))).blob(),base(x)+'.svg');
  if(f==='jpeg'&&!bg&&x.bg===T&&!x.full)bg=T;
  save(await raster(x,w,bg,f),`${base(x)}-${Math.round(w)}px.${f==='jpeg'?'jpg':'png'}`)}
// ---------- tiles
// illustrations come in pairs (light, then dark); the switch on the card swaps one for the other
const pair=x=>x.grp?[0,1].map(d=>ASSETS.indexOf(x)-(x.dark?1:0)+d):null,label=x=>x.name.replace(/, (on dark|teal)$/,'');
const swap=x=>{const p=pair(x);return p?`<span class="swap" role="group" aria-label="Background">${p.map((i,d)=>`<button data-swap="${i}" aria-pressed="${!!d===x.dark}" title="${x.cat==='posts'?(d?'Teal':'Light')+' version':`For ${d?'dark':'light'} backgrounds`}"><i></i>${x.cat==='posts'?(d?'Teal':'Light'):`<span class="lg">On ${d?'dark':'light'}</span><span class="sm">${d?'Dark':'Light'}</span>`}</button>`).join('')}</span>`:''};
// photos are just the picture and a Download button that saves the JPEG straight away
const photoTile=x=>`<figure class="pht${x.ratio==='9:16'?' tall':''}"><img src="${x.thumb}" alt="${esc(x.name)}" loading="lazy"><button class="dl" data-get="${ASSETS.indexOf(x)}" data-f="jpeg" aria-label="Download ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>Download</button></figure>`;
const tile=x=>{if(x.photo)return photoTile(x);const i=ASSETS.indexOf(x);return `<article class="as"><button class="pv${x.full?' full':''}" data-open="${i}" style="background:${x.bg}" aria-label="Open ${esc(x.name)}"><img src="${x.thumb||vec(x.file)}" alt="" loading="lazy"></button><div class="ft"><b>${esc(label(x))}</b>${swap(x)}${x.preview?'':`<button class="dl" data-menu="${i}" aria-haspopup="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>Download</button>`}</div></article>`};
const cat=c=>ASSETS.filter(x=>x.cat===c);
$$('[data-vec]').forEach(e=>e.src=vec(e.dataset.vec));
$$('[data-grid]').forEach(g=>g.innerHTML=(g.dataset.grid==='featured'?cat('logos').slice(0,3):cat(g.dataset.grid).filter(x=>!x.dark)).map(tile).join(''));
let set='illustrations';
let ig=-1;const onDark={};
// sets with category buttons above the grid
const GROUPS={illustrations:ILLUS,'line-icons':LINES,'icon-tiles':ICON_TILES,photos:PHOTOS,flags:[['Full color',1,1,1,1,1],['Brand style',1,1,1]]};
const drawSet=()=>{$('#gname').textContent=SETS[set][0];$('#gnote').textContent=SETS[set][1];const L=GROUPS[set],cols=set==='photos'?'g3 photos':'g4';$('#glead').hidden=set==='photos';$$('[data-more]').forEach(e=>e.hidden=set!=='photos');$('#gguide').hidden=set!=='illustrations';$('#gex').hidden=set!=='patterns';$('#gzip').textContent=set==='photos'?'Download all photos':'Download all';$('#ggrid').className=L?'':'grid g4';$('#ichips').hidden=!L;$('#ichips').setAttribute('aria-label',SETS[set][0]+' category');$('#ichips').innerHTML=L?[['Show all'],...L].map(([g,...l],i)=>`<button data-ig="${i-1}" aria-pressed="${i-1===ig}">${g}${l.length?`<span>${l.length}</span>`:''}</button>`).join(''):'';$('#ggrid').innerHTML=L?L.map(([g],i)=>ig<0||ig===i?`${ig<0?`<h2 class="gh">${g}</h2>`:''}<div class="grid ${cols}">${cat(set).filter(x=>(x.pg||x.grp)===g&&!!x.dark===!!onDark[x.cat+label(x)]).map(tile).join('')}</div>`:'').join(''):cat(set).map(tile).join('');};
$$('[data-n]').forEach(e=>e.textContent=e.dataset.n.split(' ').reduce((n,c)=>n+({email:EMAILS.length+EMAIL_EX.length,news:NEWS.length+NEWS_EX.length+cat('newsletter').length,site:SITE.length,comps:COMPONENTS.length,projects:0}[c]??cat(c).filter(x=>!x.dark&&!x.old).length),0));
const mailTile=([n,d,f])=>`<article class="as em"><a class="pv" href="templates/email/${f}.html" target="_blank" rel="noopener" aria-label="Preview ${n}"><img src="assets/previews/email-${f}.jpg" alt="Preview of the ${n.toLowerCase()} email"></a><div class="ft"><span><b>${n}</b><br><span style="font-size:14px">${d}</span></span><span class="fm"><button data-mail="${f}">Download .zip</button></span></div></article>`;
$('#emails').innerHTML=EMAILS.map(mailTile).join('');$('#news').innerHTML=NEWS.map(mailTile).join('');
// ---------- finished designs and website pages, opened in a scrolling viewer
const VIEWS=[...EMAIL_EX,...NEWS_EX,...SITE];
const viewTile=x=>`<article class="as vt"><button class="pv" data-view="${VIEWS.indexOf(x)}" aria-label="View ${esc(x.name)}"><img src="${x.views[0][1]}" alt="" loading="lazy"></button><div class="ft"><span><b>${esc(x.name)}</b><br><small>${esc(x.note)}</small></span></div></article>`;
$('#email-ex').innerHTML=EMAIL_EX.map(viewTile).join('');$('#news-ex').innerHTML=NEWS_EX.map(viewTile).join('');
$('#site').innerHTML=[...new Set(SITE.map(x=>x.group))].map((g,i)=>`<h2${i?' class="mt"':''}>${esc(g)}</h2><div class="grid g3">${SITE.filter(x=>x.group===g).map(viewTile).join('')}</div>`).join('');
const vw=$('#vw');let seen;
const look=n=>{const[l,src,f]=seen.views[n];$('#vw-i').src=src;$('#vw-i').alt=`${seen.name}, ${l.toLowerCase()} design`;$('#vw-i').className=l.toLowerCase();$('#vw-f').href=f;$('#vw-b').scrollTop=0;$$('#vw-d button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
// the same pop-up shows page designs (openView) or a text file to read before downloading (openDoc)
const docMode=on=>{$('#vw-i').hidden=$('#vw-f').hidden=$('#vw-d').hidden=on;$('#vw-m').hidden=$('#vw-dl').hidden=$('#vw-cp').hidden=!on};
const inlBase=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/https:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u.includes('/folders/')?'Open the folder':'Open the file'}</a>`);
const mdHtml=t=>{const inl=x=>inlBase(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');let o='',l='';const end=()=>{if(l)o+=`</li></${l}>`;l=''};for(const r of t.split('\n')){let m;if(m=r.match(/^(#+) (.*)/)){end();if(m[1]!=='#')o+=`<h3>${inl(m[2])}</h3>`}else if(m=r.match(/^(-|\d+\.) (\[ \] )?(.*)/)){const k=m[1]==='-'?'ul':'ol';if(l===k)o+='</li>';else{end();o+=`<${k}>`;l=k}o+=`<li>${inl(m[3])}`}else if(!r.trim())end();else if(l)o+=' '+inl(r.trim());else o+=`<p>${inl(r)}</p>`}end();return o};
const openDoc=async(f,n)=>{try{const t=await(await get(f)).text();docMode(true);$('#vw-t').textContent=n;$('#vw-m').innerHTML=mdHtml(t);$('#vw-dl').dataset.file=$('#vw-cp').dataset.textfile=f;if(!vw.open)vw.showModal();$('#vw-b').scrollTop=0}catch{toast('Could not open that. Try the download.')}};
const openView=x=>{docMode(false);seen=x;$('#vw-t').textContent=x.name;$('#vw-d').innerHTML=x.views.length>1?x.views.map((v,i)=>`<button data-look="${i}">${v[0]}</button>`).join(''):'';if(!vw.open)vw.showModal();look(0)};
$('#vw-x').onclick=()=>vw.close();vw.onclick=e=>{if(e.target===vw)vw.close()};
$('#slides').innerHTML=SLIDES.map(([n],i)=>`<img src="assets/slides/slide-${i+1}.jpg" alt="${n} slide" width="960" height="540" loading="lazy">`).join('');
// ---------- color
const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
const sw=([n,h,u])=>`<div><i style="background:#${h}"></i><section><b>${n}</b><p>${u}</p><span class="cp"><button data-copy="#${h}">#${h}</button><button data-copy="rgb(${rgb(h).join(', ')})">${rgb(h).join(' ')}</button></span></section></div>`;
$('#qc').innerHTML=COLOURS.filter(c=>/Primary|Mid|Light|yellow|Ink|Body/.test(c[0])).map(([n,h])=>`<button data-copy="#${h}"><i style="background:#${h}"></i><b>${n}</b><span>#${h}</span></button>`).join('');
$('#sw').innerHTML=COLOURS.map(sw).join('');$('#sw2').innerHTML=PARTY.map(sw).join('');
$('#rampsw').innerHTML=RAMP.map(h=>`<button data-copy="#${h}" style="background:#${h}">#${h}</button>`).join('');
const slug=n=>n.toLowerCase().replace(/ /g,'-');
const TOK={css:()=>[':root{\n'+COLOURS.map(([n,h])=>`  --br-${slug(n)}: #${h};`).join('\n')+'\n}\n','broad-reach-colors.css.txt'],json:()=>[JSON.stringify(Object.fromEntries(COLOURS.map(([n,h,u])=>[slug(n),{value:'#'+h,use:u}])),null,2),'broad-reach-colors.json'],tailwind:()=>['// tailwind.config: theme.extend.colors\n'+JSON.stringify({br:Object.fromEntries(COLOURS.map(([n,h])=>[slug(n),'#'+h]))},null,2),'broad-reach-tailwind-colors.txt']};
const opt=COLOURS.map(([n,h])=>`<option value="${h}">${n}, #${h}</option>`).join('');$('#cfg').innerHTML=$('#cbg').innerHTML=opt;$('#cfg').value='111827';$('#cbg').value='FFED50';
const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const con=()=>{const f=$('#cfg').value,b=$('#cbg').value,x=lum(f),y=lum(b),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);$('#cprev').style.cssText=`color:#${f};background:#${b}`;$('#cres').textContent=(Math.floor(r*10)/10)+' to 1. '+(r>=4.5?'Good for all text.':r>=3?'Only for large text, 24 px and up.':'Too hard to read. Pick another pair.')};con();
$('#cfg').onchange=$('#cbg').onchange=con;
// ---------- type, UI
$('#type').innerHTML=TYPE.map(([n,f,l,s])=>`<div class="ty"><span style="font:${f.replace(/^(\d+) (\d+)px\/(\d+)px/,(_,w,a,b)=>+a>28?`${w} clamp(${Math.round(a*.66)}px,5vw,${a}px)/${(b/a).toFixed(3)}`:`${w} ${a}px/${b}px`)} Inter,Helvetica,sans-serif;letter-spacing:${l}">We simplify shipping.</span><code><b>${n}</b><br>${s}</code></div>`).join('');
let cg=-1;const card=c=>{const i=COMPONENTS.indexOf(c),shown=(c.demo||c.html).replace(/src="(assets\/[^"]+)"/g,(m,f)=>`src="${vec(f)}"`);return `<article class="cmp"><header><div><h3>${c.name}</h3><p>${c.note}</p></div><div class="fm">${c.link?`<a href="${c.link[1]}">${c.link[0]}</a>`:''}${c.fig?`<a href="${FIG.web+c.fig}" target="_blank" rel="noopener">Open in Figma</a>`:''}<button data-code="${i}">Copy code</button></div></header><div class="demo ${c.cls||''}${c.wide?' wide':''}" style="background:${c.bg||'#fff'}">${c.wide?`<div>${shown}</div>`:shown}</div><details class="code"><summary>View code</summary><pre tabindex="0">${esc(c.html)}</pre></details></article>`};
// desktop-only pieces are drawn at 1200 px and shrunk to fit
const fit=()=>$$('.demo.wide').forEach(d=>{const w=d.clientWidth-(d.classList.contains('pad1')?40:0);if(w>0)d.firstElementChild.style.cssText=innerWidth>900&&w<1200?`width:1200px;zoom:${w/1200}`:''});
const drawComps=()=>{$('#cchips').innerHTML=`<button data-cg="-1" aria-pressed="${cg<0}">Show all</button>`+G.map((n,i)=>`<button data-cg="${i}" aria-pressed="${i===cg}">${n}</button>`).join('');$('#comps').innerHTML=G.map((n,i)=>{const l=COMPONENTS.filter(c=>c.g===i);return cg<0||cg===i?`<h2 class="gh">${n}<span>${l.length}</span></h2>`+l.map(card).join(''):''}).join('');fit()};drawComps();
new ResizeObserver(fit).observe($('main'));
$('#dscomps').innerHTML=G.map((n,i)=>`<button data-cg="${i}">${n}</button>`).join('');
$('#dscolors').innerHTML=COLOURS.map(([n,h,u])=>`<button data-copy="#${h}" title="Click to copy"><i style="background:#${h}"></i><b>${n}</b><span>#${h}</span></button>`).join('');
$('#space').innerHTML=[4,8,12,16,20,24,32,40,48,64,80,96].map(n=>`<div><i style="width:${n}px;height:${n}px"></i>${n}</div>`).join('');
$('#radii').innerHTML=[[12,'Fields, chips'],[16,'Photo cards'],[20,'Text cards'],[24,'Solution cards'],[99,'Buttons']].map(([r,u])=>`<div style="border-radius:${r}px"><span>${r}<br>${u}</span></div>`).join('');
// ---------- zips
// f: 'svg' or 'png' for one format at the top of the zip, 'all' for both in folders. No JPEG here; single downloads still offer it
async function zipSet(c,f='all'){toast('Packing your files…');const z=new JSZip(),one=f!=='all',p=k=>one?'':k+'/',has=k=>!one||f===k;for(const x of cat(c)){if(x.old)continue;if(x.photo){z.file(`${x.ratio.replace(':','x')}/${base(x)}.jpg`,await(await get(x.file)).blob());continue}if(has('svg')&&svgOf(x))z.file(`${p('svg')}${base(x)}.svg`,await(await get(svgOf(x))).blob());if(has('png'))z.file(`${p('png')}${base(x)}.png`,await raster(x,width(x),'','png'));}
  if(/^(line-icons|icon-tiles)$/.test(c))z.file('LICENSE.txt',await(await get('files/lucide-license.txt')).text());
  await save(await z.generateAsync({type:'blob'}),`broad-reach-${c}${one?'-'+f:''}.zip`)}
async function mailZip(f){const z=new JSZip();z.file('index.html',await(await get(`templates/email/${f}.html`)).text());for(const i of['logo-white.png','logo-teal.png','header-bg.jpg'])z.file('images/'+i,await(await get('templates/email/images/'+i)).blob());await save(await z.generateAsync({type:'blob'}),`broad-reach-${f}.zip`)}
// ---------- detail window
let cur;const dlg=$('#dlg');
function open(x){cur=x;$('#d-name').textContent=x.name;$('#d-img').src=vec(x.file);$('#d-img').alt=x.name;$('#d-prev').style.background=x.bg;$('#d-w').value=width(x);$('#d-w').max=x.px?x.px[0]:6000;$('#d-bg').value='';
  $('#d-info').textContent=x.preview?'Preview only. Print from the Illustrator files.':(x.use||'')+(svgOf(x)?' Vector, sharp at any size.':` Photo, up to ${x.px[0]} px wide.`);
  $('#d-svg').hidden=!svgOf(x);$('#d-copy').hidden=!svgOf(x);$('#d-open').hidden=!x.fig;$('#d-open').href=x.fig||'#';$('#d-bg').disabled=!!x.full;
  const ff=FIG_FILES[x.cat];$('#d-figfile').innerHTML=ff?`<button class="br-btn br-btn-outline" data-file="${ff}">Download .fig</button>`:'';dlg.showModal()}
const dw=()=>Math.min(Math.max(+$('#d-w').value||width(cur),16),+$('#d-w').max);
$('#d-bg').onchange=e=>$('#d-prev').style.background=e.target.value||cur.bg;
$('#d-svg').onclick=run(()=>grab(cur,'svg'));$('#d-png').onclick=run(()=>grab(cur,'png',dw(),$('#d-bg').value));$('#d-jpg').onclick=run(()=>grab(cur,'jpeg',dw(),$('#d-bg').value));
$('#d-copy').onclick=run(async()=>copy(await(await get(svgOf(cur))).text(),'Copied. Now paste on your Figma canvas.'));
$('#d-x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
// ---------- one listener for generated buttons
const fmt=$('#fmt'),FM={svg:['SVG','Web, Figma and print'],png:['PNG','Slides and documents'],jpeg:['JPEG','Photo uploads']};
function pick(b,i){const x=ASSETS[i];fmt.innerHTML=(svgOf(x)?['svg','png','jpeg']:['png','jpeg']).map(f=>`<button data-get="${i}" data-f="${f}"><b>${FM[f][0]}</b><span>${FM[f][1]}</span></button>`).join('');fmt.setAttribute('aria-label','Download '+x.name+' as');
  at=b;fmt.showPopover();place();fmt.querySelector('button').focus({preventScroll:true})}
// Download all: pick a format first. Photos (JPEG) and sets without SVGs (PNG) have one format, so they download straight away
function pickZip(b,c){const l=cat(c);if(l.every(x=>x.photo))return run(()=>zipSet(c))({currentTarget:b});if(!l.some(svgOf))return run(()=>zipSet(c,'png'))({currentTarget:b});
  fmt.innerHTML=['svg','png','all'].map(f=>`<button data-zs="${c}" data-zf="${f}"><b>${f==='all'?'All':FM[f][0]}</b><span>${f==='all'?'SVG and PNG in folders':FM[f][1]}</span></button>`).join('');fmt.setAttribute('aria-label','Download all as');
  at=b;fmt.showPopover();place();fmt.querySelector('button').focus({preventScroll:true})}
let at;const place=()=>{const r=at.getBoundingClientRect(),w=fmt.offsetWidth,h=fmt.offsetHeight;if(r.bottom<0||r.top>innerHeight)return fmt.hidePopover();fmt.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';fmt.style.top=(r.bottom+6+h>innerHeight-8&&r.top-6-h>8?r.top-6-h:r.bottom+6)+'px'};
for(const t of['scroll','resize'])addEventListener(t,()=>fmt.matches(':popover-open')&&place(),{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.menu)return pick(b,+d.menu);if(b.closest('#fmt'))fmt.hidePopover();
  const go=f=>run(f)({currentTarget:b});
  if(d.open)open(ASSETS[d.open]);else if(d.read)openDoc(d.read,d.name);else if(d.view)openView(VIEWS[d.view]);else if(d.look)look(+d.look);else if(d.get)go(()=>grab(ASSETS[d.get],d.f));else if(d.copy)copy(d.copy,'mailto' in d?'':d.copy+' copied').then(y=>y&&'mailto' in d&&copied(b));
  else if(d.cg){cg=+d.cg;drawComps();if(here()!=='website')location.hash='website';else show('website')}else if(d.pty!=null){pty=d.pty;drawProjects();$(`[data-pty="${pty}"]`).focus({preventScroll:true})}else if(d.vis)setVis(b);else if(d.textfile){get(d.textfile).then(r=>r.text()).then(t=>copy(t,'Text copied')).catch(()=>toast('Could not copy that. Try the download.'))}else if(d.ig){ig=+d.ig;drawSet();$(`[data-ig="${ig}"]`).focus({preventScroll:true})}else if(d.swap){const y=ASSETS[d.swap];onDark[y.cat+label(y)]=y.dark;const c=b.closest('.as'),n=document.createRange().createContextualFragment(tile(ASSETS[d.swap])).firstChild;c.replaceWith(n);if(!e.detail)n.querySelector(`[data-swap="${d.swap}"]`).focus()}else if(d.zf)go(()=>zipSet(d.zs,d.zf));else if(d.zip)pickZip(b,d.zip);else if(b.id==='gzip')pickZip(b,set);
  else if(d.mail)go(()=>mailZip(d.mail));else if(d.file)go(async()=>save(await(await get(d.file)).blob(),d.file.split('/').pop()));
  else if(d.code)copy(COMPONENTS[d.code].html,'Code copied');else if(d.tok){const[t,n]=TOK[d.tok]();copy(t,'Color tokens copied')}
  else if(d.prompt)copy($('#'+d.prompt).textContent,'Request copied. Paste it into Claude with the guide attached.');else if(b.id==='ilmd')go(async()=>save(new Blob([await(await get('files/ILLUSTRATIONS.md')).text()]),inClaude?'ILLUSTRATIONS.md.txt':'ILLUSTRATIONS.md'));else if(b.id==='mddl')go(async()=>save(new Blob([await(await get('files/DESIGN_SYSTEM.md')).text()]),inClaude?'DESIGN_SYSTEM.md.txt':'DESIGN_SYSTEM.md'));else if(b.id==='cssdl')go(async()=>save(new Blob([await(await get('components.css')).text()]),inClaude?'components.css.txt':'components.css'))});
// ---------- pages
const views=['home','illustration-guide','logos','color','typography','design-system','website','website-pages','presentation','newsletters','social','banners','business-cards','projects'];
// projects: one page each, plus the All projects list
let pty='';
const act=([k,l,v],n,c)=>{const t=`class="${c}" aria-label="${esc(l+', '+n)}"`;return k==='link'?`<a ${t} href="${v}" target="_blank" rel="noopener">${esc(l)}</a>`:`<button ${t} ${k==='read'?`data-name="${esc(n)}" data-read`:k==='file'?'data-file':'data-textfile'}="${v}">${esc(l)}</button>`};
const pimg=(p,k)=>esc(p.imgs?.[k]||k),kind=p=>esc(p.type+', '+p.when.toLowerCase());
// only the owner gets this switch. Private: only the owner can see the project. Public: everyone who can open the hub
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const vis=p=>p.own?`<span class="swap vis" role="group" aria-label="Who can see ${esc(p.name)}">${[[0,'Private','Only you can see it',LOCK],[1,'Public','Everyone with access to the hub can see it',EYE]].map(([v,l,t,i])=>`<button data-vis="${v}" data-pid="${esc(p.id)}" aria-pressed="${!!v===p.pub}" title="${t}">${i}${l}</button>`).join('')}</span>`:'';
const drawProjects=()=>{const N=t=>PROJECTS.filter(p=>!t||p.type===t);$('#pchips').hidden=!PROJECTS.length;$('#pnote').hidden=!mine?.length;$('#pchips').innerHTML=[['','Show all'],['Ongoing','Ongoing'],['One-time','One-time']].map(([t,l])=>`<button data-pty="${t}" aria-pressed="${t===pty}">${l}<span>${N(t).length}</span></button>`).join('');$('#plist').innerHTML=N(pty).map(p=>`<div><a href="#project-${esc(p.id)}"><img src="${pimg(p,p.cover)}" alt=""><b>${esc(p.name)}</b><span>${kind(p)}</span></a>${vis(p)}</div>`).join('')||`<p>${pstate==='wait'?'Loading projects…':pstate==='fail'?'Projects could not load. Please refresh the page.':PROJECTS.length?`No ${pty.toLowerCase()} projects yet.`:'No public projects yet.'}</p>`};
const drawProject=p=>{$('#v-project').innerHTML=`<div class="head"><div class="in"><h1>${esc(p.name)}</h1><p class="ptype">${esc(p.about)}<small class="rt">${kind(p)}</small></p>${vis(p)}</div></div><div class="in pad"><div class="kit">${p.kit.map(({name:n,img:f,main:m,more:s})=>`<section>${s?.[0]==='read'?`<button class="peekdoc" data-read="${esc(s[2])}" data-name="${esc(n)}" aria-label="Read ${esc(n)}"><img src="${pimg(p,f)}" alt=""></button>`:`<img src="${pimg(p,f)}" alt="">`}<h2>${esc(n)}</h2><div>${act(m,n,'br-btn br-btn-primary')}${s?act(s,n,'lnk'):''}</div></section>`).join('')}</div></div>`};
// joins the owner's own list with the public one, then redraws everything that shows projects
const refresh=()=>{const on=new Set((pub||[]).map(p=>p.id));PROJECTS=mine?.length?mine.map(p=>({...p,own:true,pub:on.has(p.id)})):pub||[];
  $$('#pnav .sub').forEach(e=>e.remove());$('#pnav').insertAdjacentHTML('beforeend',PROJECTS.map(p=>`<a class="sub" href="#project-${esc(p.id)}"><span>${esc(p.name)}</span></a>`).join(''));
  $$('[data-n=projects]').forEach(e=>e.textContent=PROJECTS.length||'');$$('[data-also]').forEach(e=>{const l=PROJECTS.filter(p=>p.also===e.dataset.also);e.hidden=!l.length;e.innerHTML='Related project: '+l.map(p=>`<a href="#project-${esc(p.id)}">${esc(p.name)}</a>`).join(', ')});
  const t=PROJECTS.find(p=>p.imgs?.tile);$('#ptile').src=t?t.imgs.tile:'assets/projects/folder.svg';
  drawProjects();drawUpdates();stampPage();if(!$('#q').value&&/^#project/.test(location.hash)){show(here());$$('.cat').forEach(b=>b.classList.toggle('on',b.dataset.cat==='Projects'))}};
const setVis=async b=>{const id=b.dataset.pid,v=b.dataset.vis==='1',p=mine.find(x=>x.id===id);if(b.getAttribute('aria-pressed')==='true')return;
  const all=()=>$$(`[data-pid="${id}"]`);all().forEach(x=>x.disabled=true);
  try{const r=pdb.doc('shared/'+id);await(v?r.set(JSON.parse(JSON.stringify(p))):r.delete());pub=[...pub.filter(x=>x.id!==id),...v?[p]:[]];refresh();const n=$(`.view:not([hidden]) [data-pid="${id}"][data-vis="${+v}"]`);n?.focus({preventScroll:true});toast(v?'Public. Everyone with access to the hub can see it.':'Private. Only you can see it.',n)}
  catch(e){console.error(e);all().forEach(x=>x.disabled=false);toast('That did not save. Please try again.')}};
// left side: category bar opens a panel with that category's items
const wide=matchMedia('(min-width:1001px)'),phone=matchMedia('(max-width:640px)');let keep=true;
const groupOf=v=>$('#nav a[href="#'+v+'"]')?.closest('[data-group]').dataset.group;
const panel=n=>{$('#panel').hidden=!n;if(n)$('#pt').textContent=n;$$('[data-group]').forEach(d=>d.hidden=d.dataset.group!==n);$$('[data-cat]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.cat===n));document.body.classList.toggle('peek',!!n&&!wide.matches&&!phone.matches)};
const menu=o=>{document.body.classList.toggle('open',o);$('#menu').setAttribute('aria-expanded',o)};
const tuck=()=>{menu(false);if(!wide.matches)panel()};
$('#menu').onclick=()=>{menu(true);panel(groupOf(here())||'Brand')};$('#shade').onclick=tuck;$('#hide').onclick=()=>{keep=false;panel();$('.cat.on')?.focus()};
// picking another category opens its first page and keeps its list open; picking the current one shows or hides its list
let hold=false;
$$('[data-cat]').forEach(b=>b.onclick=()=>{const n=b.dataset.cat;if(n!==groupOf(here())){keep=hold=true;location.hash=$('[data-group="'+n+'"] a').hash;return}const shut=b.getAttribute('aria-expanded')==='true';keep=!shut;panel(shut?'':n)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open&&!vw.open)tuck()});wide.addEventListener('change',()=>panel(wide.matches&&keep?groupOf(here()):''));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))tuck()});
const here=()=>{const h=location.hash.slice(1);return SETS[h]||views.includes(h)||PROJECTS.some(p=>h==='project-'+p.id)?h:h.startsWith('project-')?'projects':h==='post-maker'?'social':h==='email'?'newsletters':h==='graphics'?'illustrations':h==='templates'?'presentation':'home'};
// "Last updated" under each page title: the newest line in LOG that names the page. Overview shows the newest of all, Projects the newest of the projects this person can see
const stampPage=()=>{const p=$('.view:not([hidden]) .head p');if(!p)return;const v=here(),u=LOG.find(u=>v==='home'||(v==='projects'?/^project-/.test(u[3]):[u[3],...(u[4]||'').split(' ')].includes(v)));if(u&&!$('#q').value)p.dataset.upd='Last updated '+new Date(u[0]).toLocaleDateString('en-US',{timeZone:'America/Toronto',month:'short',day:'numeric',year:'numeric'});else delete p.dataset.upd};
// "Last brand update" banner: shows the newest line of UPDATES in data.js or of a project this person can see, always in Eastern Time. Clicking the activity opens the full list, which can be exported as CSV
const when=(t,o)=>new Date(t).toLocaleString('en-US',{timeZone:'America/Toronto',...o}),day=t=>when(t,{month:'short',day:'numeric',year:'numeric'}),clock=t=>when(t,{hour:'numeric',minute:'2-digit'}).replace(/\s/g,' ');
let LOG=[];
const drawUpdates=()=>{LOG=[...UPDATES,...PROJECTS.flatMap(p=>(p.updates||[]).map(u=>[u.at,u.area,u.what,u.page]))].sort((a,b)=>b[0]<a[0]?-1:b[0]>a[0]?1:0);const[t,,n]=LOG[0];
  $('#updated').innerHTML=`<b>Last brand update</b> <time datetime="${esc(t)}">${day(t)} at ${clock(t)} ET</time> - <button class="act" id="uopen" aria-haspopup="dialog" title="See all brand updates">${esc(n)}</button>`;
  $('#ulist').innerHTML=LOG.map(([t,a,n,p])=>`<tr><td>${day(t)}<small>${clock(t)}</small></td><td><a href="#${esc(p)}">${esc(n)}</a><small>${esc(a)}</small></td></tr>`).join('');$('#ucount').textContent=LOG.length+' updates, newest first. Click one to open its page. Times are Eastern.'};
$('#updated').onclick=e=>{if(!e.target.closest('#uopen'))return;$('#hist').showModal();$('#hist .vb').scrollTop=0};$('#ulist').onclick=e=>{if(e.target.closest('a'))$('#hist').close()};$('#ux').onclick=()=>$('#hist').close();$('#hist').onclick=e=>{if(e.target===$('#hist'))$('#hist').close()};
// the mark at the start (BOM) makes Excel read the file correctly
$('#ucsv').onclick=run(()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"',d=t=>new Date(t).toLocaleDateString('en-CA',{timeZone:'America/Toronto'});return save(new Blob(['\ufeff'+[['Date','Time (ET)','Area','Activity'],...LOG.map(([t,a,n])=>[d(t),clock(t),a,n])].map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv'}),'broad-reach-brand-updates.csv')});
new ResizeObserver(()=>document.documentElement.style.setProperty('--ban',$('#updated').offsetHeight+'px')).observe($('#updated'));
const show=v=>{const g=SETS[v];if(g){if(set!==v)ig=-1;set=v;drawSet()}const pj=PROJECTS.find(p=>'project-'+p.id===v);if(pj)drawProject(pj);$$('.view').forEach(s=>s.hidden=s.id!=='v-'+(g?'graphics':pj?'project':v));$$('#nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v==='home')drawRecent();const pt=v==='results'?'Search':$('.view:not([hidden]) h1')?.textContent;document.title=(v==='home'||!pt?'':pt+' | ')+'Broad Reach brand hub';if(v==='website')fit();stampPage()};
const route=()=>{const v=here(),n=groupOf(v);$('#q').value='';show(v);$$('.cat').forEach(b=>b.classList.toggle('on',b.dataset.cat?b.dataset.cat===n:b.hash==='#'+v));if(hold){hold=false;panel(n)}else{menu(false);panel(wide.matches&&keep?n:'')}scrollTo(0,0)};addEventListener('hashchange',()=>{if(dlg.open)dlg.close();if(vw.open)vw.close();route()});
$('#comps').addEventListener('click',e=>{if(e.target.closest('.demo a'))e.preventDefault()});$('#comps').addEventListener('submit',e=>e.preventDefault());
// Search: every word must match. Names count more than search words, and words that mean the same (SYN) count less. If nothing matches, the closest spelling is tried.
const stem=w=>w.length<4?w:w.replace(/ies$/,'y').replace(/(x|ch|sh|ss)es$/,'$1').replace(/([^s])s$/,'$1'),words=t=>t.toLowerCase().normalize('NFKD').replace(/[^\w#&]+/g,' ').split(/[\s_]+/).filter(Boolean),SMALL=new Set('the a an of for and with in on to my our'.split(' '));
const CATW={posts:'social post linkedin template',banners:'linkedin banner template',newsletter:'newsletter email banner',cards:'business card template print',logos:'logo',photos:'photo','line-icons':'line icon','icon-tiles':'icon tile',illustrations:'illustration',flags:'flag country',patterns:'pattern background',maps:'map',trucks:'truck cut-out'};
let INDEX=null;
const index=()=>{const E=(type,x,name,tags)=>({type,x,name:words(name),tags:words(tags||'')});return[
  ...COLOURS.map(c=>E('color',c,c[0],'color #'+c[1]+' '+c[1]+' '+c[2])),
  E('file',null,'Presentation template','google slides pptx download town hall deck'),...SLIDES.map((s,i)=>E('slide',i,s[0],s[1]+' presentation slide template')),
  ...EMAILS.map(m=>E('mail',m,m[0],m[1]+' email template html')),...NEWS.map(m=>E('mail',m,m[0],m[1]+' email newsletter template html')),
  ...ASSETS.filter(x=>!x.dark&&!x.old).map(x=>E('asset',x,label(x),x.tags+' '+(CATW[x.cat]||x.cat)+' '+(x.grp||''))),
  ...VIEWS.map(x=>E('view',x,x.name,x.tags+' '+x.note)),...COMPONENTS.map(c=>E('comp',c,c.name,(c.k||'')+' component ui website '+G[c.g]))]};
const pages=()=>$$('#nav a').map(a=>{const h=a.hash.slice(1),p=PROJECTS.find(p=>h==='project-'+p.id);return{type:'page',x:a,name:words(a.querySelector('span').textContent),tags:words((PAGE_WORDS[h]||'')+' '+a.closest('[data-group]').dataset.group+' '+(p?p.tags+' project':''))}});
const rank=(e,ws)=>{let s=0;for(const w of ws){const t=stem(w),like=(SYN.find(g=>g.some(x=>stem(x)===t))||[]).map(stem),hit=(l,f)=>l.some(f);
  const v=hit(e.name,n=>stem(n)===t)?10:hit(e.name,n=>n.startsWith(t))?8:hit(e.tags,n=>n.startsWith(t))?5:hit(e.name,n=>like.includes(stem(n)))?4:hit(e.tags,n=>like.includes(stem(n)))?3:0;if(!v)return 0;s+=v}return s};
const far=(a,b)=>{let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let k=1;k<=b.length;k++)n[k]=Math.min(r[k]+1,n[k-1]+1,r[k-1]+(a[i-1]!==b[k-1]));r=n}return r[b.length]};
const spell=(w,all)=>{if(w.length<4)return w;let best=w,m=w.length>6?3:2;for(const v of all){if(Math.abs(v.length-w.length)>=m||v.length<4)continue;const n=far(w,v);if(n<m){m=n;best=v}}return best};
const fileCard=()=>`<article class="as vt"><a class="pv" href="#presentation" aria-label="Open Presentation"><img src="assets/slides/slide-1.jpg" alt=""></a><div class="ft"><span><b>Presentation template</b><br><small>12 slides, .pptx</small></span><span class="fm"><button data-file="files/broad-reach-presentation-template.pptx">Download</button></span></div></article>`;
const slideCard=i=>`<article class="as vt"><a class="pv" href="#presentation" aria-label="Open ${esc(SLIDES[i][0])} slide"><img src="assets/slides/slide-${i+1}.jpg" alt="" loading="lazy"></a><div class="ft"><span><b>${esc(SLIDES[i][0])} slide</b><br><small>In the presentation template</small></span></div></article>`;
const goTo=a=>`<a href="${a.hash}">${esc(a.querySelector('span').textContent)}</a>`;
$('#q').oninput=e=>{const raw=e.target.value.trim();if(!raw)return show(here());show('results');INDEX??=index();
  const all=[...pages(),...INDEX],find=ws=>all.map(x=>[rank(x,ws),x]).filter(r=>r[0]).sort((a,b)=>b[0]-a[0]);
  let ws=words(raw);const big=ws.filter(w=>!SMALL.has(w));if(big.length)ws=big;let r=ws.length?find(ws):[],said=raw;
  if(!r.length&&ws.length>1&&(r=find([ws.join('')])).length)ws=[ws.join('')]; // "power point"
  if(!r.length&&ws.length){const voc=new Set([...SYN.flat(),...all.flatMap(x=>[...x.name,...x.tags])]),fix=ws.map(w=>spell(w,voc));if(fix.join()!==ws.join()&&(r=find(fix)).length){said=fix.join(' ');ws=fix}}
  const of=(...t)=>r.filter(x=>t.includes(x[1].type)).map(x=>x[1]),n=r.length,sec=(h,b,c)=>b?`<section><h2 class="gh">${h}</h2><div class="${c}">${b}</div></section>`:'';
  $('#rh').textContent=n?`${n} result${n>1?'s':''} for "${said}"`:`Nothing found for "${raw}"`;
  const pg=of('page').map(x=>x.x),as=of('asset').map(x=>x.x),on=new Set(pg.map(a=>a.hash.slice(1)));
  const also=n&&ALSO.find(([k])=>ws.some(w=>(SYN.find(g=>g.includes(k))||[k]).some(x=>stem(x)===stem(w))));
  const more=also?also[2].filter(h=>!on.has(h)).map(h=>$(`#nav a[href="#${h}"]`)).filter(Boolean):[];
  $('#rout').innerHTML=sec('Pages',pg.map(goTo).join(''),'chips')
    +sec('Templates',of('file','slide','mail').map(({type,x})=>type==='file'?fileCard():type==='slide'?slideCard(x):mailTile(x)).join(''),'grid g4')
    +sec('Colors',of('color').map(x=>sw(x.x)).join(''),'sw')
    +sec('Photos',as.filter(x=>x.photo).map(tile).join(''),'grid g3 photos')
    +sec('Graphics and assets',as.filter(x=>!x.photo).map(tile).join(''),'grid g4')
    +sec('Designs to look at',of('view').map(x=>viewTile(x.x)).join(''),'grid g4')
    +sec('Website components',of('comp').map(({x})=>`<button data-cg="${x.g}">${esc(x.name)}</button>`).join(''),'chips')
    +sec(also?`Also useful for ${also[1]}`:'',more.map(goTo).join(''),'chips');
  $('#none').hidden=!!n};
refresh();route();
// load projects. Someone who is not the owner gets an empty answer for projects, so they only ever receive the public ones
(async()=>{const slow=setTimeout(()=>{if(pstate==='wait'){pstate='fail';drawProjects()}},10000),fail=()=>{clearTimeout(slow);if(pstate!=='ok'){pstate='fail';drawProjects()}};
  if(!inClaude){try{pub=await(await fetch('projects.json')).json()}catch{return fail()}clearTimeout(slow);pstate='ok';return refresh()}
  try{pdb=await claude.use('db')}catch{}if(!pdb)return fail();
  const on=(c,f)=>pdb.collection(c).onSnapshot(s=>{f(s.docs.map(d=>({...d.data(),id:d.id})));if(mine&&pub){if(s.metadata.fromCache&&!PROJECTS.length&&!mine.length&&!pub.length)return;clearTimeout(slow);pstate='ok';refresh()}},fail);
  on('projects',l=>mine=l);on('shared',l=>pub=l)})();
}
