import http from 'node:http'
import worker from '../dist/server/index.js'
import {localDB} from './local-db.mjs'
const DB=localDB()
const port=Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||4173
http.createServer(async(req,res)=>{
 try{
 const parts=[];for await(const chunk of req)parts.push(chunk)
 const url=(req.headers['x-forwarded-proto']||'http')+'://'+req.headers.host+req.url
 const response=await worker.fetch(new Request(url,{method:req.method,headers:req.headers,body:parts.length?Buffer.concat(parts):undefined}),{DB})
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch(e){console.error(e);res.writeHead(500);res.end()}
}).listen(port,'0.0.0.0')
