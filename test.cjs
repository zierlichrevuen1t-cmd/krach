const assert=require('node:assert/strict')
// The single-file check is also used in a fresh GitHub checkout.
if(!require('node:fs').existsSync('dist/server/index.js')){
 require('node:child_process').execFileSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'})
}
const bundle=require('node:fs').readFileSync('dist/server/index.js','utf8')
const html=JSON.parse(bundle.split('\nconst page=')[1].split(';\nconst source=')[0])
const code=html.split('<script>')[1].split('</script>')[0]
if(require('node:fs').existsSync('index.html')){
 assert(require('node:fs').readFileSync('index.html','utf8')===html,'Run node scripts/build.mjs --html to refresh index.html')
}
const location={protocol:'https:',hash:''}
const make=new Function('location','document','window','sessionStorage','localStorage','confirm',code+';return {play,tap,goHome,cover,canSwap,importData,featured,soundGroups,previousTitles,cardKey,overlaps,freeDeck,get game(){return game},get view(){return mode},get id(){return current},words,get meta(){return meta},roomDeck,backupData,get pref(){return pref},eligible,get resume(){return resume},extend}')
const store=()=>{let m=new Map();return {setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)||null,removeItem:k=>m.delete(k)}}
let ls=store(),ss=store(),names=['Blitz','blitz','<Test>','X & Y']
const els={},element={addEventListener(){},querySelector(){return null},querySelectorAll:()=>names.map(value=>({value})),insertAdjacentHTML(){}}
const section={...element}
const dom={...element,getElementById:id=>els[id]??={value:0},querySelector:s=>s==='section'?section:element,scrollTo(){}}
function menu(){
 const entries=Array.from(element.innerHTML.matchAll(/data-act="([^"]+)" class="([^"]+)">([^<]+)</g),m=>[m[1],m[3]])
 assert.deepEqual(entries,[['free','Freies Spiel'],['setup','Teamspiel'],['netIntro','Mehrere Handys'],['own','Meine Karten'],['stats','Statistik & Sicherung']])
 assert.doesNotMatch(section.innerHTML,/data-act="(?:resume|guide0)"/)
}
function startTwo(c,seats=2){
 c.play('setup');els.count.value=2;els.rounds.value=3;els.seats.value=seats;c.play('start')
 assert.equal(c.view,'pass')
}
const load=()=>make(location,dom,dom,ss,ls,()=>true)
const keys=['krach.firstCards.v1','krach.history.1500.v1','krach.room.history.v1']
const assertNoCards=snapshot=>{
 assert(!/"(?:state|id|previous|pool|cards|roundIds|swaps|used|recent|deck)":/.test(JSON.stringify(snapshot)))
}
{
 let opened
 const staticGame=make({protocol:'file:',hash:'',assign:url=>opened=url},dom,dom,store(),store(),()=>true)
 staticGame.play('netIntro')
 assert.equal(opened,'https://krach-solo-8k3p.tealbroom64.chatgpt.site/#mehrere-handys')
}
for(const k of keys)ls.setItem(k,'[12,34,56]')
ss.setItem('krach.free.v1',JSON.stringify({deck:['Hund','Katze']}))
ss.setItem('krach.turn.1500.v1',JSON.stringify({view:'hidden',id:12,previous:34}))
let a=load()
assert.equal(a.view,'home');menu()
assert.equal(ss.getItem('krach.free.v1'),null)
assert.equal(ss.getItem('krach.turn.1500.v1'),null)
for(const k of keys)assert.equal(ls.getItem(k),null)
assert(!/Karten gespielt|resetDeck|Gespielte Karten zurücksetzen|resetPrompt/.test(code))

