/* ===== v85: arte do mundo =====
   Troca desenhos feitos em código pelos sprites do pacote (fogueira, terminal, cristais, plantas,
   ferramentas) e por variações da arte do próprio jogo (sprites/novo, ver ferramentas/preparar_sprites.py). */
/* planta de cada cultura no atlas: c_ = madura, jc_ = ainda verde */
var PLANTA85={cenoura:'carrot-plant',batata:'potato-plant',milho:'corn-plant',tomate:'tomato-plant',trigo:'wheat',abobora:'pumpkin',alface:'cabbage',morango:'strawberry-plant'};
var BLOCOS85={fogueira:1,canteiro:1};
/* recorte com a base parada e a copa balançando s pixels */
function atlasOnda(n,cx,base,e,s){var r=ATLAS85[n];if(!r||!ATLAS.width)return;var w=r[2]*e,x=cx-w/2,y=base-r[3]*e,a=r[3]*.4|0,b=r[3]*.3|0,c=r[3]-a-b;
X.drawImage(ATLAS,r[0],r[1],r[2],a,x+s,y,w,a*e);X.drawImage(ATLAS,r[0],r[1]+a,r[2],b,x+s*.5,y+a*e,w,b*e);X.drawImage(ATLAS,r[0],r[1]+a+b,r[2],c,x,y+(a+b)*e,w,c*e)}
function brisa(x,y){var f=ventoForca();return Math.sin(clock*1.9+(x*7+y*13)%23)*(1.2+Math.abs(f))+f*1.5}
/* planta: cx, base, id da cultura, estágio 0 a 3 */
function planta85(cx,base,id,st,x,y){var k=PLANTA85[id];if(!k)return;var s=brisa(x,y);
if(st<=0)atlasOnda('c_seedling',cx,base-8,1.7,s*.4);else if(st===1)atlasOnda('jc_'+k,cx,base-4,1.15,s*.6);else if(st===2)atlasOnda('jc_'+k,cx,base-2,1.75,s);else atlasOnda('c_'+k,cx,base-2,1.95,s)}
/* v90: planta de uma cova. e: escala; só a copa balança (dois recortes) */
function desenhaCova(s,cx,base,e,ix,iy,j){var st=AGRO100.etapa(s),k=PLANTA85[CROPS[s.c][0]],r=ATLAS85[st>1?(st<4?'jc_':'c_')+k:'c_seedling'];if(!r||!ATLAS.width)return;
/* v100: cresce aos poucos dentro de cada estágio */if(s.a)AGRO100.graos(cx,base,2*e,s.a);e*=st===0?.5:st===1?.6+s.g*1.4:st<4?.5+s.g*.6:1;var w=r[2]*e,a=r[3]*.55|0,b=r[3]-a,x=cx-w/2,y=base-r[3]*e;
X.drawImage(ATLAS,r[0],r[1],r[2],a,x+brisa(ix*3+j,iy)*.35,y,w,a*e);X.drawImage(ATLAS,r[0],r[1]+a,r[2],b,x,y+a*e,w,b*e);
if(st===3)AGRO100.flores(cx,y,w,r[3]*e,1.5,s.c);
if(st===4&&(clock*1.5+ix+j|0)%4===0){box(cx+5,y,2,6,'#fff3b0');box(cx+3,y+2,6,2,'#fff3b0')}}
/* terra com as 9 covas marcadas, pronta numa imagem só: [seca, molhada] */
var TERRA=null,CX=[0,22,42,64],BASE=[21,40,59];
function terra(r){var c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=T;g.imageSmoothingEnabled=false;g.drawImage(ATLAS,r[0],r[1],r[2],r[3],0,0,T,T);
function q(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
[0,1,2].forEach(function(f){if(f)q(5,BASE[f]-17,54,2,'rgba(20,10,5,.6)');[0,1,2].forEach(function(n){var x=12+n*20,y=BASE[f];q(x-6,y-7,12,6,'rgba(18,9,5,.65)');q(x-4,y-8,8,1,'rgba(18,9,5,.65)');q(x-5,y-1,10,1,'rgba(200,140,90,.5)')})});return c}
/* canteiro: a terra faz parte do chão (o jogador passa por cima) e as plantas entram na ordem dos personagens */
DESENHA_CHAO.push(function(list){if(P.cv||!ATLAS.width)return;if(!TERRA)TERRA=[terra(ATLAS85.solo),terra(ATLAS85.solo_m)];var z=CFG.zoom||1.25,alvo=ALVO92(),chove=wet();
plots().forEach(function(k){var i=+k,o=W.o[i];if(o.e)return;var ix=i%N,iy=i/N|0,x=ix*T,y=iy*T;if(x<cam.x-T*2||y<cam.y-T*2||x>cam.x+1920/z+T||y>cam.y+1080/z+T*2)return;
var v=covas(o),m=v.map(function(s){return chove||s&&s.w>0?1:0}),igual=m.every(function(q){return q===m[0]});if(igual)X.drawImage(TERRA[m[0]],x,y);
[0,1,2].forEach(function(f){var tem=false;[0,1,2].forEach(function(n){var j=f*3+n;if(!igual)X.drawImage(TERRA[m[j]],CX[n],CX[f],CX[n+1]-CX[n],CX[f+1]-CX[f],x+CX[n],y+CX[f],CX[n+1]-CX[n],CX[f+1]-CX[f]);if(v[j])tem=true});
if(tem&&!AGRO100.gigante(o))list.push({y:y+BASE[f],fn:function(){for(var n=0;n<3;n++)if(v[f*3+n])desenhaCova(v[f*3+n],x+12+n*20,y+BASE[f],1,ix,iy,f*3+n)}})});
if(AGRO100.gigante(o))list.push({y:y+58,fn:function(){AGRO100.desenhaGigante(v[0].c,x+32,y+60,ix,iy)}});
if(alvo===i)cantos92(x,y,'#ffe08a')})});
(function(){
function cen(t,x,y,w){var n=OBJ.indexOf(t);if(n>=0)X.drawImage(IMG.cenario,n*48,0,48,64,x+32-w/2,y+64-w*4/3,w,w*4/3)}
var GEMA=['g_blue-crystal','g_purple-crystal','g_white-crystal','g_pink-crystal','g_red-crystal'];
var dw=window.drawWall;window.drawWall=function(q){var o=q.o,t=o.t,x=q.x,y=q.oy,cx=x+32,ix=x/T|0,iy=y/T|0;
if(t==='fogueira'){shadow(cx,y+54,30);atlas('fogo'+(clock*9|0)%6,cx,y+64,1.75);LUZES.push([cx,y+30,330+Math.sin(clock*11)*12,.6]);if(CFG.part&&Math.random()<fdt*2.5)parts.push({x:cx+Math.random()*16-8,y:y+14,vx:Math.random()*24-12,vy:-150-Math.random()*60,l:.55,c:Math.random()<.5?'#ffb54a':'#ff7a2e'});return true}
if(t==='terminal'){shadow(cx,y+58,30);atlas('terminal',cx,y+64,1.7);LUZES.push([cx,y+20,150,0]);if((clock*3+ix|0)%5===0)box(x+18,y+6,26,2,'rgba(190,240,255,.5)');return true}
if(t==='tenda'){shadow(cx,y+58,40);X.globalAlpha=o.open?.75:1;cen('abrigo',x,y,118);X.globalAlpha=1;return true}
if(t==='carro'){shadow(cx,y+58,62);X.globalAlpha=o.open?.8:1;atlas('carro',cx,y+66,2);X.globalAlpha=1;if(o.open)box(x-22,y+8,20,5,'#1a120e');return true}
if(t==='suprimento'){shadow(cx,y+58,30);X.globalAlpha=o.open?.6:1;atlas('suprimento',cx,y+62,1.55);X.globalAlpha=1;return true}
if(t==='veio'){shadow(cx,y+56,36);X.drawImage(IMG.cenario,OBJ.indexOf('rocha')*48,0,48,64,x-28,y-98,120,160);if(!o.open)[[14,30],[38,20],[46,40],[24,46]].forEach(function(p,n){box(x+p[0]-2,y+p[1]-2,12,10,'#3a2418');box(x+p[0],y+p[1],8,6,'#d9813f');box(x+p[0],y+p[1],4,2,(clock*2+n|0)%4?'#f2ac6a':'#fff1cf')});return true}
if(t==='casa'&&o.id!=null&&P.casas[o.id]){var r=dw(q);if(isNight()||G.time%1440>1080)LUZES.push([cx,y+10,130,.45]);return r}
if(t==='torre'&&(clock|0)%2){var r2=dw(q);LUZES.push([cx,y-44,90,.3]);return r2}
if(/^tw_com/.test(t)){V62.npc(+t.slice(6),x,y);return true}
if(t==='tw_estoque'){V62.estoque(x,y);return true}
if(o.p){if(!o.e)return true;/* canteiro: desenhado com o chão */
 if(P.cv)return AGRO100.canteiroDentro(q);if(AGRO100.estufa(q))return true;cen('estufa',x,y,96);covas(o).forEach(function(s,j){if(s)desenhaCova(s,x+17+j%3*15,y+20+(j/3|0)*17,.72,ix,iy,j)});X.globalAlpha=.18;box(x+10,y-6,44,58,'#cdeef7');X.globalAlpha=1;return true}
return dw(q)};
/* cristais das cavernas: uma cor por lugar, com brilho próprio */
var oc=window.objCaverna;window.objCaverna=function(q){if(q.o.t!=='cristal'||P.cv.k>2)return oc(q);var h=hsh(q.x/T|0,q.oy/T|0),n=GEMA[(h>>2)%5],cx=q.x+32;
shadow(cx,q.oy+56,24);atlas(n,cx-13,q.oy+52,1.5,1);atlas(n,cx+13,q.oy+56,1.25);atlas(n,cx,q.oy+62,2.2);if((clock*2+h|0)%5===0)box(cx-4,q.oy+10+h%20,4,4,'#fff');return true};
/* ícones */
var IC={machado:'t_wood-axe',picareta:'t_pickaxe',lanterna:'t_lantern',cristal:'g_blue-crystal',ferro:'g_silver-bar'};window.ICONE85=IC;
var ic=icon;icon=function(id,x,y,s){if(id==='sede'){/* gota de água */var g=s/13;[[6,1],[6,1],[5,3],[5,3],[4,5],[3,7],[3,7],[2,9],[2,9],[2,9],[3,7],[4,5]].forEach(function(l,n){box(x+l[0]*g-g,y+n*g,l[1]*g+2*g,g*1.1,'#101a33')});[[6,1],[6,1],[5,3],[5,3],[4,5],[3,7],[3,7],[3,7],[3,7],[4,5]].forEach(function(l,n){box(x+l[0]*g,y+(n+1)*g,l[1]*g,g*1.1,n>6?'#2f86d6':'#4db4f5')});box(x+4*g,y+6*g,1.4*g,3*g,'#d8f3ff');return}var n=IC[id]||(PLANTA85[id]&&'c_'+PLANTA85[id]);
if(n){atlasIco(n,x+s*.06,y+s*.06,s*.88);if(MAXD[id]&&P&&P.dur){var f=(P.dur[id]===undefined?MAXD[id]:P.dur[id])/MAXD[id];box(x,y+s-6,s,6,'#000');box(x,y+s-6,s*f,6,f>.5?'#8ac850':f>.2?'#e0a040':'#e0504a')}return}
if(id.slice(0,2)==='s_'&&PLANTA85[id.slice(2)]){/* saquinho de sementes com a planta na frente */
 var u=s/16;box(x+3*u,y+2*u,10*u,13*u,'#3b2414');box(x+4*u,y+3*u,8*u,11*u,'#c9a070');box(x+4*u,y+3*u,8*u,2*u,'#8f6238');box(x+4*u,y+12*u,8*u,2*u,'#a97f50');return atlasIco('c_'+PLANTA85[id.slice(2)],x+4*u,y+5*u,8*u)}
ic(id,x,y,s)};
icon.cru=function(id,x,y,s){var n=ORD.indexOf(id);if(n>=0)X.drawImage(ITENS,n*32,0,32,32,x,y,s,s)};
window.CRU85={f:icon.cru,im:ITENS,ord:ORD};
var th=thumb;thumb=function(k,x,y,w){if(k==='fogueira')return atlasIco('fogo0',x+w*.1,y+w*.2,w*.8);if(k==='canteiro')return atlasIco('solo',x+w*.12,y+w*.25,w*.76);th(k,x,y,w)};
})();
/* roça da Dara e obra do Tomé: terra, plantas e madeira de verdade, ordenadas com os personagens */
(function(){
var TIPO=['trigo','milho','cenoura','abobora'];
DESENHA_CHAO.push(function(list){if(!P.m74)return;var r=P.m74.roca,o=P.m74.obra;
if(r)for(var n=0;n<12;n++)(function(n){var x=r.x+n%4,y=r.y+(n/4|0);atlas(r.v[n]?'solo_m':'solo',x*T+32,y*T+T,2);if(r.v[n])list.push({y:y*T+52,fn:function(){planta85(x*T+32,y*T+54,TIPO[n%4],r.v[n],x,y)}})})(n);
if(o)for(n=0;n<12;n++)(function(n){var c=n%4,l=n/4|0,x=(o.x+c)*T,y=(o.y+l)*T;
 if(o.n>n)X.drawImage(IMG.chao,16*32,0,32,32,x,y,T,T);else{box(x,y,T,T,'#8b7757');box(x+10,y+14,8,4,'#77643f');box(x+40,y+42,8,4,'#a08d6c')}
 if(c===0&&l===2&&o.n<24)list.push({y:y+60,fn:function(){atlas('lenha',x+32,y+58,1.4)}});
 if(o.n>n+12&&(l===0||c===0||c===3))list.push({y:y+(l===0?8:60),fn:function(){var t=y+(l===0?-34:4);box(x+2,t,10,44,'#3a2213');box(x+4,t,6,42,'#a8713f');box(x+52,t,10,44,'#3a2213');box(x+54,t,6,42,'#a8713f');if(l===0){box(x,t-6,T,10,'#3a2213');box(x,t-4,T,6,'#c48d55')}}})})(n)});
})();
