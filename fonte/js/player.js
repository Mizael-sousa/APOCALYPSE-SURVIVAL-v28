var P;
function newPlayer(){return{x:48.5*T,y:48.5*T,dx:0,dy:1,hp:100,food:100,water:100,en:100,temp:36,inv:Array(24).fill(null),hot:0,eq:null,notes:[]}}
var cool=0,atkT=0,walk=0;
function front(){if(!placing)for(var d=16;d<=32;d+=16){var r=Math.floor((P.y+P.dy*d)/T)*N+Math.floor((P.x+P.dx*d)/T);if(W.o[r]&&W.o[r].t==="pedra")return r}return Math.floor((P.y+P.dy*48)/T)*N+Math.floor((P.x+P.dx*48)/T)}
function hit(i,o){var tree=o.t==='arvore',tool=P.eq===(tree?'machado':'picareta');if(P.en<3)return toast('Sem energia: descanse ou durma');P.en-=3;act(tree?3:5);o.h=(o.h||0)+(tool?2:1);atkT=.2;beep(tree?140:220,.08,'square');burst(i%N*T+32,(i/N|0)*T+32,tree?'#7a4f2b':'#aaa');burst(i%N*T+32,(i/N|0)*T+20,tree?'#d9a86a':'#e8e8e8');
if(o.h>=6&&give(tree?'madeira':'pedra',tool?5:3)){setObj(i,null);if(!tree&&i/N<22)recebe('ferro',1)}}
function interact(){var i=front(),o=W.o[i],t=o&&o.t;
if(t==='arvore'||t==='pedra')return hit(i,o);
if(t==='arbusto'){act(4);burst(P.x+P.dx*48,P.y+P.dy*48,'#6a4');if(give('comida',1)){setObj(i,null);beep(600,.1)}return}
if(t==='caixa'){P.stats.caixas=(P.stats.caixas||0)+1;act(4);burst(P.x+P.dx*48,P.y+P.dy*48,'#fc6');recebe('comida',2);recebe('agua',1);recebe(Math.random()<.5?'curativo':'madeira',2);setObj(i,null);beep(700,.15);return toast('Suprimentos encontrados')}
if(t==='porta'){o.open=!o.open;setObj(i,o);return beep(180,.1)}
if(t==='nota'){if(P.notes.indexOf(o.n)<0){P.notes.push(o.n);give('reliquia',1)}return open_(P.notes.length===4?'A verdade revelada':'Página encontrada',[{label:'Fechar',fn:close_}],P.notes.length===4?NOTES.join('\n'):NOTES[o.n])}
if(t==='bau'||t==='baug')return chestMenu(i,o);
if(t==='bancada')return craftMenu();
if(t==='cama')return sleep();
if(W.g[i]===1){if(P.water>90)give('agua',1);P.water=Math.min(100,P.water+30);beep(400,.15);return toast('Água coletada / bebida')}
toast('Nada para interagir')}
function updatePlayer(dt){cool-=dt;atkT-=dt;var x=(held.right?1:0)-(held.left?1:0),y=(held.down?1:0)-(held.up?1:0),run=running&&P.en>1&&(x||y);
if(x||y){P.dx=x;P.dy=x?0:y;var l=Math.hypot(x,y),v=(run?330:200)*(P.food<15||P.water<15?.6:1)*dt;moveBody(P,x/l*v,y/l*v);walk+=dt*(run?14:9)}
P.en=Math.max(0,Math.min(100,P.en+(run?-9:2)*dt));P.food=Math.max(0,P.food-.11*dt);P.water=Math.max(0,P.water-.16*dt);
var warm=nearObj('fogueira',3)||nearObj('abrigo',2)||P.eq==='tocha';P.temp+=((isNight()&&!warm?33:36.5)-P.temp)*dt*.03;
if(P.food<=0||P.water<=0)P.hp-=dt;if(P.temp<34)P.hp-=dt*.7;
W.seen[(P.x/T/8|0)+','+(P.y/T/8|0)]=1}
function nearObj(t,r){var x=P.x/T|0,y=P.y/T|0;for(var a=-r;a<=r;a++)for(var b=-r;b<=r;b++){var o=W.o[(y+a)*N+x+b];if(o&&o.t===t)return true}return false}
