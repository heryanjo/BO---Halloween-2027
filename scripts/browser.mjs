import {chromium} from 'playwright-core'
import {createServer} from 'vite'
export async function run(fn){
 const server=await createServer({server:{host:'127.0.0.1',port:5198},logLevel:'error'})
 await server.listen()
 try{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true})
 try{
 const page=await browser.newPage({viewport:{width:1440,height:810},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 const url=server.resolvedUrls.local[0]
 await fn(page,url)
 if(errors.length)throw Error([...new Set(errors)].join('\n'))
 }finally{await browser.close()}
 }finally{await server.close()}
}
export const ready=p=>p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
