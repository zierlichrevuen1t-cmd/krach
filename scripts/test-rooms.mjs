import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {localDB} from './local-db.mjs'
import worker from '../dist/server/index.js'
const DB=localDB(),root='https://example.test/'
const request=(path,init)=>worker.fetch(new Request(new URL(path,root),init),{DB})
const api=body=>request('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
const page=await (await request('/')).text()
assert(!page.includes('Offline-Spiel'))
const code=page.split('<script>')[1].split('</script>')[0]
function client(hash=''){
 const location={hash,origin:root.slice(0,-1),pathname:'/',search:''}
 const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
 const dom={addEventListener(){},getElementById:()=>({}),scrollTo(){},querySelector:s=>s==='section'?section:el}
 const el={addEventListener(){},querySelector(){return null}}
 const section={...el}
 const history={replaceState(_,__,url){location.hash=new URL(url,root).hash}}
 return new Function('document','window','localStorage','sessionStorage','location','history','fetch','setTimeout','clearTimeout',code+';return {play,roomDeck,meta,eligible,pref,contact,onlineAction,recentRoom,localStorage,renderCode,cover,get html(){return body.innerHTML},get title(){return words[remote?.card]},get r(){return remote}}')(dom,dom,storage,storage,location,history,request,()=>1,()=>{})
}
const invited=client('#mehrere-handys')
assert.match(invited.html,/Mehrere Handys/)
const h=client()
h.play('netIntro');await h.contact('create')
const id=h.r.id,secret=h.r.token
assert(h.renderCode(root+'#raum='+id).includes('<path'))
const guest=client('#raum='+id)
await guest.contact('join');await h.contact('poll')
assert.equal(h.r.count,2);assert.equal(h.r.token,secret)
assert.equal((await api({id,token:guest.r.token,op:'start',rev:h.r.rev})).status,403)
await h.contact('start')
assert.equal(h.localStorage.getItem('krach.room.history.v1'),null)
const stored=()=>JSON.parse(DB.db.prepare('SELECT data FROM rooms WHERE id=?').get(id).data)
const initial=stored().deck
assert.equal(initial.length,10)
for(const client of [h,guest]){
 const seat=client.r.me
 client.play('home');assert.equal(client.r,null)
 assert.equal(client.recentRoom(),id)
 client.play('netIntro');await client.onlineAction('netReturn')
 assert.equal(client.r.me,seat);assert.equal(client.r.phase,'play')
 assert.equal(client.r.count,2)
}

const seen=new Set()
for(let i=0;i<10;i++){
 const [active,other]=i%2?[guest,h]:[h,guest]
 await Promise.all([active.contact('poll'),other.contact('poll')])
 assert.equal(active.r.phase,'play');assert.equal(other.r.card,null)
 assert.equal(active.r.active,active.r.me);assert.equal(active.r.log.length,i)
 assert(Number.isInteger(active.r.card));seen.add(active.r.card)
 assert(!active.html.includes('<article>')&&!other.html.includes('<article>'))
 const title=active.title
 assert(title)
 const card='<h2>'+title+'</h2>'
 assert(!active.html.includes(card)&&!other.html.includes(card))
 await active.onlineAction('netReveal')
 assert(active.html.includes(card+'</article><div role="status"'))
 assert(!other.html.includes(card))
 active.cover()
 assert(!active.html.includes('<article>')&&!active.html.includes(card))
 await active.onlineAction('netReveal')
 const rev=active.r.rev
 assert.equal((await api({id,op:'hit',rev,token:other.r.token})).status,403)
 await active.contact(i%3?'hit':'miss')
 const replay=await (await api({id,token:active.r.token,rev,op:'hit'})).json()
 assert.equal(replay.log.length,i+1)
 assert.deepEqual(stored().deck,[...Array(i+1).fill(null),...initial.slice(i+1)])
}
await h.contact('poll')
assert.equal(h.r.phase,'done');assert.equal(h.r.log.filter(Boolean).length,6)
assert.equal(seen.size,10);assert.equal(h.r.card,null)
// A rematch resets the score in the same room and uses fresh cards from the host.
const expires=()=>DB.db.prepare('SELECT expires FROM rooms WHERE id=?').get(id).expires
const firstExpiry=expires()
const tokens=stored().players,doneRev=h.r.rev
assert.equal((await api({id,token:guest.r.token,op:'again',rev:doneRev,pool:h.roomDeck()})).status,403)
assert.equal((await api({id,token:secret,op:'again',rev:doneRev,pool:[1]})).status,400)
await h.onlineAction('netAgain');await guest.contact('poll')
assert.deepEqual(stored().players,tokens);assert.equal(expires(),firstExpiry)
assert.equal(h.r.phase,'play');assert.equal(guest.r.phase,'play')
assert.deepEqual(guest.r.log,[]);assert.equal(h.r.active,1)
assert.equal(h.r.card,null);assert(Number.isInteger(guest.r.card))
const after=stored()
assert.equal(new Set(after.deck).size,10)
assert.equal((await api({id,token:secret,op:'again',rev:doneRev,pool:h.roomDeck()})).status,200)
assert.deepEqual(after,stored())
await guest.contact('hit');await h.contact('poll')
assert.deepEqual(h.r.log,[true]);assert.equal(stored().deck[0],null)
assert.equal(h.r.active,0);assert(Number.isInteger(h.r.card))
await h.contact('close')
assert.equal(h.recentRoom(),null)
await guest.contact('poll');assert.equal(guest.recentRoom(),null)
assert.equal((await api({id,token:secret,op:'poll'})).status,404)
// Each player gets as even a mix of difficulties as their turn count permits.
for(let count=2;count<=8;count++){
 const host=client();host.play('netIntro');await host.contact('create')
 const participants=[host]
 for(let seat=1;seat<count;seat++){
  const g=client('#raum='+host.r.id)
  await g.contact('join');participants.push(g)
 }
 await host.contact('poll');await host.contact('start')
 const across=new Set()
 for(let round=0;round<3;round++){
  if(round)await host.onlineAction('netAgain')
  const dealt=JSON.parse(DB.db.prepare('SELECT data FROM rooms WHERE id=?').get(host.r.id).data).deck
  assert(dealt.every(id=>!across.has(id)));for(const id of dealt)across.add(id)
  const spread=participants.map(()=>[0,0,0])
  const openingSeat=host.r.active
  assert.equal(openingSeat,round*(10%count||1)%count)
  assert.equal(new Set(dealt).size,10)
  for(let turn=0;turn<10;turn++){
   const player=participants[(turn+openingSeat)%count]
   await player.contact('poll')
   assert.equal(player.r.active,player.r.me)
   assert.equal(player.r.card,dealt[turn])
   if(turn)assert.notEqual(host.meta[dealt[turn-1]],host.meta[dealt[turn]])
   spread[player.r.me][host.meta[dealt[turn]]-1]++
   await player.contact(turn%2?'hit':'miss')
  }
  for(const tally of spread)assert(Math.max(...tally)-Math.min(...tally)<=1)
  await host.contact('poll')
  assert.equal(host.r.phase,'done')
 }
 await host.contact('close')
}
console.log('QR balance, rotating first player and rematches on 2–8 devices passed')
// Limit the host's available cards in batches of ten. Exercise every title
// with real room requests, including the waiting player's view.
{
 const standard=client().eligible(),seen=new Set()
 for(let i=0;i<standard.length;i+=10){
  // Cover a short final batch with cards already verified in a prior room.
  const pool=standard.slice(Math.min(i,standard.length-10),Math.min(i+10,standard.length))
  const thisRoom=new Set()
  const host=client()
  host.pref.muted=standard.filter(id=>!pool.includes(id))
  host.play('netIntro');await host.contact('create')
  const guest=client('#raum='+host.r.id)
  await guest.contact('join');await host.contact('poll');await host.contact('start')
  for(let turn=0;turn<pool.length;turn++){
   const [player,waiting]=turn%2?[guest,host]:[host,guest]
   await player.contact('poll');await waiting.contact('poll')
   assert(pool.includes(player.r.card)&&!thisRoom.has(player.r.card))
   thisRoom.add(player.r.card)
   seen.add(player.r.card)
   assert.equal(waiting.r.card,null)
   const title='<h2>'+player.title+'</h2>'
   assert(!player.html.includes(title))
   await player.onlineAction('netReveal')
   assert(player.html.includes(title+'</article><div role="status"'))
   assert(!waiting.html.includes(title))
   await player.contact('hit')
   assert(!player.html.includes(title))
  }
  await host.contact('poll');assert.equal(host.r.phase,'done')
  await host.contact('close')
 }
 assert.deepEqual(seen,new Set(standard))
 console.log('Verified all',seen.size,'cards in rooms, with hidden guest and host views')
}
const first=client().eligible().slice(0,10)
for(const retired of [4,113,151,259,793,867,1081,1183,1281,1429,1500]){
 assert.equal((await api({op:'create',pool:[...first.slice(1),retired]})).status,400)
}
const next=await (await api({op:'create',pool:first})).json()
for(let i=1;i<=8;i++)assert.equal((await api({id:next.id,op:'join',token:crypto.randomUUID().replaceAll('-','')})).status,i<8?200:403)
DB.db.exec('UPDATE rooms SET expires=0')
assert.equal((await api({...next,op:'poll'})).status,404)
console.log('QR sessions, ten turns, duplicate actions, privacy, room limit, closing and expiry passed')

const old={log:[true,false],deck:[41,83,98,1,2,3,4,5,6,7],phase:'play',players:['x','y']}
DB.db.prepare('INSERT INTO rooms VALUES (?,0,?,?)').run('legacy',Date.now()+1000,JSON.stringify(old))
DB.db.exec(readFileSync('drizzle/0002_forget_played.sql','utf8'))
const migrated=JSON.parse(DB.db.prepare('SELECT data FROM rooms WHERE id=?').get('legacy').data)
assert.deepEqual(migrated,{...old,deck:[null,null,...old.deck.slice(2)]})
console.log('Active QR room migration preserves pending cards only')
