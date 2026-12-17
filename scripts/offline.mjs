import {build} from 'vite'
import fs from 'node:fs'
const result=await build({
 publicDir:false,
 build:{write:false,cssCodeSplit:false,assetsInlineLimit:100000,
 rolldownOptions:{input:'src/main.js',output:{codeSplitting:false}}}
})
const out=result.output
const js=out.find(x=>x.type==='chunk').code.replaceAll('/assets/','./public/assets/')
const css=out.find(x=>x.fileName.endsWith('.css')).source
const html=fs.readFileSync('index.html','utf8')
 .replace('/assets/branding/','./public/assets/branding/')
 .replace('</head>',()=>'<style>'+css+'</style></head>')
 .replace('<script type="module" src="/src/main.js"></script>',()=>'<script type="module">'+js.replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('Buka Hollowverse.html',html)
