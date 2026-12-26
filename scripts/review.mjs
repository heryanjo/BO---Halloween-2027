import {run} from './browser.mjs'
import {realms} from '../src/data.js'
import fs from 'node:fs'
fs.mkdirSync('output/playwright',{recursive:true})
await run(async(p,url)=>{
 const shot=async name=>p.screenshot({path:'output/playwright/'+name+'.jpg',quality:88})
 p.setDefaultTimeout(5000)
 await p.goto(url)
 await p.waitForSelector('.doors')
 await p.evaluate(()=>document.fonts.ready)
 await shot('desktop')
 const click=s=>p.locator(s).first().click()
 await click('[data-act=menu]')
 await click('.present')
 await p.waitForSelector('.deck')
 console.log('Fullscreen',await p.evaluate(()=>!!document.fullscreenElement))
 await p.keyboard.press('ArrowRight')
 console.log(await p.locator('.controls span').innerText())
 await p.keyboard.press('o')
 await click('[data-slide="7"]')
 await p.keyboard.press('ArrowLeft')
 await click('[data-act=close]')
 await click('[data-act=menu]')
 await click('.menu a[href="#atlas"]')
 await click('#atlas [data-choice="3"]')
 await click('summary')
 await p.locator('.detail .thumb:visible').first().locator('img').evaluate(i=>i.decode())
 await click('.detail .thumb')
 await p.keyboard.press('ArrowRight')
 await p.keyboard.press('Escape')
 for(const [width,height] of [[1440,810],[390,844],[768,1024],[320,640]]){
 await p.setViewportSize({width,height})
 for(const id of ['home',...realms.map(r=>r.id)]){
 await p.goto(url+'#'+id)
 await p.waitForSelector(id==='home'?'.doors':'.realm')
 await p.waitForFunction(id=>id==='home'?!!document.querySelector('#home'):document.querySelector('.variant')?.src.includes('/'+id+'.svg'),id)
 await p.evaluate(async()=>{const imgs=[...document.images];for(const i of imgs)i.loading='eager';await Promise.all(imgs.map(i=>i.decode()))})
 const w=await p.evaluate(()=>document.documentElement.scrollWidth)
 console.log(id,width,w)
 if(w>width)process.exitCode=1
 if(w>width)console.log(await p.evaluate(()=>[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.tabs,.doors')).map(e=>e.tagName+'.'+e.className).slice(0,12)))
 if(width===390&&id==='home')await shot('mobile')
 if(id==='egypt')await shot('realm'+width)
 }
 }
})
