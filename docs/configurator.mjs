import {validateBlueprint} from './blueprint-runtime.mjs';
// Read-only simulation; no physical authorization or device APIs.
export function evaluate(base, config) {
 const {ram,gpu,budget,wh,usable}=config;
 if (![32,64,128,256].includes(ram)||typeof gpu!=='boolean'||!Number.isFinite(budget)||budget<1||budget>1000||!Number.isFinite(wh)||wh<1||wh>1000||!Number.isFinite(usable)||usable<=0||usable>1) throw Error('INVALID_INPUT');
 const graph=JSON.parse(JSON.stringify(base));
 const m=graph.modules.find(m=>m.id==='memory');m.capacityGB=ram;
 graph.modules.find(m=>m.id==='power').budgetW=budget;
 if(!gpu){graph.modules=graph.modules.filter(m=>m.id!=='graphics');graph.connections=graph.connections.filter(e=>!e.from.startsWith('graphics:')&&!e.to.startsWith('graphics:'));}
 const result=validateBlueprint(graph);
 const load=graph.modules.filter(m=>m.family!=='POWER'&&!m.virtual).reduce((sum,m)=>sum+m.maxPowerW,0);
 return {graph,result,load,margin:budget-load,hours:wh*usable/load,powerAuthorized:false};
}
export function screenCatalog(catalog,ids){
 const items=ids.map(id=>catalog.items.find(i=>i.id===id));if(items.some(i=>!i))throw Error('UNKNOWN_ITEM');
 const pairs=[];for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
 const a=items[i],b=items[j];const e=catalog.compatibility.find(r=>(r.a===a.id&&r.b===b.id)||(r.b===a.id&&r.a===b.id));pairs.push({a:a.name,b:b.name,status:e?.status??'unknown',es:e?.es??'Sin evidencia de compatibilidad para este par.',en:e?.en??'No compatibility evidence for this pair.'});}
 return {items,pairs,blocked:pairs.some(p=>p.status==='incompatible'),powerAuthorized:false};
}
function init(){
 const root=document.getElementById('hml-config');if(!root)return;
 const $=id=>document.getElementById(id),lang=()=>document.documentElement.lang==='en'?'en':'es',t=(es,en)=>lang()==='es'?es:en;
 const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
 const options=(select,items)=>{select.replaceChildren();for(const [v,name] of items){const o=el('option',name);o.value=v;select.append(o);}};
 let base,catalog;
 function draw(){
  if(!base||!catalog)return;
  const output=$('hml-result'),bench=$('hml-bench-results');output.replaceChildren();bench.replaceChildren();
  const fields=['hml-budget','hml-wh'].map($);
  if(fields.some(n=>!n.validity.valid||n.value==='')){output.textContent=t('Ingresá valores válidos.','Enter valid values.');return;}
  const config={ram:Number($('hml-ram').value),gpu:$('hml-gpu').value==='yes',budget:Number(fields[0].value),wh:Number(fields[1].value),usable:.85};
  const r=evaluate(base,config);
  const state=r.result.status==='candidate_only'?t('Candidato lógico solamente','Logical candidate only'):t('Rechazado por el grafo','Rejected by graph');
  output.append(el('h3',state));
  const metrics=el('div');metrics.className='hml-metrics';
  for(const [title,val] of [[t('Carga máxima del modelo','Model maximum load'),r.load+' W'],[t('Margen agregado hipotético','Hypothetical aggregate margin'),r.margin+' W'],[t('Autonomía al consumo máximo supuesto','Runtime at assumed maximum load'),r.hours.toFixed(2)+' h'],[t('Conexiones declaradas','Declared connections'),String(r.graph.connections.length)]]){const cell=el('div');cell.append(el('small',title),el('strong',val));metrics.append(cell);}output.append(metrics);
  const map={core:'CPU · Intel',memory:'RAM · '+config.ram+' GB',graphics:config.gpu?'GPU · 50 W':t('GPU omitida','GPU omitted'),storage:'SSD · NVMe',power:t('Batería / energía','Battery / power'),thermal:t('Refrigeración independiente','Independent cooling')};
  const layout=el('div');layout.className='hml-layout';for(const id of ['memory','core','storage','thermal','graphics','power']){const cell=el('div',map[id]);cell.className='hml-slot hml-'+id;layout.append(cell);}output.append(layout);
  if(r.result.issues.length){const ul=el('ul');for(const i of r.result.issues){const msg=i.code==='MEMORY_CAPACITY'?t('La capacidad supera el límite hipotético del núcleo.','Capacity exceeds the hypothetical core limit.'):i.code==='POWER_BUDGET'?t('La carga supera el presupuesto agregado hipotético.','Load exceeds the hypothetical aggregate budget.'):i.detail;ul.append(el('li',i.code+' — '+msg));}output.append(ul);}
  output.append(el('p',t('Autorización eléctrica: NO. Potencias, límites y geometría son hipótesis de simulación; no usar para dimensionar fuente, batería o refrigeración.','Electrical authorization: NO. Power, limits and geometry are simulation assumptions; do not use to size a supply, battery or cooling.')));
  const ids=['hml-board','hml-cpu','hml-memory','hml-card','hml-ssd','hml-display','hml-cooler'].map(id=>$(id).value).filter(Boolean);
  const s=screenCatalog(catalog,ids);bench.append(el('h3',s.blocked?t('Combinación con incompatibilidad conocida','Combination with known incompatibility'):t('Referencia de banco: compatibilidad sin confirmar','Bench reference: compatibility unconfirmed')));
  const list=el('div');list.className='hml-pairs';for(const p of s.pairs){const item=el('p',p.a+' + '+p.b+' — '+({conditional:t('Condicional','Conditional'),incompatible:t('Incompatible','Incompatible'),unknown:t('Sin evidencia','No evidence')}[p.status])+': '+p[lang()]);item.className='hml-pair '+p.status;list.append(item);}bench.append(list);
  const prices=el('ul');for(const i of s.items){const o=i.offer;prices.append(el('li',i.name+' — '+(o?o.currency+' '+o.amount.toFixed(2)+' · '+o.observed+' · '+o.type+' / '+o.availability:t('Sin precio confirmado','No confirmed price'))));}bench.append(el('h4',t('Precios históricos individuales (sin total)','Individual historical prices (no total)')),prices);
  bench.append(el('p',t('No se suman monedas distintas, referencias, ofertas agotadas ni cotizaciones sin confirmar. Faltan costos de integración, envío e importación.','Different currencies, reference prices, out-of-stock listings and unconfirmed quotes are not summed. Integration, shipping and import costs are missing.')));
 }
 Promise.all([fetch('./data/blueprint-v01.json'),fetch('./data/catalog.json')]).then(rs=>Promise.all(rs.map(r=>{if(!r.ok)throw Error(r.status);return r.json();}))).then(([b,c])=>{
 base=b;catalog=c;
 for(const [id,cat] of [['hml-board','motherboard'],['hml-cpu','cpu'],['hml-memory','ram'],['hml-card','gpu'],['hml-ssd','storage'],['hml-display','display'],['hml-cooler','thermal']]){options($(id),[['', '—'],...catalog.items.filter(i=>i.category===cat).map(i=>[i.id,i.name])]);}
 for(const [id,val] of [['hml-board','piesia-itx610b'],['hml-cpu','i5-13500t'],['hml-memory','crucial-64'],['hml-card','arc-a310'],['hml-ssd','samsung-990']])$(id).value=val;
 root.querySelectorAll('input,select').forEach(n=>n.addEventListener('change',draw));
 $('lang').addEventListener('click',()=>queueMicrotask(draw));$('hml-controls').hidden=false;$('hml-bench').hidden=false;draw();
 }).catch(()=>{$('hml-result').textContent=t('No se pudo cargar el configurador. El dashboard original permanece disponible.','Configurator could not load. The original dashboard remains available.');});
}
if(typeof document!=='undefined')init();
