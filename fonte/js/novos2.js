/* v70: cão e morcego originais, com contorno, luz e sombra */
(function(){
var OUT='#1c1418';
function mk(fn){var c=document.createElement('canvas');c.width=c.height=32;var g=c.getContext('2d'),px=[];
function P_(x,y,k){x|=0;y|=0;if(x>0&&y>0&&x<31&&y<31)px[y*32+x]=k}
/* elipse sombreada: k=[luz,base,sombra] */
function E(cx,cy,rx,ry,k){for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var u=(x-cx)/rx,v=(y-cy)/ry;if(u*u+v*v<=1.05){var l=v+u*.25;P_(x,y,l<-.4?k[0]:l>.4?k[2]:k[1])}}}
function R(k,x,y,w,h){for(var j=0;j<h;j++)for(var i=0;i<w;i++)P_(x+i,y+j,k)}
fn(E,R);
for(var y=0;y<32;y++)for(var x=0;x<32;x++){var i=y*32+x,k=px[i];if(!k&&(px[i-1]||px[i+1]||px[i-32]||px[i+32]))k=OUT;if(k){g.fillStyle=k;g.fillRect(x,y,1,1)}}
return c}
var passo=[0,2,0,-2],sobe=[0,1,0,1];

function cao(anda,f){return mk(function(E,R){var p=['#b89a78','#8b6f55','#5e4839'],d=['#6a5244','#4c382e','#33251f'],s=anda?passo[f]:0,b=anda?sobe[f]:(f>1?1:0),rabo=[0,-1,-2,-1][f];
R(d[1],11-s,23,2,6);R(d[1],21+s,23,2,6);
E(6,16+rabo,2,3,p);E(8,19+rabo/2,3,2,p);
E(14,20-b,8,5,p);E(20,19-b,5,6,p);
R(p[2],13,19-b,1,4);R(p[2],15,19-b,1,4);
R(p[1],9+s,22,3,6);R(p[2],9+s,28,4,1);R(p[1],19-s,22,3,6);R(p[0],19-s,28,4,1);
E(23,13-b,5,5,p);E(27,15-b,3,2,['#e3cfae','#cdb391','#9d8468']);R(OUT,29,14-b,2,2);
R(d[1],19,7-b,3,6);R(d[0],20,6-b,1,2);R(d[1],24,7-b,3,3);
R('#f4d35e',25,11-b,2,2);R(OUT,26,11-b,1,2);
R('#c0453a',19,17-b,7,2);R('#8e2f2a',21,19-b,3,2);R('#d9d2c5',23,20-b,2,2);
if(!anda&&f>1)R('#d9707a',27,17,2,2)})}

function bat(f,boca){return mk(function(E,R){var p=['#6f8a7a','#4a5f58','#2f3d3e'],w=['#8a5f86','#67456b','#44304c'],a=[-6,-2,4,-1][f],by=[1,0,-1,0][f];
function asa(dir){for(var i=0;i<11;i++){var x=16+dir*(4+i),top=14+by+Math.round(a*i/10)-(i<6?2:0),alt=8-(i>>1)+(i%4===2?2:0);R(w[1],x,top,1,alt);R(w[0],x,top,1,1);if(i%4===0)R(w[2],x,top+1,1,alt-1)}}
asa(-1);asa(1);
if(a<3)R(OUT,6,17+by+(a>>1),2,2);
E(16,17+by,5,6,p);E(16,13+by,5,4,p);
R(p[1],11,7+by,2,5);R(p[1],19,7+by,2,5);R('#d99a9a',12,9+by,1,3);R('#d99a9a',19,9+by,1,3);
R('#ffd23f',13,12+by,2,2);R('#ffd23f',17,12+by,2,2);R(OUT,14,13+by,1,1);R(OUT,17,13+by,1,1);
if(boca){R('#7a1f2b',13,16+by,6,4);R('#fff',13,16+by,1,2);R('#fff',18,16+by,1,2)}else{R('#fff',14,16+by,1,2);R('#fff',17,16+by,1,2)}
R(p[2],14,23+by,1,2);R(p[2],17,23+by,1,2)})}

var Q=[0,1,2,3],SP={
cao:[Q.map(function(f){return cao(0,f)}),Q.map(function(f){return cao(1,f)})]};
var voa=Q.map(function(f){return bat(f,0)}),morde=Q.map(function(f){return bat(f,1)});

var da=drawAnimal;drawAnimal=function(a){var sp=SP[a.k];if(!sp)return da(a);var s=AK[a.k][3]*1.1;
shadow(a.x,a.y+18,s*.3);X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(a.x),Math.round(a.y+24-s));if(a.d<0)X.scale(-1,1);
X.drawImage(sp[a.mv?1:0][(clock*(a.mv?9:3)|0)%4],-s/2,0,s,s);X.restore();if(a.p&&G.time>=a.p)text('!',a.x,a.y-s+20,30,'#ffd23f','center')};

var fr=frame;frame=function(sh,a,d,f,x,y){if(sh!=='morcego')return fr(sh,a,d,f,x,y);
X.save();X.imageSmoothingEnabled=false;X.translate(x,y);
if(a===7){var c=corpses.filter(function(c){return c.x===x&&c.y===y})[0],t=c?c.t:0,q=Math.min(1,t/.6);
X.globalAlpha*=1-Math.max(0,Math.min(1,(t-1.7)/.7));X.translate(0,-12+q*26);X.rotate(q*Math.PI);X.drawImage(voa[2],-36,-36,72,72)}
else{var ataca=foes.some(function(e){return e.x===x&&e.y===y&&e.c>1.1});
X.drawImage((ataca?morde:voa)[(clock*10|0)%4],-36,-52+Math.sin(clock*5)*4,72,72)}
X.restore()};

})();
