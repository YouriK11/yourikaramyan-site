(()=>{
const $=id=>document.getElementById(id);
const D=window.D, DATA=window.ARDENTIA;
// Ouverte seule, la visite renvoie vers la page de la résidence, qui l'affiche dans son cadre.
if(window.top===window){ location.replace('/ardentia/'+location.hash); return; }
const M='/ardentia/medias/';
const REDUIT=matchMedia('(prefers-reduced-motion: reduce)').matches;
const VUES={bloc:M+'meuse.webp',sejour:M+'arrivee-sejour.webp',top:M+'etage.webp',topr:M+'etage-retourne.webp',lotH:M+'appartement-couloir.webp'};
const HAUT=k=>k==='A3'||k==='A4';
const IMG={top:L=>VUES.top,lot:M+'appartement.webp',res:M+'residence.webp'};
const LOTI=k=>HAUT(k)?VUES.lotH:IMG.lot;
const ENT=k=>HAUT(k)&&CL.entree_h?'entree_h':'entree', RENT=k=>HAUT(k)&&CL.r_entree_h?'r_entree_h':'r_entree';
// Arêtes hautes des cloisons, puis leur projection au sol (rendus 896 × 504).
// A2 et A3 inversent ensemble le rendu et son calque SVG.
const COUPEH={
  sejour:[[[446,76],[747,76],[846,383],[452,383]],[[449,128],[728,128],[821,430],[452,430]]],
  chambre1:[[[300,76],[446,76],[449,224],[278,224]],[[307,128],[442,128],[446,267],[292,267]]],
  chambre2:[[[132,76],[300,76],[278,224],[90,224]],[[153,128],[307,128],[292,267],[115,267]]],
  degagement:[[[90,224],[343,224],[343,280],[74,280]],[[115,267],[350,267],[350,321],[99,321]]],
  hall:[[[343,224],[449,224],[452,383],[338,383]],[[350,267],[446,267],[452,430],[347,430]]],
  sdb:[[[214,280],[343,280],[338,383],[195,383]],[[231,321],[350,321],[347,430],[212,430]]],
  wc:[[[147,280],[214,280],[195,383],[122,383]],[[166,321],[231,321],[212,430],[148,430]]],
  buanderie:[[[74,280],[147,280],[122,383],[38,383]],[[99,321],[166,321],[148,430],[65,430]]],
  terrasse:[[[459,28],[704,28],[721,76],[455,76]],[[461,71],[690,71],[705,128],[455,128]]]
};
const COUPEB={
  sejour:[[[210,229],[398,163],[472,319],[279,405]],[[224,264],[406,197],[477,353],[296,438]]],
  chambre1:[[[431,232],[509,201],[567,277],[472,319]],[[439,266],[510,235],[565,311],[477,353]]],
  chambre2:[[[509,201],[594,167],[667,233],[567,277]],[[510,235],[590,201],[660,268],[565,311]]],
  degagement:[[[457,191],[577,146],[594,167],[467,217]],[[461,225],[574,180],[590,201],[471,251]]],
  hall:[[[398,163],[437,149],[467,217],[431,232]],[[406,197],[443,183],[471,251],[439,266]]],
  sdb:[[[437,149],[495,128],[524,166],[457,191]],[[443,183],[496,162],[524,200],[461,225]]],
  wc:[[[495,128],[521,119],[550,156],[524,166]],[[496,162],[521,153],[548,190],[524,200]]],
  buanderie:[[[521,119],[548,110],[577,146],[550,156]],[[521,153],[546,144],[574,180],[548,190]]],
  terrasse:[[[293,398],[464,322],[497,391],[326,472]],[[306,424],[471,349],[502,418],[337,498]]]
};
function volumePiece(r,lot){
  const [haut,bas]=(HAUT(lot)?COUPEH:COUPEB)[r.id];
  // Faces visibles seulement. Une cloison partagée ne doit pas intercepter le survol voisin.
  const faces=haut.map((a,i)=>{
    const j=(i+1)%haut.length,b=haut[j],p=bas[i];
    if((b[0]-a[0])*(p[1]-a[1]) >= (b[1]-a[1])*(p[0]-a[0])) return '';
    return '<polygon class="face" points="'+pts([a,b,bas[j],p])+'"/>';
  }).join('');
  return '<g class="z" data-room="'+r.id+'"><title>'+r.name+'</title>'+faces+
    '<polygon class="dessus" points="'+pts(haut)+'"/></g>';
}
function orientPlan(svg,lot){ if(!svg) return; const h=HAUT(lot), m=lot==='A2'||lot==='A3';
  const T=h?(m?'scaleY(-1)':'rotate(180deg)'):(m?'scaleX(-1)':'none'); svg.style.transform=T;
  svg.querySelectorAll('g.lbl').forEach(g=>{ g.style.transformBox='fill-box'; g.style.transformOrigin='center'; g.style.transform=T; });
  svg.querySelectorAll('text').forEach(t=>{ if(t.closest('g.lbl')){ t.style.transform='none'; return; } let a=t.getAttribute('data-tr'); if(a===null){ a=t.getAttribute('transform')||''; t.setAttribute('data-tr',a); }
    if(a){ const css=a.replace(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/g,'translate($1px,$2px)').replace(/rotate\(([-\d.]+)\)/g,'rotate($1deg)');
      t.style.transformBox='view-box'; t.style.transformOrigin='0 0'; t.style.transform=css+(T==='none'?'':' '+T); }
    else { t.style.transformBox='fill-box'; t.style.transformOrigin='center'; t.style.transform=T; } }); }
const F=M+'films/';
const CL={entree:F+'entree.mp4',r_entree:F+'entree-retour.mp4',etage0:F+'etage.mp4',etage1:F+'etage.mp4',etage2:F+'etage.mp4',etage3:F+'etage.mp4',r_etage0:F+'etage-retour.mp4',r_etage1:F+'etage-retour.mp4',r_etage2:F+'etage-retour.mp4',r_etage3:F+'etage-retour.mp4',lot1:F+'appartement-1.mp4',lot2:F+'appartement-2.mp4',lot3:F+'appartement-3.mp4',lot4:F+'appartement-4.mp4',entree_h:F+'entree-couloir.mp4',r_entree_h:F+'entree-couloir-retour.mp4',r_lot1:F+'appartement-1-retour.mp4',r_lot2:F+'appartement-2-retour.mp4',r_lot3:F+'appartement-3-retour.mp4',r_lot4:F+'appartement-4-retour.mp4'};
const VIEWS=D.viewRooms;
const ROOMS=D.lot.rooms, AREA=D.plan.areas, HAB=DATA.habitable;
const MAN=DATA.lots.map(l=>({...l,dispo:l.statut}));
const fr=n=>String(n).replace('.',',');
const KEYS=['A1','A2','A3','A4'], LOTN={A1:1,A2:2,A3:3,A4:4};
const lotInfo=(L,k)=>MAN.find(m=>m.niveau===L&&m.pos===k);
const isTouch=matchMedia('(hover:none)').matches;
const TERR=(L,lot)=>M+`terrasses/terrasse-r${L}-a${LOTN[lot]}.webp`;
// Libellés
const NIV=L=>L===0?'Rez':'R+'+L;
const NIVL=L=>L===0?'Rez-de-chaussée':'R+'+L;
const AUNIV=L=>L===0?'au rez-de-chaussée':'au R+'+L;
const COTE=k=>HAUT(k)?'jardin':'rue';
const stOf=m=>m.dispo==='vendu'?'sold':m.dispo==='disponible'?'dispo':'res';
const stTxt={dispo:'Disponible',res:'Réservé',sold:'Vendu'};
const eur=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0€';
const prixOf=m=>m.prix;
const TERRASSE=fr(DATA.terrasse)+' m²';
// Dialogue avec la page qui affiche la visite
function dire(type,extra){ try{ window.parent.postMessage({source:'ardentia-visite',type,...(extra||{})},location.origin); }catch(e){} }
function quitter(){ dire('fermer'); }
// Une promesse par URL, même si on ouvre une pièce pendant son préchargement.
const images=new Map(),legeres=new Map(),hautes=new Map();
function chargerImage(src,priorite='auto',cache=images){
  const entree=cache.get(src);
  if(entree){
    if(priorite==='high') entree.image.fetchPriority='high';
    cache.delete(src); cache.set(src,entree);
    return entree.pret;
  }
  const image=new Image();
  image.fetchPriority=priorite;
  const pret=new Promise(resolve=>{
    image.onload=async()=>{
      try{ await image.decode(); }catch{}
      resolve(image);
    };
    image.onerror=()=>{ cache.delete(src); resolve(null); };
  });
  cache.set(src,{image,pret});
  const limite=cache===hautes?2:cache===legeres?8:40;
  if(cache.size>limite) cache.delete(cache.keys().next().value);
  image.src=src;
  return pret;
}
const pre=src=>chargerImage(src);
let S={v:'none'}, tok=0, anims=[];
function stopAnims(){ for(const a of anims){ try{a.cancel()}catch(e){} } anims=[]; document.querySelectorAll('#vids video').forEach(v=>{v.pause();v.classList.remove('on')}); hideOvl(); $('spots').innerHTML=''; }
function anim(el,kf,o){ const a=el.animate(kf,{fill:'forwards',easing:'cubic-bezier(.4,0,.2,1)',...o}); anims.push(a); return a.finished.catch(()=>{}); }
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const _stopAnims=stopAnims; stopAnims=function(){ _stopAnims(); const sk=$('skip'); if(sk){ sk.hidden=true; sk.onclick=null; } };
const _anim=anim; anim=function(el,kf,o){ return _anim(el,kf,REDUIT?{...o,duration:1}:o); };
const za=D.zones.blocks.A, ax=za.map(p=>p[0]), ay=za.map(p=>p[1]);
const cx=(Math.min(...ax)+Math.max(...ax))/2, cy=(Math.min(...ay)+Math.max(...ay))/2;
const adjustPlan={
  A1:[[18.0,45.3],[47.1,45.3],[47.1,30.0],[18.0,30.0]],
  A2:[[82.1,45.3],[52.7,45.3],[52.7,30.0],[82.1,30.0]],
  A3:[[18.0,10.4],[47.1,10.4],[47.1,25.6],[18.0,25.6]],
  A4:[[82.1,10.4],[52.7,10.4],[52.7,25.6],[82.1,25.6]]
};
const adjustCenter={A1:[32.5,37.6],A2:[67.4,37.6],A3:[32.5,18.0],A4:[67.4,18.0]};
for(const level of Object.values(D.lotsTop||{})) for(const k of KEYS){ level[k].lot=adjustPlan[k]; level[k].center=adjustCenter[k]; }
const ZS=Math.min(100/((Math.max(...ax)-Math.min(...ax))*1.12),56.25/((Math.max(...ay)-Math.min(...ay))*1.1),1.6);
const zoomT=()=>{ const st=$('stage'), W=st.clientWidth||innerWidth, H=st.clientHeight||innerHeight, R=16/9;
  const Dw=W/H>R?W:H*R, Dh=W/H>R?W/R:H, ox=(W-Dw)/2, oy=(H-Dh)/2, u0=(cx*ZS-50)/(100*ZS), v0=(cy/56.25*100*ZS-50)/(100*ZS);
  return `translate(${ox*(1-ZS)-ZS*u0*Dw}px,${oy*(1-ZS)-ZS*v0*Dh}px) scale(${ZS})`; };
let ZOOM=zoomT(); const NOZ='translate(0px,0px) scale(1)';
addEventListener('resize',()=>{ ZOOM=zoomT(); if(S&&S.v==='bloc') setZoom(ZOOM); });
const zoomEl=$('zoom'); const setZoom=z=>zoomEl.style.transform=z;
function setImg(el,src){ $('miss').style.display='none'; if(el.id==='base') el.onerror=()=>{$('miss').style.display='grid'}; el.src=src; }
function toast(t){ const e=$('toast'); e.textContent=t; e.classList.add('show'); clearTimeout(e._t); e._t=setTimeout(()=>e.classList.remove('show'),2800); }
const pts=p=>p.map(q=>q.join(',')).join(' ');
function zones(list){ $('hotg').innerHTML=list.map(z=>{ const right=z.p.reduce((m,q)=>q[0]>m[0]?q:m,z.p[0]);
  return `<g data-k="${z.k}" class="${z.dim?'dim':''}"><polygon class="glow" points="${pts(z.p)}"/><polygon class="edge" points="${pts(z.p)}"/><polygon class="hit" points="${pts(z.p)}" tabindex="0" role="button" aria-label="${z.label}"><title>${z.label}</title></polygon>`+
   (z.num?`<g class="num"><line x1="${right[0]+.6}" x2="${right[0]+2.4}" y1="${z.ny??right[1]}" y2="${z.ny??right[1]}"/><text x="${right[0]+2.8}" y="${(z.ny??right[1])+.55}">${z.num}</text></g>`:'')+
   (z.text?`<text class="tag2" x="${z.c[0]}" y="${z.c[1]}" text-anchor="middle">${z.text}</text>`:'')+'</g>'; }).join(''); }
function lit(k){ document.querySelectorAll('#hotg>g').forEach(g=>g.classList.toggle('on',g.dataset.k===k)); }
function setV(v){ $('stage').dataset.v=v; document.body.dataset.v=v; }
// ---- panneau : titre, fiche, listes ----
let infoOpen=false, infoMin=false;
const ROOMINFO={
 sejour:{dim:'6,25 × 6,30 m',sol:'Parquet chêne',equip:'Cuisine équipée avec îlot, baie coulissante vers la terrasse',vue:1},
 chambre1:{dim:'2,95 × 3,30 m',sol:'Parquet chêne',equip:'Grande fenêtre, prise TV et réseau',vue:1},
 chambre2:{dim:'3,20 × 3,30 m',sol:'Parquet chêne',equip:'Placard intégré, grande fenêtre',vue:1},
 degagement:{dim:'6,15 × 1,10 m',sol:'Parquet chêne',equip:'Dessert les chambres et les pièces d’eau'},
 hall:{dim:'1,75 × 1,90 m',sol:'Parquet chêne',equip:'Porte d’entrée sécurisée, meuble d’entrée, vidéophone'},
 sdb:{dim:'2,20 × 1,90 m',sol:'Carrelage grand format',equip:'Douche à l’italienne, meuble vasque, miroir'},
 wc:{dim:'1,10 × 1,90 m',sol:'Carrelage grand format',equip:'WC suspendu'},
 buanderie:{dim:'1,10 × 1,90 m',sol:'Carrelage grand format',equip:'Arrivées lave-linge et sèche-linge'},
 terrasse:{dim:'5,40 × 1,80 m',sol:'Dalles sur plots',equip:'Garde-corps en verre, éclairage extérieur',vue:1,ext:1}};
function roomFacts(id){ const R=ROOMINFO[id]; if(!R) return null;
  const f=[[fr(AREA[id])+' m²','Surface'],[R.dim,'Dimensions']];
  if(!R.ext) f.push(['2,60 m','Sous plafond']);
  f.push([R.sol,'Sol']);
  if(R.vue) f.push(['Côté '+COTE(S.lot),'Vue'],[NIV(S.L),'Étage']);
  return f; }
function roomEquip(id){ const R=ROOMINFO[id]; return R?`<p class="eq">${R.equip}.</p>`:''; }
function info(h,p,facts,extraHtml=''){ const el=$('info'), piece=S.v==='piece'; infoMin=piece&&!infoOpen; el.classList.toggle('min',infoMin);
  el.innerHTML=(piece?`<button class="fold" type="button" aria-expanded="${!infoMin}" aria-label="Détails de la pièce">${infoMin?'+':'–'}</button>`:'')+`<h2>${h}</h2>`+(p?`<p>${p}</p>`:'')+
    (facts?`<dl class="facts">${facts.map(f=>`<div><dt>${f[1]}</dt><dd>${f[0]}</dd></div>`).join('')}</dl>`:'')+extraHtml; }
const libres=L=>MAN.filter(m=>m.niveau===L&&stOf(m)==='dispo').length;
function levels(){ const el=$('lvls'), show=S.v==='bloc'||S.v==='niveau'; el.hidden=!show; if(!show) return;
  const cur=S.v==='bloc'?sel:S.L;
  el.innerHTML=`<h3 id="titre-etages">Étages</h3><div class="lvls" role="group" aria-labelledby="titre-etages">`+[3,2,1,0].map(L=>{ const n=libres(L);
    return `<button type="button" data-l="${L}" aria-pressed="${cur===L}"${S.v==='niveau'?` aria-label="${NIVL(L)}, ${n} disponible${n>1?'s':''} sur 4"`:''}><span>${S.v==='niveau'?NIV(L):NIVL(L)}</span><small>${n} disponible${n>1?'s':''} sur 4</small></button>`; }).join('')+`</div>`; }
function crumbs(){ const c=[['res','Ardentia']]; if(S.v!=='res') c.push(['bloc','Meuse']); if(['niveau','lot','piece'].includes(S.v)) c.push(['niveau',NIV(S.L)]); if(['lot','piece'].includes(S.v)) c.push(['lot',lotInfo(S.L,S.lot).id]); if(S.v==='piece') c.push(['piece',ROOMS.find(r=>r.id===S.room).name]);
  $('crumbs').innerHTML=c.map(([k,t],i)=>`<button type="button" data-c="${k}" ${i===c.length-1?'aria-current="page"':''}>${t}</button>`).join('<span aria-hidden="true">/</span>');
  $('back').setAttribute('aria-label',S.v==='res'?'Retour à l’accueil':S.v==='bloc'?'Retour à la résidence':'Revenir à la vue précédente'); }
function showScene(on){ $('zoom').style.display=on?'':'none'; $('sheet').style.display='none'; $('room').style.display='none'; }
const contours=[[[24.35,38.35],[38.28,50.43],[72.90,33.54]],[[23.70,34.21],[37.99,45.45],[73.25,29.31]],[[23.11,29.69],[37.59,39.97],[73.64,25.09]],[[22.45,24.70],[37.09,34.40],[74.01,20.80]],[[21.65,19.86],[36.81,28.27],[74.19,16.06]]];
const photoEdge=contours.slice(0,4).map((edge,i)=>[...edge,...contours[i+1].slice().reverse()]);
let sel=null;
// ---- Meuse : choix de l'étage sur la façade ----
const batiments={A:'Meuse',B:'Ourthe',C:'Vesdre'};
function vueAerienne(){
  $('tag').textContent='';
  $('hint').textContent=isTouch?'Touchez un bâtiment':'Choisissez un bâtiment';
  const centres={A:[47,23],B:[43,7],C:[80,13]};
  zones(['B','C','A'].map(k=>({
    k,p:D.zones.blocks[k],text:batiments[k],c:centres[k],
    label:batiments[k]+(k==='A'?', choisir un étage':', aperçu')
  })));
  info('Résidence Ardentia','Trois bâtiments autour d’un jardin intérieur. Sélectionnez Meuse pour visiter les appartements.');
  $('extra').innerHTML='<h3>Bâtiments</h3><div class="list batiments">'+Object.entries(batiments).map(([k,nom])=>
    '<button type="button" data-bloc="'+k+'"><span>'+nom+'</span><small>'+(k==='A'?'Visiter':'Aperçu')+'</small></button>').join('')+'</div>';
  $('panneau').scrollTop=0;
}
function choisirBloc(k){
  if(k==='A') return go({v:'bloc'});
  lit(k);
  toast(batiments[k]+' est présenté en aperçu. Seul Meuse est ouvert à la visite.');
}
function vBloc(){ showScene(true); $('tag').textContent='Meuse · quatre niveaux'; $('hint').textContent=isTouch?'Touchez un étage, puis Entrer':'Choisissez un étage';
  zones([0,1,2,3].map(L=>{ const p=photoEdge[L]; return {k:'L'+L,p,label:'Étage '+NIVL(L),num:NIV(L),ny:(p[2][1]+p[3][1])/2}; }));
  $('extra').innerHTML=''; pickLevel(sel??2,false); }
function pickLevel(L,fromHover){ sel=L; levels(); if(CL['etage'+L]&&!REDUIT) ready('etage'+L); lit('L'+L); const n=libres(L);
  info('Choisissez votre étage','Meuse compte quatre appartements par niveau, du rez-de-chaussée au R+3.',null,
    `<div class="big"><b>${NIVL(L)}</b><span>${n} appartement${n>1?'s':''} disponible${n>1?'s':''} sur 4</span></div><button type="button" class="bt plein" id="enterL">Entrer ${AUNIV(L)}</button>`);
  $('enterL').onclick=()=>go({v:'niveau',L}); }
// ---- un niveau : les quatre appartements ----
function marquerLots(){ document.querySelectorAll('#hotg>g').forEach(g=>{ const m=lotInfo(S.L,g.dataset.k); if(!m) return; const st=stOf(m); g.classList.add('st-'+st);
  if(st==='sold'){ const t=g.querySelector('.tag2'); if(t){ const NS='http://www.w3.org/2000/svg', v=document.createElementNS(NS,'text'); v.setAttribute('class','sold-mark'); v.setAttribute('x',t.getAttribute('x')); v.setAttribute('y',+t.getAttribute('y')+(matchMedia('(max-width:820px)').matches?3.2:2.4)); v.setAttribute('text-anchor','middle'); v.textContent='VENDU'; g.appendChild(v); } } }); }
function lotsList(){ $('extra').innerHTML='<h3 id="titre-lots">Appartements de l’étage</h3><div class="list" role="group" aria-labelledby="titre-lots">'+KEYS.map(k=>{ const m=lotInfo(S.L,k), st=stOf(m);
  return `<button type="button" data-lot="${k}" class="st-${st}" aria-pressed="${ardPick===k}"><span class="num">${m.id}</span><span class="cote">Côté ${COTE(k)}</span><span class="st ${st}">${stTxt[st]}</span><span class="prix">${eur(prixOf(m))}</span></button>`; }).join('')+'</div>'; }
function vNiveau(useTop){ showScene(true); $('tag').textContent='Meuse · '+NIV(S.L); $('hint').textContent='Choisissez un appartement';
  const P=(useTop&&D.lotsTop?.[S.L])||D.lots[S.L];
  zones(KEYS.map(k=>{ const m=lotInfo(S.L,k); return {k,p:P[k].lot,label:`Appartement ${m.id}, côté ${COTE(k)}, ${stTxt[stOf(m)]}`,text:m.id,c:P[k].center}; })); marquerLots();
  info('Meuse · '+NIVL(S.L),'Quatre appartements de deux chambres avec terrasse. Sélectionnez un appartement pour ouvrir sa fiche.');
  lotsList(); if(useTop) prefetchLevel(S.L);
  preparerRendu();
  if(S.lot) ardOpen(S.lot,true); }
// ---- un appartement : plan et vue du dessus ----
function vLot(){ showScene(false); const sh=$('sheet'); sh.style.display='block'; $('tag').textContent=''; $('hint').textContent=isTouch?'Touchez une pièce':'Cliquez sur une pièce';
  const m=lotInfo(S.L,S.lot), st=stOf(m), MIR=S.lot==='A2'||S.lot==='A3';
  sh.innerHTML=`<div class="sh${MIR?' mir':''}"><button type="button" class="plan" id="planMini" aria-label="Agrandir le plan de l’appartement">${D.planSvg}<span class="cap">Plan de l’appartement</span></button><div class="cp"><img src="${LOTI(S.lot)}" alt="Appartement ${m.id} vu du dessus, pièces meublées" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'miss',style:'display:grid',textContent:'Vue indisponible'}))"><svg viewBox="0 0 896 504" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lumiere" x2="0.35" y2="1"><stop stop-color="#fff8dc" stop-opacity=".16"/><stop offset="1" stop-color="#ffce78" stop-opacity=".36"/></linearGradient></defs>${ROOMS.map(r=>volumePiece(r,S.lot)).join('')}</svg><span class="cap">Appartement ${m.id}</span><div class="mini2" aria-hidden="true"><img src="${IMG.top(S.L)}" alt=""><svg viewBox="0 0 100 56.25" preserveAspectRatio="none"><polygon points="${pts((D.lotsTop?.[S.L]||D.lots[S.L])[S.lot].lot)}"/></svg></div></div></div>`;
  info('Appartement '+m.id,`Meuse, ${NIVL(S.L)}, côté ${COTE(S.lot)}.`,
    [[eur(prixOf(m)),'Prix indicatif hors frais'],[`<span class="st ${st}">${stTxt[st]}</span>`,'Statut'],[fr(HAB)+' m²','Surface habitable'],[String(DATA.chambres),'Chambres'],[TERRASSE,'Terrasse'],[NIV(S.L),'Étage']],
    `<div class="acts"><button type="button" class="bt plein" id="enterA">Visiter en 360°</button><button type="button" class="bt" id="bigPlan">Agrandir le plan</button></div>`);
  $('info').classList.toggle('sold',st==='sold');
  orientPlan(sh.querySelector('.plan svg'),S.lot); $('enterA').onclick=enterFlat; prefetch();
  $('planMini').onclick=$('bigPlan').onclick=()=>ouvrirPlan(MIR,S.lot);
  $('extra').innerHTML='<h3 id="titre-pieces">Pièces</h3><div class="list pieces" role="group" aria-labelledby="titre-pieces">'+ROOMS.map(r=>`<button type="button" data-room="${r.id}"><span>${r.name}</span><small>${fr(AREA[r.id])} m²</small></button>`).join('')+'</div>';
  const vue=sh.querySelector('.sh');
  if(HAUT(S.lot)){
    vue.classList.add('couloir');
    vue.append(vue.querySelector('.mini2'));
  }
  const pieces=document.querySelectorAll('#sheet .z, #sheet .room, #extra [data-room]');
  pieces.forEach(e=>{
    e.addEventListener('mouseenter',()=>mark(e.dataset.room));
    e.addEventListener('mouseleave',()=>mark(null));
    if(e.matches('button')){
      e.addEventListener('focus',()=>mark(e.dataset.room));
      e.addEventListener('blur',()=>mark(null));
    }
  });
}
function ouvrirPlan(mir,lot){ $('pbody').innerHTML=D.planSvg; $('pbody').classList.toggle('mir',!!mir); orientPlan($('pbody').querySelector('svg'),lot); try{$('pdlg').showModal()}catch(e){} }
function mark(id){ document.querySelectorAll('#sheet [data-room]').forEach(e=>e.classList.toggle('on',e.dataset.room===id)); document.querySelectorAll('#extra [data-room]').forEach(e=>e.classList.toggle('on',e.dataset.room===id)); }
// ---- une pièce : vue à 360°, plan et rangée des pièces ----
const VARN={rue_bas:'rue-rez',rue_haut:'rue-etages',cour_bas:'jardin-rez',cour_haut:'jardin-etages'};
const nomVue=(room,vk)=>vk?`${room}-${VARN[vk]}`:room;
const vueFixe=(L,lot,room)=>room==='terrasse'?TERR(L,lot):M+`pieces/${nomVue(room,viewKey(L,lot,room))}.webp`;
const vignette=(L,lot,room)=>room==='terrasse'?M+`vignettes/terrasse-r${L}-a${LOTN[lot]}.webp`:M+`vignettes/${nomVue(room,viewKey(L,lot,room))}.webp`;
function urlsPano(L,lot,id){
  const base=M+'panoramas/'+nomVue(id,viewKey(L,lot,id));
  return {low:base+'-leger.jpg',src:base+'.jpg'};
}
let lotEnCours='',generation=0;
const enFond=new Set();
async function chargerEnFond(src,cache,numero,priorite='low'){
  // Normalement une requête à la fois. Une réponse lente peut être dépassée
  // sans relancer le fichier ni saturer la connexion.
  while(enFond.size>=2 && numero===generation) await Promise.race(enFond);
  if(numero!==generation) return;
  const demande=chargerImage(src,priorite,cache);
  enFond.add(demande);
  demande.then(()=>enFond.delete(demande));
  await Promise.race([demande,wait(1800)]);
}
function suspendrePrechargement(){ generation++; lotEnCours=''; }
function preparerRendu(){
  if(moteur) return;
  const initialiser=()=>{
    if(!moteur && (S.v==='niveau'||S.v==='lot')) moteur=creerMoteur();
  };
  if(window.requestIdleCallback) requestIdleCallback(initialiser);
  else setTimeout(initialiser,350);
}
async function preparerVisite(L,lot){
  const cle=L+'-'+lot;
  if(lotEnCours===cle) return;
  lotEnCours=cle;
  const numero=++generation;
  const ids=Object.keys(VIEWS);
  if(S.v!=='piece'||S.room==='sejour') await chargerEnFond(urlsPano(L,lot,'sejour').low,legeres,numero,'high');
  if(numero!==generation) return;
  if(S.v!=='piece') preparerRendu();
  // Une seule file de fond. La pièce demandée passe directement devant elle.
  if(LEGER) return;
  const suite=ids.filter(id=>PANO[id]&&id!=='terrasse');
  const file=[...ids.map(id=>vignette(L,lot,id)),
    ...suite.flatMap(id=>[urlsPano(L,lot,id).low,vueFixe(L,lot,id)])];
  for(const src of file){
    if(numero!==generation) return;
    await chargerEnFond(src,src.endsWith('.jpg')?legeres:images,numero);
  }
}
function vPiece(){ showScene(false); const r=ROOMS.find(q=>q.id===S.room), el=$('room'); el.style.display='block'; $('tag').textContent=''; $('hint').textContent='';
  const L=S.L??2, lot=S.lot??'A1', m=lotInfo(L,lot), mir=lot==='A2'||lot==='A3', terr=r.id==='terrasse', fixe=vueFixe(L,lot,r.id), depart=S.frame||fixe;
  el.innerHTML=`<div class="rm"><div class="ph"><img alt="${terr?`Vue depuis la terrasse de l’appartement ${m.id}, côté ${COTE(lot)}`:r.name}"></div><button type="button" class="mini" id="planPiece" aria-label="Agrandir le plan de l’appartement">${D.planSvg}</button></div>`;
  const ph=el.querySelector('.ph'), img=ph.querySelector('img');
  const miniature=vignette(L,lot,r.id);
  const fond=DATA.apercus[miniature.split('/').pop()];
  const photo=images.get(depart)?.image;
  img.src=(S.frame||photo?.naturalWidth) ? depart : fond;
  if(img.src===fond) chargerImage(depart,'high').then(image=>{
    if(image && img.isConnected) img.src=image.src;
  });
  img.onerror=()=>{ img.onerror=null; img.src=fond; };
  $('planPiece').onclick=()=>ouvrirPlan(mir,lot);
  el.querySelectorAll('.mini .room').forEach(e=>e.classList.toggle('on',e.dataset.room===r.id)); if(HAUT(lot)) orientPlan(el.querySelector('.mini svg'),lot);
  if((S.frame&&mir)||(!S.frame&&mir&&!terr)) img.style.transform='scaleX(-1)';
  const initial={
      hall:{yaw:-87,off:-10,pitch:-4},sdb:{yaw:19,pitch:-5},
      wc:{yaw:0,pitch:-16},buanderie:{yaw:0,pitch:-9},
      sejour:{yaw:25,pitch:-4},chambre1:{yaw:-5,pitch:-6},chambre2:{yaw:7,pitch:-6}
    };
  const pz=PANO[r.id]&&!terr?{...PANO[r.id],...initial[r.id]}:null;
  if(r.id==='hall'&&pz)pz.spots=pz.spots.map(s=>s.to==='degagement'?{...s,lon:-112,lat:-27,label:'Vers le dégagement'}:{...s,lon:(s.lon+620)%360-180});
  freeVids();
  if(curPano) curPano.stop();
  if(r.id==='sejour'&&CL[RENT(lot)]&&!REDUIT&&!LEGER) setTimeout(()=>{ if(ph.isConnected&&S.v==='piece') load(RENT(lot)); },1500);
  const details=is360=>info(`${r.name}<small>${is360?'360°':terr?'Vue côté '+COTE(lot):'Vue fixe'}</small>`,
    terr?`${fr(AREA[r.id])} m². Vue depuis la terrasse de l’appartement ${m.id}, ${AUNIV(L)}, côté ${COTE(lot)}.`:`${fr(AREA[r.id])} m². ${is360?'Faites glisser pour regarder autour de vous.':'Vue à hauteur d’œil.'}`,roomFacts(r.id),roomEquip(r.id));
  details(!!pz);
  if(pz){ const svg=el.querySelector('.mini svg');
    if(mir&&svg) el.querySelector('.mini').classList.add('mirror');
    const pzs={...pz,...urlsPano(L,lot,r.id)};
    const etat=S;
    S.frame=null;
    const demarrer=()=>{
      if(S!==etat || !ph.isConnected) return;
      const v=panoView(ph,{...pzs,mirror:mir,onView:svg?povMarker(svg,pz.eye):null},s=>{ if(s.to==='lot') go({v:'lot',L:S.L,lot:S.lot}); else openRoom(s.to); });
      if(!v) details(false);
    };
    if(moteur) demarrer();
    else {
      chargerImage(pzs.low,'high',legeres);
      requestAnimationFrame(()=>setTimeout(demarrer,0));
    }
  }
  preparerVisite(L,lot);
}
let railFerme=false;
function rail(){ const el=$('rail'), on=S.v==='piece'; el.hidden=!on; document.body.classList.toggle('rail-ferme',on&&railFerme); if(!on){ el.innerHTML=''; return; }
  const L=S.L??2, lot=S.lot??'A1', mir=lot==='A2'||lot==='A3';
  el.classList.toggle('ferme',railFerme);
  const cle=L+'-'+lot+'-'+railFerme;
  if(el.firstChild && el.dataset.cle===cle){
    el.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const actif=el.querySelector('[data-room="'+S.room+'"]');
    actif.setAttribute('aria-current','true');
    if(!railFerme) actif.scrollIntoView({block:'nearest',inline:'center'});
    return;
  }
  el.dataset.cle=cle;
  el.innerHTML=`<button type="button" class="rail-pli" id="railPli" aria-expanded="${!railFerme}" aria-controls="railListe"><span>Pièces</span></button><div class="rail-corps" id="railListe"${railFerme?' hidden':''}><button type="button" class="rail-pas" data-step="-1" aria-label="Pièce précédente">‹</button><div class="rail-liste" role="group" aria-label="Pièces de l’appartement">`+
    Object.keys(VIEWS).map(k=>{ const q=ROOMS.find(x=>x.id===k); return `<button type="button" data-room="${k}"${k===S.room?' aria-current="true"':''}><img src="${vignette(L,lot,k)}" alt="" width="320" height="180" loading="lazy"${mir&&k!=='terrasse'?' class="mir"':''}><span>${q.name}</span></button>`; }).join('')+
    `</div><button type="button" class="rail-pas" data-step="1" aria-label="Pièce suivante">›</button></div>`;
  const cur=el.querySelector('[aria-current]'); if(cur&&!railFerme){ const li=el.querySelector('.rail-liste'); li.scrollLeft=Math.max(0,cur.offsetLeft-(li.clientWidth-cur.offsetWidth)/2); } }
function stepRoom(d){ const v=Object.keys(VIEWS), i=v.indexOf(S.room); go({v:'piece',L:S.L,lot:S.lot,room:v[(i+d+v.length)%v.length]}); }
// ---- vue à 360° ----
const PANO=D.panos||{};
let curPano=null, moteur=null;
// Conserver le contexte et les shaders pendant les changements de pièce.
function creerMoteur(){
  const cv=document.createElement('canvas');
  const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:false});
  if(!gl) return null;
  cv.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    if(moteur?.cv!==cv) return;
    moteur=null;
    if(cv.isConnected&&S.v==='piece') go({...S},true);
  });
  const der=gl.getExtension("OES_standard_derivatives");
  const vs='attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }';
  const fs=(der?'#extension GL_OES_standard_derivatives : enable\n':'')+'precision highp float; uniform sampler2D t; uniform vec2 res,px; uniform float yw,pt,tf,mr,of;\n'+
   'void main(){ vec2 q=gl_FragCoord.xy/res*2.-1.; vec3 d=normalize(vec3(q.x*tf*res.x/res.y,q.y*tf,-1.));'+
   ' float y=d.y*cos(pt)-d.z*sin(pt); float z=d.y*sin(pt)+d.z*cos(pt); float x=d.x*cos(yw)-z*sin(yw); z=d.x*sin(yw)+z*cos(yw);'+
   ' float lo=atan(x,-z)*mr-of; float a=lo/6.2831853+0.5; float v=0.5-asin(clamp(y,-1.,1.))/3.1415927; float u=fract(a);'+
   (der?' float u2=fract(a+0.5)-0.5; if(fwidth(u)>0.25) u=u2;':'')+
   ' vec2 uv=vec2(u,v); vec3 rgb=texture2D(t,uv).rgb;'+
   ' vec3 local=(texture2D(t,uv+vec2(px.x,0.)).rgb+texture2D(t,uv-vec2(px.x,0.)).rgb+texture2D(t,uv+vec2(0.,px.y)).rgb+texture2D(t,uv-vec2(0.,px.y)).rgb)*.25;'+
   ' vec3 edge=clamp(rgb-local,vec3(-.06),vec3(.06)); rgb+=.31*edge;'+
   ' float l=dot(rgb,vec3(.2126,.7152,.0722)); rgb=mix(vec3(l),rgb,1.035);'+
   ' rgb+=.27*rgb*(1.-rgb)*(rgb-.50); rgb=rgb*.987+.007;'+
   ' rgb*=vec3(1.007,1.0,.993); rgb*=1.-.032*dot(q,q)*.5;'+
   ' rgb=clamp(rgb,0.,1.)*vec3(1.05,.96,.84); gl_FragColor=vec4(clamp(rgb,0.,1.),1.); }';
  const sh=(ty,src)=>{ const o=gl.createShader(ty); gl.shaderSource(o,src); gl.compileShader(o); return o; };
  const pr=gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){ return null; } gl.useProgram(pr);
  const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const lp=gl.getAttribLocation(pr,'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  return {cv,gl,der,pr};
}
function panoView(host,cfg,onSpot){
  if(curPano) curPano.stop();
  moteur=moteur||creerMoteur();
  if(!moteur) return null;
  const {cv,gl,der,pr}=moteur;
  const box=document.createElement('div');
  box.className='pano';
  box.style.cssText='opacity:0;transition:opacity .14s;z-index:1';
  box.appendChild(cv);
  host.insertBefore(box,host.firstChild);
  const U=n=>gl.getUniformLocation(pr,n); let tex=gl.createTexture(); let has=false;
  const maxTex=gl.getParameter(gl.MAX_TEXTURE_SIZE), big=maxTex>=4096;
  let quality=0;
  const put=img=>{
    if(!live||!img||img.naturalWidth<=quality||img.naturalWidth>maxTex||gl.isContextLost())return;
    const pot=(n)=>(n&(n-1))===0, tiles=pot(img.width)&&pot(img.height);
    const next=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,next);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    if(der&&tiles)gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,der&&tiles?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,tiles?gl.REPEAT:gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(gl.getError()!==gl.NO_ERROR){gl.deleteTexture(next);gl.bindTexture(gl.TEXTURE_2D,tex);return;}
    gl.deleteTexture(tex);tex=next;
    gl.uniform2f(U('px'),1/img.width,1/img.height);
    quality=img.width; has=true; dirty=true;
    if(tip.textContent.startsWith('Chargement')||tip.textContent.startsWith('Vue 360'))tip.style.opacity=0;
  };

  const MR=cfg.mirror?-1:1, st={yaw:(cfg.yaw||0)*MR,pitch:cfg.pitch||0,fov:Math.max(46,Math.min(71,Math.atan(1.13*box.clientHeight/Math.max(1,box.clientWidth))*360/Math.PI))}; let dirty=true, raf=0, live=true, vy=0, vp=0;
  const R=Math.PI/180;
  const clampP=()=>{ const m=90-st.fov/2, lo=-62+st.fov/2; st.pitch=Math.max(lo,Math.min(m,st.pitch)); };
  const wrap=()=>{ st.yaw=((st.yaw+540)%360)-180; };
  setTimeout(()=>{ if(live&&!has){ tip.textContent='Chargement de la vue 360°…'; tip.style.opacity=1; } },1500);
  setTimeout(()=>{ if(live&&!has){ tip.textContent='Vue 360° indisponible. Voici une vue fixe.'; api.onFail&&api.onFail(); } },12000);
  const basse=chargerImage(cfg.low,'high',legeres);
  basse.then(put);
  Promise.race([basse,wait(3000)]).then(()=>{
    if(!live) return;
    // Laisser le navigateur présenter la texture légère avant de transférer la HD.
    if(big) requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(live) chargerImage(cfg.src,'high',hautes).then(put);
    }));
  });
  const spots=(cfg.spots||[]).map(s=>{ const e=document.createElement('button'); e.type='button'; e.className='hs'; e.textContent=s.label; e.onclick=ev=>{ ev.stopPropagation(); onSpot&&onSpot(s); }; box.appendChild(e); return [s,e]; });
  const tip=document.createElement('div'); tip.className='tip'; tip.textContent='Glissez pour regarder autour de vous'; box.appendChild(tip); setTimeout(()=>tip.style.opacity=0,3500);
  const tools=document.createElement('div'); tools.className='tools'; tools.innerHTML='<button type="button" data-z="-1" aria-label="Zoomer">+</button><button type="button" data-z="1" aria-label="Dézoomer">−</button><button data-f aria-label="Plein écran"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>'; box.appendChild(tools);
  tools.addEventListener('pointerdown',e=>e.stopPropagation());
  tools.onclick=e=>{ const t=e.target.closest('button'); if(!t) return; if(t.dataset.z){ st.fov=Math.max(35,Math.min(95,st.fov+ +t.dataset.z*12)); clampP(); dirty=true; } else { const h=document.documentElement; if(document.fullscreenElement) document.exitFullscreen(); else (h.requestFullscreen||h.webkitRequestFullscreen||(()=>{})).call(h); } };
  const P=new Map(); let pinch=0;
  box.addEventListener('pointerdown',e=>{ if(e.target.closest('.hs')) return; box.setPointerCapture(e.pointerId); P.set(e.pointerId,[e.clientX,e.clientY]); box.classList.add('drag'); vy=vp=0; tip.style.opacity=0; });
  box.addEventListener('pointermove',e=>{ if(!P.has(e.pointerId)) return; const o=P.get(e.pointerId); P.set(e.pointerId,[e.clientX,e.clientY]);
    if(P.size===2){ const [a,c]=[...P.values()], dd=Math.hypot(a[0]-c[0],a[1]-c[1]); if(pinch) { st.fov=Math.max(35,Math.min(95,st.fov*pinch/dd)); clampP(); } pinch=dd; dirty=true; return; }
    const k=st.fov/box.clientHeight; vy=-(e.clientX-o[0])*k; vp=(e.clientY-o[1])*k; st.yaw+=vy; st.pitch+=vp; clampP(); wrap(); dirty=true; });
  const end=e=>{ P.delete(e.pointerId); pinch=0; if(!P.size) box.classList.remove('drag'); };
  box.addEventListener('pointerup',end); box.addEventListener('pointercancel',end);
  box.addEventListener('wheel',e=>{ e.preventDefault(); st.fov=Math.max(35,Math.min(95,st.fov+Math.sign(e.deltaY)*5)); clampP(); dirty=true; },{passive:false});
  const pov=cfg.onView;
  function frame(){ if(!live) return; if(!cv.isConnected){ stop(); return; }
    if(!P.size&&(Math.abs(vy)>.01||Math.abs(vp)>.01)){ st.yaw+=vy; st.pitch+=vp; vy*=.9; vp*=.9; clampP(); wrap(); dirty=true; }
    const w=Math.round(box.clientWidth*Math.min(devicePixelRatio,2)), h=Math.round(box.clientHeight*Math.min(devicePixelRatio,2));
    if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; dirty=true; }
    if(dirty&&has){ gl.viewport(0,0,w,h); gl.uniform2f(U('res'),w,h); gl.uniform1f(U('yw'),st.yaw*R); gl.uniform1f(U('pt'),st.pitch*R); const tf=Math.tan(st.fov*R/2); gl.uniform1f(U('tf'),tf); gl.uniform1f(U('mr'),MR); gl.uniform1f(U('of'),(cfg.off||0)*R); gl.drawArrays(gl.TRIANGLES,0,3);
      const asp=box.clientWidth/box.clientHeight;
      for(const [s,e] of spots){ const lo=s.lon*MR*R, la=s.lat*R; let x=Math.cos(la)*Math.sin(lo), y=Math.sin(la), z=-Math.cos(la)*Math.cos(lo);
        const Y=st.yaw*R, Pp=st.pitch*R; const x1=x*Math.cos(Y)+z*Math.sin(Y), z1=-x*Math.sin(Y)+z*Math.cos(Y); const y2=y*Math.cos(Pp)+z1*Math.sin(Pp), z2=-y*Math.sin(Pp)+z1*Math.cos(Pp);
        if(z2>=-.05){ e.style.display='none'; continue; } const sx=x1/-z2/(tf*asp), sy=y2/-z2/tf; e.style.display=Math.abs(sx)>1.1||Math.abs(sy)>1.1?'none':'';
        const bw=box.clientWidth, ew=e.offsetWidth||0, ex=(sx+1)/2*bw; e.style.left=Math.min(Math.max(ex,ew/2+8),Math.max(ew/2+8,bw-ew/2-8))+'px'; e.style.top=((1-sy)/2*100)+'%'; }
      pov&&pov({yaw:st.yaw*MR,fov:Math.atan(tf*asp)*360/Math.PI}); dirty=false; if(!api.drawn){ api.drawn=true; api.onFirst&&api.onFirst(); box.style.opacity=1; } }
    raf=requestAnimationFrame(frame); }
  function stop(){ live=false; cancelAnimationFrame(raf); gl.deleteTexture(tex); if(curPano===api) curPano=null; }
  const api={stop,state:st,init:{...st},room:S.room,get quality(){return quality},look(y,p,f){ st.yaw=y; st.pitch=p; if(f) st.fov=f; clampP(); dirty=true; }}; curPano=api; window.__pano=api; frame(); return api; }
