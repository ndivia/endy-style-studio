import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {matches,emptyStyle,loadStyle,addTag,removeTag,toggleTag,makeOutput,validateData,exportStyle,validateImport,mergePersonalLibrary,tagVisible,sameImportedTag,emptyStyleCard,styleCardDraft,makeStyleCard,projectStyleCard} from '../js/core.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../data/'+p,import.meta.url),'utf8'));
const c=read('categories.json'),f=read('families.json'),s=read('styles/canonical.json'),t=read('tags/catalog.json'),p=read('profiles/catalog.json'),l=read('styles/legacy-presets.json');
const tags=new Map(t.map(x=>[x.id,x])),legacy=new Map(l.map(x=>[x.id,x]));
test('all migrated presets and tag references are valid',()=>{validateData(c,f,s,t,p,l);assert.equal(s.length,62);assert.equal(t.length,947);for(const a of s){const b=legacy.get(a.legacyId);for(const k of ['positive','negative'])assert.deepEqual(a[k].map(id=>tags.get(id).label),b[k].split(',').map(x=>x.trim()).filter(Boolean));}});
test('canonical match disappears and returns on negative edit',()=>{const a=s[0],w=loadStyle(emptyStyle(),a),id=w.negative[0],edit=removeTag(w,id,'negative');assert(matches(w,s).includes(a));assert(!matches(edit,s).includes(a));assert(matches(addTag(edit,id,'negative'),s).includes(a));});
test('mix and move do not mutate source',()=>{const a=s[0],b=s[1],w=loadStyle(loadStyle(emptyStyle(),a),b,true),id=w.positive[0],m=addTag(w,id,'negative','positive');assert(w.positive.includes(id));assert(!m.positive.includes(id));assert(m.negative.includes(id));assert(a.positive.includes(id));});
test('model switch preserves definition and original formula',()=>{const a=s[0],w=loadStyle(emptyStyle(),a),before=JSON.stringify(w);const tag=makeOutput(w,p.find(x=>x.id==='perchance'),a,legacy,tags);assert.equal(tag.positive,legacy.get(a.legacyId).positive);assert.equal(tag.negative,legacy.get(a.legacyId).negative);const k=makeOutput(w,p.find(x=>x.id==='krea2'),a,legacy,tags);assert.equal(k.negative,'');assert.equal(k.omitted,w.negative.length);assert.equal(JSON.stringify(w),before);});
test('draft contains portable tag definitions and rejects wrong protocol',()=>{const w=loadStyle(emptyStyle(),s[0]);const data=exportStyle(w,tags);assert(validateImport(data).has(w.positive[0]));assert.throws(()=>validateImport({format:'ENDY Card'}));});
test('dedicated profile only applies to matching revision and exact match',()=>{const a=s[0],w=loadStyle(emptyStyle(),a);const profile={...p[1],dedicated:{[a.id]:{styleRevision:a.revision,positive:'Calibrated sample'}}};assert.equal(makeOutput(w,profile,a,legacy,tags).positive,'Calibrated sample');assert.notEqual(makeOutput(removeTag(w,w.positive[0],'positive'),profile,null,legacy,tags).positive,'Calibrated sample');});

test('toggle controls add and remove independently on both sides',()=>{const id=t[0].id,w=emptyStyle(),pos=toggleTag(w,id,'positive'),both=toggleTag(pos,id,'negative'),neg=toggleTag(both,id,'positive'),none=toggleTag(neg,id,'negative');assert.deepEqual(pos.positive,[id]);assert.deepEqual(both.negative,[id]);assert.deepEqual(both.positive,[id]);assert.deepEqual(neg.positive,[]);assert.deepEqual(neg.negative,[id]);assert.deepEqual(none,w);assert.deepEqual(w.positive,[]);assert.equal(toggleTag(w,id,'invalid'),w);});
test('toggle restores exact canonical membership',()=>{const a=s[0],w=loadStyle(emptyStyle(),a),id=w.positive[0],edit=toggleTag(w,id,'positive');assert(!matches(edit,s).includes(a));assert(matches(toggleTag(edit,id,'positive'),s).includes(a));});

