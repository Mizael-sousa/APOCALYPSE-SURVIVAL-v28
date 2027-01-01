var cv=document.getElementById('c'),X=cv.getContext('2d'),dark=document.createElement('canvas'),D=dark.getContext('2d');dark.width=1920;dark.height=1080;X.imageSmoothingEnabled=false;
X.fillStyle='#10221c';X.fillRect(0,0,1920,1080);X.fillStyle='#ffd23f';X.font='bold 44px sans-serif';X.textAlign='center';X.fillText('Carregando…',960,540);
var dying=0,G={time:360,playing:false},UI=null,mapOpen=false,msg='',msgT=0,AC,musT=0,last=0,autoT=0;
function audio(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}}
function beep(f,d,type,vol,music){if(!AC||!(music?CFG.mus:CFG.sfx))return;var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(saida());o.start(t);o.stop(t+d)}
/* saída única de som: volume geral e compressor contra estouros */
var MESA=null;function saida(){if(!MESA||MESA.ctx!==AC){var g=AC.createGain(),c=AC.createDynamicsCompressor();g.connect(c);c.connect(AC.destination);MESA={ctx:AC,g:g};volume()}return MESA.g}
function volume(){if(MESA)MESA.g.gain.value=CFG.vol===undefined?.8:CFG.vol}
function toast(m){msg=m;msgT=2.5;if(window.avisar)avisar(m)}
function isNight(){var h=G.time%1440;return h<360||h>1140}
function open_(title,items,info,cols,back){UI={title:title,items:items,info:info||'',cols:cols||1,i:0,back:back||close_}}
function close_(){UI=null}
function mainMenu(){G.playing=false;mapOpen=false;placing=null;var s=hasSave();open_('Apocalypse Survival',[
{label:'Jogar',fn:()=>hasSave()?loadGame():newGame()},{label:'Continuar',fn:()=>hasSave()?loadGame():toast('Nenhum jogo salvo')},
{label:'Novo jogo',fn:()=>hasSave()?open_('Apagar o progresso salvo?',[{label:'Cancelar',fn:mainMenu},{label:'Confirmar',fn:newGame}],'',1,mainMenu):newGame()},
{label:'Configurações',fn:()=>settings(mainMenu)},{label:'Sair',fn:()=>{try{tizen.application.getCurrentApplication().exit()}catch(e){window.close();toast('Feche a janela para sair')}}}],s?'Há um jogo salvo':'Acorde. Sobreviva. Descubra o que aconteceu.',1,()=>{})}
var HELP='Controle: A interagir, B atacar/voltar, RT menu\nSetas: andar (toque duplo ou Avançar: correr)\nOK: interagir   Vermelho/Z: atacar\nVerde/X: usar item   Amarelo/I: inventário\nCanal +/- ou E/Q: barra rápida\nPlay/P: pausa   Azul/M: mapa   Voltar: fechar';
function settings(back){var i=UI?UI.i:0,f=(k,n)=>({label:n+': '+(CFG[k]?'ligado':'desligado'),fn:()=>{CFG[k]^=1;saveCfg();settings(back)}});var was=UI&&UI.title==='Configurações';
open_('Configurações',[f('mus','Música e ambiente'),f('sfx','Efeitos sonoros'),f('part','Vídeo: partículas'),f('fps','Medidor de desempenho'),{label:'Volume: '+Math.round((CFG.vol===undefined?.8:CFG.vol)*100)+'%',fn:()=>{var v=CFG.vol===undefined?.8:CFG.vol;CFG.vol=v>=1?0:Math.round(v*5+1)/5;volume();saveCfg();beep(520,.15);settings(back)}},{label:'Zoom: '+(CFG.zoom||1.25)+'x',fn:()=>{CFG.zoom={1:1.25,1.25:1.5,1.5:1}[CFG.zoom||1.25];saveCfg();settings(back)}},{label:'Voltar',fn:back}],HELP,1,back);if(was)UI.i=i}
function newGame(){try{localStorage.removeItem(KEY)}catch(e){}genWorld(1+Math.floor(Math.random()*1e6));P=newPlayer();P.stats={};G.time=360;give('comida',3);give('agua',2);startPlay();P.stats={};open_('Dia 1',[{label:'Levantar',fn:close_}],'Você acorda sozinho numa floresta abandonada.\nColete madeira e pedra (OK), fabrique ferramentas\ne procure os diários para saber o que houve.\n'+HELP)}
function startPlay(){P.floor=P.floor||{};P.stats=P.stats||{};P.q=P.q||0;HC=null;SL=0;cam=null;corpses=[];dying=0;lastHp=P.hp;act(0);G.playing=true;UI=null;foes=[];parts=[]}
function pauseMenu(){open_('Pausa',[{label:'Voltar ao jogo',fn:close_},{label:'Inventário',fn:()=>invMenu()},{label:'Missões',fn:questMenu},{label:'Receitas',fn:craftMenu},{label:'Construir',fn:buildMenu},{label:'Mapa',fn:()=>{close_();mapOpen=true}},
{label:'Status',fn:()=>open_('Status',[{label:'Voltar',fn:pauseMenu}],['Vida '+(P.hp|0),'Fome '+(P.food|0),'Sede '+(P.water|0),'Energia '+(P.en|0),'Temperatura '+P.temp.toFixed(1)+' °C','Diários '+P.notes.length+'/4'].join('\n'),1,pauseMenu)},
{label:'Salvar',fn:()=>{if(saveGame())toast('Jogo salvo')}},{label:'Configurações',fn:()=>settings(pauseMenu)},{label:'Menu principal (salva)',fn:()=>{saveGame();mainMenu()}}])}
function text(s,x,y,size,col,al){X.font='bold '+(size||32)+'px sans-serif';X.fillStyle=col||'#eee';X.textAlign=al||'left';X.fillText(s,x,y)}
function box(x,y,w,h,c){X.fillStyle=c;X.fillRect(x,y,w,h)}
function loop(ts){requestAnimationFrame(loop);try{frameStep(ts)}catch(e){console.error(e);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;toast("Erro: "+e.message)}}
var fpsL=0,fpsW=0,fpsT=0,fpsN=0,fpsS="";
function medir(ts){var d=ts-fpsL;fpsL=ts;if(d>0&&d<2000){fpsW=Math.max(fpsW,d);fpsT+=d;fpsN++}if(fpsT>=3000){fpsS=Math.round(fpsN*1000/fpsT)+" quadros/s  pior: "+Math.round(fpsW)+" ms";fpsT=fpsN=fpsW=0}text(fpsS,24,1062,24,"#fff","left")}
function frameStep(ts){var dt=Math.min(.05,(ts-last)/1000||0);last=ts;pollPad();
if(SL)sleepStep(dt);if(G.playing&&!UI&&!mapOpen&&!SL){if(P.hp>0){G.time+=dt;updatePlayer(dt);updateEnemies(dt)}animate(dt);checkQuests(dt);autoT+=dt;if(autoT>60){autoT=0;saveGame()}
if(P.hp<=0&&ACT.a!==7)act(7);if(P.hp<=0&&(dying+=dt)>3.4){G.playing=false;open_('Você não sobreviveu',[{label:'Carregar último salvamento',fn:loadGame},{label:'Menu principal',fn:mainMenu}],'',1,mainMenu)}}
musT-=dt;if(musT<0){musT=1.6;var night=G.playing&&isNight();beep((night?[110,131,104,98]:[196,247,294,220])[Math.random()*4|0],1.5,'triangle',.05,1);if(G.playing)beep(night?3200:1800+Math.random()*900,.08,'sine',.02,1)}
box(0,0,1920,1080,'#10221c');if(G.playing&&W){drawWorld(ts);drawHUD();if(mapOpen){drawMap(528,108,9,true);0}}
if(SL)box(0,0,1920,1080,'rgba(0,0,0,'+Math.min(1,SL,3.2-SL)+')');if(UI)drawUI();if(CFG.fps)medir(ts);avisos(dt)
}
addEventListener("load",()=>{X.imageSmoothingEnabled=false;mainMenu();requestAnimationFrame(loop)});