function povMarker(svg,eye){ const NS='http://www.w3.org/2000/svg', X=70+eye[0]*62, Y=40+(7.3-eye[1])*62; const g=document.createElementNS(NS,'g'); g.innerHTML=`<path class="pov"/><circle class="povdot" cx="${X}" cy="${Y}" r="9"/>`; svg.appendChild(g);
  return st=>{ if(!isFinite(st.fov)||!isFinite(st.yaw)) return; const a=(st.fov/2)*Math.PI/180, y=st.yaw*Math.PI/180, L=95, p=t=>[X+Math.sin(y+t)*L, Y-Math.cos(y+t)*L]; const A1=p(-a), B=p(a);
    g.firstChild.setAttribute('d',`M${X} ${Y}L${A1[0]} ${A1[1]}A${L} ${L} 0 0 1 ${B[0]} ${B[1]}Z`); }; }
// ---- films : chargés à la demande, joués sans image noire ----
const vids={}, blobs={}, loading={}, LIMIT=12000;
function load(id){ if(loading[id]) return loading[id];
  loading[id]=(async()=>{ if(location.protocol==='file:'){ blobs[id]=CL[id]; return; }
    const u=CL[id], VC=window.__vc||(window.__vc={}); if(!VC[u]) VC[u]=(async()=>{ const ac=new AbortController(), to=setTimeout(()=>ac.abort(),LIMIT); try{ const r=await fetch(u,{signal:ac.signal}); if(!r.ok) throw 0; return URL.createObjectURL(await r.blob()); }catch(e){ delete VC[u]; return null; } finally{ clearTimeout(to); } })();
    blobs[id]=await VC[u]; })();
  return loading[id]; }
