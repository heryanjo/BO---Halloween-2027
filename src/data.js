import raw from './realms.json' with {type:'json'}
import {stories,roman,phases,editions} from './story.js'
import {atlas} from './atlas.js'
export {phases,editions}
export const realms=raw.map((r,i)=>({...r,...stories[i],n:roman[i],name:r.who.split(' — ')[0],role:r.who.split(' — ')[1],show:r.show.replace(/\.$/,''),decor:atlas(r,i)}))
export const brand=k=>'/assets/branding/'+k+'.webp'
export const art=(r,k='hero')=>'/assets/'+(['guardian','statue','turnaround','details'].includes(k)?'characters/'+r.id+'-':'realms/'+r.id+'/')+k+'.webp'
export const scenes={facade:'Exterior',portal:'Portal',reception:'Reception',hall:'Main hall',ceiling:'Ceiling',stage:'DJ stage',bar:'Bar',vip:'VIP lounge',photo:'Photo spot',table:'Table',wall:'Wall detail',lighting:'Lighting'}
export const safety='Seluruh instalasi merupakan usulan visual. Tempatkan objek di tepi ruang dan sediakan ceruk foto tersendiri. Jalur keluar, sirkulasi tamu, akses staf, area kerja, rambu, dan pandangan ke panggung harus tetap bebas. Penempatan akhir memerlukan survei lokasi dan persetujuan keselamatan.'
export const source='Karya konsep orisinal dibuat dengan generator gambar OpenAI. Komposisi, huruf dan simbol The Hollowverse disusun untuk proposal ini. Tidak ada foto venue atau referensi visual eksternal. BLACK OWL memakai teks sementara karena logo resmi belum tersedia.'
export const premise='Setiap Halloween, batas dunia manusia menipis. Di Black Owl, bayangan seorang tamu tertinggal satu ketukan. Enam celah terbuka dan para penjaga di baliknya terbangun.'
export const objective='Satu malam di enam outlet perlu meninggalkan ingatan yang sama. Gerhana, bayangan yang terlambat, dan enam ketukan tengah malam menjadi ciri tetap Black Owl. Ruang, tokoh, dan akhir cerita dapat berubah setiap tahun.'
export const identity='Enam bilah mengitari gerhana dengan satu sisi yang terputus. Ketika simbol berputar, celah memotong cahaya seperti pintu yang terbuka. Pertahankan ruang kosong selebar inti gerhana di sekeliling simbol.'
export const future=['Enam gerbang terbuka. Masing-masing meninggalkan satu cap berbeda pada kartu pulang.','Dua dunia bertukar jejak. Fosil muncul di balik es dan spora menyala di palung.','Para tamu memilih penjaga yang akan memegang kunci. Pilihan mereka menentukan penutup malam.','Keenam cap menjadi satu gerhana. Di balik lingkaran itu muncul bayangan ketujuh.']
export const campaign=[['The First Fracture','Teaser','Satu garis cahaya muncul di tepi gerhana. Tahan nama dunia hingga potongan berikutnya.'],['Six Nights Left','Countdown','Buka satu segmen per malam. Setiap segmen memperdengarkan satu ketukan khas dunia itu.'],['Crown the Night','Best costume','Potret finalis memuat nomor dan warna dunia. Tamu memilih satu nomor melalui jajak pendapat Story. Umumkan pemenang saat gerhana pulih.']]
export const motion=[
 ['Motion flyer',['00–02 · Garis gerhana menyala','02–04 · Enam gerbang terbuka','04–07 · Segel menjadi judul'],[brand('eclipse'),brand('six-portals'),brand('logo-presentation')]],
 ['Guardian reveal',['00–02 · Pasir naik ke langit','02–05 · Kilau pada topeng','05–08 · Khepra melangkah ke cahaya'],['led','details','statue'].map(k=>art(realms[0],k))]]

