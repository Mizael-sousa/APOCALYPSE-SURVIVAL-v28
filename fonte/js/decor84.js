/* objetos da vila (village-props): imagens e desenho. Quem decide os lugares é vila85.js */
(function(){
var SRC={"stone-well": "sprites/decor84/stone-well.png", "wooden-bench": "sprites/decor84/wooden-bench.png", "wooden-cart": "sprites/decor84/wooden-cart.png", "market-stall": "sprites/decor84/market-stall.png", "wooden-signpost": "sprites/decor84/wooden-signpost.png", "notice-board": "sprites/decor84/notice-board.png", "street-lantern": "sprites/decor84/street-lantern.png", "wooden-fence": "sprites/decor84/wooden-fence.png", "hay-bale": "sprites/decor84/hay-bale.png", "scarecrow": "sprites/decor84/scarecrow.png", "beehive": "sprites/decor84/beehive.png", "stone-statue": "sprites/decor84/stone-statue.png", "grave-stone": "sprites/decor84/grave-stone.png", "anvil": "sprites/decor84/anvil.png", "training-dummy": "sprites/decor84/training-dummy.png", "mailbox": "sprites/decor84/mailbox.png"},IM={};Object.keys(SRC).forEach(function(k){IM[k]=new Image();IM[k].src=SRC[k];SOLID['dv_'+k]=SOLID['rv_'+k]=1});SOLID.dv_casa=SOLID.dv_lote=1;
window.decor84IM=IM;
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t;if(t.slice(0,3)!=='dv_')return dw(q);
if(t==='dv_lote')return true;if(t==='dv_casa')return dw({o:{t:'casa',m:'cabana'},x:q.x,y:q.y,oy:q.oy});
var k=t.slice(3),im=IM[k],e=k==='wooden-fence'?66/im.width:1.35,w=im.width*e,h=im.height*e;if(!im.width)return true;
shadow(q.x+32,q.oy+56,Math.min(30,w*.4));X.drawImage(im,Math.round(q.x+32-w/2),Math.round(q.oy+62-h),w,h);if(k==='street-lantern')LUZES.push([q.x+32,q.oy+62-h*.82,250,.55]);return true};
})();
/* v84 etapa 6b: comunidade abandonada. Salva em P.ab84, também em saves que já têm P.dec84. */
(function(){
var CENAS=['wooden-cart','stone-well','wooden-fence','wooden-fence','wooden-signpost','grave-stone'],C={};
function velho(k){if(C[k])return C[k];var im=decor84IM[k];if(!im.width)return null;
var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var g=c.getContext('2d');
g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(45,50,35,.45)';g.fillRect(0,0,c.width,c.height);return C[k]=c}
function livre(x,y){if(x<3||y<3||x>N-4||y>N-4)return false;var i=y*N+x;
if(W.g[i]!==0||W.o[i]||W.diff[i]!==undefined||(P.floor&&P.floor[i])||isTrail(x,y))return false;
for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++){var j=i+dy*N+dx,o=W.o[j];if(W.g[j]===1||(P.floor&&P.floor[j])||(o&&o.t!=='arbusto'))return false}
return Math.abs(P.x/T-x-.5)>2||Math.abs(P.y/T-y-.5)>2}
function gerar(){var alvos=[[22,24],[76,72],[24,76],[70,50]];
var passos=[[0,0],[3,0],[-2,2],[0,3],[3,3],[-3,-1]];
for(var a=0;a<alvos.length;a++)for(var r=0;r<14;r++)for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){
var x=alvos[a][0]+dx,y=alvos[a][1]+dy;
if(passos.every(function(p){return livre(x+p[0],y+p[1])}))return passos.map(function(p,n){return[(y+p[1])*N+x+p[0],CENAS[n]]})}
return []}
var feito=null,dr=drawWorld;drawWorld=function(t){
if(!P.cv&&P.vila85&&feito!==W){feito=W;var novo=!P.ab84;if(novo)P.ab84=gerar();
P.ab84.forEach(function(d){var i=d[0];if(!W.o[i]&&W.diff[i]===undefined&&!(P.floor&&P.floor[i]))W.o[i]={t:'rv_'+d[1]}});
if(novo)saveGame()}dr(t)};
var dw=window.drawWall;window.drawWall=function(q){var t=q.o.t;if(t.slice(0,3)!=='rv_')return dw(q);
var im=velho(t.slice(3));if(!im)return true;var w=im.width*1.35,h=im.height*1.35;
shadow(q.x+32,q.oy+56,Math.min(30,w*.4));X.save();X.translate(q.x+32,q.oy+60);
if(t!=='rv_grave-stone')X.rotate(t==='rv_stone-well'?.03:-.14);X.drawImage(im,-w/2,2-h,w,h);X.restore();return true};
})();