async function ready(id){ let v=vids[id]; if(!v){ v=document.createElement('video'); v.className='layer'; v.muted=true; v.playsInline=true; v.preload='auto'; $('vids').appendChild(v); vids[id]=v; }
  await load(id); if(!blobs[id]) return null;
  if(v.src!==blobs[id]) v.src=blobs[id];
  if(v.readyState<3) await new Promise(r=>{ const done=()=>r(); v.addEventListener('canplaythrough',done,{once:true}); v.addEventListener('error',done,{once:true}); });
  return v.error?null:v; }


const VIEWROOMS=['sejour','chambre1','chambre2','terrasse'];
function viewKey(L,lot,room){ if(!VIEWROOMS.includes(room)) return null; const cour=lot==='A3'||lot==='A4', haut=L>=1;
  if(!cour) return haut?'rue_haut':'rue_bas'; return haut?'cour_haut':'cour_bas'; }
function freeVids(keep){ for(const id in vids){ if(keep&&keep.includes(id)) continue; const v=vids[id]; try{ v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }catch(e){} delete vids[id];
  if(blobs[id]&&String(blobs[id]).startsWith('blob:')){ const u=CL[id], others=Object.keys(blobs).some(k=>k!==id&&blobs[k]===blobs[id]&&(keep||[]).includes(k)); if(!others){ URL.revokeObjectURL(blobs[id]); if(window.__vc) delete __vc[u]; } } delete blobs[id]; delete loading[id]; } }
