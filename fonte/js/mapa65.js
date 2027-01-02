/* ===== v65: mapa circular ===== */
var drawMap;
(function(){
var base=document.createElement('canvas'),nev=document.createElement('canvas'),bg=null,bt=0,pts=[],pt=0,ZOOM=[1,1.8,3],V={z:0,x:0,y:0,sel:-1,follow:true},K=4;
function S(){return P.mapa||(P.mapa={reg:{},dest:null})}
function visto(x,y){return!!W.seen[(x/8|0)+','+(y/8|0)]}
function terreno(){if(bg===W.g&&clock-bt<3&&clock>=bt)return;bg=W.g;bt=clock;base.width=base.height=N*K;
var g=base.getContext('2d'),C=[['#5b7f45','#668b4c'],['#356f8c','#40809c'],['#77777a','#8a8886'],['#9a7f5c','#a98d67']];
for(var j=0;j<N;j++)for(var i=0;i<N;i++){var k=j*N+i,c=C[W.g[k]]||C[0];g.fillStyle=c[0];g.fillRect(i*K,j*K,K,K);g.fillStyle=c[1];g.fillRect(i*K+((i*7+j*3)%3),j*K+((i+j*5)%3),2,2);
var o=W.o[k];if(o&&/arvore/.test(o.t)){g.fillStyle='#2f5233';g.fillRect(i*K,j*K,3,3)}else if(o&&/pedra|rocha/.test(o.t)){g.fillStyle='#55555c';g.fillRect(i*K+1,j*K+1,2,2)}else if(o&&/parede|ruina|porta/.test(o.t)){g.fillStyle='#3b2a1c';g.fillRect(i*K,j*K,K,K)}}
}
/* tipos: cor, forma, nome na legenda */
var TP={casa:['#f2d48a','casa','Casa'],base:['#8ac850','⌂','Base registrada'],oficina:['#48a8ff','O','Oficina'],deposito:['#d99a3a','D','Depósito'],bunker:['#ff9a4a','B','Bunker'],loja:['#ff7ac8','$','Loja ou comerciante'],caverna:['#8fd6ff','C','Caverna'],praca:['#ffd8a0','P','Praça'],lenda:['#ff5a5a','★','Lenda'],pesca:['#5fa8ff','~','Píer de pesca'],merc:['#ffd23f','m','Mercador viajante'],tesouro:['#ff5a4a','X','Tesouro'],trilha:['#c9a0ff','▲','Trilha para um bioma'],local:['#5fe0ff','L','Local descoberto'],morador:['#7dffb0','dot','Morador conhecido'],busca:['#ff8a2a','?','Procurado'],missao:['#ffe23a','alvo','Objetivo da missão']};
function juntar(){if(clock-pt<.5&&clock>=pt)return;pt=clock;pts=[];var usado={};
function add(x,y,t,n){x=Math.max(0,Math.min(N-1,x|0));y=Math.max(0,Math.min(N-1,y|0));var k=x+','+y;if(usado[k])return;usado[k]=1;pts.push({x:x+.5,y:y+.5,t:t,n:n})}
function ai(i,t,n){add(i%N,i/N|0,t,n)}
alvos().forEach(function(a){add(a.x,a.y,'missao',a.n)});
(P.bases||[]).forEach(function(b){ai(b.i,'base',b.name+(b.main?' (principal)':''))});
buscas().forEach(function(b){ai(b[0],'busca',b[1])});
if(P.vila85&&P.vila85.praca)add(P.vila85.praca[0]+5,P.vila85.praca[1]+4,'praca','Praça da vila');
(P.villages||[]).forEach(function(p){add(p[0],p[1],'bunker','Bunker')});
(P.caves||[]).forEach(function(i){ai(i,'caverna','Caverna')});
(P.casas||[]).forEach(function(c){if(c.del||c.ab)return;var t={oficina_e:'oficina',deposito_e:'deposito',bunker_e:'bunker',bunkercasa:'bunker',loja_vila:'loja'}[c.m]||'casa';ai(c.i,t,c.loja?'Loja da vila':c.m==='comunitario'?'Centro comunitário':t!=='casa'?TP[t][2]:c.dono!=null?'Casa de '+PEOPLE[c.dono][0]:'Sua casa')});
var v=P.v62&&P.v62.pos||{};for(var k in v)if(/^com/.test(k))ai(v[k],'loja','Comerciante de '+['sementes','materiais','raridades'][+k[3]]);
(P.pois||[]).forEach(function(p){if(p.v)add(p.x,p.y,'local',LUGAR[p.k][0])});
P.npc.forEach(function(n,i){if(n.met&&n.dentro==null)add(n.x/T,n.y/T,'morador',PEOPLE[i][0])});
if(window.LEND102)LEND102.mapa(add);if(window.PESCA103)PESCA103.mapa(add);if(window.MERC104)MERC104.mapa(add);if(window.BIO105)BIO105.mapa(add);GENTE95.mapa(add);
VIAJ82().forEach(function(n){if(P.v82[n.viaj].met)add(n.x/T,n.y/T,'morador',CONVERSA82.nome(n)||n.viaj[0].toUpperCase()+n.viaj.slice(1))})}
/* laboratório e cartão da história, carga e maleta dos pedidos, caixas da missão de exploração (só em área já vista) */
function buscas(){var l=[],i;for(i in LOST){var q=P.sq&&P.sq[i];if(q&&!q.n&&!q.done&&q.at)l.push([q.at,i==='1'?'Carga perdida':'Maleta perdida'])}
if(P.lab&&P.story>=2&&P.story<6){l.push([P.lab[1]*N+P.lab[0],'Laboratório']);var c=P.card&&P.card[1]*N+P.card[0];if(c&&!count('cartao')&&W.o[c])l.push([c,'Cartão de acesso'])}
if(Q[P.q]&&Q[P.q][0]==='Exploração'&&P.stats.caixas!==3)for(var k in W.o)if(W.o[k].m&&visto(k%N,k/N|0))l.push([+k,'Caixa de suprimentos']);return l}
var centros=null,cw=null;
function regioes(){if(centros&&cw===W.g)return centros;cw=W.g;var a={};for(var y=0;y<N;y+=2)for(var x=0;x<N;x+=2){var r=region(x,y),c=a[r]||(a[r]=[0,0,0]);c[0]+=x;c[1]+=y;c[2]++}centros={};for(var n in a)centros[n]=[a[n][0]/a[n][2],a[n][1]/a[n][2]];return centros}
/* GPS: destinos de todos os objetivos pendentes da missão acompanhada */
function alvos(){var out=[];if(!window.MIS||MIS.M().gps===false)return out;var id=MIS.M().on,e=MIS.etapa(id);if(!e)return out;
var nomes=PEOPLE.map(function(p){return p[0]}),dono=id==='m'?nomes.indexOf(CAMP.C[CAMP.S().c][1]):MIS.Q[id][1];
function por(x,y,n){if(!out.some(function(a){return(a.x|0)===(x|0)&&(a.y|0)===(y|0)}))out.push({x:x,y:y,n:n})}
function npc(i,pre){var n=P.npc[i];if(n)por(n.x/T,n.y/T,(pre||'Falar com ')+nomes[i])}
function bunker(){var px=P.x/T,py=P.y/T,v=(P.villages||[]).slice().sort(function(a,b){return Math.hypot(a[0]-px,a[1]-py)-Math.hypot(b[0]-px,b[1]-py)})[0];if(v)por(v[0],v[1],'Bunker')}
var pend=e[2]().filter(function(o){return o[1]<o[2]});
if(e[3]){npc(dono,'Entregar a ');return out}
pend.forEach(function(o){var l=o[0],m=/Explorar: (.+)/.exec(l),citou=false;
if(m){var c=regioes()[m[1]];if(c)por(c[0],c[1],m[1]);return}
nomes.forEach(function(nm,i){if(l.indexOf(nm)>=0&&!(/Ouvir/.test(l)&&P.told&&P.told[i])){npc(i);citou=true}});
if(citou)return;
if(/rádio de/.test(l))return npc(dono);
if(/casas abandonadas/i.test(l)){var r=regioes()['Casas abandonadas'];if(r)por(r[0],r[1],'Área de busca')}
else if(/Torre/.test(l)){for(var k in W.diff)if(W.diff[k]&&W.diff[k].t==='torre')por(k%N,k/N|0,'Torre de rádio')}
else if(/laborat|terminal|origem/i.test(l)&&P.lab)por(P.lab[0],P.lab[1],'Laboratório');
else if(/vilarejo|bunker$|cofre|Registros|do bunker|ao bunker/i.test(l)&&!/construção/.test(l))bunker();
else if(/Moradores/.test(l))P.npc.forEach(function(n,i){if(!n.home)npc(i,'Convidar ')});
else if(/dentro da casa/.test(l)){var h=CASAS.completas()[0];if(h)por(h.i%N,h.i/N|0,'Sua casa')}});
return out}
function disco(x,y,r,c){X.fillStyle=c;X.beginPath();X.arc(x,y,r,0,7);X.fill()}
function icone(t,x,y,r){var d=TP[t];disco(x,y,r+3,'#10151d');
if(d[1]==='dot')disco(x,y,r-2,d[0]);else if(d[1]==='casa'){box(x-r*.6,y-r*.1,r*1.2,r*.8,d[0]);X.fillStyle='#d8583f';X.beginPath();X.moveTo(x-r*.9,y);X.lineTo(x,y-r*.9);X.lineTo(x+r*.9,y);X.fill()}
else if(d[1]==='alvo'){X.fillStyle=d[0];X.beginPath();X.moveTo(x,y-r);X.lineTo(x+r*.7,y);X.lineTo(x,y+r);X.lineTo(x-r*.7,y);X.fill();text('!',x,y+r*.4,r*1.1,'#10151d','center')}else{disco(x,y,r,d[0]);text(d[1],x,y+r*.55,r*1.5,'#10151d','center')}}
function jogador(x,y,r){var a=Math.atan2(P.dy,P.dx);X.save();X.translate(x,y);X.rotate(a);X.fillStyle='#fff';X.strokeStyle='#10151d';X.lineWidth=4;X.beginPath();X.moveTo(r*1.4,0);X.lineTo(-r,-r);X.lineTo(-r*.4,0);X.lineTo(-r,r);X.closePath();X.stroke();X.fill();X.restore()}
/* disco do mapa: centro na tela, raio, centro no mundo (quadrados), pixels por quadrado */
function mapa(cx,cy,R,wx,wy,s,ir){terreno();juntar();disco(cx,cy,R+14,'#0d1118');disco(cx,cy,R+9,'#c9a86a');disco(cx,cy,R+5,'#232c3a');
X.save();X.beginPath();X.arc(cx,cy,R,0,7);X.clip();box(cx-R,cy-R,2*R,2*R,'#1b2430');var ox=cx-wx*s,oy=cy-wy*s;X.imageSmoothingEnabled=false;X.drawImage(base,ox,oy,N*s,N*s);
X.globalAlpha=.07;for(var l=cy-R;l<cy+R;l+=8)box(cx-R,l,2*R,3,'#e8cf9a');X.globalAlpha=1;
for(var i=pts.length-1;i>=0;i--){var p=pts[i];icone(p.t,ox+p.x*s,oy+p.y*s,p.t==='morador'?ir*.6:ir)}
jogador(ox+P.x/T*s,oy+P.y/T*s,ir);X.restore();
pts.forEach(function(p){if(p.t!=='missao')return;var dx=ox+p.x*s-cx,dy=oy+p.y*s-cy,h=Math.hypot(dx,dy),q=h>R-ir?(R-ir)/h:1,mx=cx+dx*q,my=cy+dy*q,dist=Math.round(Math.hypot(p.x-P.x/T,p.y-P.y/T));icone('missao',mx,my,ir+3);
if(R>200)text(p.n+' · '+dist,mx,my-ir-12,24,'#ffe23a','center');else text(dist+'',mx,my+ir+16,18,'#ffe23a','center')});
for(var t=0;t<24;t++){var a=t*Math.PI/12,m=t%6?5:11;X.save();X.translate(cx+Math.cos(a)*(R+7),cy+Math.sin(a)*(R+7));X.rotate(a);box(-m/2,-2,m,4,'#ffe9b0');X.restore()}
text('N',cx,cy-R+22,24,'#ffe9b0','center');
var d=S().dest;if(d){var dx=d.x-wx,dy=d.y-wy,h=Math.hypot(dx,dy),an=Math.atan2(dy,dx),q=Math.min(h*s,R-6);disco(cx+Math.cos(an)*q,cy+Math.sin(an)*q,9,'#10151d');disco(cx+Math.cos(an)*q,cy+Math.sin(an)*q,6,'#ff4d4d')}}
var BT=[['− Zoom','down'],['+ Zoom','up'],['Centralizar','y'],['◀ Ponto','left'],['Ponto ▶','right'],['Marcar destino','a'],['Fechar','back']];
function grande(){var px=P.x/T,py=P.y/T,s=2*470/(N*1.42)*ZOOM[V.z];if(V.follow){V.x=V.z?px:N/2;V.y=V.z?py:N/2}
box(0,0,1920,1080,'#0a0e14ee');mapa(960,520,470,V.x,V.y,s,15);
X.save();X.beginPath();X.arc(960,520,470,0,7);X.clip();var c=regioes();for(var n in c)if(n!=='Casas abandonadas')text(n,960+(c[n][0]-V.x)*s,520+(c[n][1]-V.y)*s,26,'#fff3cf','center');X.restore();
panel(40,60,380,440);text('Legenda',70,108,32,'#ffd23f');Object.keys(TP).forEach(function(k,i){icone(k,86,133+i*21.6,k==='morador'?9:11);text(TP[k][2],118,140+i*21.6,20,'#fff')});
var al=pts.filter(function(p){return p.t==='missao'});panel(40,510,380,500);text('Objetivos',70,558,28,'#ffd23f');al.slice(0,6).forEach(function(p,i){text(p.n,70,602+i*68,22,'#fff');text(Math.round(Math.hypot(p.x-px,p.y-py))+' passos',70,630+i*68,20,'#ffe23a')});if(!al.length)text(MIS.M().gps===false?'Indicações desligadas':'Sem destino fixo',70,602,22,'#fff');
var p=pts[V.sel];panel(1500,60,380,250);text('Pontos: '+pts.length,1530,110,30,'#ffd23f');if(p){text(p.n,1530,165,22,'#fff');text(Math.round(Math.hypot(p.x-px,p.y-py))+' passos',1530,205,24,'#ffe9b0');disco(960+(p.x-V.x)*s,520+(p.y-V.y)*s,5,'#fff')}else text('Escolha com ◀ ▶',1530,165,24,'#fff');
if(S().dest)text('Destino: '+S().dest.n,1530,260,20,'#ff8a7a');
BT.forEach(function(b,i){panel(1500,330+i*86,380,74);text(b[0],1690,377+i*86,28,'#fff','center')})}
drawMap=function(x,y,s,all){if(all){if(!mapOpen)return;if(P.cv){box(0,0,1920,1080,'#0a0e14');text('Sem mapa aqui dentro. Voltar para fechar',960,540,34,'#fff','center');return}return grande()}
if(P.cv)return;mapa(1744,166,116,P.x/T,P.y/T,4.6,9)};
var op=press;press=function(k){if(!mapOpen||UI)return op(k);if(k==='back'||k==='select'||k==='b'){mapOpen=false;V.follow=true;V.z=0;V.sel=-1;return}
if(k==='up'||k==='rb')V.z=Math.min(2,V.z+1);if(k==='down'||k==='lb')V.z=Math.max(0,V.z-1);if(k==='y'){V.follow=true}
if((k==='left'||k==='right')&&pts.length){V.sel=(V.sel+(k==='right'?1:-1)+pts.length)%pts.length;V.x=pts[V.sel].x;V.y=pts[V.sel].y;V.follow=false;if(!V.z)V.z=1}
if(k==='a'){var p=pts[V.sel],d=S().dest;S().dest=!p||d&&d.x===p.x&&d.y===p.y?null:{x:p.x,y:p.y,n:p.n};toast(S().dest?'Destino marcado':'Destino removido');saveGame(true)}};
document.getElementById('c').addEventListener('pointerdown',function(e){if(!mapOpen||UI||!G.playing)return;e.stopImmediatePropagation();var r=this.getBoundingClientRect(),k=Math.min(r.width/1920,r.height/1080),x=(e.clientX-r.left-(r.width-1920*k)/2)/k,y=(e.clientY-r.top-(r.height-1080*k)/2)/k;
if(x>=1500&&x<=1880){var i=Math.floor((y-330)/86);if(BT[i])press(BT[i][1]);return}var s=2*470/(N*1.42)*ZOOM[V.z];pts.forEach(function(p,n){if(Math.hypot(x-960-(p.x-V.x)*s,y-520-(p.y-V.y)*s)<30){V.sel=n;V.follow=false}})},true);
var t=0,up=updatePlayer;updatePlayer=function(dt){up(dt);if(P.cv||(t-=dt)>0)return;t=1;var r=region(P.x/T,P.y/T),m=S();if(!m.reg[r]){m.reg[r]=1;toast('Região descoberta: '+r)}var d=m.dest;if(d&&Math.hypot(P.x/T-d.x,P.y/T-d.y)<2.5){m.dest=null;toast('Você chegou: '+d.n)}};
var mg=migrate;migrate=function(){mg();S();bg=null;pt=0;V={z:0,x:0,y:0,sel:-1,follow:true}};
window.MAPA={alvos:alvos,V:V,pontos:function(){pt=0;juntar();return pts}};
})();
