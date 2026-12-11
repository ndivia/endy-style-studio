// Generate the HTML-panel source from the existing editor; do not edit the generated copy.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const host="// Perchance native plugin. No remote API, popup or fallback.\nglobalThis.endyStyleResourceBase=\"https://ndivia.github.io/endy-style-studio/\";\nglobalThis.endyStyleAI=async function(instruction){\n const run=typeof root!=='undefined'&&typeof root.ai==='function'?options=>root.ai(options):typeof ai==='function'?options=>ai(options):null;\n if(!run)throw Error('AI plugin unavailable');\n const result=await run({instruction:()=>instruction});\n if(result?.stopReason==='error')throw Error('AI generation failed');\n const value=typeof result==='string'?result:result?.generatedText??result?.text??'';\n if(typeof value!=='string'||!value.trim())throw Error('Empty AI response');\n return value.trim();\n};";
const paths=['js/core.mjs','js/library.mjs','js/atlas.mjs','js/app.mjs'];
const strip=s=>s.replace(/^import .*?;\s*$/gm,'').replace(/^export /gm,'');
const js=paths.map(p=>strip(read(p))).join('\n');
const css=['css/studio.css','css/endy-banner.css','css/endy-ui.css'].map(read).join('\n');
const body=read('index.html').split('<body>')[1].split('</body>')[0].replace(/<script type="module" src="js\/app\.mjs"><\/script>/,'').replace('src="assets/style-previews/placeholder.svg"','src="https://ndivia.github.io/endy-style-studio/assets/style-previews/placeholder.svg"');
if(/<\/script/i.test(js+host)||/<\/style/i.test(css))throw Error('Unsafe inline terminator');
const html='<!-- Generated from the existing Style sources. Paste in the official Perchance HTML panel. -->\n<style>\n'+css+'\n</style>\n'+body+'\n<script>\n(()=>{\n'+host+'\n'+js+'\n})();\n</script>\n';
mkdirSync(new URL('../perchance/',import.meta.url),{recursive:true});writeFileSync(new URL('../perchance/html.txt',import.meta.url),html);
