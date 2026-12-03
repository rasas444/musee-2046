const{pool,h}=require('./_db');const X='id,room_id AS room,year,title,summary,detail,likes';
module.exports=h(async(req,res)=>{const id=req.query.id;
if(!id)return res.status(200).json((await pool.query('SELECT id,name,blurb FROM rooms ORDER BY pos')).rows);
const r=(await pool.query('SELECT id,name,blurb FROM rooms WHERE id=$1',[String(id)])).rows[0];
if(!r)return res.status(404).json({error:'room not found'});
r.exhibits=(await pool.query(`SELECT ${X} FROM exhibits WHERE room_id=$1 ORDER BY year`,[r.id])).rows;res.status(200).json(r)});
