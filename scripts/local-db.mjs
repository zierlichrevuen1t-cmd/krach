import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
export function localDB(){
 const db=new DatabaseSync(':memory:')
 for(const f of readdirSync('drizzle').sort())db.exec(readFileSync('drizzle/'+f,'utf8'))
 return {db,prepare(query){const s=db.prepare(query);return {bind(...values){return {first:()=>s.get(...values),run:()=>({meta:s.run(...values)})}}}},batch:a=>a.map(s=>s.run())}
}
