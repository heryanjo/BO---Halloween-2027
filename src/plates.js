import {art,brand,realms,campaign} from './data.js'
export const logo=(variant='master')=>'<img class="logo" alt="The Hollowverse" src="/assets/branding/'+variant+'.svg">'
export const plate=(mode,i=0)=>{
 const r=realms[i], bg=url=>'<img class="back" src="'+url+'" alt="">'
 if(mode==='lineup')return '<div class="lineup">'+realms.map(x=>'<img src="'+art(x,'guardian')+'">').join('')+'</div>'
 if(mode==='identity')return '<div class="identity">'+logo('horizontal')+'<div class="type">Cinzel &nbsp; Aa &nbsp; 2027</div><p>Manrope &nbsp; · &nbsp; Chapter I &nbsp; — &nbsp; The Awakening</p><div class="swatches">'+['#09090b','#dbd8cd','#a3a09e','#ef754c','#c99f70'].map(c=>'<span style="border-top:6cqw solid '+c+'">'+c+'</span>').join('')+'</div></div>'
 if(mode==='logo-presentation')return bg(brand('eclipse'))+'<div class="pLogo">'+logo()+'<div>Six Worlds. One Nightmare.</div></div>'
 if(mode==='promo')return bg([brand('eclipse'),brand('six-portals'),art(realms[1],'guardian')][i])+'<div class="promo">'+logo('symbol')+'<b>'+['01','06','07'][i]+'</b><h2>'+campaign[i][0]+'</h2><small>'+['HALLOWEEN 2027','NIGHTS UNTIL THE AWAKENING','BEST COSTUME • VOTE NOW'][i]+'</small></div>'
 const card=mode==='card',story=mode==='story'
 return bg(art(r,story?'hero':'guardian'))+'<div class="pText" style="--accent:'+r.colors[2]+'">'+logo()+'<small>'+(card?'THE HOLLOW GUARDIANS':'REALM '+r.n)+'</small><h2>'+(card?r.name:r.title)+'</h2><div>'+(card?r.role:r.tag)+'</div><small>BLACK OWL &nbsp; • &nbsp; HALLOWEEN 2027</small></div>'
}