// Les films se chargent une fois le choix fait : étage survolé, appartement dont la fiche est ouverte, entrée de l'appartement affiché.
const LEGER=!!(navigator.connection&&navigator.connection.saveData);
function prefetch(){ preparerVisite(S.L,S.lot); if(!REDUIT&&CL[ENT(S.lot)]) load(ENT(S.lot)); }
function prefetchLevel(L){ if(REDUIT||LEGER) return; setTimeout(()=>{ if(S.v==='niveau'&&S.L===L&&CL['r_etage'+L]) load('r_etage'+L); },1500); }
function prefetchLot(k){ preparerVisite(S.L,k); pre(LOTI(k)); if(!REDUIT&&CL['lot'+LOTN[k]]) load('lot'+LOTN[k]); }
function ovl(k){ let o=$('ov'+k); if(!o){ o=document.createElement('img'); o.id='ov'+k; o.className='layer'; o.alt=''; o.style.cssText='opacity:0;display:none;pointer-events:none'; } $('vids').appendChild(o); return o; }
function hideOvl(){ for(const k of ['a','b']){ const o=$('ov'+k); if(o){ o.style.display='none'; o.style.opacity=0; } } }
async function playClip(id,t,deadline,flip,a,b){ if(!CL[id]||REDUIT) return false; $('load').textContent='Chargement de la vidéo…';
  const v=await Promise.race([ready(id),wait(Math.max(0,deadline-Date.now())).then(()=>null)]); $('load').textContent='';
  if(t!==tok||!v||v.readyState<2) return false; v.style.transform=flip?'scaleX(-1)':'';
  const OA=a?ovl('a'):null, OB=b?ovl('b'):null, F=0.45;
  if(OA){ OA.style.transform=a[1]?'scaleX(-1)':''; if(OA.getAttribute('src')!==a[0]) OA.src=a[0]; await OA.decode().catch(()=>{}); OA.style.opacity=1; OA.style.display='block'; }
  if(OB){ OB.style.transform=b[1]?'scaleX(-1)':''; if(OB.getAttribute('src')!==b[0]) OB.src=b[0]; OB.decode().catch(()=>{}); OB.style.opacity=0; OB.style.display='block'; }
  if(OA||OB){ const loop=()=>{ if(t!==tok) return; const d=v.duration||5, c=v.currentTime; if(OA) OA.style.opacity=Math.max(0,1-c/F); if(OB) OB.style.opacity=Math.min(1,Math.max(0,(c-(d-F))/F)); if(!v.ended&&!v.paused||c<0.05) requestAnimationFrame(loop); else { if(OA) OA.style.opacity=0; if(OB) OB.style.opacity=1; } }; requestAnimationFrame(loop); }
  return new Promise(res=>{ v.currentTime=0; v.classList.add('on'); requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(t!==tok) return; document.querySelectorAll('#vids video').forEach(o=>{ if(o!==v) o.classList.remove('on'); }); }));
    const sk=$('skip'); let lim=0; const fin=r=>{ clearTimeout(lim); sk.hidden=true; sk.onclick=null; res(r); }; lim=setTimeout(()=>fin(false),(v.duration||6)*1000+3000);
    sk.hidden=false; sk.onclick=()=>{ try{ v.currentTime=Math.max(0,(v.duration||5)-0.08); }catch(e){} }; v.onended=()=>fin(true); v.play().catch(()=>fin(false)); }); }
