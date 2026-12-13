// Lingua secure starter backend. Node.js 18+
const express=require('express');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const Database=require('better-sqlite3');
const path=require('path');
const app=express();const db=new Database(process.env.DB_PATH||'lingua.sqlite');
app.use(express.json({limit:'30kb'}));
db.exec(`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,email TEXT UNIQUE,password_hash TEXT NOT NULL,progress TEXT NOT NULL DEFAULT '{}');
CREATE TABLE IF NOT EXISTS chats(id INTEGER PRIMARY KEY,user_id INTEGER,message TEXT,reply TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP);`);
const JWT_SECRET=process.env.JWT_SECRET;
function auth(req,res,next){const h=req.headers.authorization||'';try{if(!JWT_SECRET)throw Error();req.user=jwt.verify(h.replace('Bearer ',''),JWT_SECRET);next()}catch(e){res.status(401).json({error:'Аккаунтқа қайта кіріңіз.'})}}
app.post('/api/auth/register',async(req,res)=>{try{const {email,password}=req.body||{};if(!email||!/^.{8,}$/.test(password||''))return res.status(400).json({error:'Email және кемінде 8 таңбалы құпиясөз енгізіңіз.'});const hash=await bcrypt.hash(password,12);const info=db.prepare('INSERT INTO users(email,password_hash) VALUES(?,?)').run(email.toLowerCase(),hash);res.json({token:jwt.sign({id:info.lastInsertRowid,email:email.toLowerCase()},JWT_SECRET,{expiresIn:'14d'})})}catch(e){res.status(400).json({error:'Бұл email тіркелген болуы мүмкін.'})}});
app.post('/api/auth/login',async(req,res)=>{const {email,password}=req.body||{};const user=db.prepare('SELECT * FROM users WHERE email=?').get((email||'').toLowerCase());if(!user||!await bcrypt.compare(password||'',user.password_hash))return res.status(401).json({error:'Email немесе құпиясөз қате.'});res.json({token:jwt.sign({id:user.id,email:user.email},JWT_SECRET,{expiresIn:'14d'})})});
app.get('/api/progress',auth,(req,res)=>{const u=db.prepare('SELECT progress FROM users WHERE id=?').get(req.user.id);res.json(JSON.parse(u?.progress||'{}'))});
app.put('/api/progress',auth,(req,res)=>{db.prepare('UPDATE users SET progress=? WHERE id=?').run(JSON.stringify(req.body||{}),req.user.id);res.json({ok:true})});
app.post('/api/chat',async(req,res)=>{try{if(!process.env.AI_API_KEY)return res.status(503).json({error:'AI_API_KEY серверде орнатылмаған.'});const {message,goal='General English',language='kk'}=req.body||{};if(!message||message.length>4000)return res.status(400).json({error:'Хабарлама бос немесе тым ұзын.'});
const system=`You are Lingua, a friendly English tutor for teen learners. Teach safely and age-appropriately. User goal: ${goal}. Explain in ${language==='ru'?'Russian':'Kazakh'} unless they ask to practise English. Correct mistakes kindly, give a short explanation and one example. Encourage learning; do not claim official exam scoring.`;
const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Authorization':'Bearer '+process.env.AI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.AI_MODEL||'gpt-4.1-mini',instructions:system,input:message,max_output_tokens:500})});
const data=await response.json();if(!response.ok)return res.status(502).json({error:'AI провайдерінен жауап алынбады.'});
let reply=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\\n')||'Қазір жауап құра алмадым. Қайта сұрап көр.';
db.prepare('INSERT INTO chats(user_id,message,reply) VALUES(?,?,?)').run(req.user?.id||null,message,reply);
res.json({reply});}catch(e){res.status(500).json({error:'Сервер қатесі.'})}});
app.use(express.static(path.join(__dirname,'public')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
const port=process.env.PORT||3000;app.listen(port,()=>console.log('Lingua running on '+port));
