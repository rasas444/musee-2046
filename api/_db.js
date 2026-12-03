const{Pool}=require('pg');const u=process.env.DATABASE_URL||'';
const pool=global._pool||(global._pool=new Pool({connectionString:u,max:1,ssl:!u||/localhost|127\.0\.0\.1/.test(u)?false:{rejectUnauthorized:false}}));
const h=fn=>async(req,res)=>{res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Access-Control-Allow-Headers','Content-Type');
if(req.method==='OPTIONS')return res.status(204).end();
try{await fn(req,res)}catch(e){console.error(e);res.status(500).json({error:'erreur serveur'})}};
module.exports={pool,h};
