import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.join(process.cwd(),'dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
  let pathname;
  try {
    pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  } catch {
    res.writeHead(400,{'Content-Type':'text/plain; charset=utf-8'}).end('Bad request');
    return;
  }

  const target=path.resolve(root,`.${pathname}`);
  const relative=path.relative(root,target);
  if(relative==='..'||relative.startsWith(`..${path.sep}`)||path.isAbsolute(relative)){
    res.writeHead(400,{'Content-Type':'text/plain; charset=utf-8'}).end('Bad request');
    return;
  }

  let file=target;
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){
    file=path.join(root,'404.html');
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'});
    res.end(fs.readFileSync(file));
    return;
  }

  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
  fs.createReadStream(file).pipe(res);
});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log(`TajiKraft Knowledge serving on port ${Number(process.env.PORT)||3000}`));