assert.equal(new Set(a.words).size,1500)
const counts=(ids,app)=>[1,2,3].map(l=>ids.filter(i=>app.meta[i]===l).length)
const deckSize=351,tiers=[117,117,117]
assert.deepEqual(counts(a.eligible(),a),tiers)
assert.equal(new Set(a.words.map(x=>x.toLowerCase().replace(/[^a-zäöüß]/g,''))).size,1500)
assert.match(section.innerHTML,/351 Karten · Auswahl ändern/)
const standard=new Set(a.eligible())
const titles=[...standard].map(i=>a.words[i])
assert.equal(standard.size,deckSize)
assert.equal(new Set(titles.map(a.cardKey)).size,deckSize)
assert.deepEqual(a.featured.map(row=>new Set(row).size),tiers)
for(const retired of [113,119,151,259,793,867,1081,1183,1281,1429])assert(!standard.has(retired))
for(const phrase of ['Reifen verliert Luft','Mücke stört Schlaf','Staubsauger verstopft'])assert(titles.includes(phrase))
assert.deepEqual(new Set(a.featured.flat()),standard)
for(const name of ['Käsereibe','Schneelawine','Chili brennt','Streichholz','Hexenkessel','Basketball','Mücke','Summen','Fenster quietscht','Kanonenschuss','Startschuss','Strohhalm schlürft'])assert(!titles.includes(name),name)
for(const name of ['Biene','Tür quietscht','Schlürfen','Elefant niest','Schnarchen im Zug','Gummiball hüpft','Esel beim Zahnarzt','Biber fällt Baum','Ente mit Schluckauf','Frosch singt Oper'])assert(titles.includes(name),name)
// A scene replaces its bare answer when the same imitation would score twice.
for(const family of [
 ['Ente','Ente mit Schluckauf'],['Elefant','Elefant niest'],['Frosch','Frosch singt Oper'],
 ['Esel','Esel beim Zahnarzt'],['Seehund','Seehund klatscht'],['Klavier','Pianist verspielt sich'],
 ['Staubsauger','Staubsauger verstopft'],['Hämmern','Hammer trifft Daumen'],
 ['Schnarchen','Schnarchen im Zug','Schwein schnarcht'],['Niesen','Niesen unterdrücken','Taucher niest'],
 ['Hund','Hund schüttelt sich','Hund hechelt','Hund jagt Katze','Hund jagt Staubsauger'],
 ['Lachen','Hexenlachen','Baby lacht','Lachen verkneifen'],
 ['Katze','Katze faucht','Katze schnurrt','Katzen streiten','Katze würgt','Maus trifft Katze']
])assert.equal(family.filter(name=>titles.includes(name)).length,1,family.join(' / '))
const groupKeys=a.soundGroups.map(g=>[...g].sort((a,b)=>a-b).join(','))
assert.equal(new Set(groupKeys).size,groupKeys.length)
for(const group of a.soundGroups){
 assert(group.length>1&&group.length===new Set(group).size)
 assert(group.every(id=>standard.has(id)))
 for(const id of group)assert(group.every(other=>a.overlaps(id,other)))
}
assert.doesNotMatch(html,/\bTipps?\b|\bSpielideen?\b|actingTip|\bcues\b/i)
assert(titles.every(t=>t===t.trim()&&a.cardKey(t)))
for(const [id,oldNames] of Object.entries(a.previousTitles)){
 assert(standard.has(Number(id)))
 for(const oldTitle of oldNames)assert.equal(a.cardKey(oldTitle),a.cardKey(a.words[id]))
}
{
 const c=make(location,dom,dom,store(),store(),()=>true)
 c.pref.own=Object.values(c.previousTitles).flat();c.extend()
 assert.deepEqual(new Set(c.eligible()),standard)
 c.pref.muted=[41]
 assert.equal(c.eligible().length,deckSize)
 assert(c.eligible().some(i=>c.words[i]==='Mixer'))
}
assert(titles.every(t=>t.length<=25))
for(const [x,y] of [[17,79],[24,1036],[43,222],[53,1356],[54,1348],[75,1229],[1051,1052],[177,274],[69,266],[228,229],[334,335],[257,1245],[60,346],[44,1287],[61,428],[1424,1437]]){
 assert(a.overlaps(x,y),a.words[x]+' / '+a.words[y])
}
{
 // Someone may have added a future standard prompt before a deck update.
 const c=make(location,dom,dom,store(),store(),()=>true)
 const id=c.words.indexOf('Esel beim Zahnarzt')
 c.pref.own=['Esel beim Zahnarzt!', 'EsEL BEIM zahnarzt', 'Hund im Schlafsack']
 c.pref.stars=[1500,1501];c.extend()
 assert.equal(c.eligible().length,deckSize+1);assert(c.eligible().includes(id))
 assert(c.overlaps(1502,0));assert(!c.eligible().includes(1500))
 c.pref.muted.push(id)
 assert(c.eligible().includes(1500));assert(!c.eligible().includes(1501))
 assert.deepEqual(c.pref.stars,[1500,1501]);assert.equal(c.pref.own.length,3)
 assert(!c.roomDeck().some(i=>i>=1500))
 c.pref.muted.push(1500)
 assert(c.eligible().includes(1501))
}
// Exercise the end of the shuffled pile, where clusters used to build up.
{
 let seed=5859
 const random=Math.random
 try{
  Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
  let last=-1
  for(let pass=0;pass<24;pass++){
   const pile=a.freeDeck([...standard],last).reverse()
   assert.deepEqual(new Set(pile),standard)
   assert.notEqual(pile[0],last)
   for(let i=0;i<pile.length;i++){
    for(const prev of pile.slice(Math.max(0,i-4),i))assert(!a.overlaps(pile[i],prev))
    if(i%3===0)assert.deepEqual(counts(pile.slice(i,i+3),a),[1,1,1])
   }
   last=pile.at(-1)
  }
  for(const size of [1,2,3,7,10,75,deckSize-1]){
   const pool=[...standard].slice(0,size)
   const pile=a.freeDeck(pool,pool[0]).reverse()
   assert.deepEqual(new Set(pile),new Set(pool))
   if(size>1)assert.notEqual(pile[0],pool[0])
  }
 }finally{Math.random=random}
}
for(let i=0;i<50;i++){
 const qr=a.roomDeck()
 assert.equal(new Set(qr).size,10)
 assert(qr.every(i=>standard.has(i)))
 assert(!qr.some((id,i)=>qr.slice(0,i).some(other=>a.overlaps(id,other))))
 assert.deepEqual(counts(qr,a).sort(),[3,3,4])
}
assert(a.eligible().every(i=>a.words[i].split(' ').length<=3))
let deck=new Set()
for(let i=0;i<deckSize;i++){
 a.play(i?'skip':'free');deck.add(a.id)
 if(i===89)assert.deepEqual(counts([...deck],a),[30,30,30])
 assert(section.innerHTML.includes('<h2>'+a.words[a.id]+'</h2>'))
 const front=section.innerHTML
 assert.match(front,/<\/h2><\/article><div class="tools">/)
 assert(!front.includes('<p>'))
 a.cover()
 assert(!section.innerHTML.includes('<article>'))
 a.play('show')
 assert.equal(section.innerHTML,front)
}
console.log('All',deckSize,'cards passed title, visibility, spacing and duplicate checks')
assert.deepEqual(deck,new Set(a.eligible()));assert.equal(deck.size,deckSize);const last=a.id;a.play('skip');assert.notEqual(a.id,last)
a.goHome();a.play('free');const prev=a.id;a.play('skip');a.cover();a.play('show');a.play('undo');assert.equal(a.id,prev)
a.play('pass');a.play('card');assert.equal(ss.getItem('krach.turn.1500.v1'),null)
for(const k of keys)assert.equal(ls.getItem(k),null)
a=load();assert.equal(a.view,'home')
let runs=0
for(const n of [2,3,4])for(const rounds of [3,5,7])for(const tie of [true,false]){
 a.play('setup');els.count.value=n;dom.getElementById('rounds').value=rounds;names[1]='blitz';a.play('start');assert.equal(a.view,'setup')
 names[1]='Echo';a.play('start');assert.deepEqual(a.game.labels,names.slice(0,n))
 let cards,level,seen=new Set(),roundCards=[]
 for(let i=0;i<n*rounds;i++){
 assert.equal(a.view,'pass');assert.equal(a.game.turn,i)
 a.play('card')
 assert(section.innerHTML.includes('<h2>'+a.words[a.id]+'</h2>'))
 assert(!section.innerHTML.includes('<p>'))
 if(i%n===0){roundCards.push(a.id);cards=new Set();level=a.meta[a.id]}
 assert(!seen.has(a.id));seen.add(a.id)
 if(i<n){let old=a.id;a.play('joker');assert.notEqual(a.id,old);assert(!seen.has(a.id));seen.add(a.id);assert.equal(a.game.jokers[i],false)}
 assert(!cards.has(a.id));cards.add(a.id);assert.equal(a.meta[a.id],level)
 const last=a.id;a.cover();assert.equal(a.view,'hidden');a.play('show');assert.equal(a.id,last)
 a.play(tie||i%n===0?'hit':'miss')
 assertNoCards(JSON.parse(ls.getItem('krach.resume.12')))
 assertNoCards(a.backupData())
 assert.deepEqual(JSON.parse(ss.getItem('krach.turn.1500.v1')),{useResume:true})
 }
 const totals=counts(roundCards,a);assert(Math.max(...totals)-Math.min(...totals)<=1)
 a=load();assert.equal(a.view,'result')
 assert.deepEqual(a.game.scores,Array.from({length:n},(_,i)=>tie||i===0?rounds:0))
 a.play('review');a.play('fix0');a=load();assert.equal(a.game.scores[0],rounds-1);a.play('review');a.play('fix0');a.play('closeReview')
 a.play('again');assert(a.game.scores.every(x=>x===0));a.play('card');a.play('hit');a.goHome(true);ss=store();a=load();menu();a.play('setup');assert.match(section.innerHTML,/Partie fortsetzen/);a.play('resume');assert.equal(a.game.scores[0],1);a.goHome(true);runs++
}
assert.equal(a.pref.matches,18)
// Three teams cover each of the 117 cards per tier exactly once.
{
 const visited=new Set()
 for(let start=0;start<tiers[0];start+=3){
  const c=make(location,dom,dom,store(),store(),()=>true)
  const batch=c.featured.flatMap(row=>row.slice(start,start+3))
  c.pref.muted=c.eligible().filter(id=>!batch.includes(id))
  c.play('setup');els.count.value=3;els.rounds.value=3;els.seats.value=2;els.seconds.value=0;c.play('start')
  for(let turn=0;turn<batch.length;turn++){
   assert.equal(c.view,'pass')
   c.play('card')
   assert(batch.includes(c.id)&&!visited.has(c.id))
   visited.add(c.id)
   const title='<h2>'+c.words[c.id]+'</h2>'
   assert(section.innerHTML.includes(title+'</article><div class="tools">'))
   assert(!section.innerHTML.includes('<p>'))
   c.play('miss')
   assert(!section.innerHTML.includes(title))
  }
  assert.equal(c.view,'result')
 }
 assert.deepEqual(visited,standard)
 console.log('Verified all',visited.size,'reveals and handovers in team play')
}
console.log('Passed',runs,'matches, full deck, resume, joker, corrections')
for(let cat=1;cat<=8;cat++){
 a.play('setup');a.pref.category=cat;a.pref.level=3;els.count.value=4;els.rounds.value=7
 if(cat===7)a.pref.stars=[0,1,2,3]
 if(cat===8){a.pref.own=['a','b','c','d'];a.extend()}
 assert.equal(a.eligible().length,deckSize+a.pref.own.length);a.play('start');assert.equal(a.view,'pass')
 for(let j=0;j<28;j++){a.play('card');assert(a.eligible().includes(a.id));a.play('miss')}
 assert.equal(a.view,'result')
 a.goHome(true)
}
console.log('All legacy filters ignored')
async function checkBackup(){
 const json=JSON.stringify(a.backupData())
 assertNoCards(JSON.parse(json))
 const old={...a.resume,id:222,previous:777,game:{...a.resume.game,cards:[222],roundIds:[222],swaps:[777]}}
 const legacy=JSON.stringify({version:12,state:{used:[222],recent:[777]},pref:a.pref,resume:old})
 const use=async text=>{dom.getElementById('file').files=[{text:async()=>text}];await a.importData()}
 await use('invalid');assert.match(els.warning.textContent,/gültige/)
 await use(json);assert.equal(a.view,'home');a=load();a.play('resume');assert.equal(a.view,'result')
 console.log('Backup and invalid file passed')
 a.goHome(true)
 await use(legacy)
 assertNoCards(a.backupData())
 assertNoCards(JSON.parse(ls.getItem('krach.resume.12')))
 for(const k of keys)assert.equal(ls.getItem(k),null)
 assert.deepEqual(a.pref.own,['a','b','c','d'])
 assert.deepEqual(a.pref.stars,[0,1,2,3])
 ls.setItem('krach.resume.12',JSON.stringify(old))
 ss.setItem('krach.turn.1500.v1',JSON.stringify(old))
 a=load()
 assert.equal(a.view,'result')
 assertNoCards(JSON.parse(ls.getItem('krach.resume.12')))
 assertNoCards(JSON.parse(ss.getItem('krach.turn.1500.v1')))
 const group={view:'pass',game:{coop:true,seats:2,labels:['Gemeinsam'],rounds:10,turn:1,log:[true],scores:[1],seconds:0,jokers:[false]}}
 for(const v of [12,13]){
  const p={...a.pref,own:['Schnipsen'],matches:8}
  await use(JSON.stringify({version:v,pref:p,resume:group}))
  assert.equal(a.resume,null);assert.deepEqual(a.pref.own,p.own);assert.equal(a.pref.matches,8)
 }
 ls.setItem('krach.resume.12',JSON.stringify(group))
 ss.setItem('krach.turn.1500.v1',JSON.stringify(group))
 a=load();menu();assert.equal(a.resume,null);assert.equal(a.game,null);assert.equal(a.pref.matches,8)
 console.log('Legacy storage and backup histories removed, scores and favorites preserved')
}
checkBackup().catch(e=>{console.error(e);process.exitCode=1})

