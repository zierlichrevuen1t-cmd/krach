const assert=require('node:assert/strict')
const code=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const make=new Function('document','window','sessionStorage','localStorage',code+';return {play,goHome,cover,get game(){return game},get view(){return mode},get id(){return current},words}')
const store=()=>{let m=new Map();return {setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)||null,removeItem:k=>m.delete(k)}}
let ls=store(),seen=new Set()
for(const teams of [2,3,4])for(const rounds of [3,5,7])for(const tie of [true,false]){
 const names=['Klang','KLANG','<Test>','X & Y']
 const ss=store(),dom={addEventListener(){},getElementById:()=>({}),querySelector:()=>({addEventListener(){},querySelectorAll:key=>(key==='input'?names:[teams,rounds]).map(value=>({value}))}),scrollTo(){}}
 const load=()=>make(dom,dom,ss,ls)
 let a=load()
 assert.equal(new Set(a.words).size,1500)
 a.play('free');const id=a.id;a.play('skip');assert.notEqual(id,a.id);a=load();a.play('show');a.play('undo');assert.equal(a.id,id)
 a.play('pass');a.play('card');const next=a.id;a.play('undo');assert.equal(a.id,next);a.goHome()
 a.play('setup');a.play('start');assert.equal(a.view,'setup')
 names[1]='Knall';a.play('start');assert.deepEqual(a.game.labels,names.slice(0,teams))
 for(let i=0;i<teams*rounds;i++){
  a=load();assert.equal(a.view,'pass');assert.equal(a.game.turn,i)
  a.play('card');assert(!seen.has(a.id));seen.add(a.id)
  let prev=a.id;a=load();assert.equal(a.view,'hidden');a.play('show');assert.equal(prev,a.id)
  const hit=tie||i%teams===0
  a.play(hit?'hit':'miss')
  const score=a.game.scores[i%teams]
  a=load();a.play('correct');assert.equal(a.game.scores[i%teams],score+(hit?-1:1))
  assert.equal(a.game.turn,i+1);a.play('correct');assert.equal(a.game.scores[i%teams],score)
 }
 a=load();assert.equal(a.view,'result')
 assert.deepEqual(a.game.scores,Array.from({length:teams},(_,i)=>tie||i===0?rounds:0))
 a.play('again');assert.equal(a.game.turn,0);assert(a.game.scores.every(n=>n===0))
}
console.log('18 matches passed',seen.size)
