// Serveur local: sert index.html + data.json et exécute les fonctions /api/*. Usage: npm run dev
const fs=require('fs'),path=require('path'),http=require('http');
try{fs.readFileSync(path.join(__dirname,'.env'),'utf8').split('\n').forEach(l=>{const m=l.match(/^([A-Z_]+)=(.*)$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2]})}catch(e){}
const T={'.html':'text/html; charset=utf-8','.json':'application/json'};
http.createServer(async(req,res)=>{const u=new URL(req.url,'http://x');
if(u.pathname.startsWith('/api/')){const n=path.basename(u.pathname),f=path.join(__dirname,'api',n+'.js');
if(n.startsWith('_')||!fs.existsSync(f)){res.statusCode=404;return res.end('{"error":"not found"}')}
let b='';for await(const c of req)b+=c;req.query=Object.fromEntries(u.searchParams);req.body=b;
res.status=c=>{res.statusCode=c;return res};res.json=o=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))};
try{await require(f)(req,res)}catch(e){console.error(e);res.statusCode=500;res.end('{"error":"erreur serveur"}')}return}
const p=u.pathname==='/'?'/index.html':u.pathname;
if(!['/index.html','/data.json'].includes(p)){res.statusCode=404;return res.end('Not found')}
res.setHeader('Content-Type',T[path.extname(p)]);res.end(fs.readFileSync(path.join(__dirname,p)))
}).listen(3000,()=>console.log('Musée: http://localhost:3000'));
