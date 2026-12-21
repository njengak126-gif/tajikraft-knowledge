import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.join(process.cwd(),'dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{pathname='/'};let target=path.join(root,pathname);if(!target.startsWith(root)){res.writeHead(400).end('Bad request');return}if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');if(!fs.existsSync(target)){target=path.join(root,'404.html');res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(fs.readFileSync(target));return}res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});fs.createReadStream(target).pipe(res)});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log(`TajiKraft Knowledge serving on port ${Number(process.env.PORT)||3000}`));
