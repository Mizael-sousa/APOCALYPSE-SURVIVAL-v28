/* ===== v85: vozes dos animais e sons do ambiente, todos gerados pelo navegador (sem arquivos) ===== */
(function(){
/* voz: f0→f1 em d segundos, v = volume, tr = tremor (Hz), pr = profundidade, tipo, corte do filtro */
function voz_(f0,f1,d,v,tr,pr,tipo,corte,atraso){if(!AC||!CFG.sfx||v<.004)return;var t=AC.currentTime+(atraso||0),o=AC.createOscillator(),g=AC.createGain(),q=AC.createBiquadFilter();
o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+d);q.type='lowpass';q.frequency.value=corte;
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.15);g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(.0001,t+d);
if(tr){var m=AC.createOscillator(),mg=AC.createGain();m.frequency.value=tr;mg.gain.value=pr;m.connect(mg);mg.connect(o.frequency);m.start(t);m.stop(t+d)}
o.connect(q);q.connect(g);g.connect(saida());o.start(t);o.stop(t+d+.02)}
var VOZ={
ovelha:function(v){voz_(420,360,.7,v,9,45,'sawtooth',1500)},cabra:function(v){voz_(560,480,.6,v,13,70,'sawtooth',2000)},
vaca:function(v){voz_(150,120,1.2,v*1.3,0,0,'sawtooth',520)},boi:function(v){voz_(115,90,1.3,v*1.4,0,0,'sawtooth',420)},
porco:function(v){for(var i=0;i<3;i++)voz_(170,130,.14,v,45,40,'sawtooth',800,i*.2)},
javali:function(v){for(var i=0;i<2;i++)voz_(120,85,.22,v*1.2,38,30,'sawtooth',600,i*.28)},
galinha:function(v){for(var i=0;i<3;i++)voz_(700,520,.08,v*.7,0,0,'square',1800,i*.16)},
pintinho:function(v){for(var i=0;i<2;i++)voz_(2600,3100,.07,v*.35,0,0,'sine',6000,i*.13)},
cao:function(v){voz_(420,210,.13,v*1.2,0,0,'sawtooth',1400);voz_(440,200,.15,v*1.2,0,0,'sawtooth',1400,.24)},
urso:function(v){voz_(85,58,1.1,v*1.6,26,16,'sawtooth',420)},veado:function(v){voz_(330,250,.35,v*.7,0,0,'triangle',1200)},
lobo:function(v){voz_(150,95,.5,v*1.3,30,22,'sawtooth',700);voz_(210,120,.35,v,24,20,'sawtooth',900,.3)},
coelho:function(){}};
function perto(x,y,r){var d=Math.hypot(x-P.x,y-P.y);return d>r?0:1-d/r}
function falar(a,força){var f=VOZ[a.k];if(f)f(.1*(força||perto(a.x,a.y,520)))}
window.SOM85={falar:falar,VOZ:VOZ,trovao:trovao};
/* trovão: estalo seco quando é perto e um ronco longo que cai de tom. d = distância de 0 (em cima) a 1 (longe) */
var ronco=null;function trovao(d){if(!AC||!CFG.sfx||AC.state!=='running')return;var n=AC.sampleRate*3,t=AC.currentTime+d*1.6,i;
if(!ronco||ronco.sampleRate!==AC.sampleRate){ronco=AC.createBuffer(1,n,AC.sampleRate);var b=ronco.getChannelData(0),u=0;for(i=0;i<n;i++){u=u*.985+(Math.random()*2-1)*.1;b[i]=Math.max(-1,Math.min(1,u*(.65+.35*Math.sin(i/AC.sampleRate*9+Math.sin(i/AC.sampleRate*3)*2))*2.2))}}
function toca(tipo,f0,f1,v,dur,at){var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=ronco;s.playbackRate.value=.8+Math.random()*.4;f.type=tipo;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+dur);
g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(v,at+.03);g.gain.exponentialRampToValueAtTime(.001,at+dur);s.connect(f);f.connect(g);g.connect(saida());s.start(at);s.stop(at+dur+.05)}
var ab=P&&P.cv?.45:1;toca('lowpass',900-d*600,90,(.75-d*.45)*ab,2.4,t);if(d<.45)toca('highpass',1200,500,(.5-d)*1.2*ab,.35,t)}
function ave(){var f=1900+Math.random()*1300,n=2+(Math.random()*3|0);for(var i=0;i<n;i++)voz_(f,f*(1+Math.random()*.25),.09,.022,0,0,'sine',8000,i*.13)}
function grilo(){for(var i=0;i<4;i++)voz_(4100,4100,.035,.012,0,0,'sine',8000,i*.06)}
/* sopro contínuo de água e fogo: um só ruído em laço, com o volume seguindo a distância */
var agua=null,fogo=null,chuva=null,vento=null,ctx=null;
function laco(tipo,freq,q){var n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0),u=0;for(var i=0;i<n;i++){var r=Math.random()*2-1;u=u*.96+r*.04;d[i]=tipo==='fogo'?u*1.2+(Math.random()<.0009?r*1.6:0):u*3}
var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;f.type=tipo==='fogo'?'highpass':'bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=0;s.connect(f);f.connect(g);g.connect(saida());s.start();return g}
function vol(g,v){if(g)g.gain.setTargetAtTime(CFG.sfx?v:0,AC.currentTime,.4)}
function fonte(teste){var cx=P.x/T|0,cy=P.y/T|0,m=0;for(var b=-5;b<=5;b++)for(var a=-5;a<=5;a++){var x=cx+a,y=cy+b;if(x<0||y<0||x>=N||y>=N||!teste(y*N+x))continue;m=Math.max(m,perto((x+.5)*T,(y+.5)*T,360))}return m}
var tA=3,tB=2,tF=0,an=animate;animate=function(dt){an(dt);if(!AC||AC.state!=='running'||!G.playing)return;
if(ctx!==AC){ctx=AC;agua=laco('agua',700,.5);fogo=laco('fogo',500,.3);chuva=laco('chuva',1500,.25);vento=laco('vento',340,.8)}
if((tF-=dt)<=0){tF=.5;/* dentro de casa a chuva chega abafada; na caverna não se ouve */var ab=!P.cv?1:P.cv.k>=100?.35:0,n=CLIMA94.nivel();vol(chuva,(n.chuva*.07+n.forte*.05)*ab);vol(vento,window.BIO105&&BIO105.em()?BIO105.vento():(n.forte*.2+n.neve*.05)*ab);vol(agua,P.cv?0:fonte(function(i){return W.g[i]===1})*.05);vol(fogo,fonte(function(i){var o=W.o[i];return o&&o.t==='fogueira'})*.16)}
if((!P.cv||window.BIO105&&BIO105.em()&&/[023]/.test(P.cv.k-20))&&(tB-=dt)<=0){if(isNight()){tB=1.2+Math.random()*2;grilo()}else{tB=3+Math.random()*6;if(season()!==3&&!wet())ave()}}
if(!P.cv&&(tA-=dt)<=0){tA=3+Math.random()*5;var l=P.an.concat(wild).filter(function(a){return VOZ[a.k]&&Math.hypot(a.x-P.x,a.y-P.y)<480});if(l.length)falar(l[Math.random()*l.length|0])}};
/* o som para junto com o jogo */
var ps=frameStep;frameStep=function(ts){ps(ts);if(ctx&&(UI||!G.playing||mapOpen)){[agua,fogo,chuva,vento].forEach(function(g){vol(g,0)});tF=0}};
})();
