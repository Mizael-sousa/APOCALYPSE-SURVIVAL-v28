/* ===== ETAPA 10: interface =====
   Molduras: Complete UI Essential Pack, de Crusenho Agus Hennihuno (CC BY 4.0), recoloridas. */
(function(){
var U={"escuro": "sprites/ui_skin/escuro.png", "slot": "sprites/ui_skin/slot.png", "claro": "sprites/ui_skin/claro.png"},I={};for(var k in U){I[k]=new Image();I[k].src=U[k]}
var CA={},nc=0;function nove(k,x,y,w,h){var i=I[k];if(!i.complete||!i.width)return false;var ch=k+'|'+w+'|'+h,g=CA[ch];
if(!g){if(nc>60){CA={};nc=0}g=CA[ch]=document.createElement('canvas');g.width=Math.ceil(w);g.height=Math.ceil(h);nc++;monta(g.getContext('2d'),i,0,0,w,h)}
X.drawImage(g,x,y);return true}
function monta(X,i,x,y,w,h){var c=4,z=Math.min(4,w/10,h/10),d=c*z,W0=i.width,H0=i.height,
sx=[0,c,W0-c],sw=[c,W0-2*c,c],sy=[0,c,H0-c],sh=[c,H0-2*c,c],dx=[x,x+d,x+w-d],dw=[d,w-2*d,d],dy=[y,y+d,y+h-d],dh=[d,h-2*d,d];
var s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
for(var a=0;a<3;a++)for(var b=0;b<3;b++)X.drawImage(i,sx[a],sy[b],sw[a],sh[b],dx[a],dy[b],dw[a],dh[b]);X.imageSmoothingEnabled=s}
var bx=box;box=function(x,y,w,h,c){
if((c==='#2c374c'||c==='#1b2231')&&w>40&&h>40&&Math.abs(w-h)<3&&nove('slot',x,y,w,h))return;
if(c==='#2a3448'&&h===50&&nove('escuro',x,y,w,h))return;bx(x,y,w,h,c)};
var p0=panel;panel=function(x,y,w,h,on){if(!nove('escuro',x,y,w,h))p0(x,y,w,h,on)};
var pw=panelW;panelW=function(x,y,w,h){if(!nove('claro',x,y,w,h))pw(x,y,w,h)};
var pm=pauseMenu;pauseMenu=function(){pm();UI.items.push({label:'Créditos',fn:function(){open_('Créditos',[{label:'Voltar',fn:pauseMenu}],'Interface: Complete UI Essential Pack\nCrusenho Agus Hennihuno (crusenho.itch.io)\nCC BY 4.0: creativecommons.org/licenses/by/4.0\nPeças recoloridas.',1,pauseMenu)}})};
})();
/* Pixel UI Pack 3 (itch.io): botões do menu e moldura do atalho escolhido */
(function(){
var U={"menu": "sprites/ui_skin/menu.png", "marcado": "sprites/ui_skin/marcado.png"},I={};for(var k in U){I[k]=new Image();I[k].src=U[k]}
function pronta(k){return I[k].complete&&I[k].width}
function pilula(k,x,y,w,h){var i=I[k],W0=i.width,H0=i.height,c=Math.floor(H0/2),d=c*h/H0,s=X.imageSmoothingEnabled;X.imageSmoothingEnabled=false;
X.drawImage(i,0,0,c,H0,x,y,d,h);X.drawImage(i,c,0,W0-2*c,H0,x+d,y,w-2*d,h);X.drawImage(i,W0-c,0,c,H0,x+w-d,y,d,h);X.imageSmoothingEnabled=s}
var bx=box;box=function(x,y,w,h,c){var menu=UI&&!UI.draw&&UI.items&&w>200&&h>30&&h<90;
if(menu&&(c==='#263a33'||c==='#ffd23f')){var k=c==='#ffd23f'?'marcado':'menu';if(pronta(k))return pilula(k,x,y,w,h)}bx(x,y,w,h,c)};
})();
