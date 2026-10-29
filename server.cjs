const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const routes = {'/':'index.html','/index.html':'index.html','/app.js':'app.js','/document.js':'document.js','/tools.js':'tools.js','/photo.js':'photo.js','/workspace.js':'workspace.js','/styles.css':'styles.css','/typography.css':'typography.css'};
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const port = Number(process.env.PORT || 4173);
http.createServer((req,res)=>{const file=routes[new URL(req.url,'http://localhost').pathname];if(!file){res.writeHead(404);res.end('Não encontrado');return;}fs.readFile(path.join(__dirname,file),(err,data)=>{if(err){res.writeHead(500);res.end('Erro ao carregar');return;}res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store'});res.end(data);});}).listen(port,'127.0.0.1',()=>console.log(`Local: http://localhost:${port}`));
