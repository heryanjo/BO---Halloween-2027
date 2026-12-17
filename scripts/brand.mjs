import fs from 'node:fs'
import sharp from 'sharp'
const out='public/assets/branding/'
const glyph={
 H:[98,'M0 0H39Q26 1 26 11V46H72V11Q72 1 59 0H98Q85 1 85 11V91Q85 98 98 100H59Q72 98 72 91V51H26V91Q26 100 39 109L0 100Q13 98 13 91V11Q13 1 0 0Z'],
 O:[102,'M51 -2C120 -2 118 102 51 102C-17 102 -17 -2 51 -2ZM47 2C-1 2 7 98 55 98C103 98 94 2 47 2Z'],
 L:[76,'M0 0H41Q26 1 26 11V89Q26 96 34 96H52Q70 96 76 77L71 100H0Q13 98 13 89V11Q13 1 0 0Z'],
 W:[137,'M0 0H40Q27 1 31 12L56 81L68 47L54 10Q51 2 42 0H81Q65 1 69 12L94 81L117 13Q121 1 106 0H137Q127 2 123 12L91 104L71 55L53 104L16 11Q12 1 0 0Z'],
 V:[104,'M0 0H42Q26 1 31 12L58 82L84 12Q89 1 73 0H104Q94 1 90 12L54 115L15 11Q11 2 0 0Z'],
 E:[78,'M0 0H70L72 19Q68 4 55 4H26V46H48Q60 46 62 34V62Q60 50 48 50H26V89Q26 96 34 96H54Q71 96 78 77L73 100H0Q13 98 13 89V11Q13 1 0 0Z'],
 R:[98,'M0 0H43C85 0 88 39 58 52C71 71 83 96 102 104Q76 103 66 89L43 55H26V90Q26 99 39 100H0Q13 99 13 90V10Q13 1 0 0ZM26 5V50Q62 56 62 28Q62 0 26 5Z'],
 S:[72,'M63 1L63 24C60 -2 15 -5 15 18C15 39 68 45 68 72C68 100 40 109 5 97L4 73C12 108 59 103 57 79C55 58 5 53 5 24Q6 -7 63 1Z'],
 T:[88,'M0 -3Q4 0 13 0H75Q84 0 88 -3V20Q86 5 74 5H51V89Q51 99 64 100H24Q37 99 37 89V5H14Q2 5 0 20Z']
}
function word(t,space,width,y){
 let w=0,paths=''
 for(const c of t){const [n,d]=glyph[c]; paths+='<path transform="translate('+w+' 0)" fill-rule="evenodd" d="'+d+'"/>';w+=n+space}
 const scale=width/(w-space)
 return '<g transform="translate('+(600-width/2)+' '+y+') scale('+scale+')">'+paths+'</g>'
}
const type=word('HOLLOWVERSE',9,1188,68)+word('THE',44,110,6)+'<path d="M350 24L512 22L523 24L512 26ZM850 24L688 22L677 24L688 26Z"/>'
const seal=Array.from({length:6},(_,i)=>'<g transform="rotate('+60*i+')"><path d="M-39 -76Q-6 -94 38 -78L29 -71Q4 -80 -32 -66L-29 -57L-44 -69Z M0 -119L7 -79L0 -52L-5 -75Z M10 -70Q22 -69 32 -63L25 -50Z"/></g>').join('')+'<path fill-rule="evenodd" d="M0 -51A51 51 0 1 0 .01 -51ZM8 -48A45 45 0 1 1 7.99 -48Z"/><path d="M0 20L5 37L0 75L-5 37Z"/>'
const mark=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+seal+'</g>'
const variants={master:[1200,210,type],symbol:[250,250,mark(125,125,1)],horizontal:[1510,260,mark(136,130,1)+'<g transform="translate(292,25)">'+type+'</g>'],stacked:[1200,490,mark(600,130,1)+'<g transform="translate(0,275)">'+type+'</g>'],black:[1200,210,type,'#000'],white:[1200,210,type,'#fff']}
for(const [i,id] of ['egypt','circus','dinosaur','ice-age','giant-wilds','abyss'].entries())variants[id]=[1200,210,type,['#dfb566','#d95751','#f07740','#a6deff','#72e8b1','#3bd7de'][i]]
for(const [name,[w,h,paths,color]] of Object.entries(variants)){
 const ink=color?.length===4?color:'url(#metal)'
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>The Hollowverse • ${name}</title><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#fff9ee"/><stop offset=".29" stop-color="${color||'#ded8cb'}"/><stop offset=".52" stop-color="#fff9ef"/><stop offset=".87" stop-color="${color||'#aaa094'}"/><stop offset="1" stop-color="#655c57"/></linearGradient></defs><g fill="${ink}" stroke="${ink}" stroke-width=".65" stroke-linejoin="round">${paths}</g></svg>`
 fs.writeFileSync(out+name+'.svg',svg)
 await sharp(Buffer.from(svg),{density:216}).png().toFile(out+name+'.png')
}