{
 const c=make(location,dom,dom,store(),store(),()=>true)
 c.pref.own=Array.from({length:10},(_,i)=>'Eigener Begriff '+i)
 c.extend()
 c.play('own');els.shelf.options=[{},{},{}]
 c.play('hideCard1500');assert.equal(c.eligible().length,deckSize+9)
 assert.equal(els.shelf.options[2].textContent,'Ausgeblendet · 1')
 assert.equal(els.shelf.options[0].textContent,'Eigene · 10')
 delete els.shelf.options
 c.pref.muted.push(...Array.from({length:1500},(_,i)=>i))
 assert.equal(c.eligible().length,9)
 c.play('restore1500');assert.equal(c.eligible().length,10)
 c.goHome(true);menu();c.play('netIntro')
 assert.match(section.innerHTML,/Mehrere Handys/)
 assert.match(element.innerHTML,/Meine Karten/)
 c.goHome(true);menu()
 console.log('Three menu choices and custom library passed')
}
{
 const b=make(location,dom,dom,store(),store(),()=>true)

 b.play('setup');els.count.value=4;els.rounds.value=3;b.play('start')
 const first=[]
 for(let i=0;i<12;i++){
  b.play('card');first.push(b.meta[b.id]);b.play('miss')
 }
 assert.deepEqual(first,b.game.order.flatMap(i=>[i,i,i,i]))
 b.game.pool=Array.from({length:1500},(_,i)=>i)
 b.play('again');assert.deepEqual(b.game.pool,b.eligible())
 console.log('Balanced tier order and legacy replay passed')
}

