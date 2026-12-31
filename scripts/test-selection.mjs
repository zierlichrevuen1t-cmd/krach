import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const html=await (await worker.fetch(new Request('https://krach.test/'),{})).text()
const script=html.split('<script>')[1].split('</script>')[0]
const make=new Function('document','window','location','localStorage','sessionStorage','confirm',script+
 ';return {play,topics,topicOf,eligible,selection,meta,featured,freeDeck,roomDeck,pref,words,extend,goHome,backupData,get game(){return game},get current(){return current},get mode(){return mode}}')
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
assert.equal(app.topicOf.size,480)
const standard=app.eligible()
for(const [i,t] of app.topics.entries()){
 const sets=[]
 for(let grade=1;grade<=3;grade++){
  const filter=app.selection({topics:[i],grade})
  const pool=app.eligible(filter)
  assert(pool.length>=10,t.name+' '+grade)
  assert.deepEqual(pool,t.rows[grade-1])
  assert(pool.every(id=>app.meta[id]===grade))
  app.pref.mix=filter
  const room=app.roomDeck()
  assert.equal(new Set(room).size,10)
  assert(room.every(id=>pool.includes(id)))
  assert.deepEqual(new Set(app.freeDeck(pool)),new Set(pool))
  sets.push(...pool)
 }
 assert.deepEqual(new Set(sets),new Set(app.eligible(app.selection({topics:[i]}))))
}
for(const source of ['all','new','classic']){
 for(let grade=0;grade<=3;grade++){
  for(let mask=0;mask<1024;mask++){
   const topics=app.topics.map((_,k)=>k).filter(k=>mask&(1<<k))
   const filter=app.selection({source,topics,grade})
   const row=app.eligible(filter)
   assert(row.every(id=>(!grade||app.meta[id]===grade)&&(!mask||topics.includes(app.topicOf.get(id)))))
   if(!mask&&!grade)assert.equal(row.length,source==='all'?480:240)
  }
 }
}
assert.deepEqual(app.selection({source:'x',topics:[7,-1,7,50,'3'],grade:32}),{source:'all',topics:[7],grade:0})
const fresh=app.eligible(app.selection({source:'new'})),known=app.eligible(app.selection({source:'classic'}))
assert.deepEqual(new Set([...fresh,...known]),new Set(standard))
console.log('10 topics, 30 topic/grade pools and all 12,288 standard filter combinations passed')
const local=memory(),b=open(local)
const apply=b.el('[data-act="applyMix"]')
b.play('choose');assert.equal(apply.textContent,'480 Karten übernehmen')
b.play('grade1');assert.equal(apply.textContent,'160 Karten übernehmen')
b.play('topic0');b.play('topic1')
assert.equal(apply.textContent,'33 Karten übernehmen')
b.play('applyMix');assert.equal(b.mode,'home')
const reopened=open(local)
assert.deepEqual(reopened.eligible(),b.eligible())
b.play('choose');b.play('resetMix');b.play('cancelMix');assert.equal(b.eligible().length,33)
b.play('free')
const dealt=new Set()
for(let i=0;i<33;i++){
 if(i)b.play('skip')
 assert(b.eligible().includes(b.current))
 dealt.add(b.current)
}
assert.equal(dealt.size,33)
b.goHome(true)
const source=s=>{b.el('source').value=s;b.el('source').onchange()}
b.play('choose');b.play('resetMix');source('own')
assert.equal(apply.disabled,true)
b.play('applyMix');assert.equal(b.mode,'choose')
source('stars');assert.equal(apply.disabled,true)
source('new');assert.equal(apply.textContent,'240 Karten übernehmen')
b.play('applyMix')
b.play('own');b.el('idea').value='Knallender Test';b.play('add')
b.play('catalog')
b.el('scope').value='mix';b.el('query').oninput();assert.equal(b.el('found').textContent,'240 Karten')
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
assert.equal(b.mode,'room');assert.equal(b.eligible().length,481)
console.log('Filter controls, cancel, storage, search, favorites, exclusions and private cards passed')
function start(c){
 c.play('setup')
 for(const [key,value] of Object.entries({count:2,seats:2,rounds:5,seconds:0}))c.el(key).value=value
 c.play('start')
}
const c=open()
c.play('choose');c.play('topic0');c.play('applyMix')
start(c)
const seen=new Set()
for(let round=0;round<3;round++){
 if(round)c.play('again')
 for(let i=0;i<10;i++){
  c.play('card');assert(!seen.has(c.current));seen.add(c.current)
  assert.equal(c.topicOf.get(c.current),0);c.play('hit')
 }
}
assert.equal(c.mode,'result')
assert(!JSON.stringify(c.backupData()).includes('"before"'))
const storage=memory(),paused=open(storage)
paused.play('choose');paused.play('grade1');paused.play('applyMix');start(paused)
paused.play('card');paused.play('hit');paused.goHome(true)
paused.play('choose');paused.play('grade3');paused.play('applyMix')
const resumed=open(storage);resumed.play('resume');resumed.play('card')
assert.equal(resumed.meta[resumed.current],1)
assert(resumed.eligible().every(i=>resumed.meta[i]===3))
console.log('Rematch diversity and separate paused-game filters passed')
