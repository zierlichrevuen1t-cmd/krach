import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const page=await (await worker.fetch(new Request('https://krach.test/'),{})).text()
for(const path of ['/favicon.svg','/favicon.ico']){
 const icon=await worker.fetch(new Request('https://krach.test'+path),{})
 assert.equal(icon.status,200);assert.equal(icon.headers.get('Content-Type'),'image/svg+xml')
 assert.match(await icon.text(),/^<svg/)
}
const code=page.split('<script>')[1].split('</script>')[0]
let ms=0,id=0
const fields={},by=k=>fields[k]??={value:2,setAttribute(){}},memory=new Map()
const store={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)}
const el={addEventListener(){},querySelector(){return null},querySelectorAll(){return [{value:'A'},{value:'B'}]},focus(){}}
const dom={...el,location:{},scrollTo(){},getElementById:by,querySelector:()=>el}
const clock=class extends Date{static now(){return ms}}
const game=new Function('document','window','location','localStorage','sessionStorage','Date','setInterval','clearInterval','confirm',code+';return {play,loadPack,person,cover,goHome,tick,pref,get mode(){return mode}}')(dom,dom,{},store,store,clock,()=>++id,()=>{},()=>true)
assert.equal(game.mode,'home')
assert.doesNotMatch(page,/Schnellspiel|60 Sekunden|<strong>Gemeinsam|QR-Spiel/)
assert.deepEqual(Array.from(page.split('<dialog id="rules"')[1].split('</dialog>')[0].matchAll(/<strong>([^<]+)<\/strong>/g),m=>m[1]),['Freies Spiel','Teamspiel','Mehrere Handys'])
game.play('guide0');assert.equal(game.mode,'guide')
for(let i=1;i<=3;i++)game.play('guide'+i)
assert.equal(game.mode,'home')
game.play('setup');by('count').value=2;by('rounds').value=3;by('seconds').value=60
game.play('start');game.play('card');assert.equal(by('time').textContent,'60 s')
// Many sub-second pauses must not add free timer seconds.
for(let i=0;i<20;i++){ms+=550;game.cover();ms+=1000;game.play('show')}
assert.equal(by('time').textContent,'49 s')
ms+=12000;game.cover();ms+=120000;game.play('show')
assert.equal(by('time').textContent,'37 s')
ms+=37001;game.tick();assert.equal(by('time').textContent,'Zeit um!')
game.play('hit')
for(let i=1;i<6;i++){game.play('card');game.play('miss')}
assert.equal(game.mode,'result')
assert.equal(game.pref.matches,1);assert.equal(game.pref.hits,1)
game.goHome(true)
assert.equal(memory.has('krach.history.1500.v1'),false)
assert.equal(memory.has('krach.turn.1500.v1'),false)
assert.equal(memory.has('krach.room.history.v1'),false)
assert.deepEqual([0,1,2,3,4,5,6].map(turn=>game.person({turn,seats:3,labels:['A','B']})),['Nr. 1','Nr. 1','Nr. 2','Nr. 2','Nr. 3','Nr. 3','Nr. 1'])
game.play('home');game.play('own')
by('pack').files=[{size:99,text:async()=>JSON.stringify({krach:1,cards:['Testklang','TestKlang','Hund','HUND!','E Gitarre','...','Test Klang']})}]
await game.loadPack()
assert.deepEqual(game.pref.own,['Testklang']);assert.equal(game.pref.matches,1)
assert.equal(game.person({turn:0,offset:3,seats:12,labels:['A','B']}),'Nr. 4')
console.log('Three game modes, optional tutorial, team timer, pause, scoring, player rotation, pack import and duplicates passed')
