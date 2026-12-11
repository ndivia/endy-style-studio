import {validateData} from './core.mjs';
async function json(path){const res=await fetch(new URL(path,globalThis.endyStyleResourceBase||document.baseURI),{cache:'no-cache'});if(!res.ok)throw Error('Cannot load '+path+' ('+res.status+')');return res.json()}
export async function loadLibrary(){
 const m=await json('data/manifest.json');if(m.schemaVersion!==1)throw Error('Unsupported library schema');
 const [categories,families,styles,tags,profiles,legacy]=await Promise.all([json(m.categories),json(m.families),Promise.all(m.styles.map(json)).then(x=>x.flat()),Promise.all(m.tags.map(json)).then(x=>x.flat()),json(m.profiles),json(m.legacy)]);
 validateData(categories,families,styles,tags,profiles,legacy);
 let atlas=null,atlasWarning="";if(m.atlas){try{atlas=await json(m.atlas)}catch(e){atlasWarning="Visual atlas unavailable: "+e.message;}}return {manifest:m,categories,families,styles,tags,profiles,legacy,atlas,atlasWarning};
}
const key='endy-style-studio:v1:personal';
export function readPersonal(){try{const raw=localStorage.getItem(key);if(!raw)return {styles:[],tags:[],warning:''};const v=JSON.parse(raw);if(!Array.isArray(v.styles)||!Array.isArray(v.tags))throw Error('Invalid local library');return {...v,warning:''};}catch(e){return {styles:[],tags:[],warning:'Personal library could not be loaded: '+e.message};}}
export function writePersonal(data){localStorage.setItem(key,JSON.stringify({styles:data.styles,tags:data.tags}));}
