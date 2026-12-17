import fs from 'node:fs'
import sharp from 'sharp'
const file='prompts/IMAGE_GENERATION_MANIFEST.json',all=JSON.parse(fs.readFileSync(file))
for(const a of all.filter(x=>x.cats||x.category==='contact sheet')){
 const {data,info:{width:w,height:h}}=await sharp(a.file).greyscale().raw().toBuffer({resolveWithObject:true})
 function split(n,m,x,y,offset=0){
 let best=0,pos=0
 for(let i=Math.floor(n*.45);i<n*.55;i++){
 let total=0
 for(let j=0;j<m;j++)total+=Math.min(80,Math.abs(data[i*x+j*y+offset]-data[(i-1)*x+j*y+offset]))
 if(total>best){best=total;pos=i}
 }
 return Math.abs(pos-n/2)>n*.01?Math.floor(n/2):pos
 }
 const mid=split(h,w,w,1)
 const xs=[split(w,mid,1,w),split(w,h-mid,1,w,w*mid)]
 console.log(a.id,xs.map(x=>x-w/2),mid-h/2)
 for(const panel of all.filter(b=>b.dependencies[0]===a.id)){
 const j=panel.panel,k=j>>1
 const crop={left:(j%2?xs[k]:0)+4,top:(k?mid:0)+4,width:(j%2?w-xs[k]:xs[k])-8,height:(k?h-mid:mid)-8}
 await sharp(a.file).extract(crop).toFile(panel.file)
 panel.crop=crop
 }
}
fs.writeFileSync(file,JSON.stringify(all,null,2))
