import fs from 'node:fs'
import sharp from 'sharp'
import {minis} from '../src/october.js'
const f='prompts/IMAGE_GENERATION_MANIFEST.json',all=JSON.parse(fs.readFileSync(f))
const prompts=JSON.parse(fs.readFileSync('prompts/collection.json'))
const dir='public/assets/collection/'
async function register(name,source,prompt,dependencies,crop){
 const file=dir+name+'.png'
 await sharp(file).webp({quality:92}).toFile(dir+name+'.webp')
 const asset={id:'collection-'+name,realm:'master',category:'collection',prompt,dependencies,file,web:'/assets/collection/'+name+'.webp',status:crop?'extracted':'generated',approval:'pending',source,crop}
 const i=all.findIndex(x=>x.id===asset.id)
 if(i<0)all.push(asset)
 else all[i]=asset
}
await register('minis','original generated concept',prompts[0],['lineup'])
await register('capsule','original generated concept',prompts[1],[])
const file=dir+'minis.png'
const {width,height}=await sharp(file).metadata()
for(const [i,n] of minis.entries()){
 const x=[0,.329,.66,1],y=[0,.482,1],j=i%3,k=i<3?0:1
 const left=Math.round(width*x[j]),top=Math.round(height*y[k])
 const crop={left,top,width:Math.round(width*x[j+1])-left,height:Math.round(height*y[k+1])-top}
 await sharp(file).extract(crop).toFile(dir+'mini-'+i+'.png')
 await register('mini-'+i,'panel of original generated artwork',n+' • isolated panel from the six miniatures',['collection-minis'],crop)
}
fs.writeFileSync(f,JSON.stringify(all,null,2))
