// Hardware Blueprint: offline simulation only, no hardware access.
export function validateBlueprint(b){
 const issues=[], add=(code,detail)=>issues.push({code,detail}), obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x), pos=x=>Number.isFinite(x)&&x>0;
 const result=()=>({status:issues.length?"rejected":"candidate_only",issues,powerAuthorized:false,mode:"simulation"});
 if(!obj(b)||b.version!=="0.1"||b.mode!=="simulation"||!Array.isArray(b.modules)||!Array.isArray(b.connections)){add("INVALID_BLUEPRINT","Unsupported structure or mode");return result()}
 const modules=new Map(),ports=new Map(),degree=new Map(),families=new Set(["CORE","MEM","GPU","SSD","IO","THERMAL","POWER","CTRL","DISPLAY","CHASSIS"]),types=new Set(["data","power","observation","control"]);
 for(const m of b.modules){
  if(!obj(m)||typeof m.id!=="string"||! /^[a-z][a-z0-9_-]*$/.test(m.id)||modules.has(m.id)||!families.has(m.family)||typeof m.critical!=="boolean"||!obj(m.ports)){add("INVALID_MODULE","Invalid or duplicate module");continue}
  modules.set(m.id,m);
  for(const [name,p] of Object.entries(m.ports)){
   if(!/^[a-z][a-z0-9_-]*$/.test(name)||!obj(p)||!types.has(p.type)||typeof p.protocol!=="string"||!p.protocol||!["in","out","bidirectional"].includes(p.dir)||typeof p.required!=="boolean"||(p.type!=="data"&&p.dir==="bidirectional")){add("INVALID_PORT",m.id+":"+name);continue}
   ports.set(m.id+":"+name,{...p,module:m.id});degree.set(m.id+":"+name,0)
  }
 }
 const family=f=>[...modules.values()].filter(m=>m.family===f);
 for(const f of ["CORE","MEM","SSD","POWER","THERMAL"])if(family(f).length!==1||!family(f)[0]?.critical)add("REQUIRED_FAMILY",f);
 const seen=new Set();
 for(const e of b.connections){
  if(!obj(e)||typeof e.from!=="string"||typeof e.to!=="string"){add("INVALID_EDGE","Malformed connection");continue}
  const a=ports.get(e.from),z=ports.get(e.to),key=[e.from,e.to].sort().join("|");
  if(seen.has(key)){add("DUPLICATE_EDGE",key);continue}seen.add(key);
  if(!a||!z||a.module===z.module){add("INVALID_ENDPOINT",key);continue}
  if(a.type!==z.type||a.protocol!==z.protocol){add("CONTRACT_MISMATCH",key);continue}
  if(a.type==="data"?!(a.dir==="bidirectional"&&z.dir==="bidirectional"):!(a.dir==="out"&&z.dir==="in")){add("DIRECTION_MISMATCH",key);continue}
  if(a.type==="power"&&(modules.get(a.module).family!=="POWER"||modules.get(z.module).family==="POWER")){add("POWER_SOURCE_INVALID",key);continue}
  for(const n of [e.from,e.to])degree.set(n,degree.get(n)+1)
 }
 for(const [n,p] of ports){
  const d=degree.get(n);
  if(p.required&&d===0)add("MISSING_CONNECTION",n);
  if(p.type!=="observation"&&d>1)add("PORT_OVERSUBSCRIBED",n);
 }
 const core=family("CORE")[0],mem=family("MEM")[0],power=family("POWER")[0];
 if(core&&mem&&(!Number.isSafeInteger(core.maxMemoryGB)||!Number.isSafeInteger(mem.capacityGB)||!pos(core.maxMemoryGB)||!pos(mem.capacityGB)||mem.capacityGB>core.maxMemoryGB))add("MEMORY_CAPACITY","Unknown or exceeded memory capacity");
 let load=0;
 for(const m of modules.values()){
  if(m.family==="POWER")continue;
  if(m.virtual===true&&m.family==="CTRL"){if(Object.values(m.ports).some(p=>p?.type==="power"))add("VIRTUAL_POWER_PORT",m.id);continue}
  if(!pos(m.maxPowerW)){add("UNKNOWN_LOAD",m.id);continue}load+=m.maxPowerW;
  const input=[...ports].filter(([n,p])=>p.module===m.id&&p.type==="power"&&p.dir==="in"&&degree.get(n)===1);
  if(input.length!==1)add("POWER_INPUT_REQUIRED",m.id)
 }
 if(!power||!pos(power.budgetW)||load>power.budgetW)add("POWER_BUDGET","Unknown or exceeded aggregate budget");
 return result();
}
export function replaceModule(b,id,replacement){
 if(!b||!Array.isArray(b.modules)||!replacement||replacement.id!==id)return {status:"rejected",issues:[{code:"REPLACEMENT_ID",detail:"Stable slot ID required"}],powerAuthorized:false};
 const old=b.modules.filter(m=>m.id===id);
 if(old.length!==1||old[0].family!==replacement.family)return {status:"rejected",issues:[{code:"REPLACEMENT_FAMILY",detail:id}],powerAuthorized:false};
 const next={...b,modules:b.modules.map(m=>m.id===id?replacement:m)};
 const check=validateBlueprint(next);
 return {...check,blueprint:check.status==="candidate_only"?next:null};
}
export function supervise(b,samples){
 const check=validateBlueprint(b);
 if(check.status!=="candidate_only")return {state:"invalid_topology",events:check.issues,powerAuthorized:false};
 const events=[];
 const records=Array.isArray(samples)?samples:[];
 for(const m of b.modules.filter(x=>x.ports.telemetry?.type==="observation"&&x.ports.telemetry.dir==="out")){
  const s=records.filter(x=>x?.id===m.id);
  if(s.length!==1||!Number.isFinite(s[0].temperatureC)||!Number.isFinite(s[0].demoLimitC)){events.push({id:m.id,state:"unknown"});continue}
  events.push({id:m.id,state:s[0].temperatureC>=s[0].demoLimitC?"alert":"observed"})
 }
 return {state:events.some(e=>e.state==="alert")?"alert":events.some(e=>e.state==="unknown")?"unknown":"simulated_observed",events,powerAuthorized:false}
}
