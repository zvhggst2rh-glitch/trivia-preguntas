// Comprueba preguntas.json antes de publicarlo: node validar.js
const fs=require('fs'),t=fs.readFileSync(__dirname+'/preguntas.json','utf8'),d=JSON.parse(t),mal=[],vistas=new Set,cuenta={};
const CATS=['act','geo','his','cie','nat','cin','mus','art','dep','com'],fecha=/^\d{4}-\d\d-\d\d$/;
if(!fecha.test(d.version))mal.push('version debe ser AAAA-MM-DD');
if(!Array.isArray(d.retirar))mal.push('falta la lista retirar');
if(t.length>500000)mal.push('el archivo pasa de 500 KB');
for(const p of d.preguntas){const e=m=>mal.push(m+': '+p.q);
  if(!CATS.includes(p.c))e('categoría desconocida');if(![0,1,2,3].includes(p.l))e('nivel');
  if(typeof p.q!=='string'||p.q.length<8||p.q.length>140)e('texto demasiado corto o largo');
  if(vistas.has(p.q))e('repetida');vistas.add(p.q);
  if((p.a!==undefined)===(p.v!==undefined))e('debe tener a (4 respuestas) o v (true o false)');
  if(p.a&&(p.a.length!==4||new Set(p.a).size!==4||p.a.some(x=>typeof x!=='string'||!x||x.length>45)))e('respuestas');
  if(p.v!==undefined&&typeof p.v!=='boolean')e('v');if(p.v===false&&!p.n)e('falsa sin explicación');
  if(typeof p.n!=='string'||p.n.length>140)e('nota');if(!/^https:\/\//.test(p.fuente||''))e('sin fuente');
  if(p.hasta!==undefined&&!fecha.test(p.hasta))e('hasta');
  const k=p.c+(p.a?' test':' vf');(cuenta[k]=cuenta[k]||[0,0,0,0])[p.l]++}
console.log(cuenta);if(mal.length){console.log('MAL\n'+mal.join('\n'));process.exit(1)}console.log('Correcto:',d.preguntas.length,'preguntas, versión',d.version);
