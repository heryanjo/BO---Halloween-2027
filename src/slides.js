import {realms,brand,art,objective,premise,identity,source,safety,editions,future,campaign,motion,phases,scenes} from './data.js'
import {catalog,packaging} from './merch.js'
import {series,crest,marks,acts,plan,ranges,references} from './october.js'
import {logo} from './plates.js'
export const slides=[]
const img=(url,alt='')=>'<img src="'+url+'" alt="'+alt+'">'
const text=(title,body)=>'<div><h2>'+title+'</h2><p>'+body+'</p></div>'
const add=(title,html,cls='',color='#d5b287')=>{
 const no=String(slides.length+1).padStart(2,'0')
 slides.push({title,html:'<article class="slide '+cls+'" style="--accent:'+color+'"><div class="canvas"><div class="folio"><span>Black Owl &nbsp; / &nbsp; Halloween 2027</span><span>'+title+'</span><span>'+no+'</span></div>'+html+'</div></article>'})
}
const split=(chapter,h,body,url)=>add(chapter,'<div class="spread">'+text(h,body)+img(url)+'</div>')
const gallery=(chapter,title,items,copy='')=>add(chapter,'<h2>'+title+'</h2><div class="frames">'+items.map(([url,caption])=>'<figure>'+img(url)+'<figcaption>'+caption+'</figcaption></figure>').join('')+'</div><p>'+copy+'</p>','gallery')
add('Chapter I — The Awakening',img(brand('logo-presentation')),'openingSlide')
split('Creative objective','One night across six venues',objective,brand('six-portals'))
split('The Hollowverse','A shadow falls behind',premise+' Pada ketukan ketujuh, bayangan kembali ke pemiliknya. Satu cap dari dunia yang dikunjungi tertinggal di kartu pulang.',brand('universe'))
add('Brand guidelines • Full signature','<div class="fullmark">'+logo('stacked')+'<p>'+marks[0][2]+'</p></div>')
split('Brand guidelines • Symbol','Six fractures',marks[1][2],crest+'symbol.svg')
split('Brand guidelines • Lettering','The seventh beat',marks[2][2]+' '+marks[3][2],crest+'horizontal.svg')
add('Brand guidelines • Print','<h2>One colour</h2><div class="mono">'+marks.slice(4).map(([id,t,p])=>'<div>'+logo(id)+text(t,p)+'</div>').join('')+'</div>')
split('Brand guidelines • Palette','Antique silver',identity+' Cinzel untuk judul bab dan Manrope untuk keterangan. Warna dunia hadir pada materi outlet.',brand('identity'))
add('The Realms','<div class="six">'+realms.map(r=>'<div>'+img(art(r))+'<h3>'+r.n+' &nbsp; '+r.title+'</h3><p>'+r.name+' · '+r.show+'</p></div>').join('')+'</div>')
add('The Hollow Guardians','<h2>Six keepers of the eclipse</h2>'+img(brand('lineup'))+'<div class="names">'+realms.map(r=>'<span>'+r.name+'</span>').join('')+'</div>','line')
for(const r of realms){
 const tag='Realm '+r.n+' &nbsp; / &nbsp; '+r.title
 const a=k=>art(r,k)
 add(tag,img(a('hero'))+'<div class="caption"><div><h2>'+r.title+'</h2><em>'+r.tag+'</em></div><p>'+r.story+'</p></div>','intro')
 add(tag,'<div class="study">'+img(a('guardian'))+'<div><h2>'+r.name+'</h2><small>'+r.role+'</small><p>'+r.design+'</p>'+img(a('turnaround'))+'</div>'+img(a('details'))+'</div>','character')
 gallery(tag,'Crossing the threshold',['facade','portal','reception','hall'].map((k,i)=>[a(k),scenes[k]+' · '+r.steps[i]]),r.story)
 gallery(tag,'Inside the realm',['ceiling','stage','bar','vip'].map(k=>[a(k),scenes[k]]),r.light)
 gallery(tag,'The guest encounter',[['statue',r.steps[4]],['photo',r.steps[6]],['table','Table styling'],['wall','Wall treatment']].map(([k,s])=>[a(k),s]),r.steps[5])
 add(tag,'<div class="inventory"><div><h2>Decoration atlas</h2>'+img(a('breakdown'))+'</div><div>'+r.decor.map((d,i)=>'<div><span>'+String(i+1).padStart(2,'0')+'</span>'+d.name+'<b>'+d.priority+'</b></div>').join('')+'</div></div>','objects')
 add(tag,'<div class="show"><div><small>Midnight experience</small>'+text(r.show,r.steps[7])+'<p>'+r.led+'</p><p>'+r.steps[8]+'</p></div><div>'+img(a('led'))+'<div class="palette">'+r.colors.map(c=>'<span style="border-top:1.1cqw solid '+c+'">'+c+'</span>').join('')+'</div></div></div>')
}
add('Guest journey','<h2>Nine moments, one rhythm</h2><div class="nine">'+phases.map((s,i)=>'<div><small>0'+(i+1)+' &nbsp; '+s+'</small><p>'+['Warna dunia terlihat dari jalan.','Segel gerhana menandai pintu.','Suara langkah dan tekstur berubah.','Lorong membuka pandangan ke panggung.','Patung menatap dari tepi aula.','Gerak cahaya menyatukan ruang.','Ceruk foto memberi tempat untuk berpose.','Enam ketukan membangunkan penjaga.','Kartu bersegel membawa cerita pulang.'][i]+'</p></div>').join('')+'</div><p>'+safety+'</p>')
split('October campaign','Choose your session','Setiap poster mengantar tamu ke dua pilihan. Orang tua melihat jadwal permainan siang. Tamu dewasa memilih acara malam dan reservasi meja. Kedua jalur bertemu pada satu benda, paspor bersegel yang diterima saat datang.',brand('six-portals'))
for(const [i,[date,title,goal,copy,action,metric]] of plan.entries()){
 const visual=[brand('eclipse'),art(realms[3],'poster'),series+'minis.webp','/assets/campaign/promo-2.webp',brand('lineup')][i]
 add('Campaign • '+date,'<div class="campaignStep"><div><small>'+goal+'</small>'+text(title,copy)+'<small>Ajakan untuk tamu</small><p>'+action+'</p><small>Ukur dari</small><p>'+metric+'</p></div>'+img(visual)+'</div>')
}
add('Campaign • Key visuals','<h2>Choose your realm</h2><div class="flyers">'+realms.map(r=>img(art(r,'poster'))).join('')+'</div><p>Enam poster untuk enam dunia. Nama dan warna memandu pilihan tamu. Tambahkan lokasi dan tautan reservasi saat jadwal outlet disetujui.</p>')
add('Campaign • Social','<div class="social">'+text('A name in the dark','Mulai dari poster 4:5. Gunakan Story vertikal untuk mengungkap ruang, lalu perkenalkan nama dan gelar penjaganya dalam kartu koleksi.')+img(art(realms[4],'poster'))+img('/assets/campaign/giant-wilds-story.webp')+img('/assets/campaign/giant-wilds-card.webp')+'</div>')
add('Campaign • Participation','<div class="promoDeck">'+campaign.map(([h,t,p],i)=>'<div>'+img('/assets/campaign/promo-'+i+'.webp')+'<small>'+t+'</small><p>'+p+'</p></div>').join('')+'</div>')
add('Motion • Storyboards',motion.map(([name,words,urls])=>'<h3>'+name+'</h3><div class="sequence">'+urls.map((u,i)=>'<figure>'+img(u)+'<figcaption>'+words[i]+'</figcaption></figure>').join('')+'</div>').join(''))
for(const k of ['nights','kids']){
 const day=k==='kids'
 split(day?'October • Daylight':'October • Nightlife',day?'Hollowverse Kids':'After Dark',day?'Setiap siang selama Oktober, keluarga mencari cahaya yang hilang bersama enam sahabat kecil. Anak bermain bersama pendamping. Siapkan jalur terang, meja tenang dan pilihan tanpa suara. Akhiri sesi sebelum pergantian ke acara malam.':'Tamu dewasa memecahkan misteri satu ketukan yang hilang. Setiap periode punya permainan sendiri di satu outlet, dari teka-teki kelompok hingga malam pemilihan kostum.',day?series+'minis.webp':art(realms[1],'hall'))
 for(const offset of [0,2]){
 add(day?'Hollowverse Kids':'After Dark','<div class="programPair">'+acts[k].slice(offset,offset+2).map(([t,g,p,end],i)=>'<div><small>'+ranges[i+offset]+' · '+g+'</small>'+text(t,p)+'<p>'+end+'</p></div>').join('')+'</div><div class="programStrip">'+[offset,offset+1].map(i=>img(day?series+'mini-'+i+'.webp':art(realms[i],['reception','photo','stage','lighting'][i]))).join('')+'</div>',day?'sunrise':'')
 }
}
split('Collectibles • Series 01','Mini Guardians','Siluet mahkota, sayap dan warna setiap penjaga ikut berubah menjadi figur mungil. Mulai dengan satu prototipe vinil dan kartu cerita. Setiap figur membawa kartu cerita dan segel emas yang sama.',series+'minis.webp')
add('Mini Guardians • Series 01','<div class="spread">'+text('Blind Box','Nyxara menghiasi setiap kotak ivory beraksen lavender dan foil emas. Di dalamnya, kantong buram menyembunyikan satu dari enam figur vinil. Kartu cerita memperkenalkan penjaga yang ditemukan.')+img(packaging)+'</div>','packShot')
split('Merchandise • Collection','The first drop','Cetak paspor dan stiker untuk permainan Oktober. Buka prapesan pakaian setelah sampel diterima. Pisahkan koleksi dewasa dari hadiah sesi anak. Setiap produk masih berupa usulan.',series+'capsule.webp')
for(const {name,stage,note,products} of catalog){
 add('Merchandise • '+name,'<div class="merchSheet"><div><small>'+stage+'</small>'+text(name,note)+'</div><div class="merchGrid">'+products.map(p=>'<figure>'+img(p.url,p.title)+'<figcaption>'+p.title+'</figcaption></figure>').join('')+'</div></div>')
}
split('Merchandise','Objects after midnight','Gelang menandai dunia pilihan. Pin dan kaus membawa bentuk gerhana ke keseharian. Bagian belakang token menyimpan ukiran bab yang berubah setiap tahun. Contoh material masih berupa studi visual.', '/assets/campaign/merch.webp')
add('Annual franchise','<h2>The next opening</h2>'+editions.map((s,i)=>'<div class="road"><small>Chapter '+realms[i].n+'</small><h3>'+s+'</h3><p>'+future[i]+'</p></div>').join(''))
split('Creative review','The first chapter','Konsep The Hollowverse telah disepakati. Enam dunia saat ini menjadi contoh untuk menguji program Oktober. Setelah survei, pasangkan dunia dengan outlet berdasarkan urutan masuk, garis pandang ke DJ, dan ruang untuk antrean foto. Penugasan outlet masih terbuka.',brand('six-portals'))
add('References • October','<h2>Activity references</h2>'+references.map(([name,url,idea])=>'<div class="road refLine"><a href="'+url+'">'+name+' ↗</a><p>'+idea+'</p></div>').join(''))
split('Sources & classification','Artwork credits',source+' Font lokal Cinzel dan Manrope. Visual ruang merupakan studi suasana. Detail karakter perlu diselaraskan sebelum produksi 3D. Detail produksi dan alokasi outlet masih terbuka.',brand('identity'))
add('The Hollowverse • 2027',img(brand('eclipse'))+'<div class="end">'+logo('symbol')+'<h2>Six Worlds. One Nightmare.</h2><small>Black Owl &nbsp; · &nbsp; Chapter I — The Awakening</small></div>','openingSlide')
