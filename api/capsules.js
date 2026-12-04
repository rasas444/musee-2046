// Capsules temporelles : le site ne montre que les capsules dont la date d'ouverture est passée.
const{pool,h}=require('./_db');const ms=c=>`(extract(epoch from ${c})*1000)::float8`;
module.exports=h(async(req,res)=>{
const s=(await pool.query(`SELECT count(*)::int AS n,${ms('min(open_at)')} AS next FROM capsules WHERE open_at>now()`)).rows[0];
const o=(await pool.query(`SELECT name,message,${ms('created_at')} AS sealed,${ms('open_at')} AS opened FROM capsules WHERE open_at<=now() ORDER BY open_at DESC LIMIT 20`)).rows;
const b=(await pool.query('SELECT count(*)::int AS n FROM blocked_attempts')).rows[0];
res.status(200).json({sealed:s.n,next_open_at:s.next,opened:o,shield:b.n})});
