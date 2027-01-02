var CASAS_IMG={"mesa": "sprites/casas/mesa.png", "armario": "sprites/casas/armario.png", "luminaria": "sprites/casas/luminaria.png", "fogao": "sprites/casas/fogao.png", "prateleira": "sprites/casas/prateleira.png", "casas": "sprites/casas/casas.png"};
/* ===== CASAS COMPLETAS, INTERIORES E MÓVEIS ===== */
(function(){
var F={};for(var k in CASAS_IMG){F[k]=new Image();F[k].src=CASAS_IMG[k]}
/* nome, custo, largura, [col,lin] do desenho, sala [l,a], móveis iniciais [dx,dy,tipo] (dy conta de cima) */
var M={cabana:['Cabana de madeira',{madeira:15},2,[0,1],[5,4],[[0,0,'cama']]],
casinha:['Casa pequena',{madeira:25,pedra:5},2,[1,1],[7,5],[[0,0,'cama'],[6,0,'mesa']]],
casapedra:['Casa de pedra',{pedra:30,madeira:10},3,[0,3],[8,6],[[0,0,'cama'],[7,0,'fogao'],[3,0,'mesa']]],
reforcada:['Casa reforçada',{pedra:25,madeira:20,ferro:6},3,[1,3],[9,6],[[0,0,'cama'],[8,0,'fogao'],[4,0,'armario'],[0,4,'bancada']]],
casagrande:['Casa grande',{madeira:50,pedra:25,ferro:4},4,[2,0],[13,8],[[0,0,'cama2'],[12,0,'fogao'],[10,0,'prateleira'],[5,3,'mesa'],[4,3,'cadeira'],[3,0,'armario'],[12,6,'luminaria']]],
refugio:['Abrigo de sobrevivência',{madeira:18,pedra:8},2,[0,0],[6,4],[[0,0,'cama'],[5,0,'bancada']]],
bunkercasa:['Bunker subterrâneo',{pedra:40,ferro:15},2,[2,3],[11,7],[[0,0,'cama2'],[2,0,'armario'],[3,0,'armario'],[8,0,'fogao'],[10,0,'bancada'],[5,0,'luminaria']]],
oficina_e:['Oficina',{madeira:30,ferro:6},3,[0,0],[8,6],[[0,0,'bancada'],[3,0,'bancada'],[7,0,'bau']]],
deposito_e:['Depósito',{madeira:35,pedra:10},3,[0,0],[9,6],[[0,0,'bau'],[2,0,'bau'],[4,0,'armario'],[6,0,'armario']]],
bunker_e:['Bunker reforçado',{pedra:45,ferro:10},3,[0,0],[9,7],[[0,0,'cama2'],[3,0,'armario'],[6,0,'fogao']]],
melhorada:['Casa melhorada',{madeira:30,pedra:20},3,[0,0],[10,7],[[0,0,'cama2'],[4,0,'fogao'],[6,0,'mesa'],[9,0,'armario']]],
comunitario:['Centro comunitário',{madeira:60,pedra:40},4,[0,0],[13,8],[[4,3,'mesa'],[5,3,'mesa'],[3,3,'cadeira'],[6,3,'cadeira'],[0,0,'fogao'],[12,0,'armario'],[8,0,'luminaria']]],
/* v88: os três tipos de casa do menu (sempre no fim da lista: a posição escolhe o desenho antigo) e a loja da vila */
casa_palha:['Casa de palha',{fibra:10,madeira:12},3,[0,0],[6,5],[]],
casa_madeira:['Casa de madeira',{tabua:10,madeira:6},3,[0,0],[8,5],[]],
casa_pedra:['Casa de pedra',{pedra:30,tabua:6,ferro:2},3,[0,0],[10,6],[]],
loja_vila:['Loja da vila',{},4,[0,0],[9,6],[]],
/* v95: moradia dos sobreviventes. Nasce como obra (c.ob = 0 a 9 etapas; ver vila95.js) e fica pronta com 2 camas */
moradia:['Moradia (obra, 2 camas)',{madeira:20,pedra:8},3,[0,0],[8,5],[[0,0,'cama'],[2,0,'cama'],[4,0,'luminaria'],[6,0,'mesa'],[7,0,'armario']]],
/* v100: estufa em que se entra; canteiros, tanque e painel já vêm dentro (agro100.js) */
estufagrande:['Estufa de vidro',{vidro:20,barra99:8,tabua:10,pedra:20},4,[0,0],[9,7],[[0,0,'tanque100'],[4,0,'painel100']].concat([1,2,6,7].reduce(function(l,x){return l.concat([[x,1,'canteiro'],[x,3,'canteiro'],[x,5,'canteiro']])},[]))],
/* v101: modelos novos, desenhados em lar101.js; vêm vazios, o casarão já com cômodos */
tora101:['Cabana de toras',{madeira:30,fibra:8},3,[0,0],[8,6],[]],
chale101:['Chalé',{tabua:14,pedra:12,vidro:4},3,[0,0],[9,7],[]],
tijolo101:['Casa de tijolos',{pedra:40,tabua:10,vidro:6},4,[0,0],[11,7],[]],
casarao101:['Casarão com varanda',{tabua:30,pedra:30,vidro:10,barra99:6},5,[0,0],[15,8],[]]};
/* casas desde a v79 vêm vazias, menos a moradia */
function vazia(c){return c.v>=79&&c.m!=='moradia'&&c.m!=='estufagrande'}
/* desenho inteiro de cada modelo: [imagem, largura do corpo, centro do corpo na imagem] */
var INTEIRA={casa_palha:['sprites/casas/palha.png',74,37],casa_madeira:['sprites/casas/madeira.png',74,37],casa_pedra:['sprites/casas/pedra.png',74,37],moradia:['sprites/casas/madeira.png',74,37],loja_vila:['sprites/casas/loja.png',83,44]};
for(var k in INTEIRA){var im_=new Image();im_.src=INTEIRA[k][0];INTEIRA[k][0]=im_}window.INTEIRA80=INTEIRA;
var TIPO=['casa_palha','casa_madeira','casa_pedra','tora101','chale101','tijolo101','casarao101'],TROCADAS=['cabana','casinha','casapedra'];/* trocadas pelos três tipos; continuam valendo em jogos salvos */
var EX={cabana:[[4,0,'bau']],casinha:[[5,0,'cadeira'],[0,4,'bau']],casapedra:[[2,0,'cadeira'],[0,5,'bau'],[5,0,'luminaria']],reforcada:[[3,0,'cadeira'],[8,5,'bau']],casagrande:[[0,7,'bau'],[6,3,'cadeira']],refugio:[[3,0,'bau']],bunkercasa:[[0,6,'bau'],[10,6,'bau']]};for(var h in EX)M[h][5]=M[h][5].concat(EX[h]);
var MV={mesa:['Mesa',{madeira:5}],armario:['Armário (guarda itens)',{madeira:9,ferro:1}],luminaria:['Luminária',{madeira:2,ferro:2}],fogao:['Fogão',{pedra:6,ferro:3}],prateleira:['Prateleira',{madeira:6}],cama2:['Cama melhorada',{madeira:12,ferro:2}]};
var INT={cama:1,cama2:1,cadeira:1,cadeirap:1,bau:1,baug:1,bancada:1,mesa:1,armario:1,luminaria:1,fogao:1,prateleira:1};
for(var m in MV){BUILD[m]=MV[m];SOLID[m]=1;TABS[1][1].push(m)}
for(var m in M)if(m!=='loja_vila')BUILD[m]=[M[m][0],M[m][1]];
TABS.push(['Tipo de casa',TIPO]);TABS[0][1]=TABS[0][1].concat(Object.keys(M).filter(function(m){return BUILD[m]&&TIPO.indexOf(m)<0&&TROCADAS.indexOf(m)<0}));SOLID.casa=SOLID.lote=SOLID.cama=1;
window.INFO=function(k){var m=M[k];if(!m)return'';if(k==='moradia')return 'Para 2 moradores. O construtor ergue, ou você mesmo.';return 'Sala '+m[4][0]+'x'+m[4][1]+'. Vem vazia.'};
var D73={cabana:[[[0,3],[4,3]],[[4,0,'cama'],[0,0,'bau'],[0,2,'mesa']]],casinha:[[[2,0],[2,1]],[[0,0,'cama'],[0,3,'bau'],[5,1,'mesa'],[6,1,'cadeira']]],casapedra:[[[3,0],[3,1],[3,2]],[[0,0,'cama'],[0,5,'bau'],[7,0,'fogao'],[6,2,'mesa'],[7,2,'cadeira'],[5,0,'luminaria']]],reforcada:[[[0,2],[1,2],[7,2],[8,2]],[[0,0,'cama'],[2,0,'armario'],[8,0,'fogao'],[6,0,'cadeira'],[0,4,'bancada'],[8,5,'bau']]],casagrande:[[[4,0],[4,1],[4,2],[8,0],[8,1],[8,2],[0,4],[1,4],[2,4]],[[0,0,'cama2'],[3,0,'armario'],[6,1,'mesa'],[5,1,'cadeira'],[7,0,'luminaria'],[12,0,'fogao'],[10,0,'prateleira'],[0,7,'bau']]],refugio:[[[4,2],[5,2],[4,3],[5,3]],[[0,0,'cama'],[3,0,'bancada'],[0,3,'bau']]],bunkercasa:[[[3,0],[3,1],[3,2],[7,0],[7,1],[7,2]],[[0,0,'cama2'],[1,0,'armario'],[2,0,'armario'],[5,0,'luminaria'],[8,0,'fogao'],[10,0,'bancada'],[0,6,'bau'],[10,6,'bau']]],oficina_e:[[[0,4],[0,5],[7,4],[7,5]],[[1,0,'bancada'],[3,0,'bancada'],[7,0,'bau']]],deposito_e:[[[2,2],[2,3],[6,2],[6,3]],[[0,0,'bau'],[2,0,'bau'],[6,0,'armario'],[8,0,'armario']]],bunker_e:[[[0,3],[1,3],[2,3],[6,3],[7,3],[8,3]],[[0,0,'cama2'],[3,0,'armario'],[8,0,'fogao']]],melhorada:[[[6,0],[6,1],[6,2],[6,3]],[[0,0,'cama2'],[9,0,'armario'],[4,0,'fogao'],[3,3,'mesa']]],comunitario:[[[3,2],[9,2],[3,5],[9,5]],[[0,0,'fogao'],[12,0,'armario'],[8,0,'luminaria'],[5,3,'mesa'],[7,3,'mesa'],[4,3,'cadeira'],[8,3,'cadeira']]],casarao101:[[[4,0],[4,1],[4,2],[4,4],[10,0],[10,1],[10,2],[10,4],[0,4],[1,4],[3,4],[11,4],[13,4],[14,4]],[]]};
var sel=null;BUILD.mover=['Mover móvel',{}];INT.mover=1;TABS.forEach(function(t){if(t[1].indexOf('demolir')>=0)t[1].push('mover')});
window.INT=INT;window.MOVEL=function(id){return INT[id]||id==='demolir'};
['mesa','armario','luminaria','fogao','prateleira','cama2','cama'].forEach(function(t){if(!(t in USO))USO[t]=0});
function dentro(){return !!(P.cv&&P.cv.k>=100)}
/* terreno: a casa nasce a partir do quadrado à frente */
function completas(){return (P.casas||[]).map(function(c,id){if(c.del||c.ab||c.ob!=null)return null;var m=M[c.m],rw=m[4][0],rh=m[4][1],o={};
(vazia(c)?[]:(c.v&&D73[c.m])?D73[c.m][1]:m[5]).forEach(function(f){o[(18-rh+f[1])*N+20-(rw>>1)+f[0]]={t:f[2]}});
var d=P.cv&&P.cv.k===100+id?W.diff:(P.cdone&&P.cdone[100+id])||{};for(var i in d){if(d[i])o[i]=d[i];else delete o[i]}
return{id:id,m:c.m,i:c.i,o:Object.keys(o).map(function(k){return o[k].t})}}).filter(Boolean)}
window.CASAS={completas:completas,modelos:Object.keys(M).filter(function(m){return BUILD[m]}),tipos:TIPO};
function lote(k){var w=M[k][2],f=front(),x=f%N,y=f/N|0,l=[];
if(P.dy>0)y+=1;if(P.dx>0)x+=w>>1;if(P.dx<0)x-=(w-1)>>1;
for(var b=-1;b<=0;b++)for(var a=0;a<w;a++){var u=x-(w>>1)+a,v=y+b;l.push(u<1||v<1||u>=N-1||v>=N-1?-1:v*N+u)}
return{l:l,porta:y*N+x}}
function livre(i){if(i<0||W.o[i]||P.floor[i]||P.road&&P.road[i]||W.g[i]===3)return false;var x=(i%N+.5)*T,y=((i/N|0)+.5)*T;return !blocked(x,y)&&!(Math.abs(x-P.x)<50&&Math.abs(y-P.y)<50)}
var can=canPlace;canPlace=function(){return M[placing]?!P.cv&&lote(placing).l.every(livre):can()};
var pl=place;place=function(){var k=placing,f=front();
if(k==='mover'){placing=null;return toast('Use dentro de uma casa')}if(M[k]){if(!canPlace())return toast('Local inválido: limpe a área');if(!canPay(M[k][1]))return toast('Faltam materiais');pay(M[k][1]);
var t=lote(k),id=P.casas.length;P.casas.push(k==='moradia'?{m:k,i:t.porta,v:79,ob:0}:{m:k,i:t.porta,v:79});t.l.forEach(function(i){setObj(i,i===t.porta?{t:'casa',id:id,m:k}:{t:'lote',id:id})});
placing=null;toast(k==='moradia'?'Obra marcada: aperte OK nela para ajudar ou chame um construtor':M[k][0]+' construída');beep(300,.3,'square');return saveGame()}
var o=W.o[f];if(k==='demolir'&&o&&(o.t==='casa'||o.t==='lote'))return tirarCasa(o.id);pl()};
var mg=migrate;migrate=function(){mg();if(!P.casas)P.casas=[]};
var mk_=makeCave;makeCave=function(k){if(k<100)return mk_(k);var m=M[P.casas[k-100].m],g=[],o={},rw=m[4][0],rh=m[4][1],x0=20-(rw>>1),y0=18-rh;
for(var i=0;i<N*N;i++)g[i]=1;for(var y=0;y<rh;y++)for(var x=0;x<rw;x++)g[(y0+y)*N+x0+x]=2;
var d73=P.casas[k-100].v&&D73[P.casas[k-100].m];if(d73)d73[0].forEach(function(w){g[(y0+w[1])*N+x0+w[0]]=1});
(vazia(P.casas[k-100])?[]:d73?d73[1]:m[5]).forEach(function(f){o[(y0+f[1])*N+x0+f[0]]={t:f[2]}});g[18*N+20]=2;o[18*N+20]={t:'saida'};if(P.casas[k-100].m==='loja_vila')LOJA88(o,x0,y0);return{seed:surf.seed,diff:{},seen:{},g:g,o:o,sp:[]}};
function porta(){if(P.cv||placing||P.dy>=0)return -1;for(var n=0;n<P.casas.length;n++){var c=P.casas[n];if(c.del||c.ob!=null)continue;var m=M[c.m],ox=c.i%N*T,oy=(c.i/N|0)*T,w=m[2]*T+24,x=ox+32+(m[2]%2?0:-32)+(!c.vis&&!INTEIRA[c.m]&&[0,5,6].indexOf(Object.keys(M).indexOf(c.m))<0?w*.17:0);
if(Math.abs(P.x-x)<34&&P.y>oy+60&&P.y<oy+128)return n}return -1}
function entrar(id){CVN[100+id]=M[P.casas[id].m][0];placing=null;sel=null;enter(100+id);var c=P.casas[id];if(c.ab&&!c.saque){for(var i=17*N;i>0;i--)if(W.g[i]===2&&!W.o[i]&&i!==17*N+20){c.saque=1;setObj(i,{t:'armario',items:{comida:3,agua:3,sucata:4,tecido:2,vidro:1,pecas:1}});break}toast('Casa abandonada: procure suprimentos')}}
var it=interact;interact=function(){var i=placing?front():mira(),o=W.o[i];
if(!P.cv){var n=porta();if(n>=0)return entrar(n);return it()}
if(!dentro())return it();
if(placing){if(placing==='mover'){var q=sel&&sel.k===P.cv.k&&W.o[sel.i];
if(!q){if(!o||!INT[o.t])return toast('Aponte para um móvel');sel={k:P.cv.k,i:i};return toast('Agora aponte para o novo lugar')}
if(o||W.g[i]!==2||i===17*N+20)return toast('Não cabe aqui');setObj(i,q);setObj(sel.i,null);sel=null;placing=null;beep(300,.15,'square');return saveGame()}
if(placing==='demolir'){if(!o||!INT[o.t])return toast('Aponte para um móvel');if(o.s&&o.s.length){var u=o.s.pop(),uc=BUILD[u.t][1];for(var r in uc)recebe(r,uc[r]>>1);setObj(i,o);return toast('Tirou: '+IT[u.t])}
if(o.items&&Object.keys(o.items).length)return toast('Esvazie antes de remover');
var c=BUILD[o.t]&&BUILD[o.t][1];setObj(i,null);for(var r in c)recebe(r,c[r]>>1);placing=null;return toast('Móvel removido')}
if(o||W.g[i]!==2||i===17*N+20)return toast('Não cabe aqui');if(!canPay(BUILD[placing][1]))return toast('Faltam materiais');pay(BUILD[placing][1]);setObj(i,{t:placing});placing=null;return beep(300,.15,'square')}
if(!o)return toast('Nada para interagir');var t=o.t;if(t==='saida')return leave();if(t==='cama'||t==='cama2')return sleep();
if(t==='bau'||t==='baug'||t==='armario'){setObj(i,o);return chestMenu(i,o)}if(t==='bancada'||t==='fogao')return craftMenu();toast(BUILD[t]?BUILD[t][0]:'Decoração')};
var pr=prompt_;prompt_=function(){var o=W.o[placing?front():mira()],t=o&&o.t;if(porta()>=0)return 'OK: entrar';if(!dentro())return pr();
return placing?'OK: confirmar':{saida:'OK: sair',cama:'OK: dormir',cama2:'OK: dormir',bau:'OK: abrir baú',baug:'OK: abrir baú grande',armario:'OK: abrir armário',bancada:'OK: fabricar',fogao:'OK: cozinhar'}[t]||''};
var en=updateEnemies;updateEnemies=function(dt){if(dentro()){foes=[];return}en(dt)};
/* desenho */
var ESC={mesa:2.2,armario:3,luminaria:2.7,fogao:2.8,prateleira:2.2};
function pronto(i){return i&&i.complete&&i.width}
function movel(t,x,y){var i=F[t];if(!pronto(i))return false;var e=ESC[t];X.drawImage(i,x+32-i.width*e/2,y+62-i.height*e,i.width*e,i.height*e);return true}
function casa(k,x,y,w){var I=INTEIRA[k];if(I){if(!pronto(I[0]))return;var z=Math.max(1,Math.round(w/I[1])),s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;X.drawImage(I[0],Math.round(x+w/2-I[2]*z),Math.round(y+w-I[0].height*z),I[0].width*z,I[0].height*z);X.imageSmoothingEnabled=s;return}
if(window.desenhaEsp&&desenhaEsp(k,x,y,w))return;var n=Object.keys(M).indexOf(k);if(pronto(F.casas))X.drawImage(F.casas,n*72,0,72,96,x,y+w-w*4/3,w,w*4/3)}
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t;if(t==='lote')return true;if(t==='casa'){var m=M[q.o.m],w=m[2]*T+24,off=m[2]%2?0:-32,cs=P.casas[q.o.id];if(cs&&cs.ob!=null)return OBRA95(cs,q.x+32+off-w/2,q.oy+72-w,w,casa);casa(cs&&cs.vis||q.o.m,q.x+32+off-w/2,q.oy+72-w,w);return true}
if(t==='cama2'){var c=dw({o:{t:'cama'},x:q.x,y:q.y,oy:q.oy,h:q.h});box(q.x+14,q.oy+18,36,8,'#ffd23f');return c}
if(ESC[t]&&movel(t,q.x,q.oy))return true;return dw(q)};
var th=thumb;thumb=function(k,x,y,w){if(k==='mover')k='demolir';if(M[k])return casa(k,x+w*.1,y+w*.25,w*.8);if(k==='cama2')return th('cama',x,y,w);var i=F[k];if(!ESC[k]||!pronto(i))return th(k,x,y,w);var e=Math.min(w/i.width,w*1.2/i.height);X.drawImage(i,x+(w-i.width*e)/2,y,i.width*e,i.height*e)};
var dr=drawWorld;drawWorld=function(ts){if(!dentro()){dr(ts);var z=CFG.zoom||1.25;if(!P.cv&&M[placing]){var cx=Math.max(0,Math.min(N*T-1920/z,P.x-960/z)),cy=Math.max(0,Math.min(N*T-1080/z,P.y-540/z)),t=lote(placing),ok=canPlace(),p=t.porta,m=M[placing],w=m[2]*T+24;
X.save();X.scale(z,z);X.translate(-cx,-cy);t.l.forEach(function(i){if(i>=0)box(i%N*T+2,(i/N|0)*T+2,60,60,ok?'rgba(80,230,110,.4)':'rgba(240,70,60,.45)')});X.globalAlpha=.6;casa(LAR101.cor(placing),p%N*T+32+(m[2]%2?0:-32)-w/2,(p/N|0)*T+72-w,w);X.restore()}return}
var z=CFG.zoom||1.25,list=[{y:P.y+20,p:1}];LUZES=[];box(0,0,1920,1080,'#0c0912');X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));
for(var y=4;y<22;y++)for(var x=10;x<32;x++){var i=y*N+x,o=W.o[i],s=W.g[i]===2?(P.casas[P.cv.k-100].m==='bunkercasa'?1:0):W.g[i+N]===2?3:2;
if(W.g[i]===2||W.g[i+N]===2||W.g[i-N]===2||W.g[i+1]===2||W.g[i-1]===2)PISO(x,y,i);if(o)list.push({y:(y+(window.CHAO&&CHAO[o.t]?0:.9))*T,o:o,x:x*T,oy:y*T})}
if(placing!=='mover')sel=null;list.sort(function(a,b){return a.y-b.y}).forEach(function(q){if(q.p)desenhaJogador();
else if(q.o.t==='saida'){box(q.x+6,q.oy+40,52,24,'#3b1f10');text('SAÍDA',q.x+32,q.oy+58,18,'#ffd23f','center')}else if(!drawWall(q))thumb(q.o.t,q.x,q.oy-20,64)});X.restore()};
})();
