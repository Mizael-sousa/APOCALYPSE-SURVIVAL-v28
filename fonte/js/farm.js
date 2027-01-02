/* ===== ESTAÇÕES, CLIMA E AGRICULTURA ===== */
var SEASONS=['Primavera','Verão','Outono','Inverno'],SLEN=7,TINT=[[120,220,110,.02],[255,190,70,.04],[210,110,30,.05],[170,200,255,.09]];
var WX={sol:'Ensolarado',nub:'Nublado',chuva:'Chuvoso',temp:'Tempestade',nev:'Neblina',neve:'Neve'};
var CROPS=[['cenoura','Cenoura',1440,[1,1,1,0],3],['batata','Batata',2160,[1,1,1,0],4],['milho','Milho',2880,[.8,1.3,.6,0],5],['tomate','Tomate',2160,[1,1.3,.6,0],4],['trigo','Trigo',2880,[1,1,1,.4],3]];
CROPS.forEach(function(c){var id='s_'+c[0];IT[id]='Semente: '+c[1];CAT[id]=1;DESC[id]='Plante em um canteiro ou estufa.'});
var PL=new Image(),plOk=false;PL.src='sprites/plantas.png';
var NM=['canteiro','estufa','reserv'];['h','e'].forEach(function(p){for(var n=0;n<20;n++)NM.push(p+(n/4|0)+n%4)});
SOLID.estufa=SOLID.reserv=1;/* v90: no canteiro se anda por cima; a estufa e o reservatório são construções */
/* v92: canteiro só com a enxada, sem custo; fica na lista para poder demolir */BUILD.canteiro=['Canteiro',{}];BUILD.estufa=['Estufa',{madeira:8,pedra:4}];BUILD.reserv=['Reservatório de água',{madeira:4,pedra:4}];
function compose(){var a=IMG.cenario;if(plOk||!a.getContext||!PL.complete||!PL.width)return;var n=document.createElement('canvas');n.width=(OBJ.length+NM.length)*48;n.height=64;var g=n.getContext('2d');g.drawImage(a,0,0);g.drawImage(PL,OBJ.length*48,0);OBJ.push.apply(OBJ,NM);IMG.cenario=n;plOk=true}
var fIcon=icon;icon=function(id,x,y,s){var k=CROPS.findIndex(function(c){return 's_'+c[0]===id});if(k<0)return fIcon(id,x,y,s);X.drawImage(PL,(3+k*4+3)*48,16,48,48,x,y,s,s)};
function day(){return Math.floor(G.time/1440)}
function seasonDay(){return Math.max(0,day()-P.day0)}
function season(){return Math.floor(seasonDay()/SLEN)%4}
function pickWx(){var t=[[4,2,3,1,1,0],[6,2,1,1,0,0],[2,3,3,1,3,0],[2,3,0,0,2,4]][season()],r=Math.random()*t.reduce(function(a,b){return a+b}),i=0;while((r-=t[i])>0)i++;return Object.keys(WX)[i]}
function wet(){return P.wx.k==='chuva'||P.wx.k==='temp'}
/* v90: cada canteiro ou estufa tem 9 covas, em 3 fileiras de 3: o.cv[fileira*3+coluna]. Cova vazia: null. Plantada: {c:cultura, g:progresso de 0 a 1, w:minutos de terra molhada}.
   Save antigo (uma planta só, em o.c, o.g e o.w): a planta passa para a cova do centro */
