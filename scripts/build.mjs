import {readFileSync as read, writeFileSync as write, mkdirSync, cpSync, existsSync} from "node:fs"
import {execFileSync} from "node:child_process"
const text=p=>read(p,'utf8')
const page=text('src/index.html').replace('/*DECK_JS*/',()=>text('src/deck.js')+'\n'+text('src/selection.js')).replace('/*QR_JS*/',()=>text('src/qr.js')).replace('/*EXTRA_CSS*/',()=>text('src/add.css')).replace('/*EXTRA_JS*/',()=>text('src/online.js')+'\n'+text('src/extra.js')+'\n'+text('src/catalog.js'))
new Function(page.split('<script>')[1].split('</script>')[0])
mkdirSync('dist/server',{recursive:true})
// The public repository builds without production hosting metadata.
const manifest='.openai/hosting.json'
const hosted=existsSync(manifest)
if(hosted){
 mkdirSync('dist/.openai',{recursive:true})
 cpSync(manifest,'dist/'+manifest)
}
if(process.argv.includes('--html'))write('index.html',page)
cpSync('drizzle','dist/drizzle',{recursive:true})
const zip=execFileSync('zip',['-q','-r','-','src','scripts','docs/Kartenpruefung.csv','drizzle','worker','README.md','package.json','test.cjs','.github/workflows/test.yml',...(hosted?[manifest]:[])])
// The client and the room server must agree on each active card's tier.
const tiers=Array(1500).fill(0)
const rows=new Function(text('src/deck.js')+';return featured')()
rows.forEach((row,index)=>row.forEach(id=>tiers[id]=index+1))
const code='const roomTiers='+JSON.stringify(tiers.join(''))+';\n'+text('worker/rooms.mjs').replace('export async function room','async function room')+'\nconst page='+JSON.stringify(page)+';\nconst source='+JSON.stringify(zip.toString('base64'))+';\n'+text('worker/router.mjs')
write('dist/server/index.js',code)
console.log('Krach built',page.length,code.length)
