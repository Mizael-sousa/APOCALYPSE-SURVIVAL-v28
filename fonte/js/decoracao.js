/* v48: piso, parede, janelas e tapete por casa (Top-Down Retro Interior) */
(function(){
SOLID.cadeira=1;
var A=new Image(),J=new Image();A.src='sprites/decoracao/img01.png';J.src='sprites/decoracao/img02.png';
/* [piso x,y] [parede x,y] janela x, cor do tapete */
var E={cabana:[[16,88],[176,24],101,0],casinha:[[144,88],[208,16],101,'#3f6f8f'],casapedra:[[208,88],[96,52],197,'#7a3b3b'],
reforcada:[[16,40],[96,52],197,'#4d5a35'],casagrande:[[80,88],[80,16],132,'#8a2f4a'],refugio:[[16,40],[176,24],101,0],bunkercasa:null};
E.casa_palha=E.cabana;E.casa_madeira=E.moradia=E.casinha;E.casa_pedra=E.casapedra;E.tora101=E.cabana;E.chale101=E.casagrande;E.tijolo101=E.casapedra;E.casarao101=E.casinha;E.loja_vila=[E.casagrande[0],E.casagrande[1],132,0];
window.PISO=function(x,y,i){var k=P.casas[P.cv.k-100].m,e=E[k],u=x*T,v=y*T,piso=W.g[i]===2,parede=!piso&&W.g[i+N]===2;
if(!piso&&!parede){box(u,v,T,T,e?'#3a2218':'#2b2f33');return}
if(!e){box(u,v,T+1,T+1,piso?'#6d7378':'#4a5056');box(u,v,T,2,'#565c61');box(u,v,2,T,'#565c61');if(parede){box(u,v+44,T,10,'#d9a521');box(u+8,v+12,6,6,'#9aa1a7');box(u+50,v+12,6,6,'#9aa1a7')}return}
if(!A.width)return;var s=piso?e[0]:e[1];X.drawImage(A,s[0],s[1],piso?32:16,piso?32:16,u,v,T+1,T+1);
if(parede){box(u,v+T-6,T,6,'#4a2a18');if((x%3)===0&&J.width)X.drawImage(J,e[2],51,24,28,u+8,v+2,48,56)}
if(piso&&e[3]&&x>=19&&x<=20&&y>=15&&y<=16){X.globalAlpha=.85;box(u+(x===19?8:0),v+(y===15?8:0),T-8,T-8,e[3]);X.globalAlpha=1}};
})();