var COVAS=9;function semPlantas(){var v=[];while(v.length<COVAS)v.push(null);return v}
function covas(o){if(!Array.isArray(o.cv)){o.cv=semPlantas();if(CROPS[o.c])o.cv[4]={c:o.c,g:o.g||0,w:o.w||0};o.t=o.e?'estufa':'canteiro';delete o.c;delete o.g;delete o.w}while(o.cv.length<COVAS)o.cv.push(null);return o.cv}
function plantas(o){return covas(o).filter(Boolean)}
var PLT={w:null,v:-1,l:[]};function plots(){if(PLT.w!==W||PLT.v!==MAPA_V){PLT={w:W,v:MAPA_V,l:Object.keys(W.diff).filter(function(k){var o=W.o[k];return o&&o.p})};PLT.l.forEach(function(k){covas(W.o[k])})}return PLT.l}
function storm(){plots().forEach(function(k){var o=W.o[k];if(!o.e)plantas(o).forEach(function(s){if(Math.random()<.4)s.g=Math.max(0,s.g-.2)})});toast('Tempestade: plantações externas danificadas')}
function watered(i){return[-2,-1,0,1,2].some(function(a){return[-2,-1,0,1,2].some(function(b){var o=W.o[i+a*N+b];return o&&o.t==='reserv'})})}
/* cada cova cresce sozinha: só nos minutos em que a terra dela esteve molhada */
function grow(){plots().forEach(function(k){var o=W.o[k],dt=Math.max(0,G.time-o.u)||0,l=plantas(o);o.u=G.time;if(!dt||!l.length)return;var sempre=watered(+k),ch=sempre||o.e?0:CLIMA94.choveu(G.time-dt,G.time);/* minutos de chuva desde a última conta */
l.forEach(function(s){var m=sempre?dt:Math.min(dt,s.w+ch),c=CROPS[s.c];s.w=sempre?Math.max(s.w,360):Math.min(1440,Math.max(0,s.w-dt+ch)+ch*3);if(o.e&&o.n>2){m=dt;s.w=1440}/* estufa nível 3 rega sozinha */if(s.g<1)s.sec=Math.min(9999,(s.sec||0)+dt-m);s.g=Math.min(1,s.g+m*(o.e?1:c[3][season()])*AGRO100.fator(o,s)/c[2])})})}
var fPlace=place;place=function(){var k=placing,i=front();fPlace();var o=W.o[i];if(o&&o.t===k&&k==='estufa'){o.p=1;o.cv=semPlantas();o.u=G.time;o.e=1;setObj(i,o)}};
var fInt=interact;interact=function(){var i=front(),o=W.o[i];var bush=o&&o.t==='arbusto';fInt();if(bush&&!W.o[i]&&Math.random()<.35){var id='s_'+CROPS[Math.random()*5|0][0];if(give(id,1))toast('Encontrou '+IT[id])}};
var fMig=migrate;migrate=function(){fMig();if(P.day0===undefined){P.day0=day();CROPS.slice(0,8).forEach(function(c){P.over['s_'+c[0]]=2})}if(!P.wx)P.wx={k:'sol',t0:G.time,until:G.time+600}};
var tick=0;
var fUpd=updatePlayer;updatePlayer=function(dt){fUpd(dt);if((tick-=dt)<0){tick=2;grow()}
var s=season(),k=P.wx.k,in_=inside(P),warm=nearObj('fogueira',3)||nearObj('abrigo',2)||P.eq==='tocha'||in_;
if(!warm)P.temp-=dt*((s===3?.04:0)+(wet()||k==='neve'?.02:0));if(s===1){P.water=Math.max(0,P.water-.08*dt)}
if(k==='temp'&&!in_)P.en=Math.max(0,P.en-dt);
};
var fDraw=drawWorld;drawWorld=function(ts){compose();fDraw(ts);var s=season(),a=TINT[(s+3)%4],b=TINT[s],m=seasonDay()?Math.min(1,(G.time%1440)/720):1;if(seasonDay()%SLEN)m=1;
box(0,0,1920,1080,'rgba('+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*m)})+','+(a[3]+(b[3]-a[3])*m)+')');
CLIMA94.desenha()};/* céu, chuva, neblina, raios: clima94.js */
var fHud=drawHUD;drawHUD=function(){fHud();painelLugar()};
var fPause=pauseMenu;pauseMenu=function(){fPause();UI.items.splice(4,0,{label:'Agricultura',fn:farmMenu},{label:'Clima e calendário',fn:calendar})};
