let lock=null,locking=false
const seats=()=>select('seats','Personen',pairs([2,3,4,5,6,7,8,9,10,11,12]),Number(pref.seats)||2)
function person(g){
 const n=g.seats||2
 return 'Nr. '+(1+((g.offset||0)+Math.floor(g.turn/g.labels.length))%n)
}
function award(log){
 let streak=0,best=0
 for(const x of log){streak=x?streak+1:0;best=Math.max(best,streak)}
 const title=best===log.length&&best?'Perfekte Runde':best>=5?'Geräuschprofis':best>=3?'Trefferserie':best?'Gutes Gehör':'Mut zum Krach'
 return '<div class="prize"><span aria-hidden="true">🏆</span><strong>'+title+'</strong>'+(best?'<small>'+best+' in Folge</small>':'')+'</div>'
}
async function stayAwake(){
 if(typeof navigator==='undefined'||!navigator.wakeLock)return
 const needed=()=>!document.hidden&&(['open','pass'].includes(mode)||mode==='room'&&remote&&remote.phase!=='done')
 if(!needed()){if(lock){lock.release().catch(()=>{});lock=null}return}
 if(lock||locking)return
 locking=true
 try{
  const handle=await navigator.wakeLock.request('screen')
  if(!needed())await handle.release()
  else{lock=handle;handle.addEventListener('release',()=>{if(lock===handle)lock=null})}
 }catch{}finally{locking=false}
}
function guide(step){
 mode='guide'
 const slides=[
 ['Handy zu dir','Nur du darfst die Karte sehen.',art,'Übung aufdecken'],
 ['Mach Krach!','Keine Wörter, keine Gesten. Die anderen raten.','<article><strong>Übung</strong><h2>Fahrradklingel</h2></article>','Erraten · weiter'],
 ['Handy weitergeben','Die nächste Person deckt selbst auf.','<div class="prize" aria-hidden="true">✓</div>','Los geht’s']]
 const [title,copy,graphic,cta]=slides[step]
 display('<strong>So geht’s · '+(step+1)+' / 3</strong>'+graphic+'<h2>'+title+'</h2><p>'+copy+'</p>',action('guide'+(step+1),cta)+(step<2?minor('guide3','Überspringen'):''))
}
async function sendPack(){
 const cards=pref.own.filter((_,i)=>!pref.muted.includes(1500+i))
 if(!cards.length){by('warning').textContent='Füge zuerst eigene Karten hinzu.';return}
 const file=new File([JSON.stringify({krach:1,cards})],'Krach-Karten.json',{type:'application/json'})
 try{
  if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file],title:'Krach! Kartenpaket'})
 }catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 by('warning').textContent='Paket heruntergeladen. Du kannst die Datei jetzt verschicken.'
}
async function loadPack(){
 try{
  const f=by('pack').files[0];if(!f||f.size>300000)throw Error()
  const data=JSON.parse(await f.text())
  if(data.krach!==1||!Array.isArray(data.cards)||data.cards.length>500||!data.cards.every(w=>typeof w==='string'&&w.trim()&&w.length<=58))throw Error()
  const known=new Set(words.filter((_,i)=>inDeck(i)).map(cardKey))
  const fresh=data.cards.map(w=>w.trim()).filter(w=>{const k=cardKey(w);if(!k||known.has(k))return false;known.add(k);return true})
  if(!fresh.length){by('warning').textContent='Keine neuen Karten gefunden.';return}
  if(fresh.length+pref.own.length>500){by('warning').textContent='Zu viele Karten. Es passen insgesamt 500 eigene Begriffe.';return}
  if(mode!=='own'||!confirm(fresh.length+' neue Karten hinzufügen? Beispiel: '+fresh.slice(0,3).join(' · ')))return
  pref.own.push(...fresh);extend();savePref();shelf=0;collection();by('warning').textContent=fresh.length+' Karten hinzugefügt.'
 }catch{if(by('warning'))by('warning').textContent='Bitte wähle ein Krach-Kartenpaket.'}
}
