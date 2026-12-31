// A selection is a preference, never a record of what has been played.
const sources=[['all','Alle Karten'],['new','Nur neue Karten'],['classic','Klassiker'],['stars','Favoriten'],['own','Eigene Karten']]
const grades=['Alle','Leicht','Mittel','Knifflig']
function selection(value){
 const source=sources.some(([id])=>id===value?.source)?value.source:'all'
 const personal=source==='own'
 const grade=!personal&&[1,2,3].includes(value?.grade)?value.grade:0
 const selected=!personal&&Array.isArray(value?.topics)?topics.map((_,k)=>k).filter(k=>value.topics.includes(k)):[]
 return {source,grade,topics:selected}
}
function isMix(s){return s.source==='all'&&!s.grade&&!s.topics.length}
function selectionTitle(s){
 const parts=[]
 if(s.source!=='all')parts.push(sources.find(([id])=>id===s.source)[1])
 if(s.topics.length)parts.push(s.topics.length===1?topics[s.topics[0]].name:s.topics.length+' Themen')
 if(s.grade)parts.push(grades[s.grade])
 return parts.join(' · ')||'Alle Themen'
}
const amount=n=>n+(n===1?' Karte':' Karten')
const sliders='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg>'
function selectionLink(){
 const n=eligible().length
 return action('choose',sliders+'<span>'+amount(n)+' · '+(isMix(pref.mix)?'Auswahl ändern':selectionTitle(pref.mix))+'</span>','picker')
}
let draft,choiceOrigin
function choose(from){
 choiceOrigin=from;draft=selection(pref.mix);mode='choose'
 display('<h2>Kartenauswahl</h2>'+select('source','Stapel',sources,pref.mix.source)+
 '<div id="mixControls"><fieldset><legend>Schwierigkeit</legend><div class="grades">'+grades.map((g,i)=>action('grade'+i,g,'pill')).join('')+'</div></fieldset>'+
 '<fieldset><legend>Themen kombinieren</legend><div class="topics">'+topics.map((t,i)=>action('topic'+i,t.name+' <span id="size'+i+'"></span>','pill')).join('')+'</div></fieldset></div>'+
 '<div id="mixNote" role="status"></div>',action('applyMix','Übernehmen')+'<div class="duo">'+minor('resetMix','Filter löschen')+minor('cancelMix','Abbrechen')+'</div>')
 by('source').onchange=()=>{
  draft=selection({...draft,source:by('source').value})
  updateMix()
 }
 updateMix()
}
function updateMix(){
 const own=draft.source==='own'
 by('mixControls').hidden=own
 by('source').value=draft.source
 const base=eligible({...draft,topics:[]})
 const available=eligible(draft)
 const counts=topics.map(()=>0)
 for(const i of base)if(topicOf.has(i))counts[topicOf.get(i)]++
 const mark=(key,on)=>body.querySelector('[data-act="'+key+'"]').setAttribute('aria-pressed',String(on))
 grades.forEach((_,i)=>mark('grade'+i,draft.grade===i))
 topics.forEach((_,i)=>{
  mark('topic'+i,draft.topics.includes(i))
  by('size'+i).textContent=counts[i]
 })
 const total=available.length,standard=available.filter(i=>i<1500).length
 const apply=foot.querySelector('[data-act="applyMix"]')
 apply.disabled=!total
 apply.textContent=total?amount(total)+' übernehmen':'Keine passenden Karten'
 const note=!total?own?'Füge unter „Meine Karten“ eigene Begriffe hinzu.':draft.source==='stars'&&!pref.stars.length?'Markiere Karten mit einem Stern, um sie hier zu spielen.':'Wähle einen anderen Stapel oder ändere die Filter.':
 ![1,2,3].some(l=>available.filter(i=>meta[i]===l).length>=2)?'Nur freies Spiel. Für Teams braucht ihr zwei Karten derselben Stufe.':
 standard<10?'Für mehrere Handys braucht ihr 10 Standardkarten.':
 standard<total?'Mit mehreren Handys spielt ihr nur die '+standard+' Standardkarten.':
 draft.topics.length?'Erneut antippen, um ein Thema abzuwählen.':'Ohne Themenauswahl spielt ihr alle Themen.'
 by('mixNote').textContent=note
}
function changeMix(id){
 if(id==='applyMix'||id==='cancelMix'){
  if(id==='applyMix'){
   if(!eligible(draft).length)return
   pref.mix=selection(draft);savePref()
  }
  if(choiceOrigin==='room')return roomIntro()
  return draw(choiceOrigin)
 }
 if(id==='resetMix')draft=selection()
 if(id.startsWith('grade'))draft.grade=Number(id.slice(5))
 if(id.startsWith('topic')){
  const k=Number(id.slice(5))
  draft.topics=draft.topics.includes(k)?draft.topics.filter(i=>i!==k):[...draft.topics,k]
  draft=selection(draft)
 }
 updateMix()
}