const FULL=()=>({left:0,top:0,width:innerWidth,height:innerHeight});
const RECT=()=>{ const r=$('stage').getBoundingClientRect(); return {left:r.left,top:r.top,width:r.width,height:r.height}; };
const px=o=>({left:o.left+'px',top:o.top+'px',width:o.width+'px',height:o.height+'px'});
function hold(src,flip,rect,x){ const h=$(x?'holdx':'hold'); $(x?'hold':'holdx').style.display='none'; h.style.transform=flip?'scaleX(-1)':''; Object.assign(h.style,px(rect||RECT())); if(h.getAttribute('src')!==src) h.src=src; return h.decode().catch(()=>{}).then(()=>{ h.style.display='block'; }); }
async function morphImg(src,flip,from,to,ms){ const h=$('holdx'), A=16/9;
  const cov=r=>{ const w=Math.max(r.width,r.height*A), hh=w/A; return {x:r.left+(r.width-w)/2,y:r.top+(r.height-hh)/2,w,h:hh}; };
  const a=cov(from), e=cov(to), fl=flip?` translateX(${e.w}px) scaleX(-1)`:'';
  Object.assign(h.style,{objectFit:'fill',left:e.x+'px',top:e.y+'px',width:e.w+'px',height:e.h+'px',transformOrigin:'0 0'});
  if(h.getAttribute('src')!==src) h.src=src; await h.decode().catch(()=>{});
  const T0=`translate(${a.x-e.x}px,${a.y-e.y}px) scale(${a.w/e.w})`+fl, T1='translate(0px,0px) scale(1)'+fl;
  $('hold').style.display='none'; h.style.transform=T0; h.style.display='block';
  if(Math.abs(a.w-e.w)<2&&Math.abs(a.x-e.x)<2&&Math.abs(a.y-e.y)<2){ h.style.transform=T1; return; }
  try{ await h.animate([{transform:T0},{transform:T1}],{duration:REDUIT?1:(ms||560),easing:'cubic-bezier(.4,0,.2,1)'}).finished; }catch(err){}
  h.style.transform=T1; }
