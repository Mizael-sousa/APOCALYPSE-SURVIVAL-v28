(function(){var mT=0,nota=0,sT=0,gT=2,nb=null;
function ruido(dur,freq,vol){if(!AC||!CFG.sfx)return;if(!nb){nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=nb;f.type='lowpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(saida());s.start(t);s.stop(t+dur)}
var DIA=[220,0,262,330,294,0,262,0,196,0,247,294,262,0,220,0],NOITE=[110,0,0,131,0,117,0,0,104,0,0,131,0,98,0,0];
var oAct=act;act=function(a){oAct.apply(this,arguments);if(a===3){ruido(.14,2400,.12)}else if(a===5){ruido(.1,5000,.2);beep(900,.06,'square',.04)}else if(a===6){ruido(.2,700,.3)}};
var oAn=animate;animate=function(dt){oAn(dt);musT=1e9;if(!AC)return;
if(G.playing&&ACT.a>0&&ACT.a<3){var p=Math.floor(STEP/(ACT.a===2?51:42));if(p!==sT){sT=p;ruido(.07,600,.16)}}
mT-=dt;if(mT<=0){mT=.45;var n=G.playing&&isNight(),q=n?NOITE:DIA,i=nota++%q.length;if(q[i])beep(q[i],n?1.4:.7,n?'sine':'triangle',n?.07:.05,1);if(i%8===0)beep(q[i]/2||55,3,'sine',.05,1)}
gT-=dt;if(G.playing&&gT<=0){gT=1.5+Math.random()*2;var m=1e9;foes.forEach(function(e){m=Math.min(m,Math.hypot(e.x-P.x,e.y-P.y))});if(m<520){var v=.12*(1-m/600);beep(70+Math.random()*25,.6,'sawtooth',v);ruido(.5,350,v)}}}})();
