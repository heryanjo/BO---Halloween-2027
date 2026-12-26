import {run,ready} from './browser.mjs'
import {slides} from '../src/slides.js'
import fs from 'node:fs'
import sharp from 'sharp'
fs.mkdirSync('exports',{recursive:true})
await run(async(p,url)=>{
 await p.route('**/*.webp',async route=>{
 const path='public'+new URL(route.request().url()).pathname.replace('.webp','.png')
 const body=await sharp(path).resize({width:1650,withoutEnlargement:true}).jpeg({quality:88,mozjpeg:true}).toBuffer()
 await route.fulfill({body,contentType:'image/jpeg'})
 })
 await p.goto(url+'?print')
 await p.waitForSelector('.slide')
 await ready(p)
 const bad=await p.evaluate(()=>[...document.querySelectorAll('.canvas')].flatMap((el,i)=>{
 const b=el.getBoundingClientRect()
 return [...el.querySelectorAll('img,h2,p,h3,small,figcaption')].filter(e=>{const r=e.getBoundingClientRect();return r.right>b.right+1||r.bottom>b.bottom+1||r.left<b.left-1}).map(e=>[i+1,e.textContent||e.src])
 }))
 if(bad.length)throw Error(JSON.stringify(bad))
 const first=slides.findIndex(s=>s.title==='Collectibles • Series 01')+1
 const last=slides.findIndex(s=>s.title==='Merchandise')+1
 if(first<1 || last<=first)throw Error('Missing collection slides')
 await p.pdf({path:'exports/HOLLOWVERSE_MERCHANDISE.pdf',pageRanges:first+'-'+last,printBackground:true,preferCSSPageSize:true})
 await p.pdf({path:'exports/HOLLOWVERSE_BRAND_GUIDELINES.pdf',pageRanges:'4-8',printBackground:true,preferCSSPageSize:true})
 await p.pdf({path:'exports/BLACK_OWL_HALLOWEEN_2027_THE_HOLLOWVERSE.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
 console.log(slides.length+' slides')
})
