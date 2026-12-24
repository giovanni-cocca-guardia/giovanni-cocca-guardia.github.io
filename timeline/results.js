/* Study figures are drawn directly in SVG. Colors follow the CSS theme.
   All comparisons use the units and precision reported for that particular study. */
(() => {
 'use strict';
 const root=document.getElementById('timeline'), D=window.researchPlots;
 const local=(en,es)=>document.documentElement.lang==='es'?es:en;
 const num=(v,p=0)=>v.toFixed(p).replace('.',local('.',',')).replace('-','−');
 const ink='var(--ink)',quiet='var(--plot-quiet)',mid='var(--plot-b)',paper='var(--plot-fill)',grid='var(--plot-grid)',faint='var(--plot-hover)';
 const accent=(a)=>`color-mix(in srgb, var(--ink) ${a}%, var(--plot-fill))`;
 const S=(x,y,s,anchor='middle',c='series',color=ink,size=0)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${c}" fill="${color}" ${size?`style="font-size:${size}px"`:''}>${s}</text>`;
 const line=(x,y,u,v,col=grid,w=1,dash='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
 const rectangle=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const dot=(x,y,r=4,c=ink,edge='none',w=1.7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
 const square=(x,y,r=4,c=paper,edge=ink)=>`<rect x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" fill="${c}" stroke="${edge}" stroke-width="1.9"/>`;
 const legend=(x,y,a,b,dist=150)=>dot(x,y-5,4.6,blue)+S(x+12,y,a,'start')+square(x+dist,y-5,4.2,tint(orange,14),orange)+S(x+dist+13,y,b,'start');
 const path=(p,c,w=2,d='')=>`<path d="M${p.map(q=>q.join(',')).join(' ')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="${d||'none'}"/>`;
 const wrap=(html,label,W=440,H=278)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${html}</svg>`;
 const ticks=(values,x0,x1,Y,format=v=>num(v))=>values.map(v=>line(x0,Y(v),x1,Y(v),v===0?mid:grid)+S(x0-9,Y(v)+4,format(v),'end','tick',quiet)).join('');
 const plot=(title,source,draw)=>({title,source,draw});
 const bus=()=>local('Bus','Barra');
 // Undergraduate defense, table 14. The slide reports the first ten buses only.
 const grad=[[337.8921,338.9554],[347.1730,346.0659],[339.1545,339.2281],[342.1560,341.0736],[341.3461,340.7091],[342.3088,341.5677],[337.0565,336.4963],[336.1709,336.3278],[348.4564,347.0882],[345.7182,344.5615]];
 // Runtime panels report means only. No individual timings are reconstructed.
 function timeChart(model,base,fast,precision,source) {
  return plot(local('Mean execution time','Tiempo medio de ejecución'),source,id=>{
   const change=(1-fast/base)*100;
   let a=S(14,59,'−'+num(change,1)+'%','start','big',teal,50)+S(15,84,local('Time per case vs. Newton–Raphson','Tiempo por caso frente a Newton–Raphson'),'start','hint');
   const x=v=>15+405*v/16;
   for(const v of [0,4,8,12,16])a+=line(x(v),134,x(v),233)+S(x(v),255,num(v),'middle','tick',quiet);
   for(const [i,v] of [base,fast].entries()){
    const y=137+72*i;
    a+=S(15,y-10,i?model:'Newton–Raphson','start')+S(424,y-10,num(v,precision)+' ms','end')+rectangle(15,y,x(v)-15,22,i?teal:blue,1.5);
   }
   return wrap(a,`Newton–Raphson ${num(base,precision)} ms · ${model} ${num(fast,precision)} ms`);
  });
 }
 // Normalized contours are derived from a new P1 reference solve, not recorded voltage.
 const contours=(arr,x,y,w,height,from,to,outline=true,palette=null)=>`<g transform="translate(${x},${y}) scale(${w/1000},${height/1000})">${arr.map((d,i)=>`<path d="${d}" fill-rule="evenodd" fill="${palette?palette[Math.min(i,palette.length-1)]:accent(from+(to-from)*i/(arr.length-1))}" stroke="${outline?ink:'none'}" stroke-opacity=".35" stroke-width=".7" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
 function surface(mode){
  const trajectory=mode==='paths';
  const title=trajectory?local('Prediction trajectories','Trayectorias de predicción'):local('Representation space','Espacio de representación');
  const footer=trajectory?local('A and B · Dashed category boundaries','A y B · Límites de categoría en trazos'):local('Relative density · 630 observations','Densidad relativa · 630 observaciones');
  return plot(title,footer,()=>{
   const [lo,hi,bt,tp]=trajectory?[.163,.568,.4375,.6875]:[0,1,0,1];
   const X=u=>69+(u-lo)/(hi-lo)*345,Y=v=>260-(v-bt)/(tp-bt)*204;
   const ticksX=trajectory?[.2,.3,.4,.5]:[0,.25,.5,.75,1];
   const ticksY=trajectory?[.45,.5,.55,.6,.65]:ticksX;
   let a=rectangle(69,56,345,204,faint);
   if(!trajectory)a+=contours(D.density,69,56,345,204,4,79,false,topo);
   for(const t of ticksX){
    if(trajectory)a+=line(X(t),56,X(t),260,grid);
    a+=S(X(t),281,num(t,Number.isInteger(t)?0:2),'middle','tick',quiet,15);
   }
   for(const t of ticksY){
    if(trajectory)a+=line(69,Y(t),414,Y(t),grid);
    a+=S(60,Y(t)+5,num(t,Number.isInteger(t)?0:2),'end','tick',quiet,15);
   }
   const axis=local('Model output','Salida del modelo');
   a+=S(241,311,axis+' 1','middle','axis-title',quiet,16)+`<g transform="translate(15,157) rotate(-90)">${S(0,0,axis+' 2','middle','axis-title',quiet,16)}</g>`;
   {
    if(trajectory){
     a+=line(X(D.levels[0]),56,X(D.levels[0]),260,mid,1.65,'6 5')+line(69,Y(D.levels[1]),414,Y(D.levels[1]),mid,1.65,'6 5');
     const style=['','7 4','2 4'];
     for(let j=0;j<3;j++){
      const x=22+j*142;
      a+=line(x,23,x+25,23,[blue,orange,purple][j],2.5,style[j])+S(x+32,28,'Variable '+(j+1),'start','series',ink,15);
      for(const c of Object.values(D.paths)){
       const p=c.lines[j].map(([x,y])=>[X(x),Y(y)]);
       a+=path(p,paper,5)+path(p,[blue,orange,purple][j],j===0?2.75:2.2,style[j]);
       if(j>0)for(const [x,y] of p)a+=j===1?dot(x,y,3.4,paper,orange,1.45):square(x,y,2.7,paper,purple);
      }
     }
    }else{
     a+=S(68,28,local('Low','Baja'),'start','hint',quiet,15)+S(414,28,local('High','Alta'),'end','hint',quiet,15);
     for(let j=0;j<16;j++)a+=rectangle(125+15*j,16,14,13,topo[Math.round(j*12/15)]);
    }
    for(const [code,{point:[u,v]}] of Object.entries(D.paths)){
     const x=X(u),y=Y(v),A=code==='A',dx=A?36:-30,dy=A?-42:34;
     a+=line(x,y,x+dx,y+dy,paper,4)+line(x,y,x+dx,y+dy,ink,1.3);
     a+=A?dot(x,y,6,ink,paper,2):`<g transform="translate(${x},${y}) rotate(45)">${square(0,0,5.7,ink,paper)}</g>`;
     a+=dot(x+dx,y+dy,12,ink,paper,1.3)+S(x+dx,y+dy+5,code,'middle','series',paper,15);
    }
   }
   return wrap(a,title+' · '+footer,440,325);
  });
 }
 const studies={
  undergraduate:()=>[networkFigure('grad','map'),networkFigure('grad','graph'),busTable('grad')],
  sccc:()=>[transmission(true),transmission(false),busTable('sccc')],
  'power-flow':()=>[evicArchitecture(),evicMetrics(),evicTime()],
  energy:()=>[instruments(),energyWeek(),modelTraining()],
  masters:()=>[masterMethod(),satellite(),masterTable()],
  symmetry:()=>[khipuMap(true),khipuMap(false),jointMetrics()],
  jstars:()=>[workshop()],
  tesla:()=>[coilPhoto(),adapterTable(),fieldPanel('strength'),fieldPanel('lines'),fieldPanel('potential')],
  phd:()=>[landscape(),surface('paths'),surface('density')]
 };
 const icon=(d,sz=18)=>`<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
 const expand=icon('M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5');
 const image=icon('M3 5h18v14H3Z M3 16l5-5 4 4 3-3 6 6 M15 9h1');
 const dialog=document.createElement('dialog');
 dialog.className='plot-modal';dialog.setAttribute('aria-labelledby','plot-label');
 document.body.append(dialog);
 const entries=[...root.querySelectorAll('[data-study]')];
 const items=new Map();
 const notify=()=>document.dispatchEvent(new Event('plot-state'));
 const head=title=>`<div class="modal-head"><span id="plot-label">${title}</span><button type="button" class="close-plot" aria-label="${local('Close','Cerrar')}" autofocus>${icon('M5 5l14 14M19 5L5 19',22)}</button></div>`;
 function open(html){
  dialog.innerHTML=html;
  dialog.querySelector('.close-plot').onclick=()=>dialog.close();
  refreshEffects();
  if(dialog.querySelector('.coil-field'))dialog.insertAdjacentHTML('beforeend',controls());
  updateButtons();refreshMotion();probe();dialog.showModal();dialog.scrollTop=0;notify();
 }
 dialog.addEventListener('close',()=>{if(!dialog.open){dialog.replaceChildren();notify()}});
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 });
 // Network topology, checked against pandapower case39 and CIGRE HV.
 // Bus numbers in this view start at 1, matching the tables in the slides.
 const blue='var(--sky)',orange='var(--rust)',teal='var(--sea)',purple='var(--iris)',rose='var(--coral)',lemon='var(--gold)';
 const tint=(col,weight=15)=>`color-mix(in srgb,${col} ${weight}%,${paper})`;
 const paint=(d,c,w=2,f='none',extra='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
 const caption=(x,y,v,c=ink,where='start',size=16)=>S(x,y,v,where,'series',c,size);
 const at=(x,y,contents)=>`<g transform="translate(${x},${y})">${contents}</g>`;
 const framed=(x,y,w,h,c,r=8,fill=tint(c,6))=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${tint(c,42)}" stroke-width="1.3"/>`;
 const arrow=(x,y,X,Y,c,w=2)=>{
  const a=Math.atan2(Y-y,X-x), dx=Math.cos(a),dy=Math.sin(a);
  return line(x,y,X,Y,c,w)+paint(`M${X-dx*8+dy*4} ${Y-dy*8-dx*4}L${X} ${Y}L${X-dx*8-dy*4} ${Y-dy*8+dx*4}Z`,c,1,c);
 };
 const nodeGraph={
  grad:{
   positions:[[490,190],[383,190],[305,220],[305,287],[305,350],[365,393],[447,393],[497,349],[544,303],[155,385],[224,385],[224,313],[224,220],[225,169],[192,133],[305,93],[348,134],[305,158],[305,39],[253,43],[128,110],[75,124],[78,44],[154,56],[444,138],[425,79],[362,79],[467,32],[515,79],[382,249],[365,449],[95,385],[361,30],[205,25],[40,190],[25,31],[504,138],[565,39],[544,245]],
   lines:[[1,2],[1,39],[2,3],[2,25],[3,4],[3,18],[4,5],[4,14],[5,6],[5,8],[6,7],[6,11],[7,8],[8,9],[9,39],[10,11],[10,13],[13,14],[14,15],[15,16],[16,17],[16,19],[16,21],[16,24],[17,18],[17,27],[21,22],[22,23],[23,24],[23,36],[25,26],[26,27],[26,28],[26,29],[28,29]],
   transformers:[[2,30],[6,31],[10,32],[12,11],[12,13],[19,20],[19,33],[20,34],[22,35],[25,37],[29,38]],
   loads:[1,3,4,7,8,9,12,15,16,18,20,21,23,24,25,26,27,28,29,31,39],
   generation:[30,31,32,33,34,35,36,37,38,39]
  },
  sccc:{
   positions:[[117,130],[239,130],[478,130],[400,130],[320,130],[236,238],[340,292],[117,372],[478,372],[38,130],[239,40],[558,130],[422,292]],
   lines:[[1,2],[1,6],[2,5],[3,4],[3,4],[4,5],[4,6],[8,9],[6,7]],
   transformers:[[8,1],[9,3],[1,10],[2,11],[3,12],[7,13]],
   loads:[2,3,4,5,6],generation:[10,11,12,13]
  }
 };

 // The 39-bus demonstration is an independent power flow, not estimated GAT data.
 // Geographic positions follow Fig. 16 of the defense, with display offsets for legibility.
 const geo=[[136,279],[245,286],[245,344],[239,400],[227,454],[232,500],[183,491],[169,445],[128,411],[326,501],[275,473],[304,438],[381,475],[307,394],[395,387],[428,309],[354,320],[305,349],[478,429],[431,430],[518,289],[576,378],[512,385],[474,350],[277,225],[405,230],[405,273],[521,172],[583,87],[213,230],[218,550],[338,550],[510,477],[421,480],[626,412],[568,439],[299,173],[621,36],[113,326]];
 const flow=window.ieee39;
 const chosen={grad:4,sccc:4};
 const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
 let animateFlow=!motionPref.matches;
 const voltageType=(k,n)=>n===(k==='grad'?31:10)?'Slack':nodeGraph[k].generation.includes(n)?'PV':'PQ';
 const voltageCol=(k,n)=>({Slack:orange,PV:teal,PQ:blue})[voltageType(k,n)];
 const typeHint=(k,n)=>({Slack:local('Reference bus','Barra de referencia'),PQ:local('Specified P and Q','P y Q especificadas'),PV:local('Specified P and voltage magnitude','P y magnitud de tensión especificadas')})[voltageType(k,n)];
 const typeTitle=(k,n)=>bus()+' '+n+' · '+voltageType(k,n);
 const neighbours=(k,n)=>[...new Set([...nodeGraph[k].lines,...nodeGraph[k].transformers].filter(e=>e.includes(n)).map(([a,b])=>a===n?b:a))].sort((a,b)=>a-b);
 const numbered=(k,n,body)=>`<g class="power-node" data-bus="${n}" data-net="${k}"><title>${typeTitle(k,n)} · ${typeHint(k,n)}</title>${body}</g>`;
 const selection=(k,kind,p,w,h,description)=>{
  const i=chosen[k],max=nodeGraph[k].positions.length;
  return `<div class="network-select" data-network="${k}" data-plane="${kind}" tabindex="0" role="slider" aria-label="${description}" aria-valuemin="1" aria-valuemax="${max}" aria-valuenow="${i}" aria-valuetext="${typeTitle(k,i)}">${wrap(p,description,w,h)}</div>`;
 };
 function networkFigure(key,kind){
  const ieee=key==='grad',net=nodeGraph[key],map=kind==='map';
  const title=map?local('New England · IEEE 39-bus system','Nueva Inglaterra · Red IEEE de 39 barras'):
   ieee?local('Active power flow','Flujo de potencia activa'):local('CIGRE · Network graph','CIGRE · Grafo de la red');
  const hint=map?local('Approximate layout from Fig. 16 · NASA Blue Marble','Posiciones aproximadas de la fig. 16 · NASA Blue Marble'):
   ieee?local('Newton–Raphson · Active power direction on each branch','Newton–Raphson · Sentido de la potencia activa en cada rama'):
    local('Select a bus to link the diagram and the table','Elige una barra para vincular el esquema y la tabla');
  return plot(title,hint,(id,update)=>{
   const pick=chosen[key],near=neighbours(key,pick),pts=map?geo:net.positions;
   const r=map?15.9:ieee?15.8:22;
   const w=map?760:600,h=map?578:ieee?473:400;
   let edges='',nodes='',particles='',bg='';
   if(map&&!update)bg=`<image href="${src('new-england.jpg')}" width="760" height="578" preserveAspectRatio="none"/><rect width="760" height="578" fill="#122835" fill-opacity=".22"/>`;
   const all=[...net.lines,...net.transformers];
   for(const [k,[a,b]] of all.entries()){
    if(update&&a!==pick&&b!==pick&&a!==update.previous&&b!==update.previous)continue;
    edges+=`<g data-branch="${k}">`;
    const [x,y]=pts[a-1],[u,v]=pts[b-1],live=pick===a||pick===b,t=k>=net.lines.length;
    const c=map?(live?'#ffe45b':t?'#e0beff':'#f3f9fc'):live?(t?purple:blue):t?tint(purple,82):accent(46);
    const d=(!ieee&&a===3&&b===4)?`M${x} ${y}Q439 ${k===3?103:157} ${u} ${v}`:`M${x} ${y}L${u} ${v}`;
    if(map||live)edges+=paint(d,map?'#09121e9c':tint(c,15),map?6:10);
    edges+=paint(d,c,live?4.1:map?2.7:2.3,'none',t?'stroke-dasharray="6 4"':'');
    edges+='</g>';
    if(ieee&&!map){
     const [from,to,p]=flow.branches[k];
     if(from!==a||to!==b)throw Error('IEEE branch index');
     if(Math.abs(p)<.0001)continue;
     const len=Math.hypot(u-x,v-y),reverse=p<0,sg=reverse?-1:1,
       dx=sg*(u-x)/len,dy=sg*(v-y)/len,x0=(reverse?u:x)+dx*16,y0=(reverse?v:y)+dy*16;
     const duration=(.82+(len-32)/120).toFixed(2),amp=Math.min(1,Math.abs(p)/650);
     const color=t?purple:live?blue:orange;
     particles+=`<g class="flux" data-particle="${k}" style="--dx:${dx*(len-32)}px;--dy:${dy*(len-32)}px;--period:${duration}s;--stagger:-${((k*47)%97)/100*duration}s">${dot(x0,y0,2.8+1.45*amp,color,paper,1)}</g>`;
     particles+=`<g class="flow-arrow" transform="translate(${(x+u)/2},${(y+v)/2}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">${paint('M-3 -3.2L3 0L-3 3.2',color,2.1,paper)}</g>`;
    }
   }
   pts.forEach(([x,y],k)=>{
    if(update&&!update.changed.has(k+1))return;
    const n=k+1,type=voltageType(key,n),c=map?({Slack:'#ffab58',PV:'#58edc5',PQ:'#80c9ff'})[type]:voltageCol(key,n),picked=n===pick;
    let s=dot(x,y,r+4,'transparent');
    if(picked)s+=dot(x,y,r+6.1,map?'#142e3a':tint(c,17),map?'#ffe45b':c,2.4);
    else if(near.includes(n))s+=dot(x,y,r+3.6,map?'#091e29':tint(c,18),map?'#ffe45b':c,1.35);
    s+=dot(x,y,r,map?(picked?'#ffe45b':c):picked?c:tint(c,16),map?'#0b1c27':c,map?2.4:2.1);
    s+=caption(x,y+(map?6.3:ieee?5.8:6.9),n,map?'#091522':picked?paper:ink,'middle',map?18.6:ieee?16.3:19.5);
    nodes+=numbered(key,n,s);
   });
   const label=typeTitle(key,pick),colour=voltageCol(key,pick);
   let info;
   if(ieee){
    const [v,a,p,q]=flow.buses[pick-1];
    info=map?`<span>|V| = ${num(v,4)} p.u.</span><span>δ = ${num(a,2)}°</span>`:
     `<span>P = ${num(p,1)} MW</span><span>Q = ${num(q,1)} MVAr</span>`;
   }else{
    const [r1,r2,t1,t2]=D.buses[pick-1];
    info=`<span>|ΔV| = ${num(Math.abs(r1-r2),2)} kV</span><span>|Δδ| = ${num(Math.abs(t1-t2),2)}°</span>`;
   }
   const legend=map?`<div class="geo-key">${['PQ','PV','Slack'].map((t,k)=>`<span style="--key:${['#80c9ff','#58edc5','#ffab58'][k]}">${t}</span>`).join('')}</div>`:'';
   const keyRow=map?'':`<div class="grid-key"><span style="--key:var(--sky)">PQ</span><span style="--key:var(--sea)">PV</span><span style="--key:var(--rust)">Slack</span><span class="key-line">${local('Line','Línea')}</span><span class="key-transformer">${local('Transformer','Transformador')}</span></div>`;
   const ctrl=ieee&&!map?`<button class="flow-switch" type="button"></button>`:'';
   return `<div class="power-stage ${map?'map-stage':''}">${keyRow}<div class="network-drawing">${selection(key,kind,bg+edges+particles+nodes,w,h,title)}${legend}</div>
    <div class="bus-readout"><strong style="color:${colour}">${label}</strong>${info}</div>
    <div class="bus-near">${map?local('Select a bus on the map','Selecciona una barra en el mapa'):local('Neighbors','Vecinas')+'  '+near.join(' · ')}${ctrl}</div></div>`;
  });
 }

 // Both projections use the same normalized bus locations and the same bus identifiers.
 function transmission(circuit){
  const grid=nodeGraph.sccc,pts=[[114,140],[208,140],[486,140],[394,140],[301,140],[208,257],[301,257],[114,364],[486,364],[35,140],[208,42],[565,140],[394,257]];
  const title=circuit?local('CIGRE · Single-line diagram','CIGRE · Esquema unilineal'):local('CIGRE · Graph representation','CIGRE · Representación en grafo');
  const sub=circuit?local('13 buses · 9 lines · 6 transformers','13 barras · 9 líneas · 6 transformadores'):local('Messages from adjacent buses','Mensajes desde las barras vecinas');
  return plot(title,sub,(id,update)=>{
   const net='sccc',pick=chosen.sccc,near=neighbours(net,pick),kind=circuit?'circuit':'graph';
   const band=(x,y,w,h,col)=>rectangle(x,y,w,h,tint(col,5),8);
   let a=circuit?band(72,92,456,216,blue)+band(72,323,456,70,purple):'';
   const trafo=(x,y,degrees,col)=>at(x,y,`<g transform="rotate(${degrees})">${rectangle(-18,-11,36,22,paper)}${dot(-5,0,9,'none',col,2.5)}${dot(5,0,9,'none',col,2.5)}</g>`);
   if(circuit)a+=rowLabel(451,289,'220 kV',blue,17)+rowLabel(300,348,'380 kV',purple,17);
   let messages='';
   const hot=([i,j])=>i===pick||j===pick;
   for(const [k,edge] of [...grid.lines,...grid.transformers].entries()){
    if(update&&!hot(edge)&&!edge.includes(update.previous))continue;
    a+=`<g data-branch="${k}">`;
    const [m,n]=edge,[x,y]=pts[m-1],[u,v]=pts[n-1],t=k>=9,sel=hot(edge);
    const col=t?purple:sel?blue:accent(58);
    let pathD=`M${x} ${y}L${u} ${v}`;
    if(circuit&&k===1)pathD='M114 148H149V257H208';
    if(circuit&&k===6)pathD='M394 150H363V193H246V247H208';
    if(k===3||k===4){
     const delta=k===3?1:-1;
     pathD=circuit?`M486 ${140+7*delta}H394`:`M486 140Q440 ${140+32*delta} 394 140`;
    }
    if(sel)a+=paint(pathD,tint(col,13),10);
    a+=paint(pathD,col,sel?3.8:2.3,'none',!circuit&&t?'stroke-dasharray="6 5"':'');
    if(sel){
     // CIGRE branch order is independent of the selected bus. Orient each train
     // of points toward the receiver, including the two parallel circuits 3–4.
     const from=pick===m?n:m,sign=pick===n?-1:1;
     const long=Math.hypot(x-u,y-v)>165;
     const count=long?3:2;
     const duration=long?2.8:1.8;
     const route=`d="${pathD}" pathLength="100" stroke-dasharray=".01 ${100/count-.01}" stroke-linecap="round"`;
     messages+=`<g class="bus-message" data-from="${from}" data-to="${pick}" aria-hidden="true" fill="none" pointer-events="none"
       style="--travel:${sign*100};--period:${duration}s;--lead:-${(.23+.07*(k%4)).toFixed(2)}s">
       <path ${route} stroke="${paper}" stroke-width="12.3"/><path ${route} stroke="${t?purple:orange}" stroke-width="9.1"/></g>`;
    }
    if(circuit&&t)a+=trafo((x+u)/2,(y+v)/2,x===u?90:0,col);
    a+='</g>';
   }
   if(circuit&&!update){
    for(const n of grid.loads){const [x,y]=pts[n-1];a+=arrow(x,y+12,x,y+44,mid,2.3)}
    for(const n of grid.generation){
     const [x,y]=pts[n-1],cx=n===11?x-60:x,cy=n===11?y:y+54;
     a+=line(x,y,cx,cy,teal,2)+dot(cx,cy,14,paper,teal,2.3)+at(cx,cy,paint('M-9 0Q-4 -12 0 0T9 0',teal,2.2));
    }
   }
   a+='<g class="messages">'+messages+'</g>';
   pts.forEach(([x,y],j)=>{
    if(update&&!update.changed.has(j+1))return;
    const n=j+1,col=voltageCol(net,n),sel=pick===n,linked=near.includes(n);
    let panel=dot(x,y,26,'transparent');
    if(circuit)panel+=n===11||n===8||n===9?rectangle(x-16,y-4,32,8,sel?col:ink,1.5):rectangle(x-4,y-18,8,36,sel?col:ink,1.5);
    const px=circuit&&[8,9].includes(n)?x+(n===8?-35:35):circuit&&n===2?x-33:x;
    const py=circuit?([8,9].includes(n)?y:n===11?y:y-29):y;
    const cx=circuit&&n===11?px+40:px;
    const r=circuit?14.5:21;
    if(sel)panel+=dot(cx,py,r+6,tint(col,10),col,1.8);
    if(linked)panel+=dot(cx,py,r+4.5,tint(col,13),col,2.1);
    const fill=sel?col:tint(col,linked?22:6);
    panel+=dot(cx,py,r,fill,col,circuit?1.4:2.2)+caption(cx,py+6,n,sel?paper:ink,'middle',circuit?16:19);
    a+=numbered(net,n,panel).replace('class="power-node"',`class="power-node ${linked?'neighbor':sel?'receiver':'other'}"`);
   });
   const legend=circuit?[
     [teal,'ac',local('Source','Fuente')],[quiet,'load',local('Load','Carga')],[purple,'tr',local('Transformer','Transformador')]
   ]:[[blue,'dot','PQ'],[teal,'dot','PV'],[orange,'dot','Slack'],[quiet,'line',local('Line','Línea')],[purple,'xf',local('Transformer','Transformador')]];
   const label=`<div class="cigre-key">${legend.map(([col,s,t])=>{
    const mark=s==='ac'?dot(15,12,10,'none',col,1.7)+paint('M8 12q3 -9 7 0t7 0',col,1.8):s==='load'?arrow(15,2,15,22,col,2):s==='tr'?dot(11,12,8,'none',col,2)+dot(20,12,8,'none',col,2):s==='dot'?dot(15,12,7,col):line(2,12,28,12,col,2.5,s==='xf'?'5 3':'');
    return '<span>'+wrap(mark,t,30,24)+t+'</span>'}).join('')}</div>`;
   const [v,w,ph,q]=D.buses[pick-1],ref=circuit?'Newton–Raphson':'GCN',col=voltageCol(net,pick);
   const list=`<span class="neighbor-list">${local('Neighbors','Vecinas')} ${near.join(' · ')}</span>`;
   const extra=circuit?local('Reference','Referencia'):local('Prediction','Predicción');
   return `<div class="power-stage cigre-stage">${label}<div class="network-drawing">${selection(net,kind,a,600,402,title)}</div>
    <div class="bus-readout"><strong style="color:${col}">${typeTitle(net,pick)}</strong><span>${extra} · ${ref}</span></div>
    <div class="bus-near"><span>V = ${num(circuit?v:w,2)} kV</span><span>δ = ${num(circuit?ph:q,2)}°</span>${list}</div></div>`;
  });
 }


 function busTable(key){
  const ieee=key==='grad';
  const title=ieee?local('Operating point · 39 buses','Punto de operación · 39 barras'):local('Newton–Raphson vs. GCN · 13 buses','Newton–Raphson y GCN · 13 barras');
  const source=ieee?local('Independent IEEE base case simulation. Positive P means net injection. See “View method” for GAT results.','Simulación independiente del caso base IEEE. P positiva indica inyección neta. Los resultados de la GAT están en «Ver metodología».'):
  local('Table II · Voltage and phase angle as reported in the paper. NR = Newton–Raphson.','Tabla II · Tensión y ángulo tal como se publicaron. NR = Newton–Raphson.');
  return plot(title,source,()=>{
   const table=(start)=>{
    const cols=ieee?[bus(),'V (p.u.)','δ (°)','P (MW)']:[bus(),'NR','GCN','|ΔV|','NR','GCN','|Δδ|'];
    const labels=ieee?'':`<tr><th></th><th colspan="3">${local('Voltage','Tensión')} (kV)</th><th colspan="3">${local('Phase angle','Ángulo')} (°)</th></tr>`;
    let s=`<table class="values ${ieee?'ieee':'cigre'}" aria-label="${title} · ${start}–${start+12}"><thead>${labels}<tr>${cols.map(c=>'<th scope="col">'+c+'</th>').join('')}</tr></thead><tbody>`;
    for(let n=start;n<start+13;n++){
     const c=voltageCol(key,n),[r,g,a,b]=D.buses[n-1]||[],[v,d,p]=flow.buses[n-1];
     const values=ieee?[num(v,4),num(d,2),num(p,1)]:[r,g,Math.abs(r-g),a,b,Math.abs(a-b)].map(z=>num(z,2));
     s+=`<tr data-pick="${n}" data-grid="${key}" style="--bus-hue:${c}" class="${n===chosen[key]?'selected-bus':!ieee&&neighbours(key,chosen[key]).includes(n)?'neighbor-bus':''}">
       <th scope="row"><button type="button" tabindex="${n===chosen[key]?0:-1}" aria-pressed="${n===chosen[key]}" title="${typeHint(key,n)}" aria-label="${typeTitle(key,n)}">${n} <small>${voltageType(key,n)}</small></button></th>
       ${values.map((x,j)=>{
        if(ieee||!(j===2||j===5))return '<td>'+x+'</td>';
        const i=j===2?0:2,delta=Math.abs(D.buses[n-1][i]-D.buses[n-1][i+1]);
        const w=100*delta/Math.max(...D.buses.map(row=>Math.abs(row[i]-row[i+1])));
        return '<td style="--d:'+w+'%">'+x+'</td>';
       }).join('')}</tr>`;
    }
    return s+'</tbody></table>';
   };
   return `<div class="bus-tables ${ieee?'multi':''}">${(ieee?[1,14,27]:[1]).map(table).join('')}</div>`;
  });
 }
 function thesisData(){
  return `<div class="extra-results"><h3>${local('GAT · Mean execution time','GAT · Tiempo medio de ejecución')}</h3>
   <div class="plot-body">${timeChart('GAT',14.4,10.6,1,'').draw()}</div>
   <h3>${local('Table 14 · Ten buses reported in the defense','Tabla 14 · Diez barras informadas en la defensa')}</h3>
   <table class="values"><thead><tr><th>${bus()}</th><th>${local('Reference','Referencia')} (kV)</th><th>GAT (kV)</th><th>|ΔV| (kV)</th></tr></thead>
   <tbody>${grad.map(([r,m],i)=>`<tr><th scope="row">${i+1}</th><td>${num(r,4)}</td><td>${num(m,4)}</td><td>${num(Math.abs(r-m),4)}</td></tr>`).join('')}</tbody></table></div>`;
 }
 function showBusRow(){
  for(const pane of document.querySelectorAll('.bus-tables.multi')){
   if(pane.scrollHeight<=pane.clientHeight)continue;
   const row=pane.querySelector('.selected-bus');
   const y=row.getBoundingClientRect().top-pane.getBoundingClientRect().top;
   if(y<34||y+row.offsetHeight>pane.clientHeight)pane.scrollTop+=y-(pane.clientHeight-row.offsetHeight)*.5;
  }
 }
 function refreshMotion(){
  for(const btn of document.querySelectorAll('.flow-switch')){
   const stage=btn.closest('.power-stage');
   stage.classList.toggle('no-particles',!animateFlow);
   btn.textContent=animateFlow?local('Ⅱ Pause flow','Ⅱ Pausar flujo'):local('▶ Animate flow','▶ Animar flujo');
  }
 }
 motionPref.addEventListener('change',e=>{animateFlow=!e.matches;refreshMotion()});
 function linkBus(k,n){
  n=Math.min(nodeGraph[k].positions.length,Math.max(1,n));
  const previous=chosen[k];
  if(n===previous)return;
  chosen[k]=n;
  const nearby=neighbours(k,n);
  const changed=new Set([previous,n,...neighbours(k,previous),...nearby]);
  const updates=new Map();
  for(const plane of document.querySelectorAll(`[data-network="${k}"]`)){
   const key=plane.closest('[data-chart]').dataset.chart;
   if(!updates.has(key)){
    const temp=document.createElement('template');
    temp.innerHTML=items.get(key).draw(null,{previous,changed});
    updates.set(key,temp.content);
   }
   const fragment=updates.get(key),updated=fragment.querySelector('.network-select');
   // Reuse the unaffected SVG nodes, map and particles in both views.
   for(const el of updated.querySelectorAll('[data-branch],[data-bus],.messages')){
    const selector=el.hasAttribute('data-branch')?'[data-branch="'+el.dataset.branch+'"]':
     el.hasAttribute('data-bus')?'[data-bus="'+el.dataset.bus+'"]':'.messages';
    plane.querySelector(selector).replaceWith(el.cloneNode(true));
   }
   for(const el of updated.querySelectorAll('[data-particle]')){
    const dot=plane.querySelector('[data-particle="'+el.dataset.particle+'"] circle');
    const color=el.querySelector('circle').getAttribute('fill');
    dot.setAttribute('fill',color);
    dot.parentElement.nextElementSibling.querySelector('path').setAttribute('stroke',color);
   }
   for(const attr of ['aria-valuenow','aria-valuetext'])plane.setAttribute(attr,updated.getAttribute(attr));
   const stage=plane.closest('.power-stage');
   for(const sel of ['.bus-readout','.bus-near'])stage.querySelector(sel).replaceWith(fragment.querySelector(sel).cloneNode(true));
  }
  for(const row of document.querySelectorAll(`[data-grid="${k}"]`)){
   const bus=Number(row.dataset.pick);
   if(!changed.has(bus))continue;
   const active=bus===n,b=row.querySelector('button');
   if(k==='sccc')row.classList.toggle('neighbor-bus',nearby.includes(bus));
   row.classList.toggle('selected-bus',active);b.setAttribute('aria-pressed',String(active));b.tabIndex=active?0:-1;
  }
  if(k==='grad'){showBusRow();refreshMotion()}
 }
 for(const parent of [root,dialog]){
  parent.addEventListener('click',event=>{
   const t=event.target,b=t.closest('[data-bus]'),row=t.closest('[data-pick]');
   if(b){b.closest('.network-select').focus({preventScroll:true});linkBus(b.dataset.net,Number(b.dataset.bus))}
   if(row){linkBus(row.dataset.grid,Number(row.dataset.pick));row.querySelector('button').focus({preventScroll:true})}
   if(t.closest('.flow-switch')){animateFlow=!animateFlow;refreshMotion()}
  });
  parent.addEventListener('keydown',event=>{
   const el=event.target.closest('[data-network],[data-grid]');
   if(!el)return;
   const key=el.dataset.network||el.dataset.grid,i=chosen[key],inTable=!!el.dataset.grid;
   const k={ArrowRight:i+1,ArrowLeft:i-1,ArrowUp:i+(inTable?-1:1),ArrowDown:i+(inTable?1:-1),Home:1,End:100}[event.key];
   if(k!=null){
    event.preventDefault();event.stopPropagation();linkBus(key,k);
    if(inTable)parent.querySelector(`[data-grid="${key}"].selected-bus button`).focus();
   }
  });
  parent.addEventListener('input',event=>{
   if(event.target.matches('.reveal')){
    cut=event.target.value;
    for(const el of document.querySelectorAll('.reveal')){el.value=cut;el.closest('.split-map').style.setProperty('--cut',cut+'%')}
   }
  });
 }


 // EVIC 2023: same five blocks, equivalent circuit, attention terms and three panels as the poster.
 const mast='var(--mast-figure)';
 const headerBar=(x,y,w,label,sz=17,h=38)=>rectangle(x,y,w,h,mast,4)+caption(x+w/2,y+h/2+sz*.35,label,'white','middle',sz);
 function evicArchitecture(){
  const title=local('Network and graph transformer architecture','Red eléctrica y arquitectura del transformador de grafos');
  return plot(title,local('EVIC 2023 · Two-bus equivalent, electrical features and multi-head attention','EVIC 2023 · Equivalente de dos barras, atributos eléctricos y atención multicabeza'),()=>{
   // EVIC poster, Fig. 2. One color per input bus or edge and two per target bus.
   const colors=['#93ccde','#f69648','#c3d79c','#fdfa90','#d28dff','#03fe1a','#fffe04','#ff64ec','#ffc1e6','#00ffdd'];
   const target=[[5,1],[6,7],[8,9]];
   const attention=['#fee5cc','#caf8ca','#fbf9cc'];
   const box=(x,w,label,h=214)=>`<rect x="${x}" y="6" width="${w}" height="${h}" rx="19" fill="none" stroke="${accent(64)}" stroke-width="1.55"/>`+headerBar(x,6,w,label);
   const strip=(x,y,n,c,width=15,h=12)=>Array.from({length:n},(_,i)=>
    `<rect x="${x+i*width}" y="${y}" width="${width-1}" height="${h}" rx=".45" fill="${colors[Array.isArray(c)?c[i]:c]}" stroke="#1a1a22" stroke-width="1"/>`).join('');
   const nodes=(x,out)=>{
    let a=box(x,190,out?local('Output graph','Grafo de salida'):local('Input graph','Grafo de entrada'));
    const pts=[[130,89],[47,134],[130,178]];
    a+=path(pts,ink,3);
    for(const [j,[u,v]] of pts.entries())a+=dot(u,v,16,paper,ink,2)+caption(u,v+5,['h₁','h₂','h₃'][j],ink,'middle',17)+strip(u-(out?15:30),j===1?94:(j?200:53),out?2:4,out?target[j]:j);
    a+=strip(124,112,5,3,12)+strip(124,144,5,4,12)+caption(111,122,'e₁',ink,'middle',15)+caption(111,154,'e₂',ink,'middle',15);
    return a;
   };
   const matrix=(out)=>{
    let a=box(235,190,out?local('NR results','Resultados NR'):local('Grid features','Atributos de red'));
    const group=(labels,y,pitch,first,rows,isBus)=>{
     const start=340-(labels.length*pitch)/2;
     labels.forEach((label,i)=>a+=caption(start+i*pitch+(pitch-1)/2,y,label,ink,'middle',15.5));
     rows.forEach((label,i)=>{
      const v=y+7+17*i;
      a+=caption(start-8,v+12,label,ink,'end',15)+strip(start,v,labels.length,isBus&&out?target[i]:first+i,pitch,15);
     });
    };
    group(out?['Vᴺᴿ','δᴺᴿ']:['P','Q','V','δ'],66,out?41:30,0,['h₁','h₂','h₃'],true);
    group(['R','X','B','τ','θ'],151,24,3,['e₁','e₂'],false);
    return a;
   };
   const ac=(x,y)=>dot(x,y,17,paper,ink,2)+at(x,y,paint('M-10 0Q-5 -15 0 0T10 0',ink,2.2));
   const unit=(x,y,v,w=33)=>`<rect x="${x-w/2}" y="${y-13}" width="${w}" height="26" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>`+caption(x,y+5,v,ink,'middle',16);
   let a=nodes(5,false)+matrix(false)+arrow(196,115,233,115,blue,3);
   a+=line(46,305,390,305,ink,2.65)+ac(30,305)+ac(406,305);
   for(const [x,b] of [[81,'i'],[357,'j']])a+=rectangle(x-4,264,8,79,ink)+caption(x,252,bus()+' '+b,ink,'middle',17);
   for(const x of [122,236])a+=line(x,305,x,384,ink,2)+unit(x,347,'B')+line(x-10,384,x+10,384,ink,2)+line(x-5,389,x+5,389,ink,2);
   a+=unit(179,305,'R + jX',74)+caption(178,282,local('Line','Línea'),quiet,'middle',16)+caption(295,282,local('Transformer','Transformador'),quiet,'middle',15);
   a+=rectangle(279,292,32,26,paper)+dot(289,305,12,'none',ink,2)+dot(301,305,12,'none',ink,2)+caption(295,339,'τ, θ',ink,'middle',17);
   a+=arrow(357,328,357,365,ink,2)+unit(357,382,'P, Q',54)+caption(30,346,'P, δ',ink,'middle',17)+caption(405,346,'P, V',ink,'middle',17);
   a+=caption(218,425,local('Fig. 1 · Equivalent circuit','Fig. 1 · Circuito equivalente'),quiet,'middle',16);
   let center=box(22,206,local('GTFM layers','Capas GTFM'),396);
   for(let j=0;j<3;j++){
    const x=41+59*j;
    center+=framed(x,60,50,176,blue,7,tint(blue,5));
    for(let k=0;k<3;k++){
     const marks=[[x+11,75+k*56],[x+36,92+k*56],[x+13,109+k*56]];
     if((j+k)%2)for(const pt of marks)pt[0]=2*x+50-pt[0];
     center+=path(marks,accent(70),2.4);
     for(const [m,pt] of marks.entries())center+=dot(...pt,5.2,j?colors[m]:paper,ink,1.5);
    }
   }
   for(let i=3;i>=0;i--)center+=rectangle(57+i*4,261-i*4,130,53,i?accent(37+i*7):mast,3);
   center+=caption(122,283,local('Multi-head','Atención'),'white','middle',16)+caption(122,303,local('attention','multicabeza'),'white','middle',16);
   for(const [i,v] of ['V','Q','K'].entries()){
    const x=81+41*i;
    center+=arrow(x,346,x,320,blue,2.6)+rectangle(x-15,350,30,30,attention[i],4)+caption(x,371,v,'#101a29','middle',19);
   }
   center+='<g class="outer-arrows">'+arrow(0,115,21,115,blue,3)+arrow(250,115,229,115,blue,3)+'</g>'+caption(125,425,local('Fig. 2 · GTFM','Fig. 2 · GTFM'),quiet,'middle',16);
   let b=at(-230,0,matrix(true))+at(230,0,nodes(5,true))+arrow(233,115,198,115,blue,3);
   b+=headerBar(5,237,420,local('Attention mechanism','Mecanismo de atención'));
   const expr=(x,y,s,size=19,tone=ink)=>`<text x="${x}" y="${y}" font-family="Georgia, serif" font-style="italic" fill="${tone}" text-anchor="middle" style="font-size:${size}px">${s}</text>`;
   b+=framed(5,277,420,130,mid,3,paper)+expr(63,328,'αᵢⱼ = softmax',16)+expr(127,331,'(',34)+expr(414,331,')',34);
   b+=rectangle(139,289,107,25,attention[1],3)+rectangle(249,289,151,25,attention[2],3);
   b+=expr(193,308,'(W₃hᵢ + b₃)ᵀ',17,'#142131')+expr(325,308,'(W₄hⱼ + W₆eᵢⱼ + b₄)',15,'#142131')+line(138,318,400,318,ink,1.3)+expr(270,339,'√d',18);
   b+=rectangle(235,357,175,27,attention[0],3)+expr(103,377,'hᵢ′ = W₁hᵢ + b₁ +',19)+expr(204,378,'∑',25)+expr(204,396,'j ∈ N(i)',13)+expr(321,377,'αᵢⱼ (W₂hⱼ + W₆eᵢⱼ + b₂)',16,'#142131');
   return `<div class="poster-top">${wrap(a,title,430,435)}${wrap(center,'GTFM',250,435)}${wrap(b,local('Attention and target graph','Atención y grafo objetivo'),430,435)}</div>`;
  });
 }
 function evicMetrics(){
  const title=local('Evaluation metrics','Métricas de evaluación');
  return plot(title,local('Table 1 · Voltage magnitude (kV) and phase angle (°)','Tabla 1 · Magnitud de tensión (kV) y ángulo de fase (°)'),()=>{
   const sets=local(['Train','Validation','Test'],['Entrenamiento','Validación','Prueba']);
   const data=[['MSE',.178,1.240,.182,1.256,.177,1.249],['RMSE',.422,1.114,.427,1.121,.421,1.118],['MAE',.309,.508,.311,.511,.309,.510],['MAPE',.001,.312,.001,.246,.001,.243],['R²',.999,.997,.999,.997,.999,.997]];
   return `<table class="values evic" aria-label="${title}"><thead><tr><th></th>${sets.map((s,i)=>`<th colspan="2">${s} (${i?20:60}%)</th>`).join('')}</tr><tr><th>${local('Metric','Métrica')}</th>${'<th>V</th><th>δ</th>'.repeat(3)}</tr></thead><tbody>${data.map(([label,...a])=>'<tr><th scope="row">'+label+'</th>'+a.map(n=>'<td>'+num(n,3)+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
  });
 }
 function evicTime(){
  const title=local('Mean execution time','Tiempo medio de ejecución');
  return plot(title,local('Fig. 3 · Time per power-flow case','Fig. 3 · Tiempo por caso de flujo de potencia'),()=>{
   let a=arrow(53,236,53,11,ink,1.8)+line(53,235,404,235,ink,1.9);
   for(const n of [0,4,8,12,16])a+=line(49,235-n*12,403,235-n*12,n?grid:ink,1)+caption(39,241-n*12,n,quiet,'end',15);
   a+=caption(14,20,'ms',quiet,'start',16);
   for(const [k,v] of [15.34,2.11].entries()){
    const x=151+k*163,y=235-12*v;
    a+=rectangle(x-39,y,78,235-y,k?'var(--bar-purple)':'var(--bar-red)',1.5)+caption(x,y-12,num(v,2)+' ms',ink,'middle',19)+caption(x,263,k?'GTFM':'NR',ink,'middle',18);
   }
   return wrap(a,'NR 15.34 ms · GTFM 2.11 ms',426,274);
  });
 }



 function instruments(){
  const title=local('Monitoring the EIE server','Monitoreo del servidor de la EIE');
  return plot(title,local('PUCV · July 8–14 · GPU power logged every minute with nvidia‑smi','PUCV · 8 al 14 de julio · Registro por minuto con nvidia‑smi'),id=>{
   let s=sample(id,'server.webp',1348,938);
   s+=crop(id,'780 0 565 243',12,10,187,80)+arrow(214,49,269,49,mid,2)+crop(id,'822 522 448 270',289,3,152,92);
   s+=rowLabel(105,118,local('EIE server','Servidor EIE'),ink,17)+rowLabel(365,118,'2 × NVIDIA H100',ink,17);
   s+=line(5,135,455,135)+rowLabel(230,163,local('Energy × grid carbon intensity','Energía × intensidad de carbono de la red'),quiet,16);
   s+=rowLabel(106,204,num(40.81,2)+' kWh',blue,29)+arrow(208,195,248,195,mid)+rowLabel(352,204,num(9.52,2)+' kg CO₂e',teal,27);
   s+=rowLabel(106,230,local('Weekly energy','Consumo semanal'),quiet,15.5)+rowLabel(352,230,local('Estimated footprint','Huella estimada'),quiet,15.5);
   return wrap(s,title,460,240);
  });
 }
 function energyWeek(){
  const title=local('GPU load and the Chilean grid','Carga de las GPU y sistema eléctrico chileno');
  return plot(title,local('Figs. 4–5 · July 8–12, 2024 · Shading marks 6 p.m. to 3 a.m.','Figs. 4 y 5 · 8 al 12 de julio de 2024 · Sombreado de 18 a 03 h'),id=>{
   const labs=local(['Power · both GPUs','Estimated GPU emissions','Generation by technology · SEN','Marginal cost · Valparaíso'],['Potencia de las dos GPU','Emisiones estimadas de las GPU','Generación por tecnología · SEN','Costo marginal · S/E Valparaíso']);
   let s=sample(id,'energy-week.png',1578,425);
   const x=57,w=527,h=108,day=w/5;
   for(let i=0;i<4;i++){
    const y=40+i*166+(i===3?36:0);
    const color=[blue,teal,ink,purple][i],top=[num(.7,1),num(3.5,1),'6000','120'][i];
    s+=caption(7,y-18,labs[i],color,'start',19)+caption(586,y-18,['kW','g CO₂e','MWh','USD/MWh'][i],quiet,'end',16);
    for(let j=0;j<=5;j++){
     s+=line(x+j*day,y,x+j*day,y+h,grid,1.2);
     const from=Math.max(0,j-.25),to=Math.min(5,j+.125);
     s+=rectangle(x+day*from,y,day*(to-from),h,tint(purple,9));
    }
    for(let j=0;j<=2;j++)s+=line(x,y+h*j/2,x+w,y+h*j/2,grid);
    s+=caption(x-9,y+5,top,mid,'end',15)+caption(x-9,y+h,i?'0':num(.1,1),mid,'end',15);
    if(i===2){
     s+=crop(id,'621 17 275.7 275',x,y,w,h);
     const names=local(['Thermal','Solar','Hydro','Wind','Geo','BESS'],['Térmica','Solar','Hídrica','Eólica','Geo','BESS']);
     names.forEach((name,j)=>{
      const x0=[29,142,230,332,427,501][j];
      s+=rectangle(x0,y+h+14,15,12,['#ab6d6d','#f1bb29','#8981cf','#77babf','#efb56e','#7ca37d'][j],2)+caption(x0+20,y+h+26,name,ink,'start',15);
     });
    }else{
     const [n,spans]=window.weeklyPlots[i===3?2:i];
     const upper=[],lower=[];
     spans.forEach(([a,b],idx)=>{
      if(idx>(spans.length-1)*5/7)return;
      const u=+(x+idx/(spans.length-1)*w*7/5).toFixed(2);
      upper.push([u,+(y+a/n*h).toFixed(2)]);lower.push([u,+(y+b/n*h).toFixed(2)]);
     });
     s+=paint('M'+upper.join(' ')+' '+lower.reverse().join(' ')+'Z',color,1.08,color);
    }
   }
   for(let i=0;i<5;i++)s+=rowLabel(x+day*(i+.5),711,(i+8)+' '+local('Jul','jul'),quiet,16);
   s+='<g class="week-tracker" visibility="hidden">'+line(0,39,0,682,ink,1.45,'5 3')+'</g>';
   return `<div class="week">${wrap(s,title,598,727)}
    <div class="energy-result">${local('Server use was heaviest on weekdays. Emissions peaked between 6 p.m. and 3 a.m., when fossil generation dominated and marginal costs were high.','El uso del servidor fue más intenso en días hábiles. Las emisiones alcanzaron su máximo entre las 18 y las 03 h, con predominio de la generación térmica y costos marginales altos.')}</div></div>`;
  });
 }
 function modelTraining(){
  const title=local('Training generative models','Entrenamiento de modelos generativos');
  const rows=[['LLaMA-7B',36,14],['LLaMA 2-70B',688,291],['LLaMA 3.1-405B',21588,8930],['ChatGPT-3*',1287,502],['ChatGPT-4*',7200,1350],['Stable Diffusion 1*',60,11],['Stable Diffusion 2*',80,15],['Stable Diffusion 3*',80,15]];
  const format=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return plot(title,local('Table I · Published estimates per training run, separate from PUCV measurements','Tabla I · Estimaciones por entrenamiento, independientes de las mediciones PUCV'),()=>{
   const label=i=>`<tr class="family"><th colspan="3">${i===0?local('Language models','Modelos de lenguaje'):local('Image generation','Generación de imágenes')}</th></tr>`;
   return `<div><table class="values models"><thead><tr><th>${local('Model','Modelo')}</th><th>MWh</th><th>t CO₂e</th></tr></thead><tbody>${rows.map(([m,v,c],i)=>(i===0||i===5?label(i):'')+'<tr><th scope="row">'+m+'</th><td>'+format(v)+'</td><td>'+format(c)+'</td></tr>').join('')}</tbody></table>
    <div class="training-note">* ${local('Estimated with the CO₂e calculator used in the paper.','Estimado con la calculadora de CO₂e del artículo.')}</div></div>`;
  });
 }
 for(const host of [dialog,root]){
  host.addEventListener('pointermove',e=>{
   const el=e.target.closest('.week > svg');if(!el)return;
   const {x}=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse());
   const marker=el.querySelector('.week-tracker');
   marker.setAttribute('visibility',x>=57&&x<=584?'visible':'hidden');
   marker.setAttribute('transform','translate('+x+' 0)');
  });
  host.addEventListener('pointerout',e=>{
   const el=e.target.closest('.week > svg');
   if(el&&!el.contains(e.relatedTarget))el.querySelector('.week-tracker').setAttribute('visibility','hidden');
  });
 }


 function adapterTable(){
  const title=local('Estimating the potential','Estimación del potencial');
  return plot(title,local('Table III · Compared against FEM on 92 frames from four videos','Tabla III · Comparación con FEM en 92 cuadros de cuatro videos'),()=>{
   const head=local(['Adapter','Parameters','Time','MAE (V)'],['Adaptador','Parámetros','Tiempo','MAE (V)']);
   const rows=[[local('Physical','Físico'),.0182,19.1,.195],['DINOv3',.0212,23.3,21.804],['I-JEPA',.0186,64.2,630.969]];
   let p=framed(4,6,151,54,teal,6)+rowLabel(79,28,local('Geometry','Geometría'),teal,17)+rowLabel(79,48,local('Coil + ruler','Bobina + regla'),quiet,14);
   p+=arrow(160,33,189,33,teal)+framed(194,6,144,54,teal,6)+rowLabel(266,28,local('Physical','Físico'),teal,17)+rowLabel(266,49,'φ₀',ink,19);
   p+=framed(4,78,151,54,purple,6)+rowLabel(79,100,local('RGB frame','Cuadro RGB'),purple,17)+rowLabel(79,121,'DINOv3 / I-JEPA',quiet,14);
   p+=arrow(160,105,189,105,purple)+framed(194,78,144,54,purple,6)+rowLabel(266,100,local('Correction','Corrección'),purple,17)+rowLabel(266,121,'Δφ',ink,18);
   p+=paint('M338 33H361V105H338',mid,1.7)+arrow(361,69,391,69,mid);
   p+=framed(396,30,140,78,blue,6)+rowLabel(466,62,local('Hybrid','Híbrido'),blue,18)+rowLabel(466,88,'φ₀ + Δφ',ink,20);
   return wrap(p,title,540,140)+`<table class="values adapter" aria-label="${title}"><thead><tr>${head.map(t=>'<th>'+t+'</th>').join('')}</tr></thead>
   <tbody>${rows.map(([label,v,ms,par],i)=>`<tr><th>${label}</th><td>${num(par,3)} M</td><td>${num(ms,1)} ms</td><td>${num(v,4)}</td></tr>`).join('')}</tbody></table>
   <div class="adapter-foot">${local('Lowest mean absolute error','Menor error absoluto medio')} · <b>${local('Physical adapter','Adaptador físico')}</b></div>`;
  });
 }

 // Satellite and laboratory photographs are the original study material.
 const src=name=>document.querySelector('img[data-file="'+name+'"]').src;
 const photo=(name,alt,cl='')=>`<img class="${cl}" src="${src(name)}" alt="${alt}" draggable="false">`;
 function satellite(){
  const title=local('Chuquicamata · Deposit boundaries','Chuquicamata · Límites de depósitos');
  return plot(title,local('Six deposits · Drag to compare the scene and its masks','Seis depósitos · Desliza para comparar la escena y sus máscaras'),()=>{
   const range=`<input type="range" class="reveal" min="0" max="100" value="${cut}" aria-label="${local('Portion of the original image','Porción de imagen original')}">`;
   return `<div class="map-pair">
    <div class="split-map" style="--cut:${cut}%">
    ${photo('mine-view.webp',local('Original satellite scene','Escena satelital original'))}
    ${photo('mine-segmentation-rtd.webp',local('Six segmented mine waste deposits','Seis depósitos mineros segmentados'),'segment')}
    <div class="split-pin" aria-hidden="true"><span>‹ ›</span></div>${range}</div>
    <div class="map-legend"><span><i style="background:#dda23e"></i>${local('Waste rock','Estériles')}</span><span><i style="background:#6b9a36"></i>${local('Leaching waste','Ripios')}</span></div>
   </div>`;
  });
 }

 // Inline symbol references display the original panels at their native aspect ratio.
 const sample=(id,file,w,h)=>`<defs><image id="${id}" width="${w}" height="${h}" preserveAspectRatio="none" href="${src(file)}"/></defs>`;
 const crop=(id,box,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden" viewBox="${box}" preserveAspectRatio="none"><use href="#${id}"/></svg>`;
 const rowLabel=(x,y,t,c=ink,size=16)=>caption(x,y,t,c,'middle',size);
 let cut=40;

 // Each study keeps its own diagrams and values. Only the artwork is taken from
 // the source sheets. Labels, arrows, neural layers, indices and chat are live.
 function methodArt(id,masters=false){
  const file=masters?'assessment-workflow.webp':'jstars-parts.png';
  const W=masters?1100:1350,H=masters?523:759.375;
  const sheet=`<svg width="0" height="0" class="artwork-defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${sample(id,file,W,H)}</svg>`;
  const patch=(box,cl='',matte=false)=>{
   const [x,y,w,h]=box;
   // Apply the matrix only to this icon, including a small antialiasing margin.
   const key=id+'matte-'+x+'-'+y;
   const filter=matte?`<defs><filter id="${key}" filterUnits="userSpaceOnUse" x="${x-2}" y="${y-2}" width="${w+4}" height="${h+4}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -9 -9 -9 27 0"/></filter></defs>`:'';
   return `<svg class="wf-art ${cl}" aria-hidden="true" viewBox="${box.join(' ')}" width="${w}" height="${h}" overflow="hidden">${filter}<use href="#${id}" ${matte?'filter="url(#'+key+')"':''}/></svg>`;
  };
  return {sheet,patch};
 }
 const moduleBlock=(heading,body,note='',cl='')=>`<div class="wf-block ${cl}"><div class="wf-heading">${heading}</div><div class="wf-image">${body}</div><div class="wf-foot">${note}</div></div>`;
 const methodArrow=`<svg class="wf-arrow" viewBox="0 0 32 12" aria-hidden="true"><path stroke="currentColor" stroke-width="1.7" d="M0 6H25"/><path fill="currentColor" d="M23 1L32 6L23 11Z"/></svg>`;
 const sequence=(cl,...blocks)=>`<div class="wf-seq ${cl}">${blocks.join(methodArrow)}</div>`;
 function visualNet(){
  let a='';
  // Encoder blocks are distinct from the dense classification layers.
  for(const [i,x] of [7,21,36,54,76].entries()){
   const h=[72,61,50,40,33][i],w=[6,7,10,13,17][i],y=49-h/2;
   a+=paint(`M${x} ${y}l7 -7h${w}v${h}l-7 7h-${w}z`,mid,1.25,tint(blue,16));
   a+=paint(`M${x+w} ${y}l7 -7M${x} ${y}h${w}v${h}`,mid,1.3);
  }
  const layers=[[107,3],[125,5],[143,3],[161,2]],col=([x,n])=>Array.from({length:n},(_,j)=>[x,45+(j-(n-1)/2)*15]);
  for(let j=0;j<layers.length-1;j++)for(const u of col(layers[j]))for(const v of col(layers[j+1]))a+=line(...u,...v,mid,1);
  for(const layer of layers)for(const pt of col(layer))a+=dot(...pt,4.9,paper,mid,1.6);
  a+=paint('M171 14L178 7H182V76L175 83H171Z M175 83V14H171 M175 14L182 7',mid,1.35,tint(blue,22));
  return `<svg class="wf-net" aria-hidden="true" viewBox="0 0 190 94">${a}</svg>`;
 }
 function redMaskWheel(id,compact){
  let s=sample(id,'jstars-methodology.webp',820,568);
  s+=dot(263,187,132,'none',grid,1.5)+'<g class="mask-orbit">';
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   const box=(view)=>crop(id,view,-37,-37,74,74);
   s+=`<g transform="translate(${263+132*Math.sin(a)} ${187-132*Math.cos(a)}) rotate(${45*i})">
     ${box('141 21 98 102')}<g opacity=".76">${box('498 17 110 109')}</g></g>`;
  }
  return s+'</g>'+(compact?rowLabel(263,203,'45°',ink,51):
     rowLabel(263,188,'45°',ink,37)+rowLabel(263,213,local('per step','por paso'),quiet,17));
 }
 function symmetryRing(id){
   return `<svg class="wf-ring" viewBox="77 1 372 372" aria-hidden="true">${redMaskWheel(id+'ring',true)}</svg>`;
 }
 function terrainClasses(patch){
  const choices=local(['Paddock','Side hill','Valley floor','Cross valley'],['Anillo','Ladera','Fondo de valle','Valle transversal']);
  return `<div class="terrain-grid">${[[1016,156,71,55],[1094,155,64,55],[1163,155,70,55],[1237,155,71,55]].map((b,i)=>`<div class="${i===1?'terrain-chosen':''}">${patch(b,'',true)}<span>${choices[i]}</span></div>`).join('')}</div>`;
 }
 function indexReadings(){
  const rows=[['PIE',local('Significant','Significativo'),'TEIF 100',local('People','Personas'),local('Environment','Medio ambiente')],
    ['PPI',local('Low','Bajo'),'PSGI 2'+local(',','.')+'200',local('Natural events','Eventos naturales'),local('Infrastructure','Infraestructura')]];
  return `<div class="wf-indices">${rows.map(([k,v,n,a,b])=>`<div class="wf-score"><div><b>${k}</b> ${v}<small>${n}</small></div><div>${a}<br>${b}</div></div>`).join('')}</div>`;
 }
 function hcsResult(){
  return `<div class="wf-priority"><div>HCS<svg width="27" height="26" viewBox="0 0 30 28" aria-hidden="true"><path fill="#ffd556" d="M13 2Q15 -1 17 2L29 24Q30 27 27 27H3Q0 27 1 24Z"/><path d="M15 9V17" stroke="#1f1727" stroke-width="3.2" stroke-linecap="round"/><circle cx="15" cy="22" r="1.8" fill="#1f1727"/></svg></div>${local('Intermediate priority','Prioridad intermedia')}</div>`;
 }
 function technicalChat(patch){
  // Give screen readers complete sentences. Fixed box sizes keep the page still during typing.
  const type=(s,phase)=>`<span class="typed-line"><span class="sr-wf">${s}</span><span aria-hidden="true">${Array.from(s).map((ch,i)=>`<span class="typed-letter" style="--at:${(phase+i*.034).toFixed(3)}s">${ch}</span>`).join('')}</span></span>`;
  const reply=`<div class="chat-line user-says">${local('What priority does Facility 1 have?','¿Qué prioridad tiene el Depósito 1?')}</div>
    <div class="chat-line bot-says"><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span><strong>${type(local('Intermediate priority.','La prioridad es intermedia.'),.95)}</strong>${type(local('Would you like a summary?','¿Te preparo un resumen?'),2.02)}</div>`;
  const status=local(['Active · Side hill','PIE significant · TEIF 100','PPI low · PSGI 2,200','Intermediate HCS priority'],['Activo · En ladera','PIE significativo · TEIF 100','PPI bajo · PSGI 2.200','Prioridad HCS intermedia']);
  const report=`<div class="chat-line user-says">${local('Yes, a brief report, please.','Sí, un informe breve, por favor.')}</div><div class="chat-line report-text">${patch([895,635,25,31],'report-icon',true)}<div><strong>${local('Facility 1','Depósito 1')} · 0030-2N</strong>${status.map((s,i)=>`<div class="report-row" style="--at:${4.1+i*.45}s">${s}</div>`).join('')}</div></div>`;
  return `<div class="chat-example"><div><div class="wf-heading">${local('Conversation','Conversación')}</div>${reply}</div><div><div class="wf-heading">${local('Technical report','Informe técnico')}</div>${report}</div></div>`;
 }
 function workshop(){
  const title=local('Physical stability assessment','Evaluación de estabilidad física');
  return plot(title,local('AI-MineSafe workshop · Example from the 2024 tailings inventory','Workshop AI-MineSafe · Ejemplo del catastro de relaves de 2024'),id=>{
   const {sheet,patch}=methodArt(id);
   const imagery=moduleBlock(local('Satellite image','Imagen satelital'),patch([44,165,53,57],'earth',true)+patch([98,147,84,86],'scene'),'Sentinel-2 · RGB','satellite-pair');
   const symmetry=moduleBlock(local('Rotations','Simetrías'),symmetryRing(id),local('Eight views','Ocho vistas'),'symmetry-views');
   const segment=moduleBlock(local('Segmentation','Segmentación'),visualNet(),'YOLO11x-seg','model-visual');
   const mask=moduleBlock(local('Instance mask','Máscara de instancia'),patch([601,142,103,102],'scene'),'0030-2N','scene-node');
   const terrain=moduleBlock(local('Topographic classification','Clasificación topográfica'),visualNet()+terrainClasses(patch),local('M3 · Side hill','M3 · En ladera'),'topographic');
   const maps=moduleBlock(local('Open data','Datos abiertos'),patch([1073,336,192,141],'geo-inputs',true),local('CDR 2024 · GIS layers','CDR 2024 · Capas SIG'),'open-geo');
   const scoring=moduleBlock(local('Assessment','Evaluación'),patch([863,341,108,111],'cube',true),local('Scoring matrices','Matrices de puntaje'),'score-cube');
   const indices=moduleBlock(local('Parameter extraction','Extracción de parámetros'),indexReadings(),'','score-indices');
   const hcs=moduleBlock(local('Inspection','Inspección'),hcsResult(),'','hcs-status');
   const store=moduleBlock(local('Results by ID','Resultados por ID'),patch([60,578,155,64],'db-marks',true),'Excel · 0030-2N','records');
   const bot=moduleBlock(local('LLM assistant','Asistente LLM'),patch([286,569,76,85],'assistant-icon',true),'GPT-4o mini','assistant');
   return `<div class="live-method work-flow">${sheet}
    ${sequence('seg-line',imagery,symmetry,segment,mask,terrain)}
    ${sequence('assess-line wf-back',maps,scoring,indices,hcs)}
    ${sequence('answer-line',store,bot,technicalChat(patch))}</div>`;
  });
 }


 function masterMethod(){
  const title=local('From satellite images to inspection priorities','De la imagen satelital a la prioridad de inspección');
  return plot(title,local('Master’s defense · Fig. 8 · Chuquicamata, Antofagasta region','Defensa de magíster · Fig. 8 · Chuquicamata, Región de Antofagasta'),id=>{
   const {sheet,patch}=methodArt(id,true);

   const types=local(['Leaching waste','Waste rock'],['Ripios','Estériles']);
   const geo=local(['Geology','Vs30','Slope','Elevation','Seismicity','Rainfall'],['Geología','Vs30','Pendiente','Elevación','Sismicidad','Lluvia']);
   const matrixLabels=local(['Foundation conditions','Geometry','Geomechanical quality','Regional context'],['Condiciones de fundación','Geometría','Calidad geomecánica','Contexto regional']);
   const stages=local(['Image segmentation','Deposit masks','GIS layers','Spatial overlay','Physical stability','Inspection priority'],
     ['Segmentación satelital','Máscaras por depósito','Capas SIG','Cruce espacial','Estabilidad física','Prioridad de inspección']);
   const cell=(n,body)=>`<div role="listitem" class="method-cell"><div class="cell-heading"><span>0${n}</span>${stages[n-1]}</div><div class="cell-art">${body}</div></div>`;
   const segmentation=`<div class="ms-input"><div>${patch([144,102,71,61],'scene')}<span>Sentinel-2</span></div>${methodArrow}<div>${visualNet()}<span>${local('Neural network','Red neuronal')}</span></div></div>`;
   const masks=`<div class="ms-stack">${types.map((t,i)=>`<div><span>${t}</span>${patch([477,i?142:75,71,53])}${methodArrow}${patch([579,i?142:84,65,42])}</div>`).join('')}</div>`;
   const maps=`<div class="six-maps">${geo.map((t,i)=>`<div>${patch([672+i%3*95,i<3?48:137,89,85])}<span>${t}</span></div>`).join('')}</div>`;
   const overlay=`<div class="ms-stack ms-overlay">${types.map((t,i)=>`<div><span>${t}</span>${patch([579,i?142:84,65,42])}${methodArrow}<div class="layer-pile">${patch([i?985:986,i?152:95,51,i?34:36])}</div></div>`).join('')}</div>`;
   const scoring=`<div class="ms-scorecard">${matrixLabels.map((t,i)=>`<div><b>M${i+1}</b>${t}</div>`).join('')}<div class="sum-score">PSGI = M₁ + M₂ + M₃ + M₄</div></div>`;
   const levels=local(['Very low','Low','Intermediate','High','Very high'],['Muy bajo','Bajo','Intermedio','Alto','Muy alto']);
   const target=local(['Very low','Low','Moderate','High','Very high'],['Muy reducida','Reducida','Moderada','Prioritaria','Muy prioritaria']);
   const grade=`<div class="ms-grades"><div class="grade-line grade-caption"><span>${local('Failure potential','Potencial de falla')}</span><span>${local('Priority','Prioridad')}</span></div>
     ${levels.map((v,i)=>`<div class="grade-line"><span><i style="--grade:${[teal,blue,lemon,orange,rose][i]}"></i>${v}</span><span><b>${['I','II','III','IV','V'][i]}</b>${target[i]}</span></div>`).join('')}</div>`;
   return `<div class="live-method masters-flow">${sheet}<div role="list" class="method-steps">${[segmentation,masks,maps,overlay,scoring,grade].map((body,i)=>cell(i+1,body)).join('')}</div></div>`;
  });
 }

 function jointMetrics(){
  const title=local('Detection and segmentation','Detección y segmentación');
  const base=local('Without rotations','Sin rotaciones'),aug=local('With rotations','Con rotaciones');
  return plot(title,'KHIPU · YOLO11x-seg · IoU '+num(.5,2)+'–'+num(.95,2),()=>{
   const panel=(name,pairs)=>{
    let a='';
    const Y=v=>205-v*149;
    for(const v of [0,.25,.5,.75,1])a+=line(45,Y(v),467,Y(v),v===0?mid:grid,v===0?1.35:1)+caption(37,Y(v)+4,num(v,2),quiet,'end',12.5);
    for(const [i,[b,c]] of pairs.entries()){
     const x=151+209*i;
     for(const [j,v] of [b,c].entries()){
      const pos=x+(j===0?-36:36);
      a+=rectangle(pos-31,Y(v),62,205-Y(v),j?purple:'var(--bar-reference)',2)+rowLabel(pos,Y(v)-8,num(v,3),ink,16);
     }
     a+=rowLabel(x,228,i?'AR':'mAP',ink,16)+rowLabel(x,249,'+'+num((c-b)*100,1)+' pp',purple,15);
    }
    const info=pairs.map(([x,y],i)=>(i?'AR':'mAP')+' · '+base+' '+num(x,3)+' · '+aug+' '+num(y,3)).join('. ');
    return `<div class="metric-chart"><strong>${name}</strong>${wrap(a,name+'. '+info,486,260)}</div>`;
   };
   return `<div class="kh-comparison"><div class="metric-key"><span>${base}</span><span>${aug}</span></div><div class="kh-pair">${panel(local('Object detection','Detección de objetos'),[[.713,1],[.478,.711]])}${panel(local('Instance segmentation','Segmentación de instancias'),[[.555,.922],[.461,.668]])}</div></div>`;
  });
 }


 function masterTable(){
  const title=local('Priority by waste type','Prioridad por tipo de residuo');
  const col=local(['Priority','Waste rock','Leach waste','Total'],['Prioridad','Estériles','Ripios','Total']);
  return plot(title,local('Table 7 · Antofagasta region · 124 deposits','Tabla 7 · Región de Antofagasta · 124 depósitos'),()=>{
   const names=local(['Low','Moderate','High','Total'],['Baja','Moderada','Alta','Total']);
   const summary=local('of the 124 deposits had moderate priority','de los 124 depósitos tenían prioridad moderada');
   const dist=[18,105,1].map((v,i)=>`<i style="width:${100*v/124}%;background:${[teal,lemon,rose][i]}"></i>`).join('');
   return `<div><div class="priority-strip" aria-hidden="true">${dist}</div><div class="priority-tally"><b>${num(105/124*100,1)}%</b> ${summary}</div><table class="values classify"  aria-label="${title}"><thead><tr>${col.map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>${[[13,5],[57,48],[0,1],[70,54]].map(([w,l],i)=>`<tr><th scope="row"><i style="--p:${[teal,lemon,rose,'transparent'][i]}"></i>${names[i]}</th><td>${w}</td><td>${l}</td><td>${w+l}</td></tr>`).join('')}</tbody></table></div>`;
  });
 }

 // The same real Sentinel-2 scene and instance mask are paired at each orientation.
 function khipuMap(wheel){
  const title=wheel?local('Eight training orientations','Ocho orientaciones de entrenamiento'):local('Spatial equivariance','Equivarianza espacial');
  const source=wheel?local('Sentinel-2 · Rotate the scene and its mask together','Sentinel-2 · La escena y su máscara giran juntas'):local('A 90° rotation of the scene should rotate the prediction by 90°','Si la escena gira 90°, la predicción debería girar 90°');
  return plot(title,source,id=>{
   let s=wheel?'':sample(id,'jstars-methodology.webp',820,568);
   const rgb='141 21 98 102',red='498 17 110 109';
   const tile=(x,y,w,d,mask,both=false)=>{
    const patch=box=>crop(id,box,-w/2,-w/2,w,w);
    return `<g transform="translate(${x} ${y}) rotate(${d})">${patch(mask?red:rgb)}${both?'<g opacity=".76">'+patch(red)+'</g>':''}</g>`;
   };
   if(wheel)return '<div class="wheel-box">'+wrap(redMaskWheel(id,false),title,526,376)+'<button type="button" data-run="wheel"></button></div>';
   for(const [i,x] of [107,419].entries()){
    s+=rowLabel(x,22,i?local('Mask · fθ(x)','Máscara · fθ(x)'):local('Image · x','Imagen · x'),i?rose:ink,18);
    s+=tile(x,96,120,0,i)+tile(x,300,120,90,i);
    s+=arrow(x,164,x,232,teal,2.25)+caption(x+15,205,'R · 90°',teal,'start',17);
   }
   for(const y of [96,300])s+=arrow(178,y,348,y,teal,2.3)+rowLabel(263,y-13,local('Segment','Segmentar'),teal,17);
   s+=framed(46,377,434,42,teal,4)+rowLabel(263,405,'fθ(Rx) = R fθ(x)',teal,22);
   return wrap(s,title,526,422);
  });
 }
 const visible=new Set();
 const show=el=>el&&!el.closest('[inert]')&&!document.hidden&&visible.has(el);

 const plateView=root.querySelector('[data-study=tesla]');
 let initialLoad,loadingFrames=false,controlsReady=!!window.coilFrames;
 const fetchScript=(src,priority)=>new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.async=true;script.fetchPriority=priority;script.src=src;
  script.onload=resolve;script.onerror=()=>{script.remove();reject(new Error('Field data unavailable'))};
  document.head.append(script);
 });
 function prepareField(priority){
  if(D.coil)return Promise.resolve();
  if(!initialLoad)initialLoad=fetchScript(plateView.dataset.initialSrc,priority).catch(async()=>{
   // The original self-contained data remain a fallback for an outdated cache.
   await fetchScript('timeline/plot-data.js',priority);
   D.coil=window.researchPlots.coil;
  });
  return initialLoad;
 }
 const waitingFrames=new Map();
 function writeFrame(i,data){
  const pending=waitingFrames.get(i);
  if(pending){pending.resolve(data);waitingFrames.delete(i)}
 }
 function enableFrames(data){
  const first=!controlsReady;controlsReady=true;
  window.coilFrames=data;
  for(const i of waitingFrames.keys())if(data[i])writeFrame(i,data[i]);
  if(!first)return;
  for(const box of [plateView,dialog]){
   if(box.querySelector('.coil-field')&&!box.querySelector('.fem-controls'))box.insertAdjacentHTML('beforeend',controls());
  }
  updateButtons();tick();
 }
 // The binary file holds the very same deflate blocks as the offline JS.
 // Four complete frames cover startup. A seek can await its specific frame.
 async function readSequence(priority){
  const response=await fetch(plateView.dataset.sequence,{priority});
  if(!response.ok||!response.body)throw Error('Sequence unavailable');
  const reader=response.body.getReader(),parts=[];
  const header=new Uint8Array(4),length=new DataView(header.buffer);
  let count=0,block=null;
  while(parts.length<61){
   const {done,value}=await reader.read();
   if(done)throw Error('Incomplete sequence');
   let offset=0;
   while(offset<value.length){
    const out=block||header;
    const n=Math.min(out.length-count,value.length-offset);
    out.set(value.subarray(offset,offset+n),count);offset+=n;count+=n;
    if(count!==out.length)continue;
    count=0;
    if(!block){
     const size=length.getUint32(0,true);
     if(!size||size>300000||parts.length>=61)throw Error('Invalid block');
     block=new Uint8Array(size);
    }else{
     parts.push(block);
     writeFrame(parts.length-1,block);
     if(parts.length===4)enableFrames(parts);
     block=null;
    }
   }
  }
 }
 async function loadFrames(priority){
  if(window.coilFrames||loadingFrames||!window.DecompressionStream||!plateView.dataset.framesSrc)return;
  loadingFrames=true;
  try{
   if(location.protocol==='file:'||!plateView.dataset.sequence){
    await fetchScript(plateView.dataset.framesSrc,priority);enableFrames(window.coilFrames);
   }else await readSequence(priority);
  }catch{
   try{
    await fetchScript(plateView.dataset.framesSrc,priority);
    enableFrames(window.coilFrames);
   }catch(error){
    for(const pending of waitingFrames.values())pending.reject(error);
    waitingFrames.clear();loadingFrames=false;
    // Leave the last valid field on screen and allow a retry on return.
    if(controlsReady){
     window.coilFrames=null;controlsReady=false;clearTimeout(clockId);
     for(const el of document.querySelectorAll('.fem-controls'))el.remove();
    }
   }
  }
 }
 async function frameBytes(i){
  let part=window.coilFrames[i];
  if(!part){
   if(!waitingFrames.has(i)){
    let resolve,reject;
    const promise=new Promise((ok,no)=>{resolve=ok;reject=no});
    waitingFrames.set(i,{resolve,reject,promise});
   }
   part=await waitingFrames.get(i).promise;
  }
  if(typeof part!=='string')return part;
  const str=atob(part),bytes=new Uint8Array(str.length);
  for(let j=0;j<str.length;j++)bytes[j]=str.charCodeAt(j);
  return bytes;
 }

 function syncAnimations(){
  syncChats();playLandscape();
  const allow=(show(plateView)&&!dialog.open)||(dialog.open&&!!dialog.querySelector('.coil-field')&&!document.hidden);
  if(allow&&!armed)loadFrames('high');
  if(!!allow!==armed){armed=!!allow;tick()}
 }
 const observePanel=new IntersectionObserver(changes=>{
  for(const e of changes){if(e.isIntersecting&&e.intersectionRatio>=.08)visible.add(e.target);else visible.delete(e.target)}
  syncAnimations();
 },{threshold:[0,.08]});
 observePanel.observe(plateView);
 // CSS loops should not repaint off screen or behind the enlarged diagram.
 const pausedPanels=new IntersectionObserver(changes=>{
  for(const e of changes)e.target.classList.toggle('out-of-view',!e.isIntersecting);
 });
 for(const el of entries)if(['sccc','undergraduate','symmetry','jstars'].includes(el.dataset.study))pausedPanels.observe(el);
 const changing=new MutationObserver(syncAnimations);
 for(const deck of entries)changing.observe(deck.closest('article'),{attributes:true,attributeFilter:['inert']});
 document.addEventListener('plot-state',syncAnimations);
 document.addEventListener('visibilitychange',syncAnimations);


 const topo=['#202451','#25377a','#235397','#1f71a5','#228dab','#24abaa','#45c1a0','#86d199','#c1de83','#f0dc71','#ffc654','#ff9448','#ea673b'];

 // The FEM geometry, scalar grids and trace paths come from campo.py.
 function coilPhoto(){
  const title=local('Tesla coil discharge','Descarga de la bobina de Tesla');
  return plot(title,local('Laboratory photo · Electrode and metal ruler','Fotografía de laboratorio · Electrodo y regla metálica'),()=>`<div class="coil-shot">${photo('discharge.jpg',title)}</div>`);
 }
 const coilFields={
  strength:['#06060f','#100c29','#30124a','#631569','#942568','#c83a50','#ef5c37','#fc9526','#ffcd40','#fff596','#ffffed'],
  potential:['#2d1558','#3546a3','#177ee2','#16b3de','#29d3b1','#7ee56c','#c8ed45','#fada36','#ffa322','#ec5919','#bd2306','#790300']
 };

 // Each frame is an independently solved pair of 251 x 251 P1 samples.
 const frames=new Map(),N=251;
 const lineCache=new Map();
 let tip=3,activeGrid=null,activePaths=null,requested=30,dir=1;
 let autoMap=!motionPref.matches,autoWheel=!motionPref.matches,clockId=0,armed=false,failed=false;
 async function decodeFrame(mm){
  if(frames.has(mm))return frames.get(mm);
  const bytes=await frameBytes(mm-30);
  const packed=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  const v=new Uint16Array(await new Response(packed).arrayBuffer());
  if(v.length!==2*N*N)throw Error('Invalid field size');
  for(let start=0;start<v.length;start+=N*N){
   for(let r=0;r<N;r++){
    let sum=0;
    for(let c=0,k=start+r*N;c<N;c++,k++){
     sum+=v[k]; v[k]=sum+(r?v[k-N]:0);
    }
   }
  }
  frames.set(mm,v);
  return v;
 }
 // Follow the negative potential gradient. Coordinates are in cm, pixel spacing is 1 mm.
 function traceLines(grid,xmin){
  const at=(x,y)=>{
   const a=Math.floor(x),b=Math.floor(y),i=b*N+a,u=x-a,v=y-b;
   return (grid[i]*(1-u)+grid[i+1]*u)*(1-v)+(grid[i+N]*(1-u)+grid[i+N+1]*u)*v;
  };
  const inside=(x,y)=>x>=-9.87&&x<=14.87&&y>=-.87&&y<=23.87&&
   x*x+(y-12.25)**2>2.25**2&&!(Math.abs(x)<=1.5&&y>=0&&y<=10.4)&&!(x>=xmin&&y>=10.7&&y<=12.4);
  const step=(x,y,s)=>{
   const u=(x+10)*10,v=(y+1)*10,a=at(u-1,v)-at(u+1,v),b=at(u,v-1)-at(u,v+1);
   const h=s/(Math.hypot(a,b)||1);
   return [a*h,b*h];
  };
  const walk=(x,y,s)=>{
   const path=[];
   for(let i=0;i<360&&inside(x,y);i++){
    const [a,b]=step(x,y,s/2);
    const [dx,dy]=inside(x+a,y+b)?step(x+a,y+b,s):[a*2,b*2];
    if(!dx&&!dy)break;
    x+=dx;y+=dy;path.push([x,y]);
   }
   return path;
  };
  // Use the same seeding lines across the sweep, keeping the denser set inside the gap.
  const starts=[],gap=(xmin+2.25)/2;
  for(const y of [12.28,11.62,10.97,10.2,9.05,7.6,6.12,4.6,3.12,1.64,.16,13.45,14.94,16.43,17.92,19.41,20.90,22.39,23.8])starts.push([gap,y]);
  for(let y=-.15;y<23.7;y+=1.58)starts.push([-9.84,y],[14.84,y]);
  for(let x=-9.1;x<15;x+=1.66)starts.push([x,23.82],[x,-.82]);
  const seen=new Uint8Array(N*N),paths=[];
  const marked=([x,y])=>seen[Math.round(y*10+10)*N+Math.round(x*10+100)];
  for(const [j,p] of starts.entries()){
   if(!inside(...p)||marked(p))continue;
   const curve=[...walk(...p,-.115).reverse(),p,...walk(...p,.115)];
   if(curve.length<5||j>4&&curve.filter(pt=>!marked(pt)).length<curve.length*.44)continue;
   for(let i=0;i<curve.length;i+=2){
    const [x,y]=curve[i],row=Math.round(y*10+10),col=Math.round(x*10+100),r=x>1&&x<xmin+.1&&y>9&&y<14?4:10;
    for(let k=Math.max(0,row-r);k<=Math.min(250,row+r);k++)
      seen.fill(1,k*N+Math.max(0,col-r),k*N+Math.min(N,col+r+1));
   }
   paths.push(curve.filter((_,i)=>!(i%2)||i===curve.length-1));
  }
  return paths;
 }
 function controls(){
  if(!window.coilFrames||!window.DecompressionStream)return '';
  return `<div class="fem-controls"><button type="button" data-run="rule"></button>
    <label><span>${local('Electrode–ruler gap','Separación electrodo–regla')}</span>
    <input aria-label="${local('Ruler tip, in millimeters','Punta de la regla en milímetros')}" class="ruler-mm" type="range" min="30" max="90" step="1" value="${requested}"></label>
    <output></output><small>${local('61 FEM solutions · 1 mm steps','61 soluciones FEM · pasos de 1 mm')}</small></div>`;
 }
 function showControl(){
  for(const box of document.querySelectorAll('.fem-controls')){
   box.querySelector('output').textContent=num(tip-2.25,2)+' cm';
   const slider=box.querySelector('input');slider.value=requested;
   slider.setAttribute('aria-valuetext','x = '+num(tip,1)+' cm');
  }
 }
 function updateButtons(){
  for(const btn of document.querySelectorAll('[data-run]')){
   const wheel=btn.dataset.run==='wheel',on=wheel?autoWheel:autoMap;
   btn.setAttribute('aria-pressed',String(on));
   btn.textContent=on?(wheel?local('Ⅱ  Pause rotation','Ⅱ  Pausar giro'):local('Ⅱ  Pause ruler','Ⅱ  Pausar regla')):
      (wheel?local('▶  Rotate','▶  Girar'):local('▶  Move ruler','▶  Mover regla'));
   if(wheel)btn.closest('.wheel-box').classList.toggle('still',!on);
  }
  showControl();
 }
 async function position(mm){
  requested=mm;
  try{
   const values=await decodeFrame(mm);
   if(requested!==mm)return;
   tip=mm/10;activeGrid=values;
   delete coilLayers.potential;delete coilLayers.strength;
   if(!lineCache.has(mm))lineCache.set(mm,streamlines(traceLines(values,tip)));
   activePaths=lineCache.get(mm);
   for(const el of document.querySelectorAll('.coil-field')){
    const mode=el.dataset.field,group=el.querySelector('.flux-lines');
    if(group)group.innerHTML=activePaths;
    else el.querySelector('image').setAttribute('href',scalar(mode).url);
    el.querySelector('.plate-tip').setAttribute('transform','translate('+((tip-3)*13.2)+' 0)');
   }
   showControl();probe();
  }catch(e){
   if(!controlsReady)return;
   failed=true;autoMap=false;console.error(e);
   for(const el of document.querySelectorAll('.fem-controls'))el.remove();
  }
 }
 function tick(){
  clearTimeout(clockId);
  if(!armed||!autoMap||failed||document.hidden||!window.coilFrames||!window.DecompressionStream)return;
  clockId=setTimeout(async()=>{
   if(requested===90)dir=-1;if(requested===30)dir=1;
   await position(requested+dir);
   tick();
  },requested===30||requested===90?430:64);
 }
 for(const parent of [root,dialog]){
  parent.addEventListener('input',e=>{
   if(!e.target.matches('.ruler-mm'))return;
   const val=Number(e.target.value);
   autoMap=false;tick();position(val);updateButtons();
  });
  parent.addEventListener('keydown',e=>{if(e.target.matches('.ruler-mm')&&e.key.startsWith('Arrow'))e.stopPropagation()},true);
  parent.addEventListener('click',e=>{
   const t=e.target.closest('[data-run]');if(!t)return;
   if(t.dataset.run==='wheel')autoWheel=!autoWheel;
   else {autoMap=!autoMap;tick()}
   updateButtons();
  });
 }
 motionPref.addEventListener('change',e=>{autoWheel=autoMap=!e.matches;updateButtons();syncAnimations();tick()});


 const coilLayers={},colorTables={},rasterCache=new Map();
 // Both scalar fields use 16-bit samples. Keep the original rounding
 // (Uint8ClampedArray), including the saturated end of each color scale.
 function colorTable(key){
  if(colorTables[key])return colorTables[key];
  const field=key==='strength';
  const palette=coilFields[key].map(v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)));
  const bytes=new Uint8ClampedArray(65536*4);
  for(let k=0;k<65536;k++){
   const v=k/(field?100:65535);
   const idx=Math.min(1,field?Math.sqrt(v/100):v)*(palette.length-1);
   const n=Math.min(palette.length-2,Math.floor(idx)),t=idx-n;
   for(let i=0;i<3;i++)bytes[4*k+i]=palette[n][i]*(1-t)+palette[n+1][i]*t;
   bytes[4*k+3]=255;
  }
  return colorTables[key]=new Uint32Array(bytes.buffer);
 }
 function scalar(key){
  if(coilLayers[key])return coilLayers[key];
  const field=key==='strength',offset=field?N*N:0,scale=field?100:65535;
  const cacheKey=key+':'+(activeGrid?Math.round(tip*10):'initial');
  const data=activeGrid?null:atob(field?D.coil.norm:D.coil.phi);
  const values=new Float64Array(N*N);
  let url=rasterCache.get(cacheKey);
  const canvas=url?null:document.createElement('canvas');
  if(canvas)canvas.width=canvas.height=N;
  const ctx=canvas?.getContext('2d'),pixels=ctx?.createImageData(N,N);
  const output=pixels&&new Uint32Array(pixels.data.buffer);
  const colors=colorTable(key);
  for(let row=0;row<N;row++){
   const start=row*N,end=(N-1-row)*N;
   for(let col=0;col<N;col++){
    const k=start+col;
    const raw=activeGrid?activeGrid[k+offset]:data.charCodeAt(k*2)+256*data.charCodeAt(k*2+1);
    values[k]=raw/scale;
    if(output)output[end+col]=colors[raw];
   }
  }
  if(!url){
   ctx.putImageData(pixels,0,0);
   url=canvas.toDataURL();
   // At most two images per position, shared by the inline and enlarged plots.
   rasterCache.set(cacheKey,url);
  }
  return coilLayers[key]={data:values,url};
 }
 const plateX=x=>53+(x+10)*13.2,plateY=y=>16+(24-y)*13.2;
 function streamlines(paths){
   const X=plateX,Y=plateY;
   let a='';
    for(const [j,raw] of paths.entries()){
     const pts=raw.map(([x,y])=>[+X(x).toFixed(2),+Y(y).toFixed(2)]);
     a+=path(pts,'var(--field-ink)',1.46);
     const l=pts.length;
     if(l<9)continue;
     for(const part of l>99?[.28,.68]:[.44+(j%3)*.065]){
      const k=Math.round((l-1)*part),[x,y]=pts[k],[u,v]=pts[k-1],[m,n]=pts[k+1];
      const rad=Math.atan2(n-v,m-u);
      a+=`<g transform="translate(${x} ${y}) rotate(${rad*180/Math.PI})">${paint('M5 0L-3 -3.1L-2 0L-3 3.1Z','var(--field-ink)',.6,'var(--field-ink)')}</g>`;
     }
    }
   return a;
 }
 function fieldPanel(mode){
  const magnitude=mode==='strength',stream=mode==='lines';
  const name=magnitude?local('Electric field strength','Intensidad de campo eléctrico'):stream?local('Electric field lines','Líneas de campo eléctrico'):local('Electric potential','Potencial eléctrico');
  const sub=magnitude?local('P1 FEM · Normalized magnitude |E| / V₀','FEM P1 · Magnitud normalizada |E| / V₀'):stream?local('E = −∇V · Grounded ruler simulation','E = −∇V · Simulación con regla a tierra'):local('P1 FEM · Normalized potential V / V₀','FEM P1 · Potencial normalizado V / V₀');
  return plot(name,sub,id=>{
   const X=plateX,Y=plateY;
   let a='',srcColor=stream?'var(--conductor)':magnitude?'#050711':'#750501',barColor=stream?'var(--ruler)':magnitude?'#050711':'#2d1558';
   const clip=id+'-bounds';
   a+=`<defs><clipPath id="${clip}"><rect x="53" y="16" width="330" height="330" rx="2"/></clipPath></defs><g clip-path="url(#${clip})">`;
   if(stream){
    a+=rectangle(53,16,330,330,'var(--flow-paper)');
    if(!activePaths&&window.DecompressionStream)activePaths=streamlines(traceLines(scalar('potential').data,tip));
    a+='<g class="flux-lines">'+(activePaths||streamlines(D.coil.paths))+'</g>';
   }else{
    a+=`<image x="52.34" y="15.34" width="331.32" height="331.32" preserveAspectRatio="none" href="${scalar(mode).url}"/>`;
   }
   const edge=stream?'var(--field-ink)':'#ffffff80';
   const radius=2.25*13.2;

   // The circle and stem overlap through the small shoulders of the source geometry.
   const cy=Y(10.4),crossX=Math.sqrt(2.25**2-(12.25-10.4)**2);
   a+=paint(`M${X(-1.5)} ${Y(0)}V${cy}H${X(-crossX)}A${radius} ${radius} 0 1 1 ${X(crossX)} ${cy}H${X(1.5)}V${Y(0)}Z`,edge,stream?1.4:.8,srcColor);
   a+=`<g class="plate-tip" transform="translate(${(tip-3)*13.2} 0)">`+paint(`M${X(20)} ${Y(12.4)}H${X(3)}V${Y(10.7)}H${X(20)}`,edge,stream?1.4:.8,barColor)+'</g>';
   a+='</g>';
   const numbers=val=>String(val).replace('-','−');
   for(const val of [-10,-5,0,5,10,15])a+=line(X(val),346,X(val),352,mid,1.3)+S(X(val),370,numbers(val),'middle','tick',quiet,15);
   for(const val of [0,5,10,15,20])a+=line(47,Y(val),53,Y(val),mid,1.3)+S(42,Y(val)+5,numbers(val),'end','tick',quiet,15);
   a+=rowLabel(218,392,'x (cm)',quiet,16)+`<g transform="translate(15 181) rotate(-90)">${rowLabel(0,0,'y (cm)',quiet,16)}</g>`;
   if(stream){
    a+=rectangle(53,422,21,13,srcColor,1)+caption(82,434,local('Electrode','Electrodo'),ink,'start',16);
    a+=rectangle(211,422,21,13,barColor,1)+caption(240,434,local('Grounded ruler','Regla a tierra'),ink,'start',16);
   }else{
    const key=id+'-scale',pal=coilFields[mode];
    a+=`<defs><linearGradient id="${key}">${pal.map((col,i)=>`<stop offset="${i/(pal.length-1)}" stop-color="${col}"/>`).join('')}</linearGradient></defs>`;
    a+=rectangle(53,408,330,13,'url(#'+key+')',1);
    for(let i=0;i<=5;i++){
     const val=magnitude?(i===5?'≥100':i*i*4):num(i/5,1);
     a+=line(53+66*i,421,53+66*i,427,mid,1.2)+S(53+66*i,445,val,'middle','tick',quiet,14);
    }
    a+=rowLabel(218,469,magnitude?'|E| / V₀  (m⁻¹)':'V / V₀',ink,16);
   }
   a+=`<g class="field-cursor" style="display:none" pointer-events="none">${dot(0,0,7,'none','#121212',4)+dot(0,0,7,'none','white',2)+dot(0,0,2,'white','#111',.8)}</g>`;
   const label=stream?local('Coordinates in the plane','Coordenadas en el plano'):magnitude?'|E| / V₀':'V / V₀';
   const hint=local('Move the pointer, tap or use the arrow keys to sample the field','Mueve el cursor, toca un punto o usa las flechas para consultar el campo');
   return `<div class="coil-field" data-field="${mode}" tabindex="0" role="group" aria-label="${name}. ${hint}" title="${hint}">${wrap(a,name,420,478)}<div class="coil-reading"><span>${label}</span><span class="coil-value"></span></div></div>`;
  });
 }
 let probeX=4.5,probeY=15;
 function probe(x=probeX,y=probeY){
  const u=Math.round((x+10)*10),v=Math.round((y+1)*10),i=v*251+u;
  x=probeX=Math.round(u-100)/10;y=probeY=Math.round(v-10)/10;
  const src=(x*x+(y-12.25)**2<=2.25**2)||(Math.abs(x)<=1.5&&y>=0&&y<=10.4);
  const ruler=x>=tip&&y>=10.7-1e-6&&y<=12.4+1e-6;
  for(const el of document.querySelectorAll('.coil-field')){
   const cursor=el.querySelector('.field-cursor');
   cursor.style.display='inline';cursor.setAttribute('transform',`translate(${plateX(x)},${plateY(y)})`);
   const mode=el.dataset.field;
   el.querySelector('.coil-value').textContent=mode==='lines'?`x ${num(x,1)} · y ${num(y,1)} cm`:
     mode==='strength'?(src||ruler?'Conductor':num(scalar(mode).data[i],2)+' m⁻¹'):num(scalar(mode).data[i],3);
  }
 }
 for(const area of [root,dialog]){
  area.addEventListener('keydown',event=>{
   const tile=event.target.closest('.coil-field');if(!tile)return;
   const step=event.shiftKey?1:.1;
   const dir={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowDown:[0,-step],ArrowUp:[0,step]}[event.key];
   if(!dir)return;
   event.preventDefault();event.stopPropagation();
   probe(Math.min(15,Math.max(-10,probeX+dir[0])),Math.min(24,Math.max(-1,probeY+dir[1])));
  },true);
  const inspect=event=>{
   const svg=event.target.closest('.coil-field > svg');if(!svg)return;
   const {x,y}=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
   if(x<53||x>383||y<16||y>346)return;
   probe((x-53)/13.2-10,24-(y-16)/13.2);
  };
  area.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)inspect(e)});
  area.addEventListener('click',e=>{inspect(e);if(e.target.closest('.coil-field'))e.target.closest('.coil-field').focus({preventScroll:true})});
 }


 // Chapter 3, 05B. Only the two annotated energies are numerical observations
 // from the example. The surface between them is an illustrative interpolation.
 const snapshots=[[2.02,.34],[1.03,.97],[.59,1.52],[.40,1.87],[.29,2.12]];
 const fitViews=new Map();
 const fitState={active:!motionPref.matches,elapsed:motionPref.matches?10800:0,frame:null,stamp:0,stage:motionPref.matches?4:0};
 const fitPoint=(x,y,z=0)=>[67+376*x+112*y,321+38*x-111*y-93*z];
 function landscape(){
  const title=local('Energy landscape','Paisaje energético');
  return plot(title,local('Illustrative example · Four updates favoring A','Ejemplo ilustrativo · Cuatro ajustes a favor de A'),()=>{
   let axes='';
   for(let i=0;i<=10;i++){
    const t=i/10;
    axes+=line(...fitPoint(t,0),...fitPoint(t,1),grid,1.25)+line(...fitPoint(0,t),...fitPoint(1,t),grid,1.25);
   }
   for(const z of [0,1,2]){
    const pt=fitPoint(0,0,z);
    axes+=path([pt,fitPoint(0,1,z),fitPoint(1,1,z)],grid,1.35)+line(pt[0]-6,pt[1],...pt,mid,1.4)+caption(pt[0]-12,pt[1]+5,z,mid,'end',17);
   }
   axes+=path([fitPoint(0,0,2.7),fitPoint(0,0),fitPoint(1,0),fitPoint(1,1)],mid,1.7);
   axes+=`<g transform="translate(24 195) rotate(-90)">${rowLabel(0,0,local('Energy','Energía'),ink,19)}</g><g transform="translate(246 376) rotate(5.8)">${rowLabel(0,0,local('Dimension 1','Dimensión 1'),ink,19)}</g><g transform="translate(523 335) rotate(-44.7)">${rowLabel(0,0,local('Dimension 2','Dimensión 2'),ink,19)}</g>`;
   const markers=['A','B'].map((code,i)=>{
    const c=i?orange:teal,dx=i?50:-44;
    return `<g class="fit-marker">${line(0,0,dx*.54,-19,paper,5)}${line(0,0,dx*.54,-19,c,2.3)}
      ${dot(0,0,9,'#16213266','white',2)+dot(0,0,7.2,i?'#dd6017':'#00867f','white',1.7)}
      ${framed(dx-44,-44,88,34,c,6,paper)}${rowLabel(dx,-21,code,c,18)}</g>`;
   }).join('');
   const left=local('Start','Inicio'),right=local('Step 4','Ajuste 4');
   return `<div class="energy-fit"><div class="fit-heading"><strong></strong><button type="button" class="fit-toggle"></button></div>
    <div class="fit-plot">${wrap(axes,title,600,400)}<canvas width="1320" height="880" aria-hidden="true"></canvas>${wrap(markers,local('Illustrative energy of A and B','Energía ilustrativa de A y B'),600,400)}</div>
    <div class="fit-metrics"><div>${local('Lower energy','Menor energía')}<strong></strong></div><div>${local('Probability of A','Probabilidad de A')}<strong></strong></div><div>${local('Loss','Pérdida')}<strong></strong></div></div>
    <div class="fit-control"><input class="fit-slider" aria-label="${local('Training step','Paso de ajuste')}" type="range" min="0" max="4" step="1" value="0"><div aria-hidden="true"><span>${left}</span><span>1</span><span>2</span><span>3</span><span>${right}</span></div></div></div>`;
  });
 }
 const wavePalette=[[19,64,122],[8,125,173],[35,178,182],[103,207,175],[193,224,148],[252,221,120],[251,158,76],[204,80,55]];
 const fitColors=Array.from({length:301},(_,k)=>{
  const v=k*(wavePalette.length-1)/300,i=Math.min(Math.floor(v),wavePalette.length-2);
  return 'rgb('+wavePalette[i].map((a,j)=>Math.round(a+(wavePalette[i+1][j]-a)*(v-i))).join(',')+')';
 });
 function fitValues(stage){
  const j=Math.min(3,Math.floor(stage)),t=stage-j;
  const [ea,eb]=snapshots[j].map((a,i)=>a+(snapshots[j+1][i]-a)*t);
  const fraction=(2.02-ea)/1.73,other=(eb-.34)/1.78;
  const A=[.199-.024*fraction,.66-.37*fraction,ea],B=[.847-.008*other,.215+.48*other,eb];
  return {A,B};
 }
 // Fixed projection and base energy. The two centers and their energies
 // still change at every step. Reuse the row buffers across all frames.
 let mesh;
 function buildMesh(){
  const nx=66,ny=46;
  const base=(x,y)=>1.09+.19*Math.cos(x*4*Math.PI+.6)*Math.sin(y*2*Math.PI)+.16*Math.sin(x*7.1+y*4.2)+.18*y;
  const X=Float64Array.from({length:nx+1},(_,i)=>i/nx);
  const Y=Float64Array.from({length:ny+1},(_,j)=>j/ny);
  const rows=Array.from(Y,y=>{
   const x0=Float64Array.from(X,x=>67+376*x+112*y);
   const y0=Float64Array.from(X,x=>321+38*x-111*y);
   return {x0,y0,base:Float64Array.from(X,x=>base(x,y)),z:new Float64Array(nx+1),y:new Float64Array(nx+1)};
  });
  return {nx,ny,X,Y,rows,base,ax:new Float64Array(nx+1),bx:new Float64Array(nx+1)};
 }
 function surfaceMesh(canvas,A,B){
  if(!mesh)mesh=buildMesh();
  const {nx,ny,X,Y,rows,base,ax,bx}=mesh;
  const ctx=canvas.getContext('2d');
  ctx.setTransform(canvas.width/600,0,0,canvas.height/400,0,0);
  ctx.clearRect(0,0,600,400);
  const overlap=Math.exp(-8.5*(A[0]-B[0])**2-5*(A[1]-B[1])**2);
  const da=A[2]-base(A[0],A[1]),db=B[2]-base(B[0],B[1]);
  const alpha=(da-overlap*db)/(1-overlap**2),beta=db-overlap*alpha;
  for(let i=0;i<=nx;i++){
   ax[i]=-8.5*(X[i]-A[0])**2;bx[i]=-8.5*(X[i]-B[0])**2;
  }
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let j=ny;j>=0;j--){
   const front=rows[j],ay=5*(Y[j]-A[1])**2,by=5*(Y[j]-B[1])**2;
   for(let i=0;i<=nx;i++){
    const z=Math.max(.035,front.base[i]+alpha*Math.exp(ax[i]-ay)+beta*Math.exp(bx[i]-by));
    front.z[i]=z;front.y[i]=front.y0[i]-93*z;
   }
   if(j===ny)continue;
   const back=rows[j+1],grad=ctx.createLinearGradient(front.x0[0],0,front.x0[nx],0);
   ctx.beginPath();
   for(let i=0;i<=nx;i++){
    grad.addColorStop(i/nx,fitColors[Math.min(300,Math.round(65*(front.z[i]+back.z[i])))]);
    ctx.lineTo(front.x0[i],front.y[i]);
   }
   for(let i=nx;i>=0;i--)ctx.lineTo(back.x0[i],back.y[i]);
   ctx.closePath();ctx.fillStyle=ctx.strokeStyle=grad;ctx.lineWidth=1.12;ctx.fill();ctx.stroke();
   ctx.beginPath();
   if(j%2===0)for(let i=0;i<=nx;i++)ctx.lineTo(back.x0[i],back.y[i]);
   for(let i=0;i<=nx;i+=2){ctx.moveTo(front.x0[i],front.y[i]);ctx.lineTo(back.x0[i],back.y[i])}
   ctx.strokeStyle='rgba(8,46,73,.32)';ctx.lineWidth=.76;ctx.stroke();
  }
 }
 function textIfDifferent(el,value){
  if(el.textContent!==value)el.textContent=value;
 }
 function drawFit(el,stage,full=false){
  const {A,B}=fitValues(stage),ea=A[2],eb=B[2];
  const p=1/(1+Math.exp(ea-eb));
  const label=stage===0?local('Initial state','Estado inicial'):local('Step ','Ajuste ')+Math.ceil(stage)+local(' of 4',' de 4');
  textIfDifferent(el.querySelector('.fit-heading strong'),label);
  const slider=el.querySelector('.fit-slider');
  slider.value=Math.round(stage);slider.setAttribute('aria-valuetext',label);
  const metric=el.querySelectorAll('.fit-metrics strong');
  textIfDifferent(metric[0],ea<eb?'A':ea>eb?'B':'A = B');
  metric[0].style.color=ea<eb?teal:orange;
  textIfDifferent(metric[1],num(100*p,1)+'%');textIfDifferent(metric[2],num(-Math.log(p),2));
  const btn=el.querySelector('.fit-toggle');
  textIfDifferent(btn,fitState.active?local('Ⅱ  Pause','Ⅱ  Pausar'):stage===4?local('↻  Replay','↻  Repetir'):local('▶  Play','▶  Reproducir'));
  btn.setAttribute('aria-pressed',String(fitState.active));
  el.querySelectorAll('.fit-marker').forEach((g,i)=>{
   const data=i?B:A;
   const [x,y]=fitPoint(...data);
   g.setAttribute('transform',`translate(${x} ${y})`);
   textIfDifferent(g.querySelector('text'),(i?'B  ':'A  ')+num(data[2],2));
  });
  if(full||el.dataset.fitStage!==String(stage)){
   surfaceMesh(el.querySelector('canvas'),A,B);
   el.dataset.fitStage=stage;
  }
 }
 function refreshFit(){
  for(const el of fitViews.keys())if(el.isConnected)drawFit(el,fitState.stage);
 }
 const fitVisible=el=>!document.hidden&&el.isConnected&&!el.closest('[inert]')&&!!el.closest('dialog')===dialog.open&&fitViews.get(el);
 function stepFit(now){
  fitState.frame=null;
  if(!fitState.active||![...fitViews.keys()].some(fitVisible)){fitState.stamp=0;return}
  const elapsed=fitState.stamp?now-fitState.stamp:0;
  if(!fitState.stamp||elapsed>=32){
   fitState.stamp=now;
   fitState.elapsed=(fitState.elapsed+Math.min(100,elapsed))%13700;
   const u=Math.max(0,Math.min(4,(fitState.elapsed-1500)/2450)),j=Math.floor(u),t=Math.min(1,(u-j)/.7);
   const stage=j+t*t*(3-2*t);
   if(stage!==fitState.stage){
    fitState.stage=stage;
    for(const el of fitViews.keys())if(fitVisible(el))drawFit(el,stage);
   }
  }
  fitState.frame=requestAnimationFrame(stepFit);
 }
 function playLandscape(){
  for(const el of fitViews.keys())if(!el.isConnected){watchFit.unobserve(el);fitViews.delete(el)}
  const run=fitState.active&&[...fitViews.keys()].some(fitVisible);
  if(run&&fitState.frame===null)fitState.frame=requestAnimationFrame(stepFit);
  if(!run&&fitState.frame!==null){cancelAnimationFrame(fitState.frame);fitState.frame=null;fitState.stamp=0}
 }
 const watchFit=new IntersectionObserver(changes=>{
  for(const e of changes)if(fitViews.has(e.target)){
   fitViews.set(e.target,e.isIntersecting&&e.intersectionRatio>.09);
   if(fitVisible(e.target))drawFit(e.target,fitState.stage);
  }
  playLandscape();
 },{threshold:[0,.10]});
 function registerLandscapes(){
  for(const el of document.querySelectorAll('.energy-fit')){
   if(!fitViews.has(el)){
    fitViews.set(el,false);watchFit.observe(el);drawFit(el,fitState.stage,true);
   }
  }
  playLandscape();
 }
 function chooseFit(stage,active){
  fitState.stage=stage;fitState.elapsed=stage===0?0:1500+2450*stage-700;
  fitState.active=active;fitState.stamp=0;refreshFit();playLandscape();
 }
 for(const parent of [root,dialog]){
  parent.addEventListener('input',e=>{if(e.target.matches('.fit-slider'))chooseFit(+e.target.value,false)});
  parent.addEventListener('click',e=>{
   if(!e.target.closest('.fit-toggle'))return;
   if(!fitState.active&&fitState.stage===4){chooseFit(0,true);return}
   fitState.active=!fitState.active;refreshFit();playLandscape();
  });
 }
 motionPref.addEventListener('change',e=>chooseFit(e.matches?4:0,!e.matches));
 dialog.addEventListener('close',()=>{refreshFit();playLandscape()});


 function originalPaths(){
  const title=local('Energy landscape','Paisaje energético');
  return plot(title,local('Illustrative surface · Two paths from one starting point','Superficie conceptual · Dos rutas desde un punto de partida'),id=>{
   const val=(x,y)=>(x*x-1)**2+.30*x+y*y;
   const lo=-1.58,hi=1.54,start=-.64,end=1.55;
   const round=x=>Math.round(x*10)/10;
   const point=(u,v,z=val(u,v))=>{
    const a=(u-lo)/(hi-lo),b=(v-start)/(end-start);
    return [round(74+358*a+94*b),round(389+42*a-131*b-(z+.57)*43)];
   };
   const stops=[[-.32,[37,43,109]],[.22,[29,96,168]],[.72,[16,153,183]],[1.16,[45,199,167]],[2,[168,226,131]],[2.65,[255,220,96]],[3.3,[255,150,62]],[4.4,[220,74,64]],[5.3,[177,50,98]]];
   function scale(z){
    let k=1;while(k<stops.length-1&&stops[k][0]<z)k++;
    const [a,c]=stops[k-1],[b,d]=stops[k],f=Math.min(1,Math.max(0,(z-a)/(b-a)));
    return 'rgb('+c.map((x,j)=>Math.round(x+(d[j]-x)*f)).join(',')+')';
   }
   let p='';
   for(const z of [0,1,2,3,4])p+=path([point(lo,start,z),point(lo,end,z),point(hi,end,z)],grid,1.2);
   for(const x of [-1,0,1]){
    const a=point(x,start,-.57);
    p+=path([a,point(x,end,-.57)],grid,1.3)+caption(a[0],a[1]+23,num(x),quiet,'middle');
   }
   for(const z of [0,2,4]){
    const [x,y]=point(lo,start,z);
    p+=caption(x-15,y+5,z,quiet,'end')+line(x-8,y,x,y,mid);
   }
   for(const v of [0,1]){
    const [x,y]=point(hi,v,-.57);
    p+=caption(x+19,y+9,v,quiet,'middle');
   }
   p+=path([point(lo,start,4.5),point(lo,start,-.57),point(hi,start,-.57),point(hi,end,-.57)],mid,1.6);
   p+=`<g transform="translate(22 287) rotate(-90)">${caption(0,0,local('Energy','Energía'),ink,'middle',19)}</g><g transform="translate(243 468) rotate(6.7)">${caption(0,0,local('Dimension 1','Dimensión 1'),ink,'middle',19)}</g><g transform="translate(540 425) rotate(-48)">${caption(0,0,local('Dimension 2','Dimensión 2'),ink,'middle',19)}</g>`;
   // Project cross-sections back-to-front, with a continuous height palette.
   const n=68,m=36,ux=i=>lo+i*(hi-lo)/n,vy=j=>start+j*(end-start)/m;
   const row=j=>Array.from({length:n+1},(_,i)=>point(ux(i),vy(j)));
   for(let j=m-1;j>=0;j--){
    const r=row(j),s=row(j+1);
    let stops='';
    for(let i=0;i<=n;i++)stops+=`<stop offset="${i/n}" stop-color="${scale(val(ux(i),vy(j+.5)))}"/>`;
    const key='well-'+id+'-'+j;
    p+=`<defs><linearGradient id="${key}">${stops}</linearGradient></defs>`;
    const poly=r.concat(s.slice().reverse()).map(x=>x.join(',')).join(' ');
    p+=`<polygon points="${poly}" stroke-width="1.2" stroke="url(#${key})" fill="url(#${key})"/>`;
    if(j%2===0)p+=path(r,'#ffffff73',.85);
    for(let i=0;i<=n;i+=2)p+=line(...s[i],...r[i],'#ffffff83',.8);
   }
   D.routes.forEach((route,i)=>{
    const points=route.map(([u,v])=>point(u,v)),col=i?'#c9420b':'#14233e';
    p+=path(points,'#fff',6.8)+path(points,col,3.6)+dot(...points.at(-1),5.4,col,'white',2);
    const j=i?10:4,[x,y]=points[j],[l,h]=points[j+1];
    p+=at(x,y,`<g transform="rotate(${Math.atan2(h-y,l-x)*180/Math.PI})">${paint('M6 0L-6 -5L-6 5Z','#fff',1,col)}</g>`);
    const u=170+i*164;
    p+=line(u,37,u+38,37,'white',6)+line(u,37,u+38,37,col,3.3)+caption(u+48,43,local('Path ','Ruta ')+(i+1),ink,'start',17);
   });
   p+=dot(...point(.35,1.4),5.5,'white','#203150',2);
   return wrap(p,title,595,510);
  });
 }

 // Start the example where it is read. All text remains in the layout, including
 // during typing, and is available immediately when the animation is disabled.
 const chats=new Map();
 function startChat(el){
  const animations=[];
  const showAfter=(node,seconds)=>{
   const start=seconds/15;
   animations.push(node.animate([
    {opacity:0,offset:0},{opacity:0,offset:start},{opacity:1,offset:start+.009},
    {opacity:1,offset:.985},{opacity:0,offset:1}
   ],{duration:15000,iterations:Infinity}));
  };
  for(const part of el.querySelectorAll('.typed-letter,.report-row'))showAfter(part,parseFloat(part.style.getPropertyValue('--at')));
  animations.push(el.querySelector('.typing').animate([{opacity:1,offset:0},{opacity:1,offset:.052},{opacity:0,offset:.061},{opacity:0,offset:1}],{duration:15000,iterations:Infinity}));
  return animations;
 }
 const watchChats=new IntersectionObserver(changes=>{
  for(const event of changes){
   const state=chats.get(event.target);
   if(state)state.visible=event.isIntersecting&&event.intersectionRatio>=.12;
  }
  syncChats();
 },{threshold:[0,.12]});
 function syncChats(){
  for(const [el,state] of chats){
   const mounted=el.isConnected;
   const dialogHere=!!el.closest('dialog');
   const run=mounted&&effects.jstars&&state.visible&&!document.hidden&&dialogHere===dialog.open&&!el.closest('[inert]');
   if(run&&!state.animations&&el.animate)state.animations=startChat(el);
   if(!run&&state.animations){
    for(const animation of state.animations)animation.cancel();
    state.animations=null;
   }
   if(!mounted){watchChats.unobserve(el);chats.delete(el)}
  }
 }
 function registerChats(){
  for(const el of document.querySelectorAll('.chat-example')){
   if(!chats.has(el)){
    chats.set(el,{visible:false,animations:null});
    watchChats.observe(el);
   }
  }
  syncChats();
 }


 const effects={jstars:!motionPref.matches,sccc:!motionPref.matches};
 function refreshEffects(){
  registerChats();registerLandscapes();
  for(const [key,enabled] of Object.entries(effects)){
   for(const pane of document.querySelectorAll('[data-study="'+key+'"],.plot-modal [data-chart^="'+key+'"]'))
    pane.toggleAttribute('data-static-motion',!enabled);
   for(const b of document.querySelectorAll('[data-effect="'+key+'"]')){
    b.textContent=enabled?local('Ⅱ  Pause animation','Ⅱ  Pausar animación'):local('▶  Animate','▶  Animar');
    b.setAttribute('aria-pressed',String(enabled));
   }
  }
 }
 for(const area of [root,dialog])area.addEventListener('click',e=>{
  const button=e.target.closest('[data-effect]');if(!button)return;
  const name=button.dataset.effect;effects[name]=!effects[name];refreshEffects();
 });
 motionPref.addEventListener('change',e=>{effects.sccc=effects.jstars=!e.matches;refreshEffects()});
 function content(it,key,modal=false){
  const name=key.replace(/\d+$/,'');
  const control=(name==='jstars'||(name==='sccc'&&(modal||key==='sccc1')))?`<button type="button" class="study-motion" data-effect="${name}"></button>`:'';
  return `<div class="plot-source">${it.source}${control}</div><div class="plot-body" data-chart="${key}">${it.draw((modal?'large':'small')+key)}</div>`;
 }
 function drawStudy(deck){
   const study=deck.dataset.study,card=deck.closest('article'),images=card.querySelector('.method-images');
   if(images&&study!=='jstars'){
    let btn=card.querySelector('.view-method');
    if(!btn){btn=document.createElement('button');btn.className='view-method';btn.type='button';card.querySelector('.mt-reference').append(btn)}
    const label=study==='symmetry'?local('Satellite imagery','Imágenes satelitales'):study==='tesla'?local('Experiment and method','Experimento y método'):study==='energy'?local('Equipment and method','Equipo y método'):local('View method','Ver metodología');
    btn.innerHTML=image+label;
    btn.onclick=()=>{
     const gallery=images.cloneNode(true);gallery.hidden=false;gallery.dataset.mode=study;
     for(const img of gallery.querySelectorAll('img'))img.loading='eager';
     open(head(label)+gallery.outerHTML+(study==='undergraduate'?thesisData():''));
    };
   }
   deck.innerHTML=studies[study]().map((it,n)=>{
    const key=study+n;items.set(key,it);
    const action=local('Enlarge','Ampliar')+' · '+it.title;
    return `<figure class="research-chart"><figcaption><span class="plot-letter" aria-hidden="true">${String.fromCharCode(65+n)}</span>${it.title}<button class="plot-pop" type="button" aria-label="${action}" title="${action}" data-pop="${key}">${expand}</button></figcaption>${content(it,key)}</figure>`;
   }).join('');
   if(study==='tesla'){deck.insertAdjacentHTML('beforeend',controls());probe()}
   if(study==='jstars'||study==='phd'||study==='sccc')refreshEffects();
   if(study==='symmetry'||study==='tesla')updateButtons();
   if(study==='undergraduate'){showBusRow();refreshMotion()}
   syncAnimations();
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-pop]');if(!b)return;
  const key=b.dataset.pop,it=items.get(key);
  const previous=key==='phd0'?`<div class="research-chart route-comparison"><figcaption>${local('Two paths on a fixed surface','Dos rutas en una superficie fija')}</figcaption>${content(originalPaths(),'fixedRoutes',true)}</div>`:'';
  open(head(it.title)+`<div class="research-chart">${content(it,key,true)}</div>`+previous);
 });
 window.addEventListener('resize',showBusRow);
 // Keep the text of every milestone in the document. Draw its figures once
 // per language, when selected or when it is the next likely destination.
 const drawn=new WeakMap();
 const ready=new Map();
 function imagesFor(study,priority='low'){
  if(!ready.has(study)){
   const files=studyArtwork[study]||[];
   const images=files.map(file=>document.querySelector('img[data-file="'+file+'"]'));
   for(const img of images){img.fetchPriority=priority;img.loading='eager'}
   ready.set(study,Promise.allSettled(images.map(img=>img.decode())));
  }
  return ready.get(study);
 }
 function mount(deck,priority='low'){
  if(!deck||drawn.get(deck)===document.documentElement.lang)return;
  const study=deck.dataset.study;
  const paint=()=>{
   const lang=document.documentElement.lang;
   if(drawn.get(deck)===lang)return;
   drawStudy(deck);drawn.set(deck,lang);
   if(study==='tesla'&&deck===activeDeck)loadFrames('high');
  };
  const images=imagesFor(study,priority);
  if(study==='tesla'&&!D.coil){
   prepareField(priority).then(paint,()=>{initialLoad=null});
  }else if(study==='jstars'&&!drawn.has(deck)){
   images.then(paint);
  }else paint();
 }
 let activeDeck,nearTimeline=false,prepareTimer,warmTimer;
 // After the active mosaic and its neighbors are ready, warm the remaining
 // still assets at low priority. Never start the full sweep just for this.
 function warmStillImages(){
  if(!nearTimeline||document.hidden||navigator.connection?.saveData)return;
  if(activeDeck===plateView&&window.coilFrames?.length!==61)return;
  for(const study of Object.keys(studyArtwork))imagesFor(study);
 }
 const active=()=>entries.find(deck=>!deck.closest('[inert]'))||entries[0];
 function prepareNeighbors(){
  clearTimeout(prepareTimer);clearTimeout(warmTimer);
  if(!nearTimeline||document.hidden||navigator.connection?.saveData)return;
  const deck=activeDeck;
  imagesFor(deck.dataset.study).then(()=>{
   if(activeDeck!==deck||!nearTimeline)return;
   clearTimeout(prepareTimer);
   prepareTimer=setTimeout(()=>{
    if(document.hidden||activeDeck!==deck||!nearTimeline)return;
    const i=entries.indexOf(deck),n=entries.length;
    mount(entries[(i+1)%n]);
    mount(entries[(i+n-1)%n]);
    if(deck.dataset.study==='jstars'&&!motionPref.matches)loadFrames('low');
    warmTimer=setTimeout(warmStillImages,1150);
   },240);
  });
 }
 function selectStudy(){
  activeDeck=active();
  mount(activeDeck,'high');
  if(activeDeck===plateView&&D.coil)loadFrames('high');
  prepareNeighbors();
 }
 const nearby=new IntersectionObserver(([e])=>{
  nearTimeline=e.isIntersecting;
  prepareNeighbors();
 },{rootMargin:'260px 0px'});
 nearby.observe(root);
 const anticipate=e=>{
  const target=e.target.closest('[data-point]');
  if(target)mount(entries[Number(target.dataset.point)],'high');
 };
 root.addEventListener('pointerover',anticipate,{passive:true});
 root.addEventListener('focusin',anticipate);
 root.addEventListener('study-change',selectStudy);
 document.addEventListener('visibilitychange',prepareNeighbors);
 selectStudy();
})();
