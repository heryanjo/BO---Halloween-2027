import fs from 'node:fs'
import sharp from 'sharp'
import {catalog,groups,storePath} from '../src/merch.js'
const manifest='prompts/IMAGE_GENERATION_MANIFEST.json'
const dir='public'+storePath
fs.mkdirSync('output',{recursive:true})
const records=JSON.parse(fs.readFileSync(manifest))
const inputs=JSON.parse(fs.readFileSync('prompts/merch.json'))
const save=(id,category,prompt,dependencies,crop)=>{
 const item={id:'merch-'+id,realm:'master',category,prompt,dependencies,file:dir+id+'.png',web:storePath+id+'.webp',approval:'pending',status:crop?'extracted':'generated',source:crop?'panel of original generated artwork':'original generated concept',crop}
 const i=records.findIndex(x=>x.id===item.id)
 if(i<0)records.push(item)
 else records[i]=item
}
for(const {id,prompt,refs} of inputs){
 const file=dir+id+'.png'
 const parent=sharp(file)
 const {width,height}=await parent.metadata()
 await parent.clone().webp({quality:93}).toFile(dir+id+'.webp')
 save(id,id==='blind-box'?'Blind box • Series 01':'merchandise study',prompt,refs.map(x=>x==='branding/symbol'?'symbol':'collection-minis'))
 if(id==='blind-box')continue
 const group=catalog[groups.indexOf(id)]
 for(const [i,{title,handle}] of group.products.entries()){
  const row=Math.floor(i/3),col=i%3
  const left=Math.round(col*width/3),top=Math.round(row*height/2)
  const crop={left,top,width:Math.round((col+1)*width/3)-left,height:Math.round((row+1)*height/2)-top}
  const panel=parent.clone().extract(crop)
  await panel.clone().png().toFile(dir+handle+'.png')
  await panel.clone().webp({quality:93}).toFile(dir+handle+'.webp')
  await panel.resize(185,185,{fit:'contain'}).jpeg().toFile('output/item-'+groups.indexOf(id)+'-'+i+'.jpg')
  save(handle,title,title+' • panel '+(i+1)+' of '+group.name,['merch-'+id],crop)
 }
}
fs.writeFileSync(manifest,JSON.stringify(records,null,2))
