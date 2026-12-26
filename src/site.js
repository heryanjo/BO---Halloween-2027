// Presentation and gallery entry point
import {gsap} from 'gsap'
import {realms,art,brand,scenes,source,safety,identity,premise,objective,editions,future,phases,campaign,motion} from './data.js'
import {logo} from './plates.js'
import {slides} from './slides.js'
import './deck.css'
import {extras,extraPage,signature,phasesPanel,highlights,interact} from './experience.js'
import './experience.css'
import './branddeck.css'
import {minis,traits} from './october.js'
const main=document.querySelector('main'),viewer=document.querySelector('dialog')
const paths={menu:'M2 8H22 M2 16H22',close:'M4 4L20 20M20 4L4 20',next:'M3 12H21M14 5L21 12L14 19',prev:'M21 12H3M10 5L3 12L10 19',full:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',play:'M6 4L20 12L6 20Z',down:'M4 8L12 16L20 8',grid:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',zoom:'M12 4V20 M4 12H20',sound:'M3 10V14M7 6V18M12 3V21M17 7V17M21 10V14'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="'+paths[k]+'"/></svg>'
const btn=(k,label,txt='')=>'<button data-act="'+k+'" title="'+label+'" aria-label="'+label+'">'+icon(k)+txt+'</button>'
const each=(arr,fn)=>arr.map(fn).join('')
const linked=(r,inner)=>'<a href="#'+r.id+'">'+inner+'</a>'
const thumb=(url,alt)=>'<button class="thumb" data-photo="'+url+'" aria-label="'+alt+'"><img loading="lazy" style="aspect-ratio:auto '+(url.includes('guardian.webp')?'2/3':url.includes('-story.')?'9/16':url.includes('-card.')?'1080/1500':/promo-|poster/.test(url)?'4/5':'16/9')+'" src="'+url+'" alt="'+alt+'">'+icon('zoom')+'</button>'
const picture=(url,alt)=>'<figure>'+thumb(url,alt)+'<figcaption>'+alt+'</figcaption></figure>'
const label=t=>'<small>'+t+'</small>'
const links={home:'Opening',universe:'The Universe',identity:'Brand Identity',realms:'The Realms',guardians:'The Hollow Guardians',atlas:'Decoration Atlas',journey:'Guest Journey',campaign:'Campaign',nights:'After Dark',kids:'Hollowverse Kids',collectibles:'Mini Guardians',merch:'Merchandise',future:'Next Chapters',sources:'Creative Notes'}
const header=`<header><a class="brand" href="#home" title="Black Owl · teks sementara">${logo('symbol')}<div>BLACK OWL<small>HALLOWEEN 2027</small></div></a><nav><button data-act="menu" aria-label="Menu"><span>Menu</span>${icon('menu')}</button></nav></header>`
const cover=`<div class="cover" id="home"><img class="sky" alt="" src="${brand('eclipse')}">
<div class="opening"><div class="chapter">Chapter I <i></i> The Awakening</div><h1>${logo()}</h1><div class="tag">Six Worlds. One Nightmare.</div><a class="cta" href="#universe">Enter the Hollowverse ${icon('next')}</a></div>
<div class="strip"><a href="#realms" class="divider">The Six Realms</a><div class="doors">${each(realms,r=>linked(r,`<img src="${art(r)}" alt="${r.title}"><span>${r.n}</span><b>${r.title}</b>`))}</div></div>
<div class="edges"><button data-act="sound" aria-pressed="false">${icon('sound')} <span>Sound off</span></button>${btn('full','Fullscreen')}</div></div>`
const select=()=>'<div class="tabs">'+each(realms,(r,i)=>`<button data-choice="${i}">${r.n} &nbsp; ${r.title}</button>`)+'</div>'
const title=(l,t)=>label(l)+'<h2>'+t+'</h2>'
const section=(key,html)=>'<section id="'+key+'">'+html+'</section>'
const atlas=r=>`<div class="split atlas"><aside>${picture(art(r,'breakdown'),r.title+' • Object study')}<p>${safety}</p></aside><div>${each(r.decor,(d,i)=>`<details><summary><em>${String(i+1).padStart(2,'0')}</em>${d.name}<small>${d.priority}</small>${icon('zoom')}</summary><div class="detail"><div>${thumb(art(r,'objects/'+String(i+1).padStart(2,'0')),d.name)}${thumb(art(r,d.scene),d.zone)}</div><div>${label(d.zone)}<p>${d.why}. ${d.view}. Tampilan ${d.material}, ${d.size}.</p><p>${d.mode} • ${d.light}. ${d.guest}.</p></div></div></details>`)}</div></div>`
const journey=r=>`<div class="journey">${each(r.steps,(s,i)=>`<article>${label('0'+(i+1)+' / '+phases[i])}${thumb(art(r,['facade','portal','reception','hall','statue','ceiling','photo','led','hero'][i]),phases[i])}<p>${s}</p></article>`)}</div>`
const motionRow=([name,words,urls])=>'<h3>'+name+'</h3><div class="trio">'+each(words,(s,i)=>picture(urls[i],s))+'</div>'
const posters=r=>`<div class="trio posters">${picture(art(r,'poster'),'Instagram • 4:5')}${picture('/assets/campaign/'+r.id+'-story.webp','Story • 9:16')}${picture('/assets/campaign/'+r.id+'-card.webp','Guardian card')}</div>`
const home=()=>cover+
section('universe',`<div class="split"><div>${title('Annual Immersive Halloween Experience','One beat behind')}<p>${premise}</p><p>${objective}</p></div>${thumb(brand('universe'),'The Hollowverse')}</div>`)+
section('identity',signature())+highlights()+
section('realms',title('Six Worlds. One Nightmare.','The Realms')+`<div class="compare">${each(realms,r=>linked(r,`<img src="${art(r)}" alt="">${label('Realm '+r.n+' / '+(r.outlet||'Outlet terbuka'))}<h3>${r.title}</h3><p>${r.name} · ${r.show}</p>${colors(r)}`))}</div>`)+
section('guardians',title('Character studies','The Hollow Guardians')+'<div class="cast">'+each(realms,r=>linked(r,'<img src="'+art(r,'guardian')+'" alt="">'+r.name))+'</div>')+
section('atlas',title('81 objects','Decoration Atlas')+select()+'<div data-panel="atlas"></div>')+
section('journey',title('Nine moments','Guest Journey')+select()+'<div data-panel="journey"></div>')+
section('campaign',title('Black Owl Halloween 2027','Campaign')+phasesPanel()+select()+'<div data-panel="posters"></div><div class="trio promos">'+each(campaign,([name,type,copy],i)=>'<div>'+picture('/assets/campaign/promo-'+i+'.webp',type+' / '+name)+'<p>'+copy+'</p></div>')+'</div>'+each(motion,motionRow))+
section('future',title('Annual franchise','Beyond Chapter I')+each(editions,(s,i)=>'<div class="row">'+label('Chapter '+realms[i].n)+'<h3>'+s+'</h3><p>'+future[i]+'</p></div>'))+
section('sources',title('Creative summary','One night. Six memories.')+'<p>'+objective+'</p><h3>Sources & credits</h3><p>'+source+' Font lokal menggunakan Cinzel dan Manrope. Konsep induk telah disepakati. Tema dunia, produk dan program Oktober masih dapat berubah.</p><a class="link" href="#home">Back to the eclipse ↑</a>')
const colors=r=>'<div class="colors">'+each(r.colors,c=>'<span title="'+c+'" style="border-color:'+c+'">'+c+'</span>')+'</div>'
const realm=r=>`<div class="realm" style="--accent:${r.colors[1]==='#110e11'?'#efb792':r.colors[2]}"><div class="banner">${thumb(art(r),r.title)}<div>${label('Realm '+r.n+' • '+(r.outlet||'Chapter I'))}<h1>${r.title}</h1><p>${r.tag}</p></div></div>
<section class="split"><div>${title(r.role,r.name)}<p>${r.story}</p><p>${r.design}</p>${colors(r)}<img class="variant" src="/assets/branding/${r.id}.svg" alt="Realm logo"></div>${thumb(art(r,'guardian'),r.name)}</section>
<section>${title('Character study','The Hollow Guardians')}<div class="duo">${each(['turnaround','details','statue','poster'],(k,i)=>picture(art(r,k),['Turnaround & scale','Portrait & materials','Statue concept','Key visual'][i]))}</div></section>
<section>${title('Scenography','Inside the Realm')}<div class="trio">${each(Object.keys(scenes),k=>picture(art(r,k),scenes[k]))}</div></section>
<section>${title('Scenic studies','Decoration Atlas')}${atlas(r)}</section>
<section class="split">${thumb(art(r,'led'),'LED • '+r.show)}<div>${title('Midnight • LED',r.show)}<p>${r.steps[7]}</p><p>${r.light} ${r.led}</p></div></section>
<section>${title('Nine moments','Guest Journey')}${journey(r)}</section>
<section>${title('Campaign','After dark')}${posters(r)}<a href="#realms" class="link">All realms</a> &nbsp; &nbsp; <a class="link" href="#${realms[(realms.indexOf(r)+1)%6].id}">Next realm ${icon('next')}</a></section></div>`

let choice=0,mode='',index=0,photos=[],current,ctx,hadFull=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function update(){
 const r=realms[choice]
 document.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.choice===choice))
 document.querySelectorAll('[data-panel]').forEach(el=>el.innerHTML=({atlas,journey,posters})[el.dataset.panel](r))
}
function render(){
 const id=location.hash.slice(1)||'home',r=realms.find(x=>x.id===id)
 if(viewer.open)viewer.close()
 const key=Object.hasOwn(extras,id)?id:r?.id||'home'
 if(current!==key||!main.children.length){
 current=key
 main.innerHTML=header+(r?realm(r):key==='home'?home():extraPage(key))
 update()
 if(!reduced.matches){
 bindMotion()
 if(!r && id==='home')gsap.timeline().from('.sky',{opacity:.3,duration:1}).from('.opening .logo',{opacity:0,scale:1.08,duration:1.15,filter:'blur(8px)'},.1).from('.cta,.strip',{opacity:0,y:10,stagger:.1,duration:.45},.6)
 else gsap.from('main>div',{opacity:.3,y:14,duration:.45,clearProps:'transform,opacity'})
 }
 }
 if(key==='home'&&Object.hasOwn(links,id))document.getElementById(id).scrollIntoView()
 else scrollTo(0,0)
 head()
}
let observer
function bindMotion(){
 observer?.disconnect()
 observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   if(reduced.matches)continue
   if(target.matches('.cast,.compare'))gsap.from(target.children,{opacity:.15,rotationY:-18,y:24,duration:.66,stagger:.055,clearProps:'transform,opacity'})
   else gsap.from(target,{clipPath:'inset(0 48% 0 48%)',duration:.85,ease:'power3.inOut',clearProps:'clipPath'})
  }
 },{threshold:.12})
 main.querySelectorAll('.cast,.compare,#universe .thumb,.markArt,.specialHero .artwork').forEach(el=>observer.observe(el))
 const sky=main.querySelector('.sky')
 if(sky){
  const drift=gsap.quickTo(sky,'x',{duration:.9,ease:'power2.out'})
  sky.parentElement.onpointermove=e=>{
   if(!reduced.matches&&e.pointerType==='mouse')drift((e.clientX/innerWidth-.5)*8)
  }
 }
}
function head(){document.querySelector('header')?.classList.toggle('fixed',scrollY>45)}
const fullscreen=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})
const actions=()=>btn('full','Fullscreen')+btn('close','Close')
function show(k,html){
 mode=k
 viewer.className=k
 viewer.innerHTML=html
 if(!viewer.open){hadFull=!!document.fullscreenElement;viewer.showModal()}
 viewer.scrollTop=0
}
function slide(n){
 index=Math.max(0,Math.min(slides.length-1,n))
 show('deck',slides[index].html+'<div class="controls">'+btn('prev','Previous')+'<span>'+(index+1)+' / '+slides.length+'</span>'+btn('next','Next')+btn('grid','Overview')+actions()+'</div><div class="progress" style="width:'+100*(index+1)/slides.length+'%"></div>')
 if(!reduced.matches)gsap.from('.slide',{opacity:.45,duration:.32})
}
function photo(n){
 index=(n+photos.length)%photos.length
 const el=photos[index],alt=el.getAttribute('aria-label')
 const enter=mode!=='light',source=el.getBoundingClientRect()
 show('light','<div class="floating"><img alt="'+alt+'" src="'+el.dataset.photo+'"></div><div class="controls">'+btn('prev','Previous')+'<span>'+alt+' &nbsp; '+(index+1)+' / '+photos.length+'</span>'+btn('next','Next')+actions()+'</div>')
 const card=viewer.querySelector('.floating')
 const focus=card.querySelector('img')
 const toy=minis.indexOf(alt)
 if(toy!==-1){
  card.classList.add('collectCard')
  card.innerHTML='<button class="flip" aria-label="Balik kartu '+alt+'" aria-pressed="false"><span class="turn"><span class="face">'+focus.outerHTML+'<b>'+alt+'</b><small>↻ Balik kartu</small></span><span class="reverse">'+logo('symbol')+'<small>Series 01 / 0'+(toy+1)+'</small><b>'+alt+'</b><span>'+traits[toy]+'</span><small>↻ Kembali</small></span></span></button>'
  const flip=card.querySelector('.flip')
  flip.onclick=()=>{
   const turn=flip.getAttribute('aria-pressed')!=='true'
   flip.setAttribute('aria-pressed',turn)
   gsap.to(card.querySelector('.turn'),{rotationY:turn?180:0,duration:reduced.matches?0:.66,ease:'power3.inOut',overwrite:true})
  }
 }
 if(reduced.matches)return
 const rect=el.querySelector('img').getBoundingClientRect()
 gsap.from(card,{opacity:0,x:enter?rect.left+rect.width/2-innerWidth/2:90,y:enter?source.top+source.height/2-innerHeight/2:0,scale:enter?.32:.9,rotationY:enter?-34:23,rotationX:8,duration:enter?.58:.4,ease:'power3.out'})
 const target=card.querySelector('.flip')||focus
 const x=gsap.quickTo(target,'rotationY',{duration:.35})
 const y=gsap.quickTo(target,'rotationX',{duration:.35})
 card.onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  x((e.clientX/innerWidth-.5)*13)
  y((.5-e.clientY/innerHeight)*10)
 }
 card.onpointerleave=()=>{x(0);y(0)}
}
function dismiss(){
 if(mode!=='light'||reduced.matches)return viewer.close()
 const card=viewer.querySelector('.floating')
 gsap.to(card,{scale:.84,rotationY:15,autoAlpha:0,duration:.23,overwrite:true,onComplete:()=>{if(card.isConnected)viewer.close()}})
}
function step(n){if(mode==='deck')slide(index+n);if(mode==='light')photo(index+n)}
function sound(){
 if(!ctx){
 ctx=new AudioContext()
 const vol=ctx.createGain()
 vol.gain.value=.026;vol.connect(ctx.destination)
 for(const f of [55,55.25,82.41,110.1]){
 const o=ctx.createOscillator()
 o.frequency.value=f;o.connect(vol);o.start()
 }
 }else if(ctx.state==='running')ctx.suspend()
 else ctx.resume()
 ctx.onstatechange=syncSound
 syncSound()
}
function syncSound(){
 const el=document.querySelector('[data-act=sound]')
 if(el){const on=ctx?.state==='running';el.setAttribute('aria-pressed',!!on);el.querySelector('span').textContent=on?'Sound on':'Sound off'}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 if(el.tagName==='A'){if(viewer.open)viewer.close();if(el.hash===location.hash&&el.hash)render();return}
 const d=el.dataset
 if(interact(el,reduced.matches))return
 if(d.choice!==undefined){choice=+d.choice;update();return}
 if(d.photo){
  const toy=minis.indexOf(el.getAttribute('aria-label'))
  if(toy!==-1){
   photos=minis.map((name,i)=>{
    if(i===toy)return el
    const copy=el.cloneNode(true)
    copy.setAttribute('aria-label',name)
    copy.dataset.photo=el.dataset.photo.replace('mini-'+toy,'mini-'+i)
    return copy
   })
   photo(toy)
  }else{
   photos=[...el.closest('section,.banner').querySelectorAll('[data-photo]')].filter(x=>x.offsetWidth)
   photo(photos.indexOf(el))
  }
  return
 }
 if(d.slide!==undefined)return slide(+d.slide)
 switch(d.act){
 case 'menu':{
 const list=Object.entries(links)
 const column=a=>each(a,([k,v])=>'<a href="#'+k+'">'+v+'</a>')
 show('menu','<div class="close">'+btn('close','Close')+'</div><div class="directory"><div class="menuArt">'+logo('symbol')+'</div><div class="menuLinks"><div>'+column(list.slice(0,7))+'</div><div>'+column(list.slice(7))+'</div></div><button class="present" data-act="play">'+icon('play')+' Presentation</button></div>')
 if(!reduced.matches)gsap.timeline().from('.menuLinks a',{y:14,opacity:0,duration:.32,stagger:.021}).from('.menuArt img',{rotation:-32,opacity:0,duration:.65},0)
 break
 }
 case 'close':dismiss();break
 case 'full':fullscreen();break
 case 'play':slide(0);if(!hadFull)fullscreen();break
 case 'prev':step(-1);break
 case 'next':step(1);break
 case 'grid':show('overview','<div class="close">'+btn('close','Close')+'</div>'+each(slides,(s,i)=>'<button data-slide="'+i+'">'+s.html+'<span>'+(i+1)+' · '+s.title+'</span></button>'));viewer.querySelector('[data-slide="'+index+'"]').focus();break
 case 'sound':sound();break
 }
})
let startX
viewer.addEventListener('pointerdown',e=>{startX=e.clientX})
viewer.addEventListener('pointerup',e=>{
 if(mode==='light'&&Math.abs(e.clientX-startX)>55)step(e.clientX>startX?-1:1)
})
viewer.addEventListener('click',e=>{if(mode==='light'&&e.target===viewer)dismiss()})
viewer.addEventListener('close',()=>{if(!hadFull&&document.fullscreenElement)document.exitFullscreen();mode=''})
document.addEventListener('keydown',e=>{
 if(!viewer.open)return
 if(e.key==='Escape'&&mode==='light'){e.preventDefault();dismiss()}
 if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '&&mode==='deck'){e.preventDefault();step(1)}
 if(e.key==='ArrowLeft'||e.key==='PageUp')step(-1)
 if(e.key==='f')fullscreen()
 if(e.key==='o'&&mode==='deck')viewer.querySelector('[data-act=grid]').click()
 else if(e.key==='o'&&mode==='overview')slide(index)
 if(e.key==='Home'&&mode==='deck')slide(0)
 if(e.key==='End'&&mode==='deck')slide(slides.length-1)
})
if(location.search==='?print'){
 document.body.className='print'
 main.innerHTML=each(slides,s=>s.html)
}else{
 window.addEventListener('hashchange',()=>{render();syncSound()})
 window.addEventListener('scroll',head,{passive:true})
 render()
}