function release(img){ const done=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{ $('hold').style.display='none'; { const hx=$('holdx'); if(hx) hx.style.display='none'; } },120)));
  if(img&&!img.complete) img.decode().catch(()=>{}).then(done); else if(img) img.decode().catch(()=>{}).then(done); else done(); }
const decBase=b=>b.decode?b.decode().catch(()=>{}):Promise.resolve();
async function enterFlat(){ const t=++tok; stopAnims(); const from={...S}; const dl=Date.now()+LIMIT; skip(true,from);
  const MIR=from.lot==='A2'||from.lot==='A3', arrive={v:'piece',L:from.L,lot:from.lot,room:'sejour',frame:VUES.sejour};
  if(CL.entree){ // de la coupe du lot jusqu'au séjour, en un seul mouvement
    showScene(true); setZoom(NOZ); const b=$('base'); setImg(b,LOTI(from.lot)); b.style.transform=MIR?'scaleX(-1)':''; zones([]); $('hint').textContent=''; $('tag').textContent='';
    pre(VUES.sejour); const ok=await playClip(ENT(from.lot),t,dl,MIR,[LOTI(from.lot),MIR],[VUES.sejour,MIR]); if(t!==tok) return; skip(false);
    if(ok){ await morphImg(VUES.sejour,MIR,RECT(),FULL()); if(t!==tok) return; go(arrive); return; }
    if(!REDUIT) toast('Film indisponible. Passage à la vue fixe.'); }
  skip(false); go(arrive); }
