import {evaluate} from "./engine.js";
self.onmessage=({data})=>{const {code,lesson,submit}=data; self.postMessage(evaluate(code,lesson,submit))};