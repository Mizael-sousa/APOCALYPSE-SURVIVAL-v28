/* v84 etapa 5: arbustos com vento e estações. Só desenho: não altera mapa nem save. */
(function(){
var SRC={"green-bush": "sprites/vegetacao84/green-bush.png", "berry-bush": "sprites/vegetacao84/berry-bush.png", "fern": "sprites/vegetacao84/fern.png", "hydrangea-bush": "sprites/vegetacao84/hydrangea-bush.png", "juniper-shrub": "sprites/vegetacao84/juniper-shrub.png", "rose-bush": "sprites/vegetacao84/rose-bush.png", "tall-grass": "sprites/vegetacao84/tall-grass.png", "thorn-bush": "sprites/vegetacao84/thorn-bush.png", "yellow-flower-bush": "sprites/vegetacao84/yellow-flower-bush.png", "autumn-bush": "sprites/vegetacao84/autumn-bush.png", "snowy-bush": "sprites/vegetacao84/snowy-bush.png"},IM={};Object.keys(SRC).forEach(function(n){IM[n]=new Image();IM[n].src=SRC[n]});
/* primavera, verão, outono, inverno (repetir o nome = mais comum) */
var EST=[['green-bush','green-bush','hydrangea-bush','rose-bush','yellow-flower-bush','fern','tall-grass','berry-bush','b_blueberry-bush'],
['green-bush','green-bush','berry-bush','berry-bush','fern','tall-grass','juniper-shrub','rose-bush','b_blueberry-bush','b_blueberry-bush'],
['autumn-bush','autumn-bush','autumn-bush','thorn-bush','juniper-shrub','tall-grass','b_dry-shrub','b_holly-bush'],
['snowy-bush','snowy-bush','snowy-bush','juniper-shrub','b_dry-shrub','b_holly-bush']];
var forca=0,alvo=0,sentido=1,espera=0,antes=0,clima='';
/* linhas da folha: 0 brisa, 1 moderado →, 2 rajada →, 3 moderado ←, 4 rajada ← */
window.VENTO84=function(){vento();return forca*sentido};
function vento(){var dt=Math.max(0,Math.min(.1,clock-antes));antes=clock;var k=P.wx?P.wx.k:'sol';
if(k!==clima){clima=k;espera=0}
if((espera-=dt)<=0){var r=Math.random();
alvo=k==='temp'?(r<.7?2:1):(k==='chuva'||k==='neve')?(r<.6?1:0):(r<.88?0:1);
espera=alvo===2?2+Math.random()*2:5+Math.random()*6;if(forca<.1)sentido=Math.random()<.5?-1:1}
forca+=Math.max(-dt*.8,Math.min(dt*.8,alvo-forca))}
var dw=window.drawWall;window.drawWall=function(q){
if(q.o.t!=='arbusto'||P.cv)return dw(q);
var h=Math.abs(hsh(q.x/T|0,q.oy/T|0)),l=EST[season()],n=l[(h>>4)%l.length],im=IM[n];
if(n[0]==='b'&&n[1]==='_'){shadow(q.x+32,q.oy+56,22);atlasOnda(n,q.x+32,q.oy+62,1.45,brisa(q.x/T|0,q.oy/T|0));return true}
if(!im.complete||!im.width)return dw(q);
vento();
var neve=n==='snowy-bush',w=neve?im.width:im.width/12,a=neve?im.height:im.height/5,nivel=Math.round(forca),
lin=neve||!nivel?0:sentido>0?nivel:nivel+2,
col=neve?0:Math.floor(clock*7.5*(.85+(h%7)*.05)+h%12-(q.x*sentido%64)/640+12)%12,
e=1.3,x=Math.round(q.x+32-w*e/2),y=Math.round(q.oy+62-a*e);
shadow(q.x+32,q.oy+56,22);X.drawImage(im,col*w,lin*a,w,a,x,y,w*e,a*e);return true};
})();
