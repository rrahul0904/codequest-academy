export async function gradePython(py,code,lesson,submit=true,stdin=[]){
 const output=[],checks=[];try{
 if(typeof code!=="string"||code.length>10000)throw Error("Code length limit");
 py.setStdout({batched:s=>{if(output.length>=100)throw Error("Output limit");output.push(String(s).slice(0,1000))}});
 py.setStderr({batched:s=>{if(output.length<100)output.push(String(s).slice(0,1000))}});
 const useInput=lines=>{if(!Array.isArray(lines)||lines.length>100||lines.some(x=>typeof x!=="string"||x.length>1000))throw Error("Input limit: 100 lines, 1000 characters each");let i=0;py.setStdin({stdin:()=>i<lines.length?lines[i++]:undefined})};
 if(submit&&Array.isArray(lesson.stdinCases)){
  for(const [i,c] of lesson.stdinCases.entries()){
   output.length=0;useInput(c.input);const scope=py.toPy({});
   try{await py.runPythonAsync(code,{globals:scope});checks.push({label:"Input case "+(i+1),pass:JSON.stringify(output)===JSON.stringify(c.output)})}
   catch(e){checks.push({label:"Input case "+(i+1),pass:false});if(i===0)output.push(String(e.message||e).slice(0,500))}
   finally{scope.destroy()}
  }
  return {ok:checks.length>0&&checks.every(c=>c.pass),output,checks};
 }
 useInput(stdin);
 await py.runPythonAsync(code);
 if(submit){
 if(lesson.fn){if(!/^[a-zA-Z_]\w*$/.test(lesson.fn))throw Error("Invalid exercise");
 py.globals.set("_cq_cases_json",JSON.stringify(lesson.cases));py.globals.set("_cq_fn_name",lesson.fn);
 const result=await py.runPythonAsync("import json as _cq_json\n_cq_cases = _cq_json.loads(_cq_cases_json)\n_cq_results = []\nfor _cq_args, _cq_expected in _cq_cases:\n    try:\n        _cq_actual = globals()[_cq_fn_name](*_cq_args)\n        _cq_results.append(_cq_actual == _cq_expected)\n    except Exception:\n        _cq_results.append(False)\n_cq_json.dumps(_cq_results)");
 JSON.parse(result).forEach((pass,i)=>checks.push({label:"Case "+(i+1),pass:pass===true}));
 }else checks.push({label:"Expected output",pass:JSON.stringify(output)===JSON.stringify(lesson.output)});
 }
 return {ok:!submit||checks.length>0&&checks.every(c=>c.pass),output,checks};
 }catch(e){return {ok:false,output,checks,error:String(e.message||e).slice(0,800)}}
}
