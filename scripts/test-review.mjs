import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import worker from '../dist/server/index.js'
const read=path=>readFileSync(path,'utf8')
const {featured,previousTitles}=new Function(read('src/deck.js')+';return {featured,previousTitles}')()
const standard=new Set(featured.flat())
const page=await (await worker.fetch(new Request('https://krach.test/'),{})).text()
const words=page.split('const words=`')[1].split('`')[0].split(/[|\n]/)
const entries=read('docs/Kartenpruefung.csv').trimEnd().split(/\r?\n/).slice(1)
const checked=new Set(),retired=new Set(),descriptions=new Set()
const stats={Behalten:0,'Präzisiert':0,Entfernt:0}
const levelNames=['Leicht','Mittel','Knifflig']
let regraded=0
for(const line of entries){
 // The audit uses one unquoted line per card with semicolon-free fields.
 const fields=line.split(';')
 assert.equal(fields.length,7)
 const [number,old,decision,title,was,now,reason]=fields
 const id=Number(number)
 assert(Number.isInteger(id)&&id>=0&&id<1500&&!checked.has(id))
 checked.add(id)
 assert(levelNames.includes(was)&&old&&reason)
 assert(!descriptions.has(reason))
 descriptions.add(reason)
 assert(Object.hasOwn(stats,decision));stats[decision]++
 if(decision==='Entfernt'){
  assert(!standard.has(id))
  assert.equal(title,'')
  assert.equal(now,'')
  retired.add(id)
 }else{
  assert(standard.has(id))
  assert.equal(words[id],title)
  assert.equal(levelNames[featured.findIndex(row=>row.includes(id))],now)
  if(was!==now)regraded++
  if(decision==='Präzisiert'){
   assert.notEqual(title,old)
   assert(previousTitles[id].includes(old))
  }else assert.equal(title,old)
 }
}
assert.deepEqual(stats,{Behalten:291,'Präzisiert':60,Entfernt:129})
assert.equal(regraded,117)
assert.equal(standard.size+retired.size,checked.size)
assert.deepEqual(new Set([...checked].filter(id=>!retired.has(id))),standard)
for(const id of retired){
 const bad=await worker.fetch(new Request('https://krach.test/api/room',{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({op:'create',pool:[...featured[0].slice(0,9),id]})
 }),{})
 assert.equal(bad.status,400,'Retired card '+id+' must be rejected before creating a room')
}
console.log('Verified every audit entry against the client, grades and server exclusions')
