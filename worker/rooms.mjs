const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const bad=(message,status=400)=>reply({error:message},status)
const key=()=>crypto.randomUUID().replaceAll('-','')
const valid=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s)
const activeSeat=g=>((g.start||0)+g.log.length)%g.players.length
function deal(pool,tiers){
 if(!Array.isArray(pool)||pool.length<10||pool.length>1500||new Set(pool).size!==pool.length||!pool.every(i=>Number.isInteger(i)&&i>=0&&i<1500&&/^[123]$/.test(tiers[i])))return null
 const deck=[]
 while(deck.length<10)deck.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 return deck
}
function balance(deck,count,tiers){
 // The client picks 4/3/3 cards. Keep the shuffled order within each
 // tier. On 3 or 6 devices a plain 3-cycle would lock each seat to one tier.
 const piles=['1','2','3'].map(t=>deck.filter(i=>tiers[i]===t)).sort((a,b)=>b.length-a.length)
 if(piles.some((p,i)=>p.length!==(i?3:4)))return deck
 const sequence=count%3===0?'1020210102':'0120120120'
 return Array.from(sequence,i=>piles[i].pop())
}
function view(id,g,rev,i,token){
 const active=activeSeat(g)
 return reply({id,rev,token,me:i,count:g.players.length,phase:g.phase,active,log:g.log,
  card:g.phase==='play'&&active===i?g.deck[g.log.length]:null})
}
export async function room(req,db,tiers=''){
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return bad('Ungültige Anfrage.',405)
 const origin=req.headers.get('origin')
 if(origin&&origin!==new URL(req.url).origin)return bad('Ungültiger Ursprung.',403)
 if(Number(req.headers.get('content-length'))>12000)return bad('Anfrage zu groß.',413)
 let b
 try{b=await req.json()}catch{return bad('Ungültige Daten.')}
 const now=Date.now(),op=b?.op
 if(op==='create'){
  const deck=deal(b.pool,tiers)
  if(!deck)return bad('Bitte neu laden und zehn aktuelle Standardkarten wählen.')
  const id=key(),token=key()
  const g={players:[token],deck,phase:'lobby',log:[]}
  await db.batch([db.prepare('DELETE FROM rooms WHERE expires <= ?').bind(now),
   db.prepare('INSERT INTO rooms VALUES (?,0,?,?)').bind(id,now+7200000,JSON.stringify(g))])
  return view(id,g,0,0,token)
 }
 if(!valid(b?.id)||!valid(b.token))return bad('Ungültige Einladung.')
 const {id,token}=b
 for(let retry=0;retry<4;retry++){
  const row=await db.prepare('SELECT data,rev FROM rooms WHERE id=? AND expires>?').bind(id,now).first()
  if(!row)return bad('Raum beendet oder abgelaufen.',404)
  const g=JSON.parse(row.data),rev=row.rev
  let i=g.players.indexOf(token)
  if(i<0){
   if(op!=='join'||g.phase!=='lobby'||g.players.length>=8)return bad('Raum voll oder bereits gestartet.',403)
   i=g.players.push(token)-1
  }else if(op==='poll'||op==='join'||b.rev!==rev)return view(id,g,rev,i)
  else if(op==='close'&&i===0){
   await db.prepare('DELETE FROM rooms WHERE id=?').bind(id).run()
   return reply({closed:true})
  }else if(op==='start'&&i===0&&g.phase==='lobby'&&g.players.length>1){
   g.deck=balance(g.deck,g.players.length,tiers)
   g.phase='play'
  }else if(op==='again'&&i===0&&g.phase==='done'){
   const deck=deal(b.pool,tiers)
   if(!deck)return bad('Für die Revanche neu laden und zehn aktuelle Standardkarten wählen.')
   const n=g.players.length
   // Continue the rotation. If turns divided evenly, rotate the opener.
   g.start=((g.start||0)+(10%n||1))%n
   g.deck=balance(deck,n,tiers)
   g.log=[];g.phase='play'
  }else if(g.phase==='play'&&((['hit','miss'].includes(op)&&i===activeSeat(g))||(op==='skip'&&i===0))){
   // Keep turn positions stable for rooms opened before this update.
   g.deck.fill(null,0,g.log.length+1)
   g.log.push(op==='hit')
   if(g.log.length===10)g.phase='done'
  }else return bad('Dieser Zug ist gerade nicht möglich.',403)
  const result=await db.prepare('UPDATE rooms SET data=?,rev=rev+1 WHERE id=? AND rev=?').bind(JSON.stringify(g),id,rev).run()
  if(result.meta.changes)return view(id,g,rev+1,i)
 }
 return bad('Bitte erneut versuchen.',409)
}
