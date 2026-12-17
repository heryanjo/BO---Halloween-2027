import {run,ready} from './browser.mjs'
import {realms} from '../src/data.js'
import fs from 'node:fs'
const f='prompts/IMAGE_GENERATION_MANIFEST.json',all=JSON.parse(fs.readFileSync(f))
await run(async(p,url)=>{
 async function save(file,mode,i,width,height,dep){
 const path='public/assets/'+file+'.png'
 await p.setViewportSize({width,height})
 await p.goto(url+'?plate='+mode+'&i='+i)
 await p.waitForSelector('.plate img')
 await ready(p)
 await p.screenshot({path})
 if(!all.some(a=>a.file===path))all.push({id:file.split('/').at(-1),realm:mode==='promo'?'master':realms[i].id,category:mode,prompt:'Typeset '+mode+' using local artwork and brand assets per src/plates.js',file:path,dependencies:dep,status:'composed',approval:'pending',source:'editorial composition of original artwork'})
 }
 for(const k of ['identity','logo-presentation','lineup'])await save('branding/'+k,k,0,2160,k==='lineup'?690:1215)
 for(const [i,r] of realms.entries()){
 await save('realms/'+r.id+'/poster','poster',i,1080,1350)
 await save('campaign/'+r.id+'-story','story',i,1080,1920,[r.id+'-hero','master'])
 await save('campaign/'+r.id+'-card','card',i,1080,1500,[r.id+'-guardian','master'])
 if(i<3)await save('campaign/promo-'+i,'promo',i,1080,1350,[['eclipse','six-portals','circus-guardian'][i],'symbol'])
 }
})
fs.writeFileSync(f,JSON.stringify(all,null,2))
