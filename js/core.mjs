// Pure style operations; no DOM or model-specific knowledge.
export const unique = xs => [...new Set(xs)];
export const slug = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'') || 'element';
export const sides = ['positive','negative'];
export const tagVisible = (tag,scope='style') => scope==='all'||(scope==='legacy'?tag.scope==='legacy':tag.scope!=='legacy');
export const sameImportedTag = (existing, incoming, category) => !!existing && existing.label===incoming.label && (existing.category===category || (!existing.custom && existing.previousCategory===category));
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

export function mergePersonalLibrary(current,incoming,officialTags,officialStyles,categories){
 if(incoming?.format!=='ENDY Style personal library'||incoming.version!==1||!Array.isArray(incoming.styles)||!Array.isArray(incoming.tags))throw Error('Invalid personal library backup');
 const cats=new Set(categories.map(c=>c.id)), officialTagIds=new Set(officialTags.map(t=>t.id)),officialStyleIds=new Set(officialStyles.map(s=>s.id));
 const tags=new Map(current.tags.map(t=>[t.id,t])),styles=new Map(current.styles.map(s=>[s.id,s]));
 const same=(a,b)=>{if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&same(a[k],b[k]));};
 const merge=(map,entry)=>{if(map.has(entry.id)&&!same(map.get(entry.id),entry))throw Error('Conflicting library ID: '+entry.id);map.set(entry.id,entry);};
 const validId=id=>typeof id==='string'&&id.length>0&&id.length<=700;
 for(const t of incoming.tags){if(!t||!validId(t.id)||!t.id.startsWith('custom_')||officialTagIds.has(t.id)||typeof t.label!=='string'||!t.label.trim()||t.label.length>500||!cats.has(t.category)||t.custom!==true||!Array.isArray(t.aliases)||t.aliases.some(a=>typeof a!=='string'))throw Error('Invalid personal tag');merge(tags,t);}
 const available=new Set([...officialTagIds,...tags.keys()]);
 for(const s of incoming.styles){if(!s||!validId(s.id)||!s.id.startsWith('custom_')||officialStyleIds.has(s.id)||typeof s.name!=='string'||!s.name.trim()||s.name.length>160||!Array.isArray(s.derivedFrom)||s.derivedFrom.some(id=>!validId(id))||!Array.isArray(s.familyIds)||s.familyIds.some(id=>!validId(id))||sides.some(k=>!Array.isArray(s[k])||s[k].some(id=>!available.has(id))))throw Error('Invalid personal style or missing tag');merge(styles,s);}
 return {styles:[...styles.values()],tags:[...tags.values()]};
}


/* Native Style payload in shared ENDY Card 1.0/1.1. No inverse prompt parsing. */
const styleRecord = v => !!v && typeof v==='object' && !Array.isArray(v);
const styleClone = v => JSON.parse(JSON.stringify(v));
export function validateStyleEnvelope(card){
 if(!styleRecord(card)||!['1.0','1.1'].includes(card.protocolVersion))throw Error('Unsupported ENDY Card version');
 for(const k of ['metadata','character','idea','style','references'])if(!styleRecord(card[k]))throw Error('Missing/invalid Card section: '+k);
 if(card.protocolVersion==='1.1')for(let i=1;i<=5;i++)if(!styleRecord(card.character['subject0'+i]))throw Error('Missing/invalid Character field subject0'+i);
 return card;
}
export function emptyStyleCard(){
 return {protocolVersion:'1.1',metadata:{},character:{subject01:{},subject02:{},subject03:{},subject04:{},subject05:{}},idea:{},style:{},references:{}};
}
export function styleCardDraft(card){
 validateStyleEnvelope(card);
 const n=card.style.nativeData;
 if(!styleRecord(n)||n.kind!=='style'||n.schemaVersion!=='0.1.0')throw Error('This Card has no supported native Style selection. No prompt reconstruction performed.');
 if(!styleRecord(card.style.promptContribution))throw Error('Missing Style prompt contribution');
 if(!Array.isArray(n.tags))throw Error('Invalid Style tag definitions');
 const draft={format:'ENDY Style Studio draft',version:1,style:{name:n.name,positive:n.positive,negative:n.negative,derivedFrom:n.derivedFrom},tags:n.tags.map(t=>({id:t.id,label:t.label,category:t.category}))};
 validateImport(draft);
 return draft;
}
export function makeStyleCard(work,tagMap,profiles,matched,legacyById,settings={},baseCard=null){
 const draft=exportStyle(work,tagMap);
 validateImport(draft);
 if(!work.name.trim()||!work.positive.length)throw Error('Choose a name and at least one positive style tag');
 const tagProfile=profiles.find(p=>p.format==='tags'&&p.negative==='separate');
 const naturalProfile=profiles.find(p=>p.format==='natural');
 if(!tagProfile||!naturalProfile)throw Error('Required output profiles unavailable');
 const tagsOut=makeOutput(work,tagProfile,matched,legacyById,tagMap,false);
 const naturalOut=makeOutput(work,naturalProfile,matched,legacyById,tagMap,!!settings.convert);
 if(!tagsOut.positive.trim())throw Error('Empty Perchance contribution');
 const card=baseCard?styleClone(validateStyleEnvelope(baseCard)):emptyStyleCard();
 const old=card.style;
 if(Object.keys(old).length)styleCardDraft(card);
 const prior=old.nativeData||{};
 const previousTags=new Map((prior.tags||[]).map(t=>[t.id,t]));
 const nativeData={...prior,schemaVersion:'0.1.0',kind:'style',name:work.name.trim(),positive:[...work.positive],negative:[...work.negative],derivedFrom:[...(work.derivedFrom||[])],tags:draft.tags.map(t=>({...previousTags.get(t.id),...t})),canonicalId:matched?.id||null,canonicalRevision:matched?.revision??null};
 const contribution=old.promptContribution||{};
 card.style={...old,nativeData,promptContribution:{...contribution,syntax:'perchance',text:tagsOut.positive,negativePrompt:tagsOut.negative,profiles:{...contribution.profiles,perchance:tagsOut.positive,illustrious:tagsOut.positive,krea:naturalOut.positive,flux:naturalOut.positive},negativeProfiles:{...contribution.negativeProfiles,perchance:tagsOut.negative,illustrious:tagsOut.negative,krea:'',flux:''}},referenceImage:old.referenceImage??null,editorSettings:{...old.editorSettings,profile:settings.profile===naturalProfile.id?naturalProfile.id:tagProfile.id,convert:!!settings.convert}};
 return card;
}
export function projectStyleCard(card){
 validateStyleEnvelope(card);styleCardDraft(card);
 const next=emptyStyleCard();next.style=styleClone(card.style);return next;
}
