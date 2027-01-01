/* ===== APOIAR O JOGO (PIX) ===== */
var PIX="00020126580014BR.GOV.BCB.PIX0136bb3dc350-e029-40ad-b60e-50b33748c1485204000053039865802BR5920Mizael Lima de Sousa6009SAO PAULO6214051067D3ogTNTJ63049168";
function copyPix(){var ok=function(){toast('Código Pix copiado!')},no=function(){toast('Não deu para copiar. Leia o QR code com o celular')};
function old(){var t=document.createElement('textarea');t.value=PIX;document.body.appendChild(t);t.select();var r=false;try{r=document.execCommand('copy')}catch(e){}t.remove();r?ok():no()}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(PIX).then(ok,old);else old()}
function donateMenu(back){open_('Apoiar o jogo',[{label:'Copiar código Pix',fn:copyPix},{label:'Voltar',fn:back}],'Gostou? Ajude com qualquer valor.\nLeia o QR code no app do seu banco.',1,back)}
var dMain=mainMenu;mainMenu=function(){dMain();UI.items.splice(UI.items.length-1,0,{label:'Apoiar o jogo',fn:function(){donateMenu(mainMenu)}})};
var dPause=pauseMenu;pauseMenu=function(){dPause();UI.items.push({label:'Apoiar o jogo',fn:function(){donateMenu(pauseMenu)}})};
(function(){var m=document.createElement('img');m.src='pix_qr.png';m.style.cssText='position:fixed;display:none;pointer-events:none';document.body.appendChild(m);
setInterval(function(){if(!UI||UI.title!=='Apoiar o jogo'){m.style.display='none';return}
var s=Math.min(innerWidth/1920,innerHeight/1080);m.style.display='block';m.style.width=m.style.height=400*s+'px';
m.style.left=(innerWidth-1920*s)/2+1460*s+'px';m.style.top=(innerHeight-1080*s)/2+290*s+'px'},100)})();
