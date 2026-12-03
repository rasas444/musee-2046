const{pool,h}=require('./_db');
module.exports=h(async(req,res)=>{const{q='',room='',year=''}=req.query;const p=[],w=[];
if(room){p.push(String(room));w.push(`room_id=$${p.length}`)}
if(/^\d{4}$/.test(String(year))){p.push(+year);w.push(`year=$${p.length}`)}
if(q){p.push('%'+String(q).slice(0,100).replace(/[%_\\]/g,'\\$&')+'%');w.push(`(title||' '||summary||' '||detail) ILIKE $${p.length}`)}
const{rows}=await pool.query(`SELECT id,room_id AS room,year,title,summary,detail,likes FROM exhibits ${w.length?'WHERE '+w.join(' AND '):''} ORDER BY year`,p);
res.status(200).json(rows)});
