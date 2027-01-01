/* ===== MIRA ASSISTIDA: interagir sem precisar ficar bem de frente ===== */
(function(){
var USE={escotilha:0,entulho:8,gerador:0,porta:0,portao:0,bau:0,bancada:0,cama:0,caixa:0,nota:0,placa:0,cartao:0,carga:0,maleta:0,caverna:0,saida:0,cofre:0,portalab:0,torre:0,terminal:0,cadeira:8,cadeirap:8,chavec:0,arbusto:8,arvore:16,pedra:16,cristal:16,rachada:16};
window.mira=function(){return aim(front)};window.USO=USE;
function aim(front0){var f=front0(),o=W.o[f];
 if(o&&(o.p||o.t==='casa'||o.t in USE))return f; /* já está de frente: nada muda */
 if(W.g[f]===1)return f; /* água: continua bebendo */
 var cx=P.x/T|0,cy=P.y/T|0,best=f,min=1e9,eu=W.o[cy*N+cx];
 if(eu&&eu.p)return cy*N+cx; /* em cima de um canteiro, sem nada na frente: cuida dele */
 for(var y=cy-1;y<=cy+1;y++)for(var x=cx-1;x<=cx+1;x++){var i=y*N+x,q=W.o[i];
  if(x<0||y<0||x>=N||y>=N||!q||!(q.p||q.t in USE))continue;
  if(x!==cx&&y!==cy){var a=W.o[cy*N+x],b=W.o[y*N+cx];if(a&&SOLID[a.t]&&b&&SOLID[b.t])continue} /* não atravessa quina de parede */
  var vx=(x+.5)*T-P.x,vy=(y+.5)*T-P.y,d=Math.hypot(vx,vy);
  if(d>T*1.5)continue;
  var s=d-(d?(vx*P.dx+vy*P.dy)/d:0)*24+(USE[q.t]||0)+(x===cx&&y===cy?40:0);
  if(s<min){min=s;best=i}}
 return best}
function using(t,fn){var old=front;front=function(){return t};try{return fn()}finally{front=old}}
var iAim=interact;interact=function(){if(P.sit!=null||placing)return iAim();
 var f=front(),t=aim(front);
 if(t!==f&&t!==tileOf(P)){var vx=(t%N+.5)*T-P.x,vy=((t/N|0)+.5)*T-P.y;if(Math.abs(vx)>Math.abs(vy)){P.dx=Math.sign(vx);P.dy=0}else{P.dx=0;P.dy=Math.sign(vy)}} /* vira o personagem */
 return using(t,iAim)};
var pAim=prompt_;prompt_=function(){return placing?pAim():using(aim(front),pAim)};
})();