{
 const c=make(location,dom,dom,store(),store(),()=>true)
 // The exact same random stream must give the same cards in a new
 // game, even after playing them or creating a room in the previous one.
 const random=Math.random
 try{
  Math.random=()=>0.25
  const qr=c.roomDeck()
  for(let n=0;n<60;n++)assert.deepEqual(c.roomDeck(),qr)
  c.play('free');const id=c.id
  c.play('skip');assert.notEqual(id,c.id)
  c.goHome();c.play('free');assert.equal(c.id,id)
  c.goHome();assert.deepEqual(c.roomDeck(),qr)
  Math.random=()=>0.9
  assert.notDeepEqual(c.roomDeck(),qr)
  c.play('free');assert.notEqual(c.id,id);c.goHome()
 }finally{Math.random=random}
 startTwo(c,12)
 for(let i=0;i<6;i++){c.play('card');c.play('hit')}
 c.goHome(true);menu();c.play('setup');assert.match(section.innerHTML,/Letzter Endstand/)
 c.play('resume');c.play('again');assert.equal(c.game.offset,3)
 console.log('Fresh QR and free-play draws and continuing rotation passed')
}

{
 const local=store(),session=store()
 const reopen=()=>make(location,dom,dom,session,local,()=>true)
 let c=reopen()
 startTwo(c);c.play('card');c.play('hit');c.play('card')
 c.cover();const active=c.id
 c.goHome(true);menu();c.play('setup');c.play('resume');assert.equal(c.id,active)
 c=reopen();assert.equal(c.view,'pass');assert.equal(c.game.scores[0],1)
 assert.deepEqual(c.game.cards,[null]);assert.deepEqual(c.game.roundIds,[])
 assert.deepEqual(c.game.pool,c.eligible());assert.equal(c.id,-1)
 for(let t=1;t<6;t++){c.play('card');c.play('hit')}
 assert.equal(c.game.scores[0],3)
 console.log('Pause keeps the hand in RAM, reload keeps only progress')
}

