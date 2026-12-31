import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const html=await (await worker.fetch(new Request('https://krach.test/'),{})).text()
const script=html.split('<script>')[1].split('</script>')[0]
const make=new Function('document','window','location','localStorage','sessionStorage','confirm',script+
 ';return {play,topics,topicOf,renderCatalog,eligible,selection,meta,featured,freeDeck,roomDeck,pref,words,extend,goHome,backupData,get game(){return game},get current(){return current},get mode(){return mode}}')
function memory(){
 const data=new Map()
 return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
}
function open(local=memory()){
 const elements=new Map()
 const el=k=>{
  if(!elements.has(k))elements.set(k,{value:'',addEventListener(){},focus(){},scrollTo(){},
   setAttribute(key,v){this[key]=v},querySelector:k=>el(k),querySelectorAll:()=>[{value:'Eins'},{value:'Zwei'}]})
  return elements.get(k)
 }
 const dom={...el('dom'),getElementById:el}
 return Object.assign(make(dom,dom,{},local,memory(),()=>true),{el})
}
const app=open()
assert.equal(app.topics.length,10)
const standard=app.eligible()
assert.equal(standard.length,351)
assert.deepEqual(new Set(app.topicOf.keys()),new Set(standard))
assert.equal(new Set(app.topics.flat(2)).size,351)
assert.doesNotMatch(html,/Themenauswahl|Alle Themen|Themen kombinieren|Themenfilter|data-act="topic|class="topics"|filter\.topics|draft\.topics/i)
const sizes={all:[351,117,117,117],classic:[236,102,80,54],new:[115,15,37,63]}
for(const source of ['all','new','classic']){
 for(let grade=0;grade<=3;grade++){
  const filter={source,grade}
  const pool=app.eligible(filter)
  assert.equal(pool.length,sizes[source][grade])
  assert(pool.every(i=>!grade||app.meta[i]===grade))
  app.pref.mix=filter
  const room=app.roomDeck()
  assert.equal(new Set(room).size,10)
  assert(room.every(id=>pool.includes(id)))
  assert.deepEqual(new Set(app.freeDeck(pool)),new Set(pool))
  for(let mask=0;mask<1024;mask++){
   const topics=app.topics.map((_,k)=>k).filter(k=>mask&(1<<k))
   const legacy={source,topics,grade}
   assert.deepEqual(app.selection(legacy),filter)
   assert.deepEqual(app.eligible(legacy),pool)
  }
 }
}
assert.deepEqual(app.selection({source:'x',topics:[7,-1,7,50,'3'],grade:32}),{source:'all',grade:0})
const fresh=app.eligible(app.selection({source:'new'})),known=app.eligible(app.selection({source:'classic'}))
assert.deepEqual(new Set([...fresh,...known]),new Set(standard))
const old=memory()
old.setItem('krach.plus.12',JSON.stringify({mix:{source:'all',topics:[0],grade:0},stars:[7,151,867,1281],muted:[119]}))
const migrated=open(old)
assert.deepEqual(migrated.eligible(),standard)
assert.deepEqual(migrated.eligible(migrated.selection({source:'stars'})),[7])
assert(!JSON.stringify(migrated.backupData()).includes('"topics"'))
migrated.play('catalog')
migrated.el('scope').value='all'
for(const word of ['Hotelschloss','Pirat lacht','Einkauf fällt heraus','Kugelschreiber']){
 migrated.el('query').value=word
 assert.deepEqual(migrated.renderCatalog(),[])
}
for(const word of ['Platter Reifen','Reifen verliert Luft','Echo löst Lawine','Lawine nach einem Ruf','Ruf löst Lawine']){
 migrated.el('query').value=word
 assert.equal(migrated.renderCatalog().length,1)
}
migrated.el('query').value=''
assert.deepEqual(new Set(migrated.renderCatalog()),new Set(standard))
console.log('Retired titles excluded, all 12,288 legacy filter combinations ignored, active decks validated')
const local=memory(),b=open(local)
const apply=b.el('[data-act="applyMix"]')
b.play('choose');assert.equal(apply.textContent,'351 Karten übernehmen')
b.play('grade1');assert.equal(apply.textContent,'117 Karten übernehmen')
assert.doesNotMatch(b.el('section').innerHTML,/Themen|topic/i)
b.play('applyMix');assert.equal(b.mode,'home')
const reopened=open(local)
assert.deepEqual(reopened.eligible(),b.eligible())
b.play('choose');b.play('resetMix');b.play('cancelMix');assert.equal(b.eligible().length,117)
b.play('free')
const dealt=new Set()
for(let i=0;i<117;i++){
 if(i)b.play('skip')
 assert(b.eligible().includes(b.current))
 dealt.add(b.current)
}
assert.equal(dealt.size,117)
b.goHome(true)
const source=s=>{b.el('source').value=s;b.el('source').onchange()}
b.play('choose');b.play('resetMix');source('own')
assert.equal(apply.disabled,true)
b.play('applyMix');assert.equal(b.mode,'choose')
source('stars');assert.equal(apply.disabled,true)
source('new');assert.equal(apply.textContent,'115 Karten übernehmen')
b.play('applyMix')
b.play('own');b.el('idea').value='Knallender Test';b.play('add')
b.play('catalog')
b.el('scope').value='mix';b.el('query').oninput();assert.equal(b.el('found').textContent,'115 Karten')
b.el('scope').value='all';b.el('query').value='Lowe';b.el('query').oninput()
assert.match(b.el('results').innerHTML,/Löwe brüllt/)
b.play('favorite7');b.play('visible7')
assert.deepEqual(b.pref.stars,[7]);assert.deepEqual(b.pref.muted,[7])
b.play('visible7');b.play('home')
b.play('choose');source('stars');b.play('applyMix')
assert.deepEqual(b.eligible(),[7])
b.play('free');assert.equal(b.current,7);b.play('home')
b.play('choose');source('own');b.play('applyMix')
assert.deepEqual(b.eligible(),[1500]);assert.deepEqual(b.roomDeck(),[])
b.play('netIntro');b.play('choose');b.play('resetMix');b.play('applyMix')
assert.equal(b.mode,'room');assert.equal(b.eligible().length,352)
console.log('Filter controls, cancel, storage, search, favorites, exclusions and private cards passed')
function start(c){
 c.play('setup')
 for(const [key,value] of Object.entries({count:2,seats:2,rounds:5,seconds:0}))c.el(key).value=value
 c.play('start')
}
const c=open()
c.play('choose');c.play('grade2');c.play('applyMix')
start(c)
const seen=new Set()
for(let round=0;round<3;round++){
 if(round)c.play('again')
 for(let i=0;i<10;i++){
  c.play('card');assert(!seen.has(c.current));seen.add(c.current)
  assert.equal(c.meta[c.current],2);c.play('hit')
 }
}
assert.equal(c.mode,'result')
assert(!JSON.stringify(c.backupData()).includes('"before"'))
const storage=memory(),paused=open(storage)
paused.play('choose');paused.play('grade1');paused.play('applyMix');start(paused)
paused.play('card');paused.play('hit');paused.goHome(true)
paused.play('choose');paused.play('grade3');paused.play('applyMix')
const oldGame=JSON.parse(storage.getItem('krach.resume.12'))
oldGame.game.mix.topics=[7]
storage.setItem('krach.resume.12',JSON.stringify(oldGame))
const resumed=open(storage);resumed.play('resume');resumed.play('card')
assert.equal(resumed.meta[resumed.current],1)
assert.equal(resumed.game.pool.length,117)
assert(!JSON.stringify(resumed.backupData()).includes('"topics"'))
assert(resumed.eligible().every(i=>resumed.meta[i]===3))
console.log('Rematch diversity and separate paused-game filters passed')
