import fs from 'node:fs'
import sharp from 'sharp'
const [pattern,n,w,h]=process.argv.slice(2)
const files=fs.readdirSync('output').filter(s=>s.startsWith(pattern)&&s.endsWith('.jpg')).sort()
const layers=await Promise.all(files.map(async(f,i)=>({input:await sharp('output/'+f).resize(+w,+h,{fit:'contain'}).toBuffer(),left:i%n*(+w+3),top:Math.floor(i/n)*(+h+3)})))
await sharp({create:{width:n*(+w+3),height:Math.ceil(files.length/n)*(+h+3),channels:3,background:'#555'}}).composite(layers).jpeg({quality:91}).toFile('output/grid.jpg')
