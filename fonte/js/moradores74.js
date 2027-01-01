/* v74: respeito, confiança, casas próprias, trabalhos e rotinas */
(function(){
var DONOS={0:'cabana',1:'cabana',4:'cabana',5:'cabana'};
var OFICIO=['Fazendeira','Comerciante','Médica','Explorador','Mecânica','Pedreiro'];
var ACAO=['cuidando da roça','arrumando mercadorias','separando ervas','explorando','consertando peças','construindo'];
function R(i){P.rel=P.rel||{};var n=P.npc[i];return P.rel[i]||(P.rel[i]={r:n.home?40:0,c:n.home?50:n.helped?15:0,f:{},d:{}})}
function soma(i,r,c){var x=R(i);x.r=Math.min(100,x.r+r);x.c=Math.min(100,x.c+c)}
function marcos(){P.npc.forEach(function(n,i){var f=R(i).f;
if(n.helped&&!f.a){f.a=1;soma(i,10,15)}if(n.casa!=null&&!f.b){f.b=1;soma(i,25,20)}
if(P.sq&&P.sq[i]&&P.sq[i].done&&!f.c){f.c=1;soma(i,20,10)}})}
function minha(){var c=!!P.cv&&P.cv.k>=100&&P.casas[P.cv.k-100];return c&&c.dono!=null?c:null}
var cp=CASAS.completas;CASAS.completas=function(){return cp().filter(function(h){return P.casas[h.id].dono==null})};
function casaDoDono(i){return (P.casas||[]).filter(function(c){return c.dono===i&&!c.del&&!c.loja})[0]}
function livre(x,y){var i=y*N+x;return x>2&&y>2&&x<N-3&&y<N-3&&!W.o[i]&&!W.diff[i]&&!P.floor[i]&&!(P.road&&P.road[i])&&W.g[i]!==1&&W.g[i]!==3}
function area(cx,cy,w,h,usado){for(var r=0;r<14;r++)for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var x=cx+b,y=cy+a,ok=true;
for(var v=0;v<h&&ok;v++)for(var u=0;u<w&&ok;u++)ok=livre(x+u,y+v)&&!usado[(y+v)*N+x+u];
if(ok){for(v=0;v<h;v++)for(u=0;u<w;u++)usado[(y+v)*N+x+u]=1;return{x:x,y:y}}}return null}
function preparar(){if(P.cv||!P.npc||P.m74)return;var u={};P.m74={};
P.npc.forEach(function(n,i){var cx=n.ox/T|0,cy=n.oy/T|0;
if(DONOS[i]&&!casaDoDono(i)&&n.casa==null){var a=area(cx-1,cy-3,2,3,u);if(a){var id=P.casas.length,porta=(a.y+1)*N+a.x+1;P.casas.push({m:DONOS[i],i:porta,v:73,dono:i});
[a.x,a.x+1].forEach(function(x){[a.y,a.y+1].forEach(function(y){var k=y*N+x;setObj(k,k===porta?{t:'casa',id:id,m:DONOS[i]}:{t:'lote',id:id})})})}}
if(i===0){var f=area(cx+2,cy,4,3,u);if(f)P.m74.roca={x:f.x,y:f.y,v:[1,0,0,0,0,0,0,0,0,0,0,0]}}
if(i===5){var o=area(cx+2,cy,4,3,u);if(o)P.m74.obra={x:o.x,y:o.y,n:0}}});saveGame()}
function zona(i){return i===0?P.m74.roca:i===5?P.m74.obra:null}
/* rotina: anda até um ponto da área, trabalha, escolhe outro */
var rot={};
var walk=npcWalk;npcWalk=function(n,tx,ty,dt){var i=P.npc.indexOf(n),z=P.m74&&zona(i);
var regando=i===0&&n.home&&plots().some(function(k){return plantas(W.o[k]).some(function(s){return s.g<1&&s.w<200})});
if(isNight()||regando||!P.m74)return walk(n,tx,ty,dt);
var s=rot[i]||(rot[i]={t:0,p:0,w:0}),h=casaDoDono(i),raio=i===3?6:3,
cx=n.home||!h?tx:(h.i%N+.5)*T,cy=n.home||!h?ty:((h.i/N|0)+2)*T;
if(!s.a){s.p=(s.p+1)%12;var x,y;if(z){x=(z.x+s.p%4+.5)*T;y=(z.y+(s.p/4|0)+.5)*T}else{var g=s.p*2.4+i;x=cx+Math.cos(g)*raio*T;y=cy+Math.sin(g)*raio*T*.7}s.a=[x,y];s.t=0;s.w=0}
s.t+=dt;var d=walk(n,s.a[0],s.a[1],dt);
if(s.fase){var r=P.m74.roca;if(s.fase===1&&d<=45){s.fase=2;s.w=0}
if(s.fase===2){n.mv=false;s.w+=dt;if(s.w>6){guardar(r,h,n);s.fase=0;s.a=null}}else if(s.t>30){guardar(r,h,n);s.fase=0;s.a=null}return d}
if(d<=45){n.mv=false;s.w+=dt;if(s.w>4){trabalho(i,s.p);s.a=null;
if(i===0&&h&&P.m74.roca.c>0&&P.m74.roca.v.indexOf(3)<0){s.fase=1;s.t=0;s.a=[(h.i%N+.5)*T,((h.i/N|0)+1)*T+28]}}}else if(s.t>20)s.a=null;
return d};
function trabalho(i,p){var r=P.m74.roca,o=P.m74.obra;
if(i===0&&r){crescer();if(r.v[p]>=3){r.t[p]=0;r.v[p]=0;r.d[p]=G.time+360;r.c++}else if(!r.t[p]&&G.time>=(r.d[p]||0)){r.t[p]=G.time;r.v[p]=1}}
if(i===5&&o){if(o.n>=24){if(G.time-o.f>1440)o.n=0}else if(G.time>=(o.p||0)){o.p=G.time+90;if(++o.n===24)o.f=G.time}}}
/* roça: 1 minuto do jogo = 1 segundo; fica madura em 960 */
function crescer(){var r=P.m74&&P.m74.roca;if(!r)return;if(!r.t){r.t=r.v.map(function(v){return v?G.time-(v-1)*480:0});r.d=[];r.c=0}
r.v=r.t.map(function(t){return t?Math.min(3,1+Math.floor((G.time-t)/480)):0})}
function guardar(r,h,n){if(n.home)n.bag.comida=Math.min(30,(n.bag.comida||0)+r.c);else h.novo=Math.min(30,(h.novo||0)+r.c);r.c=0;saveGame()}
function bauDono(){var c=minha();if(!c||c.dono!==0)return;var o=c.bau!=null&&W.o[c.bau];
if(!o||o.t!=='bau'){c.bau=null;for(var i=17*N;i>0;i--)if(W.g[i]===2&&!W.o[i]&&i!==17*N+20&&i!==18*N+20){c.bau=i;break}if(c.bau==null)return;o={t:'bau',items:{}};setObj(c.bau,o)}
if(c.novo){o.items.comida=Math.min(30,(o.items.comida||0)+c.novo);c.novo=0;setObj(c.bau,o);saveGame()}}
var dn=drawNpc;drawNpc=function(n){var i=P.npc.indexOf(n),s=rot[i];if(PROF95[n.role]&&n.home)return dn(n);if(s&&s.fase===2&&!isNight())return;dn(n);if(n.met&&s&&s.a&&!n.mv&&s.w>0&&!isNight())text(ACAO[i],n.x,n.y-86,18,'#d8ffc8','center')};
/* portas e pertences */
function portaDono(){if(P.cv||placing||P.dy>=0)return null;return (P.casas||[]).filter(function(c){return c.dono!=null&&!c.del&&!c.loja&&Math.abs(P.x-(c.i%N*T+32))<34&&P.y>(c.i/N|0)*T+60&&P.y<(c.i/N|0)*T+128})[0]}
var it=interact;interact=function(){var c=portaDono();if(c&&R(c.dono).c<50&&P.npc[c.dono].dentro===P.casas.indexOf(c)){beep(160,.07,'square',.1);setTimeout(function(){beep(160,.07,'square',.1)},160);return talk(c.dono)}if(c&&R(c.dono).c<50)return toast(PEOPLE[c.dono][0]+' ainda não confia em você ('+R(c.dono).c+'/50)');
if(minha()&&!NPC_PERTO()){var o=W.o[front()];if(o&&o.t==='bau'&&minha().dono===0)return toast('Baú da Dara: '+(o.items.comida||0)+' comida (não é seu)');if(!o||o.t!=='saida')return toast('Isto não é seu');}it()};
var pl=place;place=function(){var o=!P.cv&&W.o[front()],c=o&&(o.t==='casa'||o.t==='lote')&&P.casas[o.id];
if(minha()||(placing==='demolir'&&c&&c.dono!=null)){placing=null;return toast('Esta casa não é sua')}pl()};
var cq=checkQuests;checkQuests=function(dt){if(minha()&&placing){placing=null;toast('Esta casa não é sua')}cq(dt);if(P.npc){preparar();marcos();crescer();bauDono()}};
/* conversa e presente, uma vez por dia */
var tk=talk;talk=function(i){tk(i);if(!UI)return;var x=R(i),n=P.npc[i];
UI.items=UI.items.map(function(l){if(l.label==='Conversar'){var f=l.fn;return{label:l.label,fn:function(){if(x.d.t!==day()){x.d.t=day();soma(i,1,3);saveGame()}f()}}}
if(x.r<40&&/^(Receber|Função|Pedir tratamento)/.test(l.label))return{ico:l.ico,label:l.label+' (respeito '+x.r+'/40)',fn:function(){toast('Ganhe o respeito de '+PEOPLE[i][0]+' primeiro')}};return l});
if(n.met)UI.items.unshift({label:'Presentear (1 comida)',fn:function(){if(x.d.g===day())return toast('Só um presente por dia');if(!count('comida'))return toast('Sem comida');take('comida',1);x.d.g=day();soma(i,3,4);saveGame();talk(i)}})};
/* aba de relacionamento */
var el=null;
function fechar(){if(el){el.remove();el=null;removeEventListener('keydown',tecla,true);close_()}}
var okT=0;function tecla(e){e.preventDefault();e.stopImmediatePropagation();var l=el.firstChild;if(e.keyCode===13){var n=Date.now(),cedo=e.repeat||n-okT<500;okT=n;if(cedo)return}if(e.keyCode===38)l.scrollTop-=150;else if(e.keyCode===40)l.scrollTop+=150;else if([13,27,8,10009].indexOf(e.keyCode)>=0)fechar()}
function barra(nome,v,cor){return '<div style="display:flex;align-items:center;margin-top:.8vmin"><span style="width:18vmin">'+nome+'</span><span style="flex:1;height:2.2vmin;background:#14100c;border-radius:2vmin;overflow:hidden"><span style="display:block;height:100%;width:'+v+'%;background:'+cor+'"></span></span><b style="width:8vmin;text-align:right">'+v+'</b></div>'}
function aba(){marcos();open_('Relacionamentos',[{label:'Voltar',fn:close_}],'',1);el=document.createElement('div');
el.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;z-index:999;background:rgba(10,8,6,.94);color:#f4e7c5;font:3vmin monospace;display:flex;flex-direction:column;padding:3vmin;box-sizing:border-box';
el.innerHTML='<div style="flex:1;overflow:auto"><h2 style="margin:0 0 2vmin;color:#ffd23f;text-align:center">Respeito e Confiança</h2></div><button style="font:inherit;padding:2vmin;background:#6b4a2f;color:#fff;border:.4vmin solid #ffd23f;border-radius:1.5vmin">Voltar</button>';
P.npc.forEach(function(n,i){var x=R(i),d=document.createElement('div');d.style.cssText='display:flex;align-items:center;max-width:120vmin;margin:0 auto 1.8vmin;padding:2vmin;background:#2a2119;border:.4vmin solid #8a6a45;border-radius:2vmin';
var cv=document.createElement('canvas');cv.width=28;cv.height=26;cv.style.cssText='width:21vmin;height:19.5vmin;image-rendering:pixelated;background:radial-gradient(circle at 50% 35%,#5a4330,#14100c);border:.6vmin solid #ffd23f;border-radius:2vmin;flex:none;margin-right:2.5vmin';
var g=cv.getContext('2d');if(!n.met)g.filter='brightness(0)';if(!(window.RETRATO82&&RETRATO82(g,i)))g.drawImage(NP,2,i*320,28,26,0,0,28,26);
var t=document.createElement('div');t.style.flex='1';t.innerHTML=n.met?'<b style="color:#ffe9b0">'+PEOPLE[i][0]+'</b> · '+OFICIO[i]+'<br><small>'+(casaDoDono(i)?'Tem casa própria':n.casa!=null?'Mora na casa que você fez':'Sem casa')+(x.c>=50&&casaDoDono(i)?' · você pode entrar':'')+'</small>'+barra('Respeito',x.r,'#e0a030')+barra('Confiança',x.c,'#4fb06a'):'<b>???</b><br><small>Ainda não conhecido</small>';
d.appendChild(cv);d.appendChild(t);el.firstChild.appendChild(d)});
var bt=el.lastChild,lista=el.firstChild,arm=false,py=null;okT=Date.now();bt.onpointerdown=function(){arm=true};bt.onclick=function(){if(arm)fechar()};
lista.onpointerdown=function(e){py=e.clientY};lista.onpointermove=function(e){if(py!==null){lista.scrollTop+=py-e.clientY;py=e.clientY}};lista.onpointerup=lista.onpointercancel=lista.onpointerleave=function(){py=null};
document.body.appendChild(el);addEventListener('keydown',tecla,true)}
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.splice(1,0,{label:'Respeito e confiança',fn:aba})};
window.M74={aba:aba,R:R,fechar:fechar};
})();
/* v76: sons de porta e de móveis */
(function(){
var en=enter;enter=function(k){if(k>=100){beep(180,.12,'square',.08);setTimeout(function(){beep(120,.18,'square',.07)},110)}return en.apply(this,arguments)};
var lv=leave;leave=function(){if(P.cv&&P.cv.k>=100){beep(140,.1,'square',.08);setTimeout(function(){beep(200,.14,'square',.06)},100)}return lv.apply(this,arguments)};
var it=interact;interact=function(){var a=P.cv&&P.cv.k>=100&&placing;it();if(a&&a!=='melhorar'&&!placing){beep(90,.09,'triangle',.12);setTimeout(function(){beep(70,.12,'triangle',.1)},90)}};
})();
