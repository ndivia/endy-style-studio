// Visual Atlas — a data-driven view over the existing universal tag catalog.
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls)=>{const e=node('button',text,cls);e.type='button';e.addEventListener('click',fn);return e};
const kinds=new Set(['line','line_character','cel','tonal','chiaroscuro','realism','saturation','halftone','brush','medium','light','effects']);
const types=new Set(['intensity','spectrum','variants','modifiers']);
let serial=0;
export function validateAtlas(data,tags){
 if(data?.version!==1||!Array.isArray(data.groups)||!data.groups.length)throw Error('Invalid visual atlas');
 const seen=new Set();
 for(const g of data.groups){
  if(typeof g.id!=='string'||seen.has(g.id)||!kinds.has(g.renderer)||!types.has(g.type)||typeof g.label!=='string'||typeof g.category!=='string'||!Array.isArray(g.options)||!g.options.length)throw Error('Invalid atlas family');
  seen.add(g.id);
  for(const o of g.options)if(!tags.has(o.tag)||typeof o.label!=='string'||typeof o.description!=='string'||!Number.isFinite(o.degree)||o.degree<0||o.degree>1)throw Error('Invalid atlas option: '+o.tag);
 }
}
export function sample(renderer,degree){
 const d=Math.min(1,Math.max(0,Number(degree)||0)),id='av'+(++serial),clip=id+'c',grad=id+'g',glow=id+'l';
 const face='M24 28Q24 14 60 14Q96 14 96 28L91 61Q60 89 29 61Z';
 const sphere='<circle cx="60" cy="40" r="30"';
 const bg='<rect width="120" height="80" rx="5" fill="#e1d8cc"/>';
 const defs='<defs><clipPath id="'+clip+'"><circle cx="60" cy="40" r="30"/></clipPath><radialGradient id="'+grad+'" cx="30%" cy="24%" r="80%"><stop stop-color="#f8dfc7"/><stop offset="52%" stop-color="#d0a186"/><stop offset="100%" stop-color="#5a404b"/></radialGradient><radialGradient id="'+glow+'"><stop stop-color="#ffebae" stop-opacity=".95"/><stop offset="100%" stop-color="#ffebae" stop-opacity="0"/></radialGradient></defs>';
 let body='';
 if(renderer==='line'||renderer==='line_character'){
  const w=.65+d*4.8;body='<g stroke="#3b3038" stroke-width="'+w+'" stroke-linejoin="round"><path d="'+face+'" fill="#e9bfa1"/><path d="M25 35Q16 10 54 7Q99 5 97 36Q76 31 56 19Q43 30 25 35Z" fill="#a38d75"/><path d="M36 42Q43 36 51 42M69 42Q78 36 85 42M51 62Q60 66 69 62" fill="none" stroke-linecap="round"/></g><circle cx="44" cy="45" r="2.8" fill="#4a6672"/><circle cx="77" cy="45" r="2.8" fill="#4a6672"/>';
  if(renderer==='line_character'&&d>0)body+='<path d="M25 35Q16 10 54 7Q99 5 97 36" fill="none" stroke="#3b3038" stroke-width="'+(2+d*5)+'" stroke-linecap="round"/>';
 }else if(['cel','tonal','chiaroscuro','realism'].includes(renderer)){
  body='<ellipse cx="60" cy="73" rx="28" ry="3" fill="#433640" opacity=".17"/>';
  if(renderer==='cel'){body+=sphere+' fill="#e6b89a"/><path d="M'+(88-d*15)+' 7Q'+(59-d*11)+' 40 '+(84-d*15)+' 73H100V0Z" fill="#79545e" opacity="'+(.44+d*.56)+'" clip-path="url(#'+clip+')"/>';if(d<.6)body+=sphere+' fill="url(#'+grad+')" opacity="'+(.3-d*.3)+'"/>';}
  if(renderer==='tonal'){body+=sphere+' fill="#ddb697"/>'+sphere+' fill="url(#'+grad+')" opacity="'+(.35+d*.65)+'"/>';}
  if(renderer==='chiaroscuro'){body+=sphere+' fill="url(#'+grad+')"/><path d="M70 8Q50 43 78 72H100V0Z" fill="#26232d" opacity="'+(.18+d*.82)+'" clip-path="url(#'+clip+')"/>';}
  if(renderer==='realism'){body+=sphere+' fill="url(#'+grad+')" stroke="#6b4c52" stroke-width="'+(1.7*(1-d))+'"/><ellipse cx="49" cy="28" rx="10" ry="7" fill="#fff0db" opacity="'+(.15+d*.4)+'"/>';if(d>0){for(let j=0;j<35*d;j++)body+='<circle cx="'+(33+j*17%54)+'" cy="'+(15+j*11%50)+'" r=".45" fill="#704c4a" opacity=".28" clip-path="url(#'+clip+')"/>';}}
 }else if(renderer==='saturation'){
  const s=8+d*90;body='<rect width="120" height="80" rx="5" fill="hsl(205,'+s+'%,72%)"/><circle cx="88" cy="20" r="12" fill="hsl(40,'+s+'%,66%)"/><path d="M0 64L32 24L73 65L120 35V80H0Z" fill="hsl(155,'+s+'%,40%)"/><path d="M0 72L43 51L85 72L120 58V80H0Z" fill="hsl(12,'+s+'%,57%)"/>';
 }else if(renderer==='halftone'){
  body='<rect width="120" height="80" rx="5" fill="#d7a98f"/><path d="M87 0H120V80H28Z" fill="#ae7d72"/>';for(let y=5;y<80;y+=7)for(let x=5;x<120;x+=7)if(x>87-y*.74)body+='<circle cx="'+x+'" cy="'+y+'" r="'+(.55+d*2.7)+'" fill="#563d49" opacity="'+(.4+d*.6)+'"/>';
 }else if(renderer==='brush'||renderer==='medium'){
  body='<path d="M0 60Q32 30 55 48Q90 10 120 25V80H0Z" fill="#73928c"/>';
  const colors=['#4a777b','#d9b795','#8b9e91','#527078','#ecd6b6'];
  const n=renderer==='brush'?20+Math.round(d*65):38;
  for(let j=0;j<n;j++){const x=j*29.31%120,y=j*19.7%80,col=colors[j%5];if(renderer==='medium'&&d<.2)body+='<ellipse cx="'+x+'" cy="'+y+'" rx="20" ry="9" fill="'+col+'" opacity=".15"/>';else if(renderer==='medium'&&d>.8)body+='<ellipse cx="'+x+'" cy="'+y+'" rx="16" ry="7" fill="#3c444b" opacity=".13"/>';else body+='<path d="M'+x+' '+y+'q8 -5 '+(8+d*15)+' -6" stroke="'+col+'" stroke-width="'+(2+d*7)+'" stroke-linecap="round" fill="none" opacity="'+(renderer==='medium'?.72:.32+d*.38)+'"/>';}
 }else if(renderer==='light'){
  body='<rect width="120" height="80" rx="5" fill="#343a48"/><circle cx="62" cy="42" r="25" fill="#545967"/>';
  if(d<.25)body+='<path d="M54 18A25 25 0 0 1 77 63" fill="none" stroke="#ffe0a3" stroke-width="4"/>';
  else if(d<.75)body+='<path d="M20 0L45 80H100L38 0Z" fill="#ffe1a3" opacity=".28"/><path d="M30 0L65 80H78L35 0Z" fill="#fff0c1" opacity=".32"/>';
  else body+='<circle cx="65" cy="28" r="35" fill="url(#'+glow+')"/><circle cx="65" cy="28" r="8" fill="#fff3cc"/>';
 }else if(renderer==='effects'){
  body='<rect width="120" height="80" rx="5" fill="#ded8cf"/>';
  if(d<.25){for(let j=0;j<22;j++)body+='<circle cx="'+(12+j*23%100)+'" cy="'+(10+j*17%60)+'" r="'+(1+j%5)+'" fill="#3b3540"/>';body+='<path d="M37 18L60 27L80 15L74 43L97 59L63 55L40 66L45 40L23 34Z" fill="#3b3540"/>';}
  else if(d<.75)body+='<circle cx="60" cy="40" r="28" fill="#64616a"/><path d="M35 42Q60 20 85 42Q60 60 35 42Z" fill="#e4ddd4"/><circle cx="60" cy="42" r="10" fill="#c03e51"/>';
  else{for(let j=0;j<7;j++)body+='<path d="M'+(8+j*4)+' '+(18+j*8)+'H'+(70+j*3)+'" stroke="#5d8896" opacity="'+(.15+j*.1)+'" stroke-width="4" stroke-linecap="round"/>';body+='<circle cx="83" cy="40" r="18" fill="#414b56"/>';}
 }
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 120 80');svg.setAttribute('class','sample');svg.setAttribute('aria-hidden','true');svg.innerHTML=defs+bg+body;return svg;
}
export function createAtlas(root,data,api){
 validateAtlas(data,api.getTags());
 const groups=data.groups;let filter='',active=groups[0].id;const selections=new Map(groups.map(g=>[g.id,Math.floor((g.options.length-1)/2)]));
 root.replaceChildren();
 const intro=node('p','Explore artistic effects. Samples explain individual properties, not generated images.','atlas-intro');
 const filterSelect=node('select');filterSelect.setAttribute('aria-label','Visual effect category');
 for(const c of ['',...new Set(groups.map(g=>g.category))]){const e=node('option',c||'All effect families');e.value=c;filterSelect.append(e);}
 const grid=node('div',null,'atlas-family-grid'),detail=node('div',null,'atlas-detail');
 root.append(intro,filterSelect,grid,detail);
 let currentButtons=[],currentChoice=null,addButtons=[],currentTag=null;
 const typeLabel={intensity:'Intensity · illustrative scale',spectrum:'Rendering spectrum · illustrative',variants:'Alternative techniques',modifiers:'Independent effects'};
 function groupList(){const list=groups.filter(g=>!filter||g.category===filter);if(!list.some(g=>g.id===active))active=list[0]?.id;grid.replaceChildren();for(const g of list){const b=btn('',()=>{active=g.id;groupList();renderDetail()},'atlas-family');b.setAttribute('aria-pressed',String(g.id===active));b.append(sample(g.renderer,g.options[selections.get(g.id)].degree),node('strong',g.label),node('small',g.category));grid.append(b);}api.count(list.reduce((n,g)=>n+g.options.length,0));}
 function renderDetail(){
  const g=groups.find(g=>g.id===active);detail.replaceChildren();if(!g)return;
  detail.append(node('h3',g.label),node('span',typeLabel[g.type],'atlas-type'),node('p',g.description,'muted'));
  const samples=node('div',null,'atlas-samples');currentButtons=[];addButtons=[];
  const selected=node('div',null,'atlas-selected');
  const range=node('input');range.type='range';range.className='atlas-range';range.min='0';range.max=String(g.options.length-1);range.step='1';range.setAttribute('aria-label',g.label+' level');
  const selectIndex=i=>{selections.set(g.id,i);range.value=String(i);const o=g.options[i];range.setAttribute('aria-valuetext',o.label);currentTag=o.tag;currentButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));const t=api.getTags().get(o.tag);selected.replaceChildren(node('strong',o.label),node('p',o.description,'muted'),node('code',t.label));syncButtons();renderRelated(o.tag,related);};
  g.options.forEach((o,i)=>{const b=btn('',()=>selectIndex(i),'atlas-choice');b.append(sample(g.renderer,o.degree),node('span',o.label));currentButtons.push(b);samples.append(b);});
  detail.append(samples);
  if((g.type==='intensity'||g.type==='spectrum')&&g.options.length>1){range.addEventListener('input',()=>selectIndex(Number(range.value)));detail.append(range);}
  detail.append(selected);
  const controls=node('div',null,'atlas-add');for(const side of ['positive','negative']){const b=btn(side==='positive'?'+ Positive':'− Negative',()=>{if(currentTag)api.toggle(currentTag,side);});addButtons.push([side,b]);controls.append(b);}detail.append(controls);
  const more=btn('Find tag in full pool',()=>api.showTags(currentTag),'small');detail.append(more);
  const related=node('div');detail.append(related);
  selectIndex(selections.get(g.id));
 }
 function renderRelated(id,container){container.replaceChildren();const styles=api.styles.filter(s=>s.positive.includes(id)).slice(0,3);if(!styles.length)return;container.append(node('p','Used in these styles · context, not isolated effect','muted'));const row=node('div',null,'atlas-related');for(const s of styles){const fig=node('figure'),img=node('img');img.src=new URL(s.preview,globalThis.endyStyleResourceBase||document.baseURI).href;img.alt=s.name;img.loading='lazy';img.addEventListener('error',()=>{img.src=new URL('assets/style-previews/placeholder.svg',globalThis.endyStyleResourceBase||document.baseURI).href},{once:true});fig.append(img,node('figcaption',s.name));row.append(fig);}container.append(row);}
 function syncButtons(){const w=api.getWork();for(const [side,b] of addButtons){const inSide=w[side].includes(currentTag);b.disabled=false;b.classList.toggle('in',inSide);b.setAttribute('aria-pressed',String(inSide));b.setAttribute('aria-label',side+' membership');b.title=(inSide?'Remove from ':'Add to ')+side;b.textContent=inSide?(side==='positive'?'✓ Positive':'✓ Negative'):(side==='positive'?'+ Positive':'− Negative');}}
 filterSelect.onchange=()=>{filter=filterSelect.value;groupList();renderDetail();};
 groupList();renderDetail();
 return {sync(){syncButtons();api.count(groups.filter(g=>!filter||g.category===filter).reduce((n,g)=>n+g.options.length,0));}};
}
