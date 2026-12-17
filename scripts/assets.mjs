import fs from 'node:fs'
import sharp from 'sharp'
import {realms,phases,safety,source} from '../src/data.js'
const write=fs.writeFileSync
const file='prompts/IMAGE_GENERATION_MANIFEST.json'
const all=JSON.parse(fs.readFileSync(file))
const get=id=>all.find(a=>a.id===id)
for(const path of ['scenic','details'])for(const x of JSON.parse(fs.readFileSync('prompts/'+path+'.json')))get(x.id).prompt=x.prompt
for(const a of all){
 if(a.panel!=null && !fs.existsSync(a.file)){
 const path=get(a.dependencies[0]).file
 if(fs.existsSync(path)){
 const {width,height}=await sharp(path).metadata(),w=Math.floor(width/2),h=Math.floor(height/2)
 await sharp(path).extract({left:(a.panel%2)*w+6,top:Math.floor(a.panel/2)*h+6,width:w-12,height:h-12}).png().toFile(a.file)
 a.status='extracted'
 }}
 if(['logo-presentation','identity','lineup','poster'].includes(a.category)){
 a.source='editorial composition of original artwork'
 a.prompt=({identity:'Silver symbol and horizontal lettering on obsidian with palette and type specimens.',lineup:'Side by side montage of six locked master portraits in realm order.',poster:'Original guardian, edited title, realm color and silver master logo, 4:5.', 'logo-presentation':'Silver Hollowverse lettering over centered original eclipse.'})[a.category]
 if(a.category==='poster')a.dependencies=[a.realm+'-guardian','master']
 if(a.id==='logo-presentation')a.dependencies=['eclipse','master']
 if(a.id==='identity')a.dependencies=['symbol','horizontal']
 if(fs.existsSync(a.file))a.status='composed'
 }
 if(fs.existsSync(a.file)){
 const web=a.file.replace('.png','.webp')
 if(!fs.existsSync(web)||fs.statSync(web).mtimeMs<fs.statSync(a.file).mtimeMs)await sharp(a.file).webp({quality:88}).toFile(web)
 a.web=web.replace('public','')
 }
}
for(const id of ['symbol','master','horizontal','stacked','black','white',...realms.map(r=>r.id)]){
 if(!get(id))all.push({id,realm:realms.some(r=>r.id===id)?id:'master',category:'logo',file:'public/assets/branding/'+id+'.svg',png:'public/assets/branding/'+id+'.png',source:'original vector',dependencies:[],status:'drawn',approval:'pending',prompt:'Custom lettering and six fractured radial blades. See scripts/brand.mjs.'})
}
write(file,JSON.stringify(all,null,2))
write('prompts/IMAGE_PROMPTS.md',all.map(a=>'## '+a.id+'\n'+a.file+' • '+a.source+'\n\n'+a.prompt+'\n\nReferensi — '+(a.dependencies.join(', ')||'tanpa referensi')).join('\n\n'))
write('docs/CHARACTER_BIBLE.md','# The Hollow Guardians\n\nGunakan gambar guardian sebagai acuan utama. Proporsi pembanding bersifat ilustratif. Cocokkan kembali ornamen, jari, lipatan, dan bidang tersembunyi sebelum pemodelan 3D.\n'+realms.map(r=>'\n## '+r.who+'\n'+r.design+'\n\n'+r.look+'\n\n'+['guardian','turnaround','details','statue'].map(k=>'['+k+'](../'+get(r.id+'-'+k).file+')').join(' · ')).join('\n'))
write('docs/DECORATION_ATLAS.md','# Decoration Atlas\n'+safety+'\n\nGambar menunjukkan konteks zona. Buka papan objek untuk melihat bentuk secara terpisah.\n'+realms.map(r=>'\n## '+r.title+'\n\n![Papan objek](../'+get(r.id+'-breakdown').file+')\n\n'+r.decor.map((d,i)=>'### '+d.name+' • '+d.priority+'\n\n![Objek](../public/assets/realms/'+r.id+'/objects/'+String(i+1).padStart(2,'0')+'.png)\n\n['+d.zone+'](../'+get(r.id+'-'+d.scene).file+') — '+d.why+'. '+d.view+'. Tampilan '+d.material+', '+d.size+'. '+d.mode+' • '+d.light+'. '+d.guest+'.').join('\n\n')).join('\n'))
write('docs/JOURNEY.md','# Catatan presenter\n'+realms.map(r=>'\n## '+r.title+'\n'+r.story+'\n\n'+r.steps.map((s,i)=>'* '+phases[i]+' — '+s).join('\n')+'\n\n'+r.light+' '+r.led).join('\n'))
console.log(all.filter(a=>!fs.existsSync(a.file)).map(a=>a.id).join(' '))