function skip(){}
// ---- passages d'une vue à l'autre ----
async function go(n,fromHash){
  const t=++tok; stopAnims(); skip(false); const p=S; S=n;
  { const h=hashOf(n); if(location.hash!=='#'+h) history.replaceState(null,'','#'+h); dire('etat',{hash:h,v:n.v,L:n.L,lot:n.lot?LOTN[n.lot]:undefined}); }
  if(!['lot','piece'].includes(n.v)) suspendrePrechargement();
  if(n.v==='lot') preparerVisite(n.L,n.lot);
  setV(n.v); ZOOM=zoomT(); levels(); crumbs();
  const base=$('base'), fade=$('fade'), lift=$('lift'); lift.style.display='none'; fade.style.opacity=0; base.style.transform=''; if(!n.frame) setTimeout(()=>{ if(S===n&&n.v!=='piece'){ $('hold').style.display='none'; { const hx=$('holdx'); if(hx) hx.style.display='none'; } } },6000);
  const MIRp=p.lot==='A2'||p.lot==='A3';
  const backToBloc=async L=>{ if(!CL['r_etage'+L]) return false; showScene(true); zones([]); $('hint').textContent=''; $('tag').textContent='';
    setZoom(NOZ); setImg(base,IMG.top(L)); const ok=await playClip('r_etage'+L,t,Date.now()+2500,false,[IMG.top(L),0],[VUES.bloc,0]); if(t!==tok) return null;
    setImg(base,VUES.bloc); await Promise.race([decBase(base),wait(1500)]); return ok; };
  $('stage').setAttribute('aria-label',n.v==='res'?'Résidence Ardentia':'Meuse');
  if(n.v==='res'){
    showScene(true); setZoom(NOZ); setImg(base,IMG.res);
    vueAerienne();
    await decBase(base);
    return;
  }
  if(n.v==='bloc'){
    if(p.v==='niveau'){ const r=await backToBloc(p.L); if(r===null) return; }
    if(p.v==='res'){ vBloc(); setImg(base,IMG.res); await anim(zoomEl,[{transform:NOZ},{transform:ZOOM}],{duration:800}); if(t!==tok) return; }
    setZoom(ZOOM); setImg(base,IMG.res); await Promise.race([decBase(base),wait(1500)]); if(t!==tok) return; vBloc(); stopAnims(); fade.style.opacity=0; anim($('hot'),[{opacity:0},{opacity:1}],{duration:450}); return; }
  if(n.v==='niveau'){ const top=IMG.top(n.L); pre(top);
    if(p.v==='lot'&&CL['r_lot'+LOTN[p.lot]]){ showScene(true); zones([]); $('hint').textContent=''; $('tag').textContent=''; setZoom(NOZ);
      setImg(base,LOTI(p.lot)); base.style.transform=MIRp?'scaleX(-1)':''; const haut=false;
      await playClip('r_lot'+LOTN[p.lot],t,Date.now()+2500,false,[LOTI(p.lot),MIRp],[top,0]); if(t!==tok) return; base.style.transform='';
      if(haut){ setImg(base,VUES.topr); await decBase(base); await playClip('r_rot',t,Date.now()+2500,false,[VUES.topr,0],[top,0]); if(t!==tok) return; } }
    else if(p.v==='bloc'||p.v==='res'){ zones([]); $('hint').textContent='';
      if(p.v==='res'){ setImg(base,IMG.res); await anim(zoomEl,[{transform:NOZ},{transform:ZOOM}],{duration:700}); if(t!==tok) return; }
      setImg(base,VUES.bloc); setZoom(NOZ); let okv=false;
      if(CL['etage'+n.L]){ okv=await playClip('etage'+n.L,t,Date.now()+6000,false,[VUES.bloc,0],[top,0]); if(t!==tok) return; }
      if(!okv){ fade.src=VUES.bloc; fade.style.opacity=1; setImg(base,top); await anim(fade,[{opacity:1},{opacity:0}],{duration:500}); if(t!==tok) return; } }
    else if(p.v==='piece'){ fade.src=LOTI(p.lot); fade.style.opacity=0; }
    setZoom(NOZ); setImg(base,top); await Promise.race([decBase(base),wait(1500)]); if(t!==tok) return;
    vNiveau(true); stopAnims(); fade.style.opacity=0; anim($('hot'),[{opacity:0},{opacity:1}],{duration:450}); return; }
  if(n.v==='lot'){
    if(p.v==='piece'&&p.room==='sejour'&&CL[RENT(p.lot)]&&curPano&&curPano.init){ setV('piece'); const P=curPano, a={...P.state}, b=P.init;
      let dy=((b.yaw-a.yaw)%360+540)%360-180; const t0=performance.now(), D=650;
      await new Promise(r=>{ const f=()=>{ if(t!==tok) return r(); const k=Math.min(1,(performance.now()-t0)/D), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
        P.look(a.yaw+dy*e,a.pitch+(b.pitch-a.pitch)*e,a.fov+(b.fov-a.fov)*e); k<1?requestAnimationFrame(f):r(); }; f(); }); if(t!==tok) return;
      await morphImg(VUES.sejour,MIRp,FULL(),FULL()); setV('lot'); showScene(true); zones([]); $('hint').textContent=''; $('tag').textContent=''; setZoom(NOZ); setImg(base,VUES.sejour); base.style.transform=MIRp?'scaleX(-1)':'';
      await decBase(base); await morphImg(VUES.sejour,MIRp,FULL(),RECT()); if(t!==tok) return; const pc=playClip(RENT(p.lot),t,Date.now()+2500,MIRp,[VUES.sejour,MIRp],[LOTI(p.lot),MIRp]); setTimeout(()=>{ { const hx=$('holdx'); if(hx) hx.style.display='none'; } },120); const ok=await pc; if(t!==tok) return; base.style.transform=''; if(ok){ await hold(LOTI(p.lot),MIRp); vLot(); stopAnims(); release($('sheet').querySelector('.cp>img')); return; } }
    if(p.v==='niveau'&&CL['lot'+LOTN[n.lot]]){ showScene(true); zones([]); $('hint').textContent=''; $('tag').textContent=''; setZoom(NOZ); setImg(base,IMG.top(n.L));
      pre(LOTI(n.lot)); const MIRl=n.lot==='A2'||n.lot==='A3'; let st=IMG.top(n.L);
      if(HAUT(n.lot)&&CL.rot){ await playClip('rot',t,Date.now()+2500,false,[st,0],[VUES.topr,0]); if(t!==tok) return; st=VUES.topr; setImg(base,st); await decBase(base); }
      await playClip('lot'+LOTN[n.lot],t,Date.now()+2500,false,[st,0],[LOTI(n.lot),MIRl]); if(t!==tok) return; const MIRn=n.lot==='A2'||n.lot==='A3'; await hold(LOTI(n.lot),MIRn); vLot(); stopAnims(); release($('sheet').querySelector('.cp>img')); return; }
    vLot(); await anim($('sheet'),[{opacity:0},{opacity:1}],{duration:300}); return; }
  if(n.v==='piece'){
    const fr=n.frame;
    vPiece();
    if(fr) release($('room').querySelector('.ph img'));
    else $('hold').style.display=$('holdx').style.display='none';
    return;
  }
}
// ---- adresses ----
const hashOf=n=>n.v==='res'?'vue-aerienne':n.v==='bloc'?'bloc-a':n.v==='niveau'?'niveau-'+n.L:n.v==='lot'?`lot-${n.L}-${LOTN[n.lot]}`:n.v==='piece'?`piece-${n.L}-${LOTN[n.lot]}-${n.room}`:'bloc-a';
function parse(h){ let m; h=(h||'').replace('#','');
  if(h==='vue-aerienne') return {v:'res'};
  if(m=h.match(/^niveau-([0-3])$/)) return {v:'niveau',L:+m[1]};
  if(m=h.match(/^lot-([0-3])-([1-4])$/)) return {v:'lot',L:+m[1],lot:KEYS[m[2]-1]};
  if((m=h.match(/^piece-([0-3])-([1-4])-([a-z0-9]+)$/))&&ROOMS.some(r=>r.id===m[3])) return {v:'piece',L:+m[1],lot:KEYS[m[2]-1],room:m[3]};
  return {v:'bloc'}; }
function up(){ const s=S; if(s.v==='res') return {v:'accueil'}; if(s.v==='piece') return {v:'lot',L:s.L,lot:s.lot}; if(s.v==='lot') return {v:'niveau',L:s.L,lot:s.lot}; if(s.v==='niveau') return {v:'bloc'}; return {v:'res'}; }
function openRoom(id){ if(VIEWS[id]) go({v:'piece',L:S.L??2,lot:S.lot??'A1',room:id}); else mark(id); }
// ---- fiche de l'appartement, légende des statuts, rappel discret pendant la visite ----
const ardCounts=list=>({dispo:list.filter(m=>stOf(m)==='dispo').length,res:list.filter(m=>stOf(m)==='res').length,sold:list.filter(m=>stOf(m)==='sold').length});
function ardLegend(){ const el=$('ardLegend'), show=S.v==='bloc'||S.v==='niveau'; el.hidden=!show; if(!show) return;
  const c=ardCounts(S.v==='niveau'?MAN.filter(m=>m.niveau===S.L):MAN);
  el.innerHTML=`<span class="l-dispo"><i></i><b>${c.dispo}</b> disponible${c.dispo>1?'s':''}</span><span class="l-res"><i></i><b>${c.res}</b> réservé${c.res>1?'s':''}</span><span class="l-sold"><i></i><b>${c.sold}</b> vendu${c.sold>1?'s':''}</span><span class="l-ou">${S.v==='niveau'?'Meuse · '+NIV(S.L):'Meuse · '+MAN.length+' appartements'}</span>`; }
