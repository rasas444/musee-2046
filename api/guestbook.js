const{pool,h}=require('./_db');const T='(extract(epoch from created_at)*1000)::float8 AS ts';
module.exports=h(async(req,res)=>{
if(req.method==='POST'){let b=req.body;try{if(typeof b==='string')b=JSON.parse(b)}catch(e){b={}}b=b||{};
const clean=(v,n)=>String(v||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,n);
const name=clean(b.name,40),message=clean(b.message,280);
if(!name||!message)return res.status(400).json({error:'name et message requis'});
const r=await pool.query(`INSERT INTO guestbook(name,message) VALUES($1,$2) RETURNING name,message,${T}`,[name,message]);return res.status(201).json(r.rows[0])}
res.status(200).json((await pool.query(`SELECT name,message,${T} FROM guestbook ORDER BY id DESC LIMIT 50`)).rows)});
