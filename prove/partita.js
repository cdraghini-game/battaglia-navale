// Battaglia navale: partite intere con un tabellone e più telefoni, rete finta.  node prove/partita.js [1|2|3|4], anche insieme   (le foto vanno nella cartella OUT)
// Controlla che ogni colpo dica il vero, che le flotte siano regolari, che nessuna nave segreta passi in rete e che tutti gli schermi dicano la stessa cosa.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),OUT=process.env.OUT||require('os').tmpdir();
const src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),URL0='https://x.github.io/battaglia/',A={'access-control-allow-origin':'*'},ko=(c,m)=>{if(!c)throw Error(m)};
(async()=>{const b=await chromium.launch(),errs=[];let maxB=0,post=0;
const SOLO=+process.argv[2]||0;for(const [G,N,sp,col] of [[1,2,0,3],[2,4,1,3],[3,8,1,3],[4,3,1,1]].filter(x=>!SOLO||x[0]===SOLO)){
 const msgs={};let t=0;
 const pag=async(url,vp)=>{const c=await b.newContext({viewport:vp,hasTouch:true,reducedMotion:'reduce'});await c.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith(URL0))return /\.(png|webmanifest)$/.test(u)?r.abort():r.fulfill({body:src,contentType:'text/html'});if(/fonts\.g/.test(u))return r.continue();
  const h=u.match(/^https:\/\/(ntfy[^/]*)\/([^/?]+)/);if(!h)return r.abort();const k=h[0];
  if(r.request().method()==='POST'){post++;const d=r.request().postData();maxB=Math.max(maxB,Buffer.byteLength(d));(msgs[k]=msgs[k]||[]).push(JSON.stringify({id:'m'+(++t),event:'message',message:d}));return r.fulfill({body:'{}',headers:A})}
  if(u.includes('/json'))return r.fulfill({body:(msgs[k]||[]).join('\n'),headers:A});
  return r.fulfill({body:'retry: 150\n\n'+(msgs[k]||[]).map(x=>'data: '+x+'\n\n').join(''),headers:{...A,'content-type':'text/event-stream'}})});
  const p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
 const foto=(p,n,f)=>p.screenshot({path:`${OUT}/b${G}-${n}.png`,fullPage:!!f});
 const tv=await pag(URL0,{width:1280,height:720});if(G===1)await foto(tv,'home');await tv.click('[data-a=apri]');const code=await tv.evaluate(()=>S.code);
 const nomi=['Marta','Ugo','Nonna Pina','Luca','Zio Alfredo','Bea','Gio','Massimiliano X'].slice(0,N),tel=[];
 for(const n of nomi.slice(0,4)){const p=await pag(URL0+'#'+code,{width:390,height:844});if(G===1&&n==='Marta')await foto(p,'entra');await p.fill('[name=n]',n);await p.click('form button');tel.push(p)}
 await tv.waitForFunction(n=>ids().length===n,tel.length);for(const [k,n] of nomi.slice(4).entries())await tv.evaluate(([n,i])=>ricevi({k:'j',i,n,t:1}),[n,'BOT'+(100+k)]);
 await tv.waitForFunction(n=>ids().length===n,N);await tv.click(`[data-sp="${sp}"]`);await tv.selectOption('#oc',String(col));await foto(tv,'sala');await tv.evaluate(()=>{RIT=.02});
 const pronti=async()=>{const ts=await tv.evaluate(()=>S.ts);for(const p of tel)await p.waitForFunction(t=>S&&S.ts>=t&&visto&&visto.ts>=t,ts)};
 const segreto=async()=>{for(const m of Object.values(msgs).flat()){const s=JSON.parse(JSON.parse(m).message);ko(!('H' in s)&&!('nv' in s)&&!('so' in s),'segreti in rete')}};
 await tv.click('[data-a=inizia]');await pronti();
 // schierare: trascinare, girare, mescolare; la flotta resta sempre regolare
 const p0=tel[0];await p0.waitForSelector('#schiera');await p0.evaluate(()=>{schiera.nv=S.l===10?[[0,0],[20,0],[40,0],[60,0],[80,0]]:[[0,0],[16,0],[32,0],[48,0]];ridis()});
 const box=await p0.locator('#schiera').boundingBox(),L=await p0.evaluate(()=>S.l),u=box.width/(L+1),pt=(x,y)=>[box.x+(x+1.4)*u,box.y+(y+1.4)*u];
 const trascina=async(a,z)=>{await p0.mouse.move(...pt(...a));await p0.mouse.down();await p0.mouse.move(...pt((a[0]+z[0])/2,(a[1]+z[1])/2));await p0.mouse.move(...pt(...z));await p0.mouse.up()};
 await trascina([1,0],[3,0]);ko(await p0.evaluate(()=>schiera.nv[0][0])===2,'non si trascina');
 await trascina([3,0],[3,2]);ko(await p0.evaluate(()=>schiera.nv[0][0])===2,'le navi si toccano');
 const ult=(L===10?8:6);await p0.mouse.click(...pt(1,ult));ko(await p0.evaluate(()=>{const v=schiera.nv[schiera.nv.length-1];return valida(schiera.nv,S.l)&&v[1]===1}),'non gira');
 await foto(p0,'schiera');await p0.click('[data-a=mescola]');ko(await p0.evaluate(()=>valida(schiera.nv,S.l)),'mescola');
 for(const p of tel.slice(0,-1))await p.click('[data-a=pronti]');await tv.waitForFunction(n=>Object.keys(H.nv).length===n,tel.length-1);await foto(tv,'schierano');
 await tel[tel.length-1].click('[data-a=pronti]');if(N>4)await tv.waitForFunction(()=>Object.keys(H.nv).length===4),await tv.click('[data-a=salta]');
 await tv.waitForFunction(()=>S.f==='gioco');
 const sor={};let giro=0,foto1=0;
 while(await tv.evaluate(()=>S.f)==='gioco'){giro++;ko(giro<150,'non finisce');await pronti();const T=await tv.evaluate(()=>({r:S.r,z:S.z,b:S.b,nb:S.nb}));
  for(const [x,p] of tel.entries()){for(let i=0;i<3&&await p.locator('.ov [data-a=chiudi]').count();i++){if(G===2||G===3)await foto(p,'finestra'+x);await p.click('.ov [data-a=chiudi]')}
   ko(JSON.stringify(await p.evaluate(()=>[S.b,S.r,S.a]))===JSON.stringify(await tv.evaluate(()=>[S.b,S.r,S.a])),'schermi diversi');
   ko(JSON.stringify(await p.evaluate(()=>miaFlotta(mio())))===JSON.stringify(await tv.evaluate(x=>H.nv[x],x)),'flotta diversa sul telefono');
   if((T.z[x]||{}).c){await foto(p,'cacca');const n=await p.evaluate(()=>cacche.length);await p.locator('.cacca').first().click({force:true});ko(await p.evaluate(()=>cacche.length)<=n,'cacca');await p.evaluate(()=>{cacche=[];disegna()})}
   // tira quasi sempre dove c'è qualcosa, altrimenti la partita è troppo lunga
   const mosse=await tv.evaluate(x=>{const n=quanti(x),nav=[],acq=[];nemici(x).forEach(t=>ignote(t).forEach(c=>(H.nv[t].some((v,i)=>celle(v,tipi(S.l)[i][0],S.l).includes(c))?nav:acq).push([t,c])));mescola(nav);mescola(acq);const o=[];for(let i=0;i<n;i++)o.push((rnd(3)===0&&nav.length||!acq.length?nav:acq).pop());return o},x);
   for(const [t,c] of mosse){if(await p.locator(`[data-t="${t}"]`).count())await p.click(`[data-t="${t}"]`);
    await p.evaluate(()=>{cacche=[];disegna()});await p.locator(`#attacco [data-c="${c}"]`).click()}
   if(giro===4&&x===0)await foto(p,'mira',1);
   if(x===0&&T.nb.length&&!foto1++){await foto(tv,'nebbia')}
   if(giro===4&&x===1&&N>2)await foto(tv,'attesa');
   await p.click('[data-a=fuoco]')}
  if(N>4){await tv.waitForFunction(r=>film||S.r>r||Object.keys(H.t).length>=4,T.r);if(await tv.evaluate(r=>S.r===r&&!film,T.r))await tv.click('[data-a=salta]')}
  if(giro===4){await tv.evaluate(()=>{RIT=1});await tv.waitForFunction(()=>film&&film.c);await foto(tv,'film');await tv.evaluate(()=>{RIT=.02})}
  await tv.waitForFunction(r=>S.r>r&&!film,T.r);
  const R=await tv.evaluate(()=>({c:S.c,ok:H.nv&&ids().every((_,x)=>valida(H.nv[x],S.l)),b:S.b.map((q,x)=>[...q].every((z,c)=>{const n=H.nv[x].some((v,i)=>celle(v,tipi(S.l)[i][0],S.l).includes(c));return z==='.'||(z==='o')!==n}))}));
  ko(R.ok&&R.b.every(Boolean),'mare bugiardo '+JSON.stringify(R));R.c.forEach(q=>{if(q[5]>=0)sor[q[5]]=(sor[q[5]]||0)+1});
  if(giro===3){const a=await tv.evaluate(()=>JSON.stringify([S.b,S.r,H]));await tv.reload();await tv.click('[data-a=riprendi]');await tv.waitForTimeout(600);ko(a===await tv.evaluate(()=>JSON.stringify([S.b,S.r,H])),'ripresa sbagliata');await tv.evaluate(()=>{RIT=.02})}}
 await pronti();await foto(tv,'fine');await tv.click('.ov [data-a=chiudi]');await foto(tv,'mari');
 const r=await tv.evaluate(()=>({v:S.v,viv:vivi().length,t:Object.keys(titoli()).length}));ko(r.v.length&&r.viv<2&&r.t===N,'fine sbagliata '+JSON.stringify(r));
 for(const [k,p] of tel.entries()){await p.waitForSelector('.pagella');ko(!/undefined|NaN|null/.test(await p.innerText('body')),'pagella rotta');if(await p.locator('.ov [data-a=chiudi]').count())await p.click('.ov [data-a=chiudi]');if(k<2)await foto(p,'pagella'+k,1)}
 await segreto();await tv.click('.pie [data-a=nuova]');await tel[0].waitForFunction(()=>S.f==='sala');
 // in due con un telefono che fa anche da tabellone
 if(G===1){const h=await pag(URL0,{width:390,height:844});await h.click('[data-a=apri]');await h.fill('[name=n]','Ivo');await h.click('#mio button');const o=await pag(URL0+'#'+await h.evaluate(()=>S.code),{width:390,height:844});await o.fill('[name=n]','Lia');await o.click('form button');
  await h.waitForFunction(()=>ids().length===2);await foto(h,'tel-sala');await h.click('[data-a=inizia]');await h.click('[data-a=pronti]');await o.click('[data-a=pronti]');await h.waitForFunction(()=>S.f==='gioco');
  for(const p of [h,o]){await p.waitForSelector('#attacco');for(const c of [0,1,2])await p.click(`#attacco [data-c="${c}"]`);await p.click('[data-a=fuoco]')}
  await h.waitForFunction(()=>film&&film.c);await foto(h,'tel-film');await h.waitForFunction(()=>!film&&S.r===2);await h.waitForSelector('#attacco');await foto(h,'tel-gioco')}
 console.log(`partita ${G}: ${N} giocatori, turni ${giro}, sorprese ${JSON.stringify(sor)}`);for(const p of [tv,...tel])await p.context().close()}
console.log('messaggi',post/3|0,'il più grande',maxB,'errori',errs);await b.close();process.exit(errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