test('equivalent outputs have two profiles',()=>{assert.equal(p.length,2);assert.deepEqual(p.map(x=>[x.format,x.negative]),[['tags','separate'],['natural','omit']]);});
test('personal library backup merges without mutating or overwriting existing records',()=>{const tag={id:'custom_a',label:'Custom ink',category:'other',aliases:[],custom:true};const style={...emptyStyle(),name:'Mine',id:'custom_s',positive:[tag.id],familyIds:[]};const backup={format:'ENDY Style personal library',version:1,tags:[tag],styles:[style]},current={styles:[],tags:[]};const next=mergePersonalLibrary(current,backup,t,s,c);assert.deepEqual(next,{tags:[tag],styles:[style]});assert.deepEqual(current,{styles:[],tags:[]});assert.deepEqual(mergePersonalLibrary(next,backup,t,s,c),next);assert.throws(()=>mergePersonalLibrary(next,{...backup,tags:[{...tag,label:'Changed'}]},t,s,c));assert.throws(()=>mergePersonalLibrary(current,{...backup,tags:[]},t,s,c));});

test('scope review preserves all tag identities and keeps legacy opt-in',()=>{for(const tag of t){assert(['artistic','mixed','legacy','review'].includes(tag.scope));assert.equal(tagVisible(tag,'all'),true);assert.equal(tagVisible(tag),tag.scope!=='legacy');assert.equal(tagVisible(tag,'legacy'),tag.scope==='legacy');if(tag.previousCategory)assert(sameImportedTag(tag,{id:tag.id,label:tag.label},tag.previousCategory));}const a=t.find(x=>x.previousCategory);assert(a);assert(!sameImportedTag(a,{id:a.id,label:'different'},a.previousCategory));assert(tagVisible({custom:true}));});
test('all atlas options stay available in the default style scope',()=>{for(const g of read('atlas/catalog.json').groups)for(const o of g.options)assert(tagVisible(tags.get(o.tag)));});

test('native Card compiles original positive and negative and retains selections',()=>{
 for(const a of s){const w=loadStyle(emptyStyle(),a),card=makeStyleCard(w,tags,p,a,legacy);
 assert.equal(card.protocolVersion,'1.1');assert.equal(Object.keys(card.character).length,5);
 assert.equal(card.style.promptContribution.profiles.perchance,legacy.get(a.legacyId).positive);
 assert.equal(card.style.promptContribution.negativeProfiles.perchance,legacy.get(a.legacyId).negative);
 assert.deepEqual(styleCardDraft(card),exportStyle(w,tags));
 assert.deepEqual(card.style.promptContribution.profiles.krea,card.style.promptContribution.profiles.flux);}
});
test('editing Style preserves opaque Card data; Send projects only Style',()=>{
 const w=loadStyle(emptyStyle(),s[0]),base=makeStyleCard(w,tags,p,s[0],legacy);
 base.character.subject01={future:{keep:[1,2]}};base.idea={opaque:42};base.references={asset:'ref'};base.metadata={test:true};base.futureExtension={untouched:1};
 base.style.futureField={keep:true};base.style.referenceImage={dataUrl:'data:image/png;base64,AAAA'};
 const before=JSON.stringify(base),edited=makeStyleCard({...w,name:'Edited'},tags,p,s[0],legacy,{},base);
 for(const k of ['character','idea','metadata','references','futureExtension'])assert.deepEqual(edited[k],base[k]);
 assert.deepEqual(edited.style.futureField,base.style.futureField);assert.deepEqual(edited.style.referenceImage,base.style.referenceImage);assert.equal(JSON.stringify(base),before);
 const send=projectStyleCard(edited);assert.deepEqual(send.style,edited.style);assert.deepEqual(send.character,emptyStyleCard().character);assert.deepEqual(send.idea,{});assert.equal(send.futureExtension,undefined);
});
test('Card 1.0 preserves original version and unknown sections, unsupported native data rejected',()=>{
 const w=loadStyle(emptyStyle(),s[0]);const base={...emptyStyleCard(),protocolVersion:'1.0',character:{original:'opaque'},future:{a:1}};
 const card=makeStyleCard(w,tags,p,s[0],legacy,{},base);assert.equal(card.protocolVersion,'1.0');assert.deepEqual(card.character,base.character);assert.deepEqual(card.future,base.future);
 assert.throws(()=>styleCardDraft({...card,protocolVersion:'2.0'}));assert.throws(()=>styleCardDraft({...card,style:{promptContribution:{text:'foo'}}}));assert.throws(()=>makeStyleCard(emptyStyle(),tags,p,null,legacy));
});
