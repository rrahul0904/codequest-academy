import pg from "pg";
import {createAccountService,tokenFrom} from "../server/account-service.js";
let pool;
export default async function handler(req,res){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");res.setHeader("Content-Type","application/json; charset=utf-8");
 try{
 const action=typeof req.query?.action==="string"?req.query.action:"status";let body={};
 if(req.method==="POST"){if(!String(req.headers["content-type"]||"").startsWith("application/json"))return res.status(415).json({error:"JSON required."});const declared=Number(req.headers["content-length"]||0);if(declared>260000)return res.status(413).json({error:"Request too large."});body=typeof req.body==="string"?JSON.parse(req.body):req.body||{};if(!body||typeof body!=="object"||Array.isArray(body)||Buffer.byteLength(JSON.stringify(body))>260000)return res.status(400).json({error:"Invalid body."})}
 let sameOrigin=false;try{const u=new URL(req.headers.origin);sameOrigin=u.protocol==="https:"&&u.host===req.headers.host}catch{}
 const dbUrl=process.env.DATABASE_URL,invite=process.env.CQ_INVITE_CODE;if(dbUrl&&invite?.length>=24&&!pool)pool=new pg.Pool({connectionString:dbUrl,max:2,connectionTimeoutMillis:3000,idleTimeoutMillis:10000,statement_timeout:5000});
 const result=await createAccountService(pool,invite)({method:req.method,action,body,token:tokenFrom(req.headers.cookie),sameOrigin});
 if(result.cookie)res.setHeader("Set-Cookie",result.cookie);return res.status(result.status).json(result.body)
 }catch{ return res.status(503).json({ready:false,error:"Account service unavailable."}) }
}
