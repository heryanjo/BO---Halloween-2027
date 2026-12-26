import {goods} from './october.js'

export const storePath='/assets/collection/catalog/'
export const packaging=storePath+'blind-box.webp'
export const groups=['print','daily','wear','home','collector','kids']
const handles=[
 'passport stickers ticket guardian-card postcards poster',
 'wristband pin keyring lanyard magnet fan',
 'tee hoodie cap bandana tote patch',
 'tumbler glass coaster mug tray lamp',
 'vinyl-set token display-case art-book diorama charm',
 'coloring-book mask sticker-passport backpack story-cards plush'
]
export const catalog=goods.map(([name,stage,list,note],i)=>({
 name,stage,note,
 products:list.split('|').map((title,j)=>{
  const handle=handles[i].split(' ')[j]
  return {title,handle,url:storePath+handle+'.webp'}
 })
}))
