export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname
  if(path==='/api/room')return room(req,env.DB,roomTiers)
  if(path==='/favicon.svg'||path==='/favicon.ico'){
   const icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="14" fill="#bb97ff" stroke="#241831" stroke-width="5"/><path stroke="#241831" stroke-width="6" stroke-linecap="round" d="M22 14v4m20-4v4"/><circle cx="32" cy="39" r="15" fill="#ff714f" stroke="#241831" stroke-width="5"/><path fill="#241831" d="M23 37q9 5 18-1-8 19-18 1"/></svg>'
   return new Response(icon,{headers:{'Content-Type':'image/svg+xml','Cache-Control':'public, max-age=86400'}})
  }
  if(path==='/Krach.zip')return new Response(Uint8Array.from(atob(source),c=>c.charCodeAt(0)),{headers:{'Content-Type':'application/zip','Cache-Control':'no-store'}})
  if(path!=='/'&&path!=='/index.html')return new Response('Nicht gefunden',{status:404})
  return new Response(page,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}})
 }
}
