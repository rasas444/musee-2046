const{pool,h}=require('./_db');
module.exports=h(async(req,res)=>{if(req.method!=='POST')return res.status(405).json({error:'POST uniquement'});
const r=await pool.query('UPDATE exhibits SET likes=likes+1 WHERE id=$1 RETURNING id,likes',[String(req.query.id||'')]);
if(!r.rows[0])return res.status(404).json({error:'exposition inconnue'});res.status(200).json(r.rows[0])});
