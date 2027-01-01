/* ===== JANELA DE PEDRA e CERCA NA VERTICAL ===== */
(function(){
BUILD.janelap=['Janela de pedra',{pedra:4}];SOLID.janelap=1;WALL.janelap=1;
var C='#8a5a34',L='#b07c4b',O='#24160f';
function cerca(j){var p=W.o[j];return !!(p&&(p.t==='cerca'||p.t==='portao'))}
function trilho(x,y,w,h){box(x-2,y-2,w+4,h+4,O);box(x,y,w,h,C);box(x,y,w>h?w:3,w>h?3:h,L)}
function poste(cx,base){box(cx-8,base-34,16,36,O);box(cx-5,base-39,10,5,O);box(cx-5,base-34,10,33,C);box(cx-5,base-34,4,33,L);box(cx-3,base-37,6,3,L)}
var antes=window.drawWall;
window.drawWall=function(q){
 if(q.o.t!=='cerca')return antes(q);
 var x=q.x,y=q.oy,i=(y/T|0)*N+(x/T|0),up=cerca(i-N),dn=cerca(i+N);
 if(!up&&!dn)return false; /* horizontal: mantém o desenho original */
 var cx=x+32,topo=up?y:y+28,fim=dn?y+T:y+52;
 box(cx+6,topo+8,8,fim-topo,'rgba(0,0,0,.22)');
 if(cerca(i-1)){trilho(x,y+24,32,7);trilho(x,y+40,32,7)}
 if(cerca(i+1)){trilho(cx,y+24,32,7);trilho(cx,y+40,32,7)}
 trilho(cx-4,topo-12,8,fim-topo);
 poste(cx,y+28);poste(cx,y+60);
 return true};
/* miniatura no menu e prévia ao construir */
function janela(px,py,s){X.save();X.translate(px,py);X.scale(s,s);antes({o:{t:'janelap'},x:0,oy:0});X.restore()}
var th=thumb;thumb=function(k,x,y,w){if(k!=='janelap')return th(k,x,y,w);janela(x,y+w*.3,w/64)};
var dw=drawWorld;drawWorld=function(ts){dw(ts);if(placing!=='janelap'||!cam)return;var z=CFG.zoom||1.25,f=front();
 X.save();X.scale(z,z);X.translate(-Math.round(cam.x*z)/z,-Math.round(cam.y*z)/z);X.globalAlpha=.6;janela(f%N*T,(f/N|0)*T,1);X.restore()};
})();
