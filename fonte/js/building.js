var BUILD={fogueira:['Fogueira',{madeira:3,pedra:2}],parede:['Parede',{madeira:4}],porta:['Porta',{madeira:5}],bau:['Baú',{madeira:8}],cama:['Cama',{madeira:8}],bancada:['Bancada',{madeira:6,pedra:4}],abrigo:['Abrigo',{madeira:12,pedra:4}],cerca:['Cerca',{madeira:2}]};
var placing=null;
function canPlace(){var i=front();return !W.o[i]&&W.g[i]!==1&&i!==(P.y/T|0)*N+(P.x/T|0)&&!foes.some(e=>(e.y/T|0)*N+(e.x/T|0)===i)&&(!SOLID[placing]||[[-20,-20],[20,-20],[-20,20],[20,20]].every(c=>Math.floor((P.y+c[1])/T)*N+Math.floor((P.x+c[0])/T)!==i))}
