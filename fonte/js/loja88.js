/* ===== v88: LOJA DA VILA =====
   Construção ao lado da praça, com interior próprio (modelo loja_vila, em casas.js). Usa as mesmas trocas da banca da praça (BANCA85).
   É uma casa do Bento em P.casas, com loja:1. De dia, depois de ajudado, ele atende no balcão; à noite a loja fecha e a Clara dorme lá. */
SOLID.lj_balcao=SOLID.lj_saca=1;USO.lj_balcao=0;USO.lj_saca=0;
/* móveis do interior: sala 9x6 a partir de (x0,y0) */
function LOJA88(o,x0,y0){function p(x,y,t,s){o[(y0+y)*N+x0+x]=s?{t:t,s:s.map(function(k,n){return{t:k,x:n}})}:{t:t}}
p(0,0,'d_estantona');p(2,0,'prateleira',['d_potes','d_garrafas']);p(6,0,'prateleira',['d_livros','d_potes']);p(8,0,'d_estante');
for(var x=2;x<7;x++)p(x,2,'lj_balcao');p(0,3,'lj_saca');p(0,4,'lj_saca');p(8,3,'d_caixote');p(8,4,'d_caixa');p(8,5,'d_planta')}
(function(){
function naLoja(){var c=P&&P.cv&&P.cv.k>=100&&P.casas[P.cv.k-100];return !!(c&&c.loja)}
var VENDE=['comida','agua','tecido','curativo','ferro'];
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t,x=q.x,y=q.oy;if(t==='lj_balcao'){var n=(x/T|0)-18;box(x,y-2,T,62,'#24160f');box(x,y+1,T,18,'#b9783f');box(x,y+1,T,4,'#dca066');box(x,y+21,T,36,'#7a4a26');for(var k=0;k<4;k++)box(x+k*16+14,y+21,2,36,'#4f2d15');if(VENDE[n])icon(VENDE[n],x+14,y-26,36);return true}
if(t==='lj_saca'){shadow(x+32,y+56,24);box(x+12,y+16,40,44,'#24160f');box(x+15,y+19,34,38,'#c9a070');box(x+15,y+19,34,8,'#8f6238');box(x+18,y+14,28,8,'#e0c060');box(x+22,y+36,20,12,'#a97f50');return true}return dw(q)};
function atende(){return P.npc[1].dentro===P.cv.k-100}
function balcao(){var b=P.npc[1],aqui=atende();if(isNight())return say('Loja da vila','A loja está fechada à noite. Volte de manhã.',[]);BANCA85('Loja da vila',aqui?'Bento atende no balcão. Troca justa, sem conversa fiada.':'O balcão está sem ninguém: deixe a sua parte e leve a troca.');
if(aqui)UI.items.unshift({label:b.met?'Falar com Bento':'Falar com o vendedor',fn:function(){talk(1)}})}
function alvo(){var o=W.o[mira()];return o&&o.t==='lj_balcao'||NPC_PERTO()&&atende()}
var it=interact;interact=function(){if(!naLoja()||placing||P.sit!=null)return it();if(alvo())return balcao();it()};
var pr=prompt_;prompt_=function(){if(!naLoja()||placing||P.sit!=null)return pr();return alvo()?(isNight()?'Loja fechada':'OK: trocar'):pr()};
/* a Clara passa a noite num canto da loja */
var dr=drawWorld;drawWorld=function(ts){dr(ts);if(!naLoja()||!window.CLARA88)return;var c=CLARA88();if(!c||!c.dentro)return;var z=CFG.zoom||1.25,a={viaj:c.viaj,x:17.5*T,y:15.6*T,d:0,mv:false,fase:c.fase,sleep:isNight()};X.save();X.scale(z,z);X.translate(-Math.round(P.x-960/z),-Math.round(P.y-540/z));drawAnimal(a);X.restore()};
})();