let ardPick=null;
function ardClose(){ $('ard-card').hidden=true; ardPick=null; document.querySelectorAll('#hotg>g.ard-pick').forEach(g=>g.classList.remove('ard-pick')); document.querySelectorAll('#extra [data-lot]').forEach(b=>b.setAttribute('aria-pressed','false')); }
function ardOpen(k,calme){ const m=lotInfo(S.L,k); if(!m) return; ardPick=k; const st=stOf(m), c=$('ard-card');
  document.querySelectorAll('#hotg>g').forEach(g=>g.classList.toggle('ard-pick',g.dataset.k===k));
  document.querySelectorAll('#extra [data-lot]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lot===k)));
  c.className=st==='sold'?'sold':''; c.innerHTML=`<header><div><p class="bld">Meuse · ${NIVL(m.niveau)}</p><h3 class="ref" id="titre-fiche" tabindex="-1">Appartement ${m.id}</h3></div><button type="button" class="x" aria-label="Fermer la fiche">×</button></header>
   <p class="price">${eur(prixOf(m))}<small>Prix indicatif hors frais</small></p>
   <dl>${[['Statut',`<span class="st ${st}">${stTxt[st]}</span>`],['Vue','Côté '+COTE(k)],['Étage',NIV(m.niveau)],['Chambres',String(DATA.chambres)],['Surface',fr(HAB)+' m²'],['Terrasse',TERRASSE]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
   <div class="acts"><button type="button" data-a="lot">Voir le plan</button><button type="button" class="p" data-a="360">Visiter en 360°</button></div>`;
  c.hidden=false;
  c.querySelector('.x').onclick=()=>{ ardClose(); const z=document.querySelector(`#hotg>g[data-k="${k}"] .hit`); if(z) z.focus({preventScroll:true}); };
  c.querySelector('[data-a=lot]').onclick=()=>go({v:'lot',L:S.L,lot:k});
  c.querySelector('[data-a="360"]').onclick=()=>go({v:'piece',L:S.L,lot:k,room:'sejour'});
  prefetchLot(k); dire('lot',{L:S.L,lot:LOTN[k]});
  if(!calme){ const pn=$('panneau'); if(pn.scrollHeight>pn.clientHeight+4) c.scrollIntoView({block:'nearest',behavior:REDUIT?'auto':'smooth'}); } }
function ardChip(){ const el=$('ard-chip'), on=S.v==='piece'&&S.lot; el.hidden=!on; if(!on) return; const m=lotInfo(S.L,S.lot), st=stOf(m);
  el.innerHTML=`<span>Meuse · ${m.id}</span><b class="${st==='sold'?'sold':''}">${eur(prixOf(m))}</b><span class="st ${st}">${stTxt[st]}</span>`; }
// Chaque changement de vue met à jour la fiche, la légende et la rangée des pièces. « Résidence » ramène à la page.
const _go=go;
go=async function(n,fromHash){ if(n.v==='accueil'){ quitter(); return; } ardClose(); const r=_go(n,fromHash); setTimeout(()=>{ ardLegend(); ardChip(); rail(); },0); return r; };
// ---- événements ----
$('hot').addEventListener('click',e=>{ const g=e.target.closest('#hotg>g'); if(!g) return; const k=g.dataset.k;
  if(S.v==='res') return choisirBloc(k);
  if(S.v==='bloc'){ const L=+k.slice(1); if(isTouch){ pickLevel(L); return; } go({v:'niveau',L}); }
  else if(S.v==='niveau'){ if(ardPick===k) go({v:'lot',L:S.L,lot:k}); else ardOpen(k); } });
$('hot').addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('hit')){ e.preventDefault(); const g=e.target.closest('#hotg>g'), k=g.dataset.k;
  if(S.v==='res') return choisirBloc(k);
  if(S.v==='bloc') go({v:'niveau',L:+k.slice(1)}); else if(S.v==='niveau'){ if(ardPick===k) go({v:'lot',L:S.L,lot:k}); else { ardOpen(k); const t=$('titre-fiche'); if(t) t.focus({preventScroll:true}); } } } });
const survol=e=>{ const g=e.target.closest&&e.target.closest('#hotg>g'); if(!g) return; if(S.v==='bloc') pickLevel(+g.dataset.k.slice(1),true); else lit(g.dataset.k); };
$('hot').addEventListener('mouseover',e=>{ if(!isTouch) survol(e); });
$('hot').addEventListener('focusin',survol);
$('hot').addEventListener('mouseleave',()=>{ if(S.v!=='bloc') lit(null); });
$('lvls').addEventListener('click',e=>{ const b=e.target.closest('button[data-l]'); if(!b) return; const L=+b.dataset.l;
  if(S.v==='bloc'){ if(sel===L) go({v:'niveau',L}); else { pickLevel(L); const n=$('lvls').querySelector(`[data-l="${L}"]`); if(n) n.focus({preventScroll:true}); } }
  else if(L!==S.L) go({v:'niveau',L}); });
$('extra').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.bloc&&S.v==='res') return choisirBloc(b.dataset.bloc);
  if(b.dataset.lot&&S.v==='niveau'){ if(ardPick===b.dataset.lot) go({v:'lot',L:S.L,lot:b.dataset.lot}); else ardOpen(b.dataset.lot); }
  else if(b.dataset.room) openRoom(b.dataset.room); });
$('sheet').addEventListener('click',e=>{ const r=e.target.closest('.cp [data-room]'); if(r) openRoom(r.dataset.room); });
$('rail').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
  if(b.id==='railPli'){ railFerme=!railFerme; rail(); $('railPli').focus({preventScroll:true}); }
  else if(b.dataset.step) stepRoom(+b.dataset.step);
  else if(b.dataset.room&&b.dataset.room!==S.room) openRoom(b.dataset.room); });
$('pbody').addEventListener('click',e=>{ const r=e.target.closest('[data-room]'); if(r&&VIEWS[r.dataset.room]){ $('pdlg').close(); openRoom(r.dataset.room); } });
$('pferme').addEventListener('click',()=>$('pdlg').close());
$('crumbs').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.c; if(k===S.v) return;
  go(k==='res'?{v:'res'}:k==='bloc'?{v:'bloc'}:k==='niveau'?{v:'niveau',L:S.L,lot:S.lot}:{v:'lot',L:S.L,lot:S.lot}); });
$('back').addEventListener('click',()=>go(up()));
$('quitter').addEventListener('click',quitter);
addEventListener('keydown',e=>{
  if(e.key==='Escape'){ if($('pdlg').open) return; if(document.fullscreenElement) return; if(!$('ard-card').hidden){ ardClose(); return; } go(up()); return; }
  if(S.v==='piece'&&!$('pdlg').open&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.target.closest('.rail-liste')) stepRoom(e.key==='ArrowRight'?1:-1); });
$('info').addEventListener('click',e=>{ const b=e.target.closest('.fold'); if(!b) return; infoMin=!infoMin; infoOpen=!infoMin; $('info').classList.toggle('min',infoMin); b.textContent=infoMin?'+':'–'; b.setAttribute('aria-expanded',String(!infoMin)); });
addEventListener('hashchange',()=>{ const n=parse(location.hash); if(hashOf(n)!==hashOf(S)||S.v==='none') demarrer(n); });
// ---- ouverture, mise en veille et réveil demandés par la page ----
let pretDit=false;
function pret(){ if(!pretDit){ pretDit=true; dire('pret'); } }
function demarrer(n){ pretDit=false;
  if(n.v==='bloc'&&(S.v==='none'||S.v==='veille')){ S={v:'res'}; setV('bloc'); pre(IMG.res).then(()=>{ pret(); if(S.v==='res') go(n,true); }); setTimeout(pret,1800); }
  else { if(S.v==='veille') S={v:'none'}; const fin=go(n,true); Promise.race([fin,wait(1500)]).then(pret); } }
addEventListener('message',e=>{ if(e.origin!==location.origin||!e.data||e.data.source!=='ardentia-page') return; const d=e.data;
  if(d.type==='aller'){ const n=parse(d.hash); if(d.force||S.v==='none'||S.v==='veille'||hashOf(n)!==hashOf(S)) demarrer(n); else pret(); }
  else if(d.type==='chauffer'){ pre(IMG.res); pre(VUES.bloc); }
  else if(d.type==='veille'){ suspendrePrechargement(); ++tok; stopAnims(); if(curPano) curPano.stop(); moteur=null; freeVids(); try{ if($('pdlg').open) $('pdlg').close(); }catch(err){} $('room').innerHTML=''; $('rail').hidden=true; S={v:'veille'}; } });
if(location.hash.length>1) demarrer(parse(location.hash)); else dire('charge');
})();
