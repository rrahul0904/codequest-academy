import {randomBytes,randomUUID,createHash,timingSafeEqual,scrypt as rawScrypt} from "node:crypto";
import {promisify} from "node:util";
const scrypt=promisify(rawScrypt), digest=v=>createHash("sha256").update(v).digest("hex"), secureEq=(a,b)=>timingSafeEqual(Buffer.from(digest(a),"hex"),Buffer.from(digest(b),"hex"));
const options={N:32768,r:8,p:1,maxmem:64*1024*1024};
const cookieName="__Host-cq_session",sessionAge=60*60*24*7;
export const cookie=(token,age=sessionAge)=>cookieName+"="+token+"; Path=/; Max-Age="+age+"; Secure; HttpOnly; SameSite=Strict";
export function tokenFrom(header=""){return header.split(";").map(x=>x.trim()).find(x=>x.startsWith(cookieName+"="))?.slice(cookieName.length+1)||""}
const reply=(status,body,cookieValue)=>({status,body,...(cookieValue?{cookie:cookieValue}:{})});
async function hashPassword(password,salt=randomBytes(16).toString("hex")){const key=await scrypt(password,salt,64,options);return salt+":"+key.toString("hex")}
async function passwordMatches(password,stored){const [salt]=stored.split(":");return secureEq(await hashPassword(password,salt),stored)}
function emailOf(v){if(typeof v!=="string")return "";const email=v.trim().toLowerCase();return email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:""}
const passwordOk=p=>typeof p==="string"&&p.length>=12&&Buffer.byteLength(p)<=256;
export function validateSnapshot(s){if(!s||typeof s!=="object"||Array.isArray(s))return false;if(!Array.isArray(s.completed)||s.completed.length>10000||!s.completed.every(x=>typeof x==="string"&&/^[a-zA-Z0-9-]{1,100}$/.test(x)))return false;
 if(!s.drafts||typeof s.drafts!=="object"||Array.isArray(s.drafts)||Object.keys(s.drafts).length>1000||!Object.entries(s.drafts).every(([k,v])=>/^[a-zA-Z0-9-]{1,100}$/.test(k)&&typeof v==="string"&&v.length<=10000))return false;
 if(!s.project||!["html","css","js"].every(k=>typeof s.project[k]==="string"&&s.project[k].length<=50000))return false;
 return Buffer.byteLength(JSON.stringify(s))<=250000}
export function createAccountService(db,invite){const q=(sql,args=[])=>db.query(sql,args);const configured=!!db&&typeof invite==="string"&&invite.length>=24;
async function session(token){if(!/^[a-f0-9]{64}$/.test(token))return null;return (await q("SELECT u.id,u.email,u.role FROM cq_sessions s JOIN cq_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()",[digest(token)])).rows[0]||null}
async function throttle(key){const result=await q("INSERT INTO cq_auth_attempts(key,attempts,window_start) VALUES($1,1,now()) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN cq_auth_attempts.window_start<now()-interval '15 minutes' THEN 1 ELSE cq_auth_attempts.attempts+1 END,window_start=CASE WHEN cq_auth_attempts.window_start<now()-interval '15 minutes' THEN now() ELSE cq_auth_attempts.window_start END RETURNING attempts",[digest(key)]);return Number(result.rows[0].attempts)<=8}
async function issue(user){const token=randomBytes(32).toString("hex");await q("INSERT INTO cq_sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '7 days')",[digest(token),user.id]);return reply(200,{user:{id:user.id,email:user.email,role:user.role}},cookie(token))}
return async function dispatch({method,action,body={},token="",sameOrigin=false}){
 if(!configured)return reply(action==="status"?200:503,{ready:false,error:"Account service is not configured."});
 if(method==="GET"&&action==="status"){try{await q("SELECT id FROM cq_users LIMIT 0");return reply(200,{ready:true})}catch{return reply(503,{ready:false,error:"Account service unavailable."})}}
 if(method!=="GET"&&method!=="POST")return reply(405,{error:"Method not allowed"});
 if(method==="POST"&&!sameOrigin)return reply(403,{error:"Invalid request origin"});
 if(method==="POST"&&(action==="register"||action==="login")){
  const email=emailOf(body.email),password=body.password;if(!email||!passwordOk(password))return reply(400,{error:"Use a valid email and a password of at least 12 characters."});
  if(!await throttle(action+":"+email))return reply(429,{error:"Too many attempts. Retry later."});
  if(action==="register"){if(typeof body.invite!=="string"||body.invite.length>256||!secureEq(invite,body.invite))return reply(403,{error:"Invalid evaluation invitation."});const id=randomUUID();const hash=await hashPassword(password);const user=(await q("INSERT INTO cq_users(id,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id,email,role",[id,email,hash])).rows[0];if(!user)return reply(409,{error:"Account already exists."});return issue(user)}
  const user=(await q("SELECT id,email,role,password_hash FROM cq_users WHERE email=$1",[email])).rows[0];const dummy="00000000000000000000000000000000:"+ "0".repeat(128);if(!await passwordMatches(password,user?.password_hash||dummy)||!user)return reply(401,{error:"Invalid email or password."});return issue(user);
 }
 const user=await session(token);if(!user)return reply(401,{error:"Sign in required."});
 if(method==="GET"&&action==="session")return reply(200,{user});
 if(method==="POST"&&action==="logout"){await q("DELETE FROM cq_sessions WHERE token_hash=$1",[digest(token)]);return reply(200,{ok:true},cookie("",0))}
 if(method==="GET"&&action==="snapshot"){const row=(await q("SELECT version,snapshot FROM cq_practice_snapshots WHERE user_id=$1",[user.id])).rows[0];return reply(200,row||{version:0,snapshot:null})}
 if(method==="POST"&&action==="snapshot"){const version=body.version,s=body.snapshot;if(!Number.isSafeInteger(version)||version<0||version>=2147483647||!validateSnapshot(s))return reply(400,{error:"Invalid practice snapshot."});
 const clean={completed:[...new Set(s.completed)],drafts:s.drafts,project:{html:s.project.html,css:s.project.css,js:s.project.js}};
 const row=(await (version===0?q("INSERT INTO cq_practice_snapshots(user_id,version,snapshot) VALUES($1,1,$2::jsonb) ON CONFLICT(user_id) DO NOTHING RETURNING version",[user.id,JSON.stringify(clean)]):q("UPDATE cq_practice_snapshots SET version=version+1,snapshot=$2::jsonb,updated_at=now() WHERE user_id=$1 AND version=$3 RETURNING version",[user.id,JSON.stringify(clean),version]))).rows[0];
 return row?reply(200,{version:row.version}):reply(409,{error:"Snapshot changed on another device. Load the latest snapshot before saving."});
 }
 return reply(404,{error:"Unknown action."});
}
}