// Uneven decks after hiding many cards must prefer a fresh full round,
// leave enough cards for the other teams and preserve the tier on reload.
for(const [sizes,n,rounds] of [[[2,6,16],2,5],[[3,12,12],3,7],[[4,28,8],4,7],[[2,2,6],2,5]]){
 const local=store(),session=store()
 const c=make(location,dom,dom,session,local,()=>true)
 const allowed=sizes.flatMap((v,k)=>c.eligible().filter(i=>c.meta[i]===k+1).slice(0,v))
 c.pref.muted=c.eligible().filter(i=>!allowed.includes(i))
 c.play('setup');els.count.value=n;els.rounds.value=rounds;c.play('start');c.game.order=[1,2,3]
 const seen=new Set()
 let level
 for(let i=0;i<n*rounds;i++){
  c.play('card')
  if(!(i%n))level=c.meta[c.id]
  assert.equal(c.meta[c.id],level)
  assert(!seen.has(c.id));seen.add(c.id)
  if(c.canSwap()){
   c.play('joker');assert.equal(c.meta[c.id],level)
   assert(!seen.has(c.id));seen.add(c.id)
  }
  c.play('miss')
  if(i===n*3&&level!==1){
   const restored=make(location,dom,dom,session,local,()=>true)
   restored.play('card');assert.equal(restored.meta[restored.id],level)
  }
 }
 assert.equal(c.view,'result')
}
{
 const c=make(location,dom,dom,store(),store(),()=>true)
 const tap=act=>c.tap({target:{closest:()=>({dataset:{act}})},detail:1})
 startTwo(c)
 for(let i=0;i<6;i++){c.play('card');c.play('miss')}
 tap('again');tap('card');assert.equal(c.view,'open')
 tap('hit');assert.equal(c.game.turn,0)
 c.play('hit');assert.equal(c.game.scores[0],1)
 c.goHome(true)
 c.pref.muted=c.eligible()
 c.goHome(true)
 menu();assert.match(section.innerHTML,/Karten einblenden/)
 c.play('setup');assert.match(element.innerHTML,/Karten einblenden/)
 c.goHome(true);c.play('free');assert.equal(c.view,'own')
 c.goHome(true);menu()
 c.play('unhide');assert.match(els.library.innerHTML,/Einblenden/)
 c.play('restore0');assert.deepEqual(c.eligible(),[0])
 c.goHome(true);c.play('free');c.play('mute')
 assert.equal(c.view,'empty');assert.equal(c.eligible().length,0)
 c.play('undo');assert.equal(c.view,'open');assert.equal(c.id,0)
 assert.deepEqual(c.eligible(),[0])
 c.play('pass');c.play('card');assert.equal(c.id,0)
}
console.log('Uneven pools, limited jokers, rapid navigation and empty deck recovery passed')
{
 const local=store(),session=store()
 local.setItem('krach.plus.12',JSON.stringify({own:null,muted:{},stars:[1,1,-1,9999],days:17,matches:5,turns:30,hits:21,rounds:null,used:[100]}))
 const c=make(location,dom,dom,session,local,()=>true)
 assert.equal(c.view,'home')
 assert.deepEqual(c.pref.stars,[1]);assert.equal(c.pref.hits,21)
 assert.equal(c.eligible().length,deckSize)
 assertNoCards(c.backupData())
 c.play('free')
 const first=c.id
 c.play('skip');const next=c.id
 c.play('undo');assert.equal(c.id,first)
 c.play('skip');assert.equal(c.id,next)
 c.play('mute');const third=c.id
 assert(!c.eligible().includes(next))
 assert.match(element.innerHTML,/Ausblenden rückgängig/)
 c.play('undo');assert.equal(c.id,next);assert(c.eligible().includes(next))
 c.play('pass');c.play('card');assert.equal(c.id,third)
 assertNoCards(c.backupData())
 c.goHome(true)
 startTwo(c)
 c.play('card')
 const tap=act=>c.tap({target:{closest:()=>({dataset:{act}})},detail:1})
 tap('hit');tap('card')
 assert.equal(c.game.turn,1);assert.equal(c.view,'pass')
 const broken=c.backupData().resume;broken.game.scores=[3,3]
 local.setItem('krach.resume.12',JSON.stringify(broken))
 const clean=make(location,dom,dom,session,local,()=>true)
 assert.equal(clean.view,'home');assert.equal(clean.resume,null)
 assert.equal(clean.pref.hits,21)
 console.log('Undo, accidental taps and recovery from damaged storage passed')
}

{
 const local=store()
 local.setItem('krach.plus.12',JSON.stringify({own:['Schmatzende Maus',null,'Knarzendes Baumhaus'],stars:[0,1501,1502],muted:[1502]}))
 const c=make(location,dom,dom,store(),local,()=>true)
 assert.deepEqual(c.pref.own,['Schmatzende Maus','Knarzendes Baumhaus'])
 assert.deepEqual(c.pref.stars,[0,1501]);assert.deepEqual(c.pref.muted,[1501])
 c.play('own');c.play('restore1501')
 const again=make(location,dom,dom,store(),local,()=>true)
 assert.equal(again.words[again.pref.stars[1]],'Knarzendes Baumhaus')
 assert.equal(again.eligible().length,deckSize+2)
 console.log('Favorites and exclusions survive one damaged custom card')
}
