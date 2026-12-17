import '@fontsource/cinzel/latin-500.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-600.css'
import './style.css'
import './plates.css'
import {plate} from './plates.js'
const params=new URLSearchParams(location.search)
if(params.has('plate'))document.querySelector('main').innerHTML='<div class="plate">'+plate(params.get('plate'),+params.get('i'))+'</div>'
else import('./site.js')

