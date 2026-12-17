const zones={
 facade:['Fasad','Kenali pintu dari jalan','monumental','Lihat dari titik kedatangan'],
 portal:['Ambang masuk','Tandai perpindahan dunia','melingkupi tamu','Lewati bagian tengah'],
 reception:['Resepsi','Beri isyarat awal cerita','setinggi pandangan','Amati sambil menunggu'],
 hall:['Tepi aula','Perkuat kedalaman ruang','melampaui manusia','Amati dari lantai dansa'],
 ceiling:['Garis atas aula','Arahkan pandangan ke atas','di atas skala manusia','Lihat dari bawah'],
 stage:['Panggung DJ','Pusatkan perhatian pada klimaks','monumental','Ikuti perubahan saat pertunjukan'],
 bar:['Muka bar','Bedakan area layanan','sejajar konter','Amati saat memesan'],
 vip:['Lounge VIP','Beri kesan ruang rahasia','mengitari tempat duduk','Nikmati dari tempat duduk'],
 photo:['Ceruk foto','Bingkai potret tamu','lebih besar dari tamu','Berpose di marka samping'],
 table:['Meja','Bawa motif ke jarak dekat','di bawah garis pandang','Foto detail bersama gelas'],
 wall:['Dinding perimeter','Perpanjang cerita di batas ruang','sebidang dinding','Temukan motif tersembunyi'],
 lighting:['Sisi aula','Hubungkan ruang melalui cahaya','sepanjang perimeter','Ikuti alur cahaya']
}
const notes=[
`facade H|Dua pylon mengapit celah matahari|batu pasir berpori|sorot kaki
portal H|Lorong menyempit secara optis lewat bingkai berulang|batu berdebu|garis ambar mengalir
wall A|Aksara cekung membentuk peta gerhana|emas kusam di atas basal|huruf menyala berurutan
hall S|Kapitel papirus berlapis pita kerajaan|pasir berurat|sorot dari bawah
ceiling H|Sayap kumbang terbuka mengikuti lengkung atas|kaca hitam dan emas|tepi berkilau
hall S|Penjaga berpasangan menghadap takhta|obsidian satin|sorot samping
ceiling S|Panji terlipat dalam bentang panjang|linen gelap bersulam|bias emas
stage H|Sandaran berbentuk cakram terbelah|emas tempa|halo berdenyut
bar S|Fragmen wadah persembahan dalam relung|perunggu tua|pendar rak
vip S|Panel makam berlapis pola sayap|beludru dan batu|cahaya lilin semu
photo H|Peti terbuka memperlihatkan wajah berlapis|lak hitam dan emas|bingkai hangat
table A|Obelisk kecil di antara lilin LED|batu gelap dan lilin buram|kedip lembut
wall S|Tepi patahan memperlihatkan lapis ukiran|pasir lapuk|sorot menyisir`,
`facade H|Lengkung kembar dengan deret lampu bundar|kuningan patina|bohlam menyala berurutan
portal H|Mulut topeng menjadi prosenium|porselen retak|merah dari dalam
reception S|Loket bergaris dengan kisi melingkar|kayu cat tua|lampu meja
ceiling S|Lipatan radial bertemu di pusat arena|beludru merah dan gading|bias merah
table A|Kartu besar bertumpuk sebagai alas dekoratif|karton berlapis emas|sorot hangat
ceiling S|Topi dan tongkat tertahan di udara|felt dan logam|bayang bergerak
hall S|Jeruji melengkung membentuk kubah kosong|besi tua|pinggiran ambar
lighting S|Pantulan terpecah dalam bingkai tinggi|cermin bergelombang|sapuan cahaya bergerak
wall A|Cetakan berlapis menampilkan pertunjukan lama|kertas pudar|lampu gambar
stage H|Tirai bersusun mengapit kursi kosong|beludru usang|sorot menyempit
bar S|Kanopi bergaris berputar secara optis|enamel dan kuningan|bohlam hangat
vip S|Ruang ganti dengan bingkai rias|kulit tua dan kayu|bola lampu redup
photo H|Boneka topeng muncul dari lipatan kotak|kayu lak dan kain|sorot menyala berurutan`,
`facade H|Rahang terbuka membingkai ambang|tulang berpori|rongga mata ambar
portal S|Lapisan tanah tersibak di sisi lorong|lempung dan fosil|garis penuntun
hall H|Tubuh predator menembus pakis|sisik arang|tepi jingga
photo H|Kepala T-Rex menunduk di atas tebing|kulit kasar dan gigi gading|mata berdenyut
ceiling S|Pterosaurus meluncur dengan sayap asimetris|selaput kecokelatan|bayang bergerak
ceiling S|Ruas tulang memanjang di sisi ruang|fosil kapur|sorot tulang
hall A|Pakis berlapis melunakkan batas batu|daun berlilin|bias hijau
wall S|Kolom basal terpotong diagonal|batuan berongga|sorot merah rendah
lighting A|Celah pijar memetakan aliran kawah|kaca ambar|lava mengalir
reception A|Telur retak di dasar sarang|cangkang berbintik|pendar dari dalam
stage H|Bibir kaldera membingkai DJ|basal terbakar|bara berdenyut
bar S|Spesimen fosil terbungkus balok jernih|resin warna madu|sinar tembus
vip S|Jejak cakar di panel batu|kulit gelap dan basal|sorot rendah`,
`facade H|Menara berlapis berujung kristal|es pahat|biru dari dalam
portal H|Gua bersegi memecah pantulan|es susu|garis sian mengalir
hall H|Gading melingkar mengapit tubuh mamut|bulu beku dan gading|putih dari belakang
lighting S|Kucing purba merunduk di atas batu|bulu perak|mata berdenyut
ceiling S|Deret ujung es tak seragam|es transparan|bias putih
ceiling S|Kristal bersudut memantulkan aurora|prisma bening|pantulan bergerak
wall S|Punggungan gletser membelah permukaan|es biru keruh|sorot menyisir
reception A|Jejak purba terlihat di bawah lapisan bening|batu dan es|cahaya belakang
bar S|Konter menyerupai bongkah berlapis|kristal buram|bias sian
stage H|Takhta tumbuh dari mahkota gletser|perak dan kristal|retak menyala berurutan
vip S|Alkove dengan panel segi enam|kain putih dan perak|putih lembut
photo H|Siluet mamut terperangkap dalam balok|es semiopak|sinar tembus
table A|Pecahan es membentuk bunga rendah|kristal dof|pantulan putih`,
`facade H|Akar berpilin melengkung di atas jalan|kulit pohon lembap|garis hijau
portal H|Helai rumput menjadi dinding tinggi|daun tembus cahaya|bias zamrud
hall H|Tudung jamur selebar kanopi|insang berpendar|ungu dari bawah
wall S|Laba-laba merayap pada sudut jaring|kitin berbulu|bayang bergerak
lighting S|Sayap keras kumbang terbuka|kitin pelangi|kilau berubah
hall H|Kaki depan mengait di atas hamparan daun|cangkang hijau|sorot samping
hall S|Ulat melingkar pada batang rebah|kulit berbintik|bias ungu
ceiling S|Sayap capung seperti jendela patri|membran berurat|pantulan bergerak
wall S|Serat radial menangkap butir embun|sutra perak|titik berkilau
ceiling S|Urat daun menjadi lengkungan atap|permukaan berlilin|cahaya tembus
reception A|Telur tembus pandang bergerombol|mutiara kehijauan|inti berdenyut
bar S|Rak tumbuh dari bawah tudung|insang bercahaya|ungu berdenyut
stage H|Sarang membentuk kelopak berlapis|serat dan kitin|gelombang hijau mengalir
vip S|Kepompong membungkus sisi bangku|sutra berlapis|bias lembut
photo H|Capit membingkai tamu dari kejauhan|kitin hijau metalik|sorot ungu`,
`facade H|Gerbang miring tertutup endapan|batu tererosi|biru dari atas
portal H|Rusuk lambung membentuk lorong|kayu lapuk|garis pirus
hall S|Kolom patah menandai kota lama|marmer gelap|pantulan bergerak
lighting H|Tentakel melilit pilar bagian luar|kulit laut berkilau|gelombang mengalir
ceiling S|Lonceng ubur-ubur mengambang|membran bening|sian berdenyut
hall H|Rahang dan umpan menggantung di relung|sisik hitam|umpan berdenyut
hall S|Siluet makhluk menjauh ke palung|kulit batu|bayang bergerak
reception S|Karang bercabang memeluk meja|kapur berpori|tepi pirus
wall A|Pita panjang mengikuti arah arus|serat basah|bayang bergerak
bar S|Koin dan peti membingkai rak|kuningan teroksidasi|lampu ambar
stage H|Takhta menjulang seperti trisula|obsidian dan karang|garis sian mengalir
vip S|Kubah retak dengan lengkung mutiara|batu laut dan beludru|cahaya redup
photo H|Umpan terang menggantung di depan mulut|email hitam|pendar biru
table A|Karang mini di dasar gelap|kaca pirus|titik berdenyut`]
export function atlas(r,i){return notes[i].split('\n').map((row,j)=>{
 const [key,view,material,light]=row.split('|'),[scene,p]=key.split(' '),[zone,why,size,guest]=zones[scene]
 return {name:r.items[j].trim().replace(/\.$/,''),scene,priority:({H:'Hero',A:'Accent',S:'Supporting'})[p],zone,why,size,guest,view,material,light,mode:/mengalir|berurutan|bergerak|berdenyut|berubah|kedip|menyempit/.test(light)?'Animasi cahaya':'Statis'}
})}
