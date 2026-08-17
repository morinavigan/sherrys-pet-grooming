import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
const port = Number(process.env.PORT || 4173);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
createServer(async(req,res)=>{try{let path=decodeURIComponent(req.url.split('?')[0]); let file=join(process.cwd(),'dist',path); try{if((await stat(file)).isDirectory()) file=join(file,'index.html')}catch{if(!extname(file)) file=join(file,'index.html')} const body=await readFile(file); res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(body)}catch{const body=await readFile(join(process.cwd(),'dist','404.html'));res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(body)}}).listen(port,()=>console.log(`Preview: http://localhost:${port}`));
