// Browsing is always opt-in. The setup and handover views never show answers.
const searchKey=s=>normalizeTitle(s).replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'')
const germanKey=s=>normalizeTitle(s).replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss')
const sortedCards=standardIds.slice().sort((a,b)=>words[a].localeCompare(words[b],'de'))
const searchTerms=new Map(sortedCards.map(i=>[i,[words[i],previousTitles[i]||''].flatMap(t=>[searchKey(t),germanKey(t)]).join(' ')]))
let limit=20
function catalog(){
 mode='catalog'
 display(minor('own','Zurück zu meinen Karten')+'<h2>Begriffe entdecken</h2><label><input id="query" type="search" maxlength="60" placeholder="Begriff suchen" aria-label="Begriff suchen"></label>'+
 select('scope','Zeigen',[['all','Alle Standardkarten'],['mix','Aktuelle Auswahl'],['new','Nur neue Karten'],...topics.map((t,i)=>[String(i),t.name])],'all')+
 '<div id="found" role="status"></div><div id="results"></div>',action('own','Meine Karten','skip')+minor('home','Hauptmenü'))
 by('query').oninput=by('scope').onchange=()=>{limit=20;renderCatalog()}
 limit=20;renderCatalog()
}
function catalogRow(i){
 const star=pref.stars.includes(i),hidden=pref.muted.includes(i)
 const name=safeName(words[i])
 const label=topics[topicOf.get(i)].name+' · '+grades[meta[i]]
 return '<div class="catalogRow" id="row'+i+'"><div><small>'+label+'</small>'+name+'</div>'+
 '<button data-act="favorite'+i+'" aria-pressed="'+star+'" aria-label="'+name+' als Favorit">'+(star?'★':'☆')+'</button>'+
 '<button data-act="visible'+i+'" data-hidden="'+hidden+'" aria-label="'+name+(hidden?' einblenden':' ausblenden')+'">'+(hidden?'Einblenden':'Ausblenden')+'</button></div>'
}
function renderCatalog(){
 const q=searchKey(by('query').value),scope=by('scope').value
 const pool=scope==='mix'?new Set(eligible()):null
 const rows=sortedCards.filter(i=>{
  if(!searchTerms.get(i).includes(q))return false
  if(pool)return pool.has(i)
  if(scope==='new')return !classics.has(i)
  return scope==='all'||topicOf.get(i)===Number(scope)
 })
 by('found').textContent=rows.length?amount(rows.length):'Keine Treffer. Versuche ein kürzeres Wort.'
 by('results').innerHTML=rows.slice(0,limit).map(catalogRow).join('')+(rows.length>limit?action('more','Weitere anzeigen','skip'):'')
 return rows
}
function editCatalog(id){
 const i=Number(id.match(/\d+$/)[0])
 const key=id.startsWith('favorite')?'stars':'muted'
 pref[key]=pref[key].includes(i)?pref[key].filter(x=>x!==i):[...pref[key],i]
 savePref()
 if(by('scope').value==='mix')renderCatalog()
 else by('row'+i).outerHTML=catalogRow(i)
 const button=body.querySelector('[data-act="'+id+'"]')
 if(button)button.focus({preventScroll:true})
}
