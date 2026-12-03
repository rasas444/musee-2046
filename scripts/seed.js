// Usage: DATABASE_URL=postgres://... node scripts/seed.js   (idempotent, ne remet pas les likes à zéro)
try{require('fs').readFileSync(require('path').join(__dirname,'../.env'),'utf8').split('\n').forEach(l=>{const m=l.match(/^([A-Z_]+)=(.*)$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2]})}catch(e){}
const fs=require('fs'),path=require('path'),{Client}=require('pg');
(async()=>{const u=process.env.DATABASE_URL;if(!u){console.error('DATABASE_URL manquante');process.exit(1)}
const c=new Client({connectionString:u,ssl:/localhost|127\.0\.0\.1/.test(u)?false:{rejectUnauthorized:false}});await c.connect();
const d=JSON.parse(fs.readFileSync(path.join(__dirname,'../data.json'),'utf8'));
await c.query(fs.readFileSync(path.join(__dirname,'../db/schema.sql'),'utf8'));
for(const[i,r]of d.rooms.entries())await c.query('INSERT INTO rooms(id,name,blurb,pos) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE SET name=$2,blurb=$3,pos=$4',[r.id,r.name,r.blurb,i]);
for(const e of d.exhibits)await c.query('INSERT INTO exhibits(id,room_id,year,title,summary,detail) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(id) DO UPDATE SET room_id=$2,year=$3,title=$4,summary=$5,detail=$6',[e.id,e.room,e.year,e.title,e.summary,e.detail]);
console.log('OK:',d.rooms.length,'salles,',d.exhibits.length,'expositions');await c.end()})().catch(e=>{console.error(e.message);process.exit(1)});
