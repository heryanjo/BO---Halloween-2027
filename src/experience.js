import {marks,series,crest,goods,plan,acts,traits,minis,ranges,references} from './october.js'
import {realms,art,brand} from './data.js'
import {gsap} from 'gsap'
import {catalog,packaging} from './merch.js'
import './merch.css'
const map=(a,f)=>a.map(f).join('')
const mini=i=>series+'mini-'+i+'.webp'
const more=(id,t)=>'<a class="more" href="#'+id+'">'+t+' <span>↗</span></a>'
const image=(url,alt)=>'<button class="artwork" data-photo="'+url+'" aria-label="'+alt+'"><img src="'+url+'" alt="'+alt+'"></button>'
const tabs=(items,k,n)=>'<div class="switch">'+map(items,(t,i)=>'<button data-module="'+k+'" data-n="'+i+'" aria-pressed="'+(n===i)+'">'+t+'</button>')+'</div>'
const block=(k,html)=>'<div class="module" data-block="'+k+'">'+html+'</div>'
const pages={
 mark(i){
 const [id,t,p]=marks[i]
 return '<div class="signature"><div class="markArt '+id+'">'+image(crest+id+'.svg',t)+'</div><div><small>Brand guidelines</small><h2>'+t+'</h2><p>'+p+'</p><div class="downloads">'+['svg','png'].map(ext=>'<a href="'+crest+id+'.'+ext+'" download>↓ '+ext.toUpperCase()+'</a>').join('')+'</div></div></div>'+tabs(marks.map(m=>m[1]),'mark',i)
 },
 plan(i){
 const [d,t,g,copy,cta,metric]=plan[i]
 return tabs(plan.map(x=>x[0]),'plan',i)+'<div class="phase"><div><small>'+d+' · '+g+'</small><h3>'+t+'</h3><p>'+copy+'</p></div><div><small>Ajakan untuk tamu</small><p>'+cta+'</p><small>Ukuran keberhasilan</small><p>'+metric+'</p></div></div>'
 },
 minis(i){
 return '<div class="toyStage"><div class="toy">'+image(mini(i),minis[i])+'</div><div><small>Series 01 &nbsp; / &nbsp; 0'+(i+1)+' of 06</small><h2>'+minis[i]+'</h2><p>'+traits[i]+'</p><div class="shelf">'+map(minis,(m,j)=>'<button data-module="minis" data-n="'+j+'" aria-label="'+m+'" aria-pressed="'+(i===j)+'"><img src="'+mini(j)+'" alt=""></button>')+'</div>'+more('merch','Merchandise')+'</div></div>'
 },
 goods(i){
 const groups=i===catalog.length?catalog:[catalog[i]]
 return tabs([...goods.map(x=>x[0]),'Semua produk'],'goods',i)+map(groups,({name,stage,products,note})=>
 '<div class="merchPanel"><div class="rangeIntro"><div><small>'+stage+'</small><h3>'+name+'</h3></div><p>'+note+'</p></div>'+
 '<div class="productShelf">'+map(products,({title,url})=>'<figure>'+image(url,title)+'<figcaption>'+title+'</figcaption></figure>')+'</div></div>')
 }
}
function program(k){
 const kids=k==='kids'
 return '<section class="calendar"><small>Usulan program Oktober 2027</small><h2>'+(kids?'Daytime adventures':'After dark')+'</h2><p>'+(kids?'Setiap sesi siang dimulai dengan paspor dan berakhir sebelum program malam. Anak bermain bersama orang tua atau pendamping. Musik lembut, pencahayaan terang dan area tenang tersedia sepanjang sesi.':'Satu permainan utama per periode. Seluruh misi berlangsung di satu outlet. Aktivitas bersifat opsional dan bisa diikuti tanpa memesan minuman beralkohol.')+'</p>'+
 map(acts[k],([name,type,how,end],i)=>'<details '+(!i?'open':'')+'><summary><small>'+ranges[i]+'</small><h3>'+name+'</h3><b>+</b></summary><div class="phase"><div><small>'+type+'</small><p>'+how+'</p></div><div><small>Penutup</small><p>'+end+'</p></div></div></details>')+
 '<div class="refs"><small>Referensi format</small>'+map(references.slice(kids?2:0,kids?4:2),([title,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+title+' ↗</a>')+'</div></section>'
}
const intro=(label,t,copy,img,alt)=>'<section class="specialHero"><div><small>'+label+'</small><h1>'+t+'</h1><p>'+copy+'</p></div>'+image(img,alt)+'</section>'
const related=(exclude='')=>'<div class="also">'+map(Object.entries({home:'The Hollowverse',collectibles:'Mini Guardians',merch:'Merchandise',kids:'Hollowverse Kids',nights:'After Dark'}).filter(([id])=>id!==exclude),([id,t])=>more(id,t))+'</div>'
export const signature=()=>block('mark',pages.mark(0))
export const phasesPanel=()=>'<p class="lede">Dari unggahan pertama hingga kunjungan, setiap materi mengajak tamu melakukan satu hal. Pilih periode untuk melihat pesan, tindakan dan hasil yang diukur.</p>'+block('plan',pages.plan(0))
export const highlights=()=>'<section class="seasons"><small>October 2027</small><h2>Daylight to midnight</h2><div>'+map([['kids','Hollowverse Kids',series+'minis.webp','Siang bersama keluarga'],['nights','After Dark',art(realms[1],'hall'),'Malam untuk dewasa'],['collectibles','Mini Guardians',mini(4),'Seri koleksi pertama'],['merch','Merchandise',series+'capsule.webp','Katalog produk']],([id,t,u,l])=>'<a href="#'+id+'"><img loading="lazy" src="'+u+'" alt=""><span><small>'+l+'</small>'+t+' ↗</span></a>')+'</div></section>'
const boxFeature=()=>`<section class="boxFeature">
 <div class="boxStage">${image(packaging,'Mini Guardians • Blind Box')}</div>
 <div class="boxStory"><small>Mini Guardians · Series 01</small>
 <h2>Blind Box</h2><p>Nyxara menjaga rahasia di setiap kotak. Buka kantong emas untuk menemukan satu dari enam figur vinil beserta kartu ceritanya.</p>
 <div class="boxActions"><button data-unbox>Coba buka kotak</button><button data-pack hidden>Lihat kemasan</button></div>
 <span class="boxStatus" aria-live="polite">Simulasi koleksi · 6 karakter</span>
 </div></section>`
export const extras={
 collectibles:()=>'<section class="collection"><small>Hollowverse collectibles</small><h1>Mini Guardians</h1>'+block('minis',pages.minis(0))+'<p>Pilih figur untuk membaca ceritanya, atau coba temukan satu penjaga dalam kemasan kejutan.</p></section>'+boxFeature(),
 merch:()=>'<section class="storeTitle"><small>Chapter I · The Awakening</small><h1>Merchandise</h1><button class="catalogJump" data-catalog>Lihat 36 produk ↓</button></section>'+boxFeature()+
 '<section class="merchCatalog"><small>36 mockup · 6 kategori</small><h2>Collection guide</h2>'+block('goods',pages.goods(catalog.length))+'</section>'+
 '<section class="split">'+image(series+'capsule.webp','The Founders Collection')+'<div><h3>The first drop</h3><p>Paspor, stiker dan kartu menjadi paket masuk. Kaus dan tote menjadi pilihan tambahan. Token dari logam membawa ukiran bab tahunan. Semua produk masih berupa usulan.</p>'+more('collectibles','Mini Guardians')+'</div></section>',
 nights:()=>intro('Oktober · Sesi dewasa','After Dark','Di balik setiap pintu ada satu ketukan yang hilang. Bentuk tim di meja, ikuti petunjuk sang penjaga dan tentukan siapa yang menguasai panggung tengah malam.',brand('six-portals'),'The six gates')+program('nights'),
 kids:()=>intro('Oktober · Sesi siang keluarga','Hollowverse Kids','Enam sahabat kecil kehilangan cahaya gerhana. Bantu mereka menemukan kembali enam tanda lewat permainan, kerajinan dan parade keluarga.',series+'minis.webp','Meet the Mini Guardians')+
 '<section class="passport"><small>Paspor interaktif</small><h2>Find the six</h2><p>Sentuh setiap teman untuk mengumpulkan cap dan membaca ceritanya.</p><div class="stampRow">'+map(minis,(m,i)=>'<button data-stamp="'+i+'" aria-pressed="false"><img src="'+mini(i)+'" alt="">'+m+'</button>')+'</div><p aria-live="polite" id="count">0 / 6 cap terkumpul</p><button data-reset>Mulai lagi ↻</button></section>'+program('kids')
}
export function extraPage(k){return '<div class="special '+k+'">'+extras[k]()+related(k)+'</div>'}
export function interact(el,reduce){
 const {module:k,n,stamp,reset}=el.dataset
 if(el.hasAttribute('data-catalog')){
  document.querySelector('.merchCatalog').scrollIntoView({behavior:reduce?'instant':'smooth'})
  return true
 }
 if(el.matches('[data-unbox],[data-pack]')){
  const box=el.closest('.boxFeature')
  const stage=box.querySelector('.boxStage'),open=box.querySelector('[data-unbox]'),back=box.querySelector('[data-pack]')
  const reveal=el===open
  const i=Math.floor(Math.random()*minis.length)
  const replace=()=>{
   stage.innerHTML=reveal?image(mini(i),minis[i]):image(packaging,'Mini Guardians • Blind Box')
   stage.classList.toggle('revealed',reveal)
   open.textContent=reveal?'Buka lagi':'Coba buka kotak'
   back.hidden=!reveal
   box.querySelector('.boxStatus').textContent=reveal?minis[i]+' · Ketuk figur untuk membalik kartunya.':'Simulasi koleksi · 6 karakter'
  }
  const finish=()=>{
   open.disabled=back.disabled=false
   if(box.isConnected && (document.activeElement===document.body || box.contains(document.activeElement)))open.focus({preventScroll:true})
  }
  if(reduce){replace();finish()}
  else{
   open.disabled=back.disabled=true
   gsap.timeline({onComplete:finish}).to(stage,{rotationY:85,scale:.86,opacity:0,duration:.32,ease:'power2.in'}).call(replace)
    .fromTo(stage,{rotationY:-85},{rotationY:0,opacity:1,scale:1,duration:.6,ease:'back.out(1.3)',clearProps:'transform,opacity',immediateRender:false})
  }
  return true
 }
 if(k){
 const target=el.closest('.module')
 const left=target.querySelector('.switch')?.scrollLeft
 target.innerHTML=pages[k](Number(n))
 if(left)target.querySelector('.switch').scrollLeft=left
 target.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 if(!reduce&&k==='goods')gsap.from(target.querySelectorAll('.switch + .merchPanel figure'),{opacity:0,y:14,duration:.38,stagger:.04})
 else if(!reduce)gsap.from(target.querySelector('.phase,.markArt img,.toy'),{opacity:0,rotationY:k==='minis'?-42:0,y:12,duration:.5,ease:'power3.out'})
 return true
 }
 if(stamp!==undefined||reset!==undefined){
 const btns=[...document.querySelectorAll('[data-stamp]')]
 if(reset!==undefined)btns.forEach(b=>b.setAttribute('aria-pressed','false'))
 else{
 el.setAttribute('aria-pressed','true')
 if(!reduce)gsap.fromTo(el,{scale:.89,rotation:-4},{scale:1,rotation:0,ease:'back.out(3)',duration:.5})
 }
 const count=btns.filter(b=>b.getAttribute('aria-pressed')==='true').length
 document.getElementById('count').textContent=count+' / 6 cap terkumpul. '+(count===6?'Gerhana kembali bersinar! Keenam teman sudah pulang.':count?traits[stamp]:'')
 return true
 }
}

