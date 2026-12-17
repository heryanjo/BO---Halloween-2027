import fs from 'node:fs'
import sharp from 'sharp'
import {realms} from '../src/data.js'
const f='prompts/IMAGE_GENERATION_MANIFEST.json',all=JSON.parse(fs.readFileSync(f))
for(const r of realms){
 const dir='public/assets/realms/'+r.id+'/objects'
 fs.mkdirSync(dir,{recursive:true})
 const file=dir+'/../breakdown.png'
 const {width,height}=await sharp(file).metadata()
 const w=width/4
 const stops=({circus:[0,77,139,209,280],'giant-wilds':[0,68,133,195,280],'ice-age':[0,73,132,206,280],dinosaur:[0,74,137,213,280],egypt:[0,70,138,204,280]})[r.id]||[0,70,140,210,280]
 for(const [i,d] of r.decor.entries()){
 const n=String(i+1).padStart(2,'0')
 const row=Math.floor(i/4)
 const top=Math.round((r.id==='circus'&&i===12?201:stops[row])*height/280)
 const bottom=Math.round((r.id==='circus'&&i===8?201:stops[row+1])*height/280)
 const crop={left:Math.round(i%4*w)+2,top,width:Math.floor(w)-4,height:bottom-top}
 const path=dir+'/'+n+'.png',id=r.id+'-object-'+n
 const a=all.find(x=>x.id===id)
 if(a)a.crop=crop
 await sharp(file).extract(crop).toFile(path)
 await sharp(path).resize(140,80).toFile('output/obj-'+id+'.jpg')
 if(!all.some(x=>x.id===id))all.push({id,realm:r.id,category:d.name,source:'panel of original generated artwork',prompt:'Detail '+d.name+' from breakdown panel '+n,dependencies:[r.id+'-breakdown'],crop,file:path,status:'extracted',approval:'pending'})
 }
}
fs.writeFileSync(f,JSON.stringify(all,null,2))
