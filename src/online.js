let dealtHere=new Set(),lastRoom=null
let remote=null,pollTimer,remoteBusy=false,epoch=0,revealed=false,endSeen=0
function renderCode(url){
 const q=new QRCode(0,0)
 q.addData(url);q.make()
 const n=q.getModuleCount()
 let path=''
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))path+='M'+x+' '+y+'h1v1h-1z'
 return '<svg class="qr" role="img" aria-label="QR-Code zum Beitreten" viewBox="-4 -4 '+(n+8)+' '+(n+8)+'"><path d="'+path+'"/></svg>'
}
function roomLink(id){return location.origin+location.pathname+'#raum='+id}
const recentRoomKey='krach.room.last'
function recentRoom(){
 try{
  const id=sessionStorage.getItem(recentRoomKey)
  return id&&sessionStorage.getItem('krach.room.'+id)?id:null
 }catch{return null}
}
function roomIntro(id){
 // A static copy has no room server. Open the hosted lobby before creating a room.
 if(!id&&(location.protocol==='file:'||location.hostname?.endsWith('.github.io'))){
  location.assign('https://krach-solo-8k3p.tealbroom64.chatgpt.site/#mehrere-handys')
  return
 }
 mode='room';remote=null;revealed=false
 const ready=eligible().filter(i=>i<1500).length>=10
 display('<strong>2 bis 8 Handys · Internet nötig</strong><h2>'+(id?'Mitspielen?':'Mehrere Handys')+'</h2><p>Ein Raum, zehn Karten. Wer dran ist, macht vor. Alle anderen raten.</p><p class="badge">'+(id?'Du bist eingeladen.':ready?selectionTitle(pref.mix)+' · Nur Standardkarten':'Wähle mindestens zehn Standardkarten.')+'</p><small>Wer den Link hat, kann vor Spielbeginn beitreten. Spielernummern und Spielstand sind zwei Stunden abrufbar. Die Spielleitung kann den Raum vorher schließen.</small><div id="net" role="status"></div>',(!id&&recentRoom()?action('netReturn','Zurück in den Raum','mint'):'')+(id?action('netJoin','Beitreten'):ready?action('netCreate','Raum erstellen')+minor('choose','Auswahl ändern'):action('choose','Auswahl ändern')+minor('own','Meine Karten'))+back())
}
function clearRoom(){
 clearTimeout(pollTimer);epoch++;queued=null;remote=null;remoteBusy=false;revealed=false
 if(location.hash.startsWith('#raum='))history.replaceState(null,'',location.pathname+location.search)
}
function roomScreen(){
 const r=remote,host=r.me===0,myTurn=r.active===r.me
 mode='room'
 let html='<strong>Du bist Nr. '+(r.me+1)+' · '+r.count+' dabei</strong>',buttons=''
 if(r.phase==='lobby'){
  html+='<h2>'+(host?'Einladen':'Du bist dabei!')+'</h2>'
  html+='<div class="seats" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<span class="'+(i<r.count?'joined':'')+'">'+(i+1)+'</span>').join('')+'</div>'
  if(host){
   html+=(r.count<8?renderCode(roomLink(r.id)):'')+'<p>'+(r.count===8?'Alle Plätze belegt.':r.count===1?'QR-Code scannen oder Link öffnen. Ab zwei Handys geht’s los.':'Alle da? Nach dem Start ist der Raum geschlossen.')+'</p>'
   if(r.count<8)html+='<input id="invite" readonly hidden aria-label="Einladungslink zum Kopieren" value="'+safeName(roomLink(r.id))+'">'
   buttons=(r.count>=2?action('netStart','Starten'):'')+(r.count<8?action('netShare','Link teilen','skip'):'')
  }else html+='<p>Nr. 1 startet das Spiel. Lass diese Seite geöffnet.</p>'
 }else if(r.phase==='done'){
  html+=award(r.log)+'<h2>'+r.log.filter(Boolean).length+' von 10</h2>'+dots(r.log,10)
  if(host&&eligible().filter(i=>i<1500).length>=10){
   html+='<p>Alle bleiben im Raum. Zehn frisch gemischte Karten.</p>'
   buttons=action('netAgain','Revanche')
  }else html+='<p>'+(host?'Für die Revanche braucht ihr zehn Standardkarten.':'Bleib für die Revanche hier. Nr. 1 startet.')+'</p>'
 }else{
  html+='<p>Karte '+(r.log.length+1)+' von 10 · '+r.log.filter(Boolean).length+' Treffer</p>'
  if(myTurn){
   html+=revealed?'<article><strong>Nur für dich</strong><h2>'+safeName(words[r.card])+'</h2></article>':'<h2>Du bist dran!</h2><p>Halte deinen Bildschirm verdeckt.</p>'
   buttons=revealed?action('netHit','Erraten · +1')+action('netMiss','Passen','skip'):action('netReveal','Karte aufdecken')
  }else{
   html+='<h2>Nr. '+(r.active+1)+' ist dran</h2>'+dots(r.log,10)+'<p>Hör zu und rate mit!</p>'
   if(host)buttons=minor('netSkip','Zug überspringen')
  }
 }
 display(html+'<div role="status" id="net"></div>',buttons+minor(host?'netClose':'home',host?'Raum schließen':'Zurück zum Menü'))
}
function schedule(){
 clearTimeout(pollTimer)
 if(!remote||document.hidden)return
 const interval=remote.phase==='done'&&Date.now()-endSeen>60000?10000:1800
 pollTimer=setTimeout(()=>contact('poll'),interval)
}
let queued=null
async function contact(op){
 if(remoteBusy||mode!=='room'||(op==='poll'&&(!remote||document.hidden)))return
 remoteBusy=true;clearTimeout(pollTimer)
 const turn=epoch
 try{
  let id=remote?.id||location.hash.slice(6),token=remote?.token
  if(op==='join'){
   try{token=sessionStorage.getItem('krach.room.'+id)}catch{storageError=true}
   token||=crypto.randomUUID().replaceAll('-','')
   try{sessionStorage.setItem('krach.room.'+id,token)}catch{storageError=true}
  }
  const input={id,token,op,rev:remote?.rev}
  if(op==='create'||op==='again'){
   input.pool=roomDeck(op==='again'&&lastRoom===id?dealtHere:new Set())
  }
  const pendingText={create:'Raum wird erstellt …',join:'Verbinde …',again:'Karten werden gemischt …'}
  if(pendingText[op]&&by('net'))by('net').textContent=pendingText[op]
  const res=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input),signal:AbortSignal.timeout(9000)})
  const data=await res.json()
  if(turn!==epoch)return
  if(res.status===404||data.closed){
   try{
    if(recentRoom()===id)sessionStorage.removeItem(recentRoomKey)
    sessionStorage.removeItem('krach.room.'+id)
   }catch{}
   clearRoom();mode='room';display('<h2>Raum beendet</h2>',back());return}
  if(!res.ok)throw Error(data.error||'Bitte nochmals versuchen.')
  // Only remember successful deals on this host until the page is reloaded.
  if(input.pool&&(op==='create'||data.rev===input.rev+1&&data.phase==='play')){
   if(lastRoom!==data.id||input.pool.some(i=>dealtHere.has(i)))dealtHere.clear()
   lastRoom=data.id
   for(const i of input.pool)dealtHere.add(i)
  }
  if(op==='create'||op==='join'){
   try{
    sessionStorage.setItem('krach.room.'+data.id,data.token||token)
    sessionStorage.setItem(recentRoomKey,data.id)
   }catch{storageError=true}
   history.replaceState(null,'','#raum='+data.id)
  }
  if(!remote||remote.rev!==data.rev){
   if(data.phase==='done')endSeen=Date.now()
   remote={...data,token:data.token||token};revealed=false;roomScreen()
  }else if(by('net')&&by('net').textContent!=='Link kopiert.'){
   by('net').textContent=by('invite')?.hidden===false?'Kopiere den markierten Link.':''
  }
 }catch(e){
  if(turn===epoch&&by('net'))by('net').textContent=(e.name==='Error'?e.message:'Verbindung unterbrochen.')+(remote?' Verbindung wird erneut geprüft.':'')
 }finally{if(turn===epoch){
   remoteBusy=false
   const pending=queued;queued=null
   if(pending&&remote&&remote.rev===pending.rev&&pending.epoch===epoch)contact(pending.op)
   else schedule()
  }}
}
async function onlineAction(id){
 if(id==='netReturn'){
  const last=recentRoom()
  if(!last||remoteBusy)return
  history.replaceState(null,'','#raum='+last)
  roomIntro(last)
  return contact('join')
 }
 if(id==='netReveal'){revealed=true;return roomScreen()}
 if(id==='netShare'){
  const url=roomLink(remote.id),turn=epoch
  if(navigator.share){
   try{return await navigator.share({title:'Krach!',url})}
   catch(e){if(e.name==='AbortError')return}
  }
  try{
   await navigator.clipboard.writeText(url)
   if(turn===epoch&&by('net')&&remote?.phase==='lobby')by('net').textContent='Link kopiert.'
  }catch{
   const field=by('invite')
   if(turn===epoch&&field){
    field.hidden=false;field.focus();field.select()
    by('net').textContent='Kopiere den markierten Link.'
   }
  }
  return
 }
 if(id==='netClose'&&!confirm('Raum für alle schließen?'))return
 if(id==='netSkip'&&!confirm('Diesen Zug ohne Punkt beenden?'))return
 if(remoteBusy){if(remote&&!queued)queued={op:id.slice(3).toLowerCase(),rev:remote.rev,epoch};return}
 return contact(id.slice(3).toLowerCase())
}
function invitation(){
 if(location.hash==='#mehrere-handys'){
  history.replaceState(null,'',location.pathname+location.search)
  roomIntro()
  return true
 }
 const id=(location.hash||'').match(/^#raum=([a-f0-9]{32})$/)?.[1]
 if(!id)return false
 roomIntro(id)
 try{if(sessionStorage.getItem('krach.room.'+id))contact('join')}catch{}
 return true
}
