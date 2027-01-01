/* ===== PEDRAS (v88): pacote de 16 pedras do SpriteLab, escolhidas pelo lugar =====
   A pedra do mapa ('pedra') continua dando pedra e, na montanha, ferro; só o desenho muda conforme a região.
   Carvão, cobre, ouro e lava não são usados: pareceriam recursos que o jogo não tem. */
(function(){
var F=new Image();F.onload=function(){sujaChao()};F.src='sprites/novo/pedras88.png';
var R={cinza:[28,30,23,22],musgo:[53,30,23,21],miudas:[103,30,23,18],monte:[219,2,25,23],arenito:[2,30,24,23],neve:[39,2,24,24],menir:[2,2,16,26],runa:[20,2,17,26],ferro:[65,2,23,24],chata:[128,30,27,16],rachada:[192,2,25,24],rio:[78,30,23,20]};
var POR={Montanhas:['cinza','rachada','monte','cinza','rachada','ferro','monte','cinza','ferro','rachada'],Floresta:['musgo','cinza','musgo','rachada','cinza'],Rio:['rio','musgo','cinza'],Lago:['rio','musgo','cinza','rio'],
'Ruínas':['rachada','monte','menir','rachada','monte','cinza'],'Casas abandonadas':['rachada','monte','musgo','cinza'],Acampamento:['arenito','cinza','arenito','monte']};
function agua(x,y,r){for(var b=-r;b<=r;b++)for(var a=-r;a<=r;a++)if(ehAgua(x+a,y+b))return true;return false}
function tipo(x,y,h){var l=POR[region(x,y)]||POR.Floresta,n=l[(h>>>3)%l.length];
if(y<22){if((y<9||season()===3)&&(h>>>6)%3&&n!=='ferro')n='neve'}else{if(region(x,y)==='Ruínas'&&(h>>>5)%13===0)n='runa';else if(agua(x,y,2)&&h%2)n='rio';if(season()===3&&(h>>>6)%2&&(n==='cinza'||n==='musgo'))n='neve'}return n}
window.PEDRA88=tipo;
var antes=window.drawWall;
window.drawWall=function(q){if(q.o.t!=='pedra'||P.cv)return antes(q);if(!F.width)return true;
var h=q.h,n=tipo(q.x/T|0,q.oy/T|0,h),r=R[n],cx=q.x+32+((h>>>4)%13)-6,base=q.oy+56+((h>>>8)%7)-3,s=X.imageSmoothingEnabled;
shadow(cx,base-3,r[2]*1.35);X.imageSmoothingEnabled=false;X.drawImage(F,r[0],r[1],r[2],r[3],Math.round(cx-r[2]*1.5),base-r[3]*3+4,r[2]*3,r[3]*3);X.imageSmoothingEnabled=s;
if(n==='runa'&&isNight())LUZES.push([cx,base-36,90,.25]);return true};
/* pedrinhas do chão: só enfeite, sem colisão nem coleta. Pintadas junto com o bloco de chão (render.js), sem custo por quadro.
   Ficam na montanha, na beira da água e em volta de ruínas; nunca em trilhas, estradas, água ou obras */
var NAT={arvore:1,pedra:1,arbusto:1};
window.PEDRINHAS88=function(g,x,y,px,py,h){if(!F.width||P.cv)return;var i=y*N+x,o=W.o[i],t=W.g[i],n=null,a,b;
if(t!==0&&t!==2||P.floor[i]||P.road&&P.road[i]||isTrail(x,y)||o&&!NAT[o.t])return;var s=h>>>5;
if(y<22){if(s%11===0)n=['miudas','chata','miudas'][s%3]}
else if(s%5<2&&agua(x,y,1))n=s%4?'rio':'miudas';
else if(s%4===0)for(b=-2;b<=2&&!n;b++)for(a=-2;a<=2;a++){var q=x+a>=0&&x+a<N&&W.o[i+b*N+a];if(q&&q.t==='ruina'){n=s%3?'miudas':'chata';break}}
if(!n)return;var r=R[n];g.drawImage(F,r[0],r[1],r[2],r[3],px+((32-r[2])*((h>>>9)%5)/4|0),py+((32-r[3])*((h>>>12)%5)/4|0),r[2],r[3])};
})();
