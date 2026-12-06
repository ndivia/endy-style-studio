// Pure style operations; no DOM or model-specific knowledge.
export const unique = xs => [...new Set(xs)];
export const slug = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'') || 'element';
export const sides = ['positive','negative'];
export const normalize = s => String(s).trim().toLowerCase().replace(/\s+/g,' ');
export const sameTags = (a,b) => a.length===b.length && new Set(a).size===new Set(b).size && a.every(x=>b.includes(x));
export const matches = (work,styles) => styles.filter(s=>sides.every(k=>sameTags(work[k],s[k])));
export const emptyStyle = () => ({name:'Untitled style',positive:[],negative:[],derivedFrom:[]});
export function loadStyle(work,style,mix=false){
 const next={name:mix&&sides.some(k=>work[k].length)?work.name+' × '+style.name:style.name,derivedFrom:mix?unique([...work.derivedFrom,...(style.derivedFrom||[]),style.id]):unique([...(style.derivedFrom||[]),style.id])};
 for(const k of sides)next[k]=mix?unique([...work[k],...style[k]]):[...style[k]];
 return next;
}
export function addTag(work,id,side,from=null){
 if(!sides.includes(side))return work;
 const next={...work,positive:[...work.positive],negative:[...work.negative]};
 if(from&&from!==side&&sides.includes(from))next[from]=next[from].filter(x=>x!==id);
 next[side]=unique([...next[side],id]);return next;
}
export const removeTag=(work,id,side)=>({...work,[side]:work[side].filter(x=>x!==id)});
export function toggleTag(work,id,side){
 if(!sides.includes(side))return work;
 return work[side].includes(id)?removeTag(work,id,side):addTag(work,id,side);
}
export function makeOutput(work,profile,matched,legacyById,tagMap,convert=false){
 const dedicated=matched&&profile.dedicated?.[matched.id];
 if(dedicated&&dedicated.styleRevision===matched.revision&&typeof dedicated.positive==='string'&&(profile.negative!=='separate'||typeof dedicated.negative==='string')&&!convert)
   return {positive:dedicated.positive,negative:profile.negative==='separate'?dedicated.negative:'',kind:'Dedicated profile',omitted:profile.negative==='separate'?0:null};
 const original=matched&&legacyById.get(matched.legacyId);
 const words=k=>work[k].map(id=>tagMap.get(id)?.label||id);
 const p=words('positive'),n=words('negative');
 if(profile.format==='tags')return {positive:original?.positive??p.join(', '),negative:profile.negative==='separate'?(original?.negative??n.join(', ')):'',kind:original?'Original preset formula · not model-calibrated':'Generic tag adapter',omitted:profile.negative==='separate'?0:n.length};
 const mappings=profile.exclusionMappings||{};
 const converted=convert?unique(work.negative.map(id=>mappings[id]).filter(v=>typeof v==='string'&&v.trim())):[];
 return {positive:[p.length?'Visual style: '+p.join(', ')+'.':'',...converted].filter(Boolean).join(' '),negative:'',kind:'Generic descriptive adapter',omitted:convert?work.negative.filter(id=>!mappings[id]).length:n.length};
}
export function validateData(categories,families,styles,tags,profiles,legacy){
 const index=(items,label)=>{if(!Array.isArray(items))throw Error(label+' must be an array');const ids=items.map(x=>x.id);if(ids.some(id=>typeof id!=='string'||!id)||new Set(ids).size!==ids.length)throw Error('Invalid or duplicate '+label+' IDs');return new Set(ids)};
 const c=index(categories,'category'),f=index(families,'family'),t=index(tags,'tag');index(styles,'style');index(profiles,'profile');index(legacy,'legacy');
 for(const tag of tags)if(!c.has(tag.category)||typeof tag.label!=='string')throw Error('Invalid tag '+tag.id);
 for(const s of styles){if(!Array.isArray(s.familyIds)||s.familyIds.some(id=>!f.has(id)))throw Error('Unknown family in '+s.id);for(const k of sides)if(!Array.isArray(s[k])||s[k].some(id=>!t.has(id)))throw Error('Unknown tag in '+s.id)}
 for(const p of profiles)if(!['tags','natural'].includes(p.format)||!['separate','omit'].includes(p.negative))throw Error('Unsupported profile '+p.id);
}
export function exportStyle(work,tagMap){
 return {format:'ENDY Style Studio draft',version:1,style:{...work},tags:unique([...work.positive,...work.negative]).map(id=>{const t=tagMap.get(id);if(!t)throw Error('Unknown tag: '+id);return {id:t.id,label:t.label,category:t.category}})};
}
export function validateImport(data){
 if(data?.format!=='ENDY Style Studio draft'||data.version!==1)throw Error('Unsupported file. This build accepts Style Studio draft v1 only.');
 if(!data.style||typeof data.style.name!=='string'||data.style.name.length>160||!Array.isArray(data.tags)||data.tags.length>5000)throw Error('Invalid draft');
 const defs=new Map();
 for(const t of data.tags){if(typeof t.id!=='string'||!t.id||t.id.length>700||typeof t.label!=='string'||!t.label.trim()||t.label.length>500||defs.has(t.id))throw Error('Invalid imported tag');defs.set(t.id,t);}
 for(const k of sides)if(!Array.isArray(data.style[k])||data.style[k].length>5000||data.style[k].some(id=>!defs.has(id)))throw Error('Invalid '+k+' tags');
 return defs;
}
