export function evaluate(code,lesson,submit=true) {
 const output=[]; const logger=Object.freeze({log:(...args)=>{if(output.length>=100)throw Error("Output limit");output.push(args.map(x=>String(x).slice(0,500)).join(" ").slice(0,1000));}});
 try {
 if(typeof code!=="string"||code.length>10000)throw Error("Code length limit");
 const run=new Function("console",'"use strict";\n'+code+(lesson.fn?'\nreturn typeof '+lesson.fn+'==="function"?'+lesson.fn+':null;':''));
 const fn=run(logger);
 if(!submit)return {ok:true,output,checks:[]};
 const checks=lesson.fn?lesson.cases.map(([args,want],i)=>({label:"Case "+(i+1),pass:typeof fn==="function"&&JSON.stringify(fn(...structuredClone(args)))===JSON.stringify(want)})):[{label:"Expected output",pass:JSON.stringify(output)===JSON.stringify(lesson.output)}];
 return {ok:checks.every(c=>c.pass),output,checks};
 } catch(e){return {ok:false,output,checks:[],error:String(e.message||e).slice(0,500)}}
}
export function award(state,id){if(state.completed.includes(id))return state;return {...state,completed:[...state.completed,id],xp:state.xp+50}}
