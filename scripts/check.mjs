import {readFileSync,mkdirSync,copyFileSync,readdirSync} from "node:fs";import {lessons} from "../public/content.js";import {pythonLessons} from "../public/python-content.js";
import {sqlLessons} from "../public/sql-content.js";
import {webLessons} from "../public/web-content.js";import {extraJs} from "../public/js-content.js";
import {inputDrills} from "../public/python-supplement.js";
import {domLessons} from "../public/dom-content.js";
const all=[...lessons,...pythonLessons,...sqlLessons,...webLessons,...extraJs,...inputDrills,...domLessons];if(new Set(all.map(l=>l.id)).size!==all.length)throw Error("duplicate lesson");for(const p of ["index.html","app.js","style.css","worker.js","engine.js","sandbox.js","python-engine.js","python-content.js","projects.js","art/quest-world.svg","sql-content.js","sql-engine.js","extras.js","web-content.js","web-runtime.js","js-content.js","python-supplement.js","workspace-fs.js","studio-ui.js","dom-content.js","dom-runtime.js"])readFileSync(new URL("../public/"+p,import.meta.url));
const from=new URL("../node_modules/pyodide/",import.meta.url),to=new URL("../public/runtime/",import.meta.url);mkdirSync(to,{recursive:true});for(const name of readdirSync(from)){if(/^(pyodide.*\.(js|mjs|wasm|json)|python_stdlib\.zip|LICENSE)$/.test(name))copyFileSync(new URL(name,from),new URL(name,to))}
for(const name of ["pyodide.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"])readFileSync(new URL(name,to));console.log("Static build inputs validated:",all.length,"missions; Python WASM assets bundled");

for(const name of ["sql-wasm.js","sql-wasm.wasm"])copyFileSync(new URL("../node_modules/sql.js/dist/"+name,import.meta.url),new URL(name,to));copyFileSync(new URL("../node_modules/sql.js/LICENSE",import.meta.url),new URL("SQL-LICENSE.txt",to));
