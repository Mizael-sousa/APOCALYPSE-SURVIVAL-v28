/* v71: coelho redesenhado pixel a pixel */
(function(){
var C={l:'#eee9e1',b:'#c4bdb4',s:'#928a86',w:'#ffffff',p:'#e79aa4',k:'#231a20',n:'#d96c7c',c:'#f6f1e8',
m:'#c98a52',M:'#a4683b',d:'#73452b',h:'#e8d4a8',H:'#b89a6a',t:'#4a2f24'};
function tela(px){var c=document.createElement('canvas');c.width=c.height=32;var g=c.getContext('2d');
for(var y=0;y<32;y++)for(var x=0;x<32;x++){var k=px[y*32+x];if(!k&&((x&&px[y*32+x-1])||(x<31&&px[y*32+x+1])||px[y*32+x-32]||px[y*32+x+32]))k='k';if(k){g.fillStyle=C[k];g.fillRect(x,y,1,1)}}return c}
function cola(px,m,ox,oy){m.forEach(function(l,y){for(var x=0;x<l.length;x++)if(l[x]!=='.')px[(y+oy)*32+x+ox]=l[x]})}
var orelhas=['..........ll...ll..','..........lpl..lpl.','..........lpl..lpl.','..........bpl..bpl.','..........bpb.bpb..'],
corpo=['..........bbbbbbb..',
'.........llllllbbb.',
'.........llbbbbbbbb',
'.........lbbbbwkbbb',
'...llll..bbbbbkkbbn',
'..lllllllbbbbpbbcc.',
'.wwlbbbbbbbbbbcccc.',
'wwwbbbbsssbbbccc...',
'wwwbbbsbbbsbbcc....',
'.wsbbsbbbbbsbbb....',
'..ssbsbbbbbs.bb....',
'...sssssssss.ss....'],
pes=['..ccccc.....ccc....'],pulo=['.ccc..........ccc..'];
function coelho(anda,f){var px=[],h=anda?[0,3,5,2][f]:0,y=12-h,tw=!anda&&f===2?1:0;
cola(px,orelhas,6,y+tw);cola(px,corpo,6,y+5);cola(px,anda&&h>2?pulo:pes,6,y+17);
if(!anda&&f===3){px[(y+8)*32+20]='b';px[(y+8)*32+21]='b'}return tela(px)}
var SP={};[['coelho',coelho]].forEach(function(a){SP[a[0]]=[0,1].map(function(m){return[0,1,2,3].map(function(f){return a[1](m,f)})})});
var da=drawAnimal;drawAnimal=function(a){var sp=SP[a.k];if(!sp)return da(a);var s=AK[a.k][3]*1.15;
shadow(a.x,a.y+18,s*.3);X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(a.x),Math.round(a.y+24-s));if(a.d<0)X.scale(-1,1);
X.drawImage(sp[a.mv?1:0][(clock*(a.mv?9:3)|0)%4],-s/2,0,s,s);X.restore();if(a.p&&G.time>=a.p)text('!',a.x,a.y-s+20,30,'#ffd23f','center')};

})();
