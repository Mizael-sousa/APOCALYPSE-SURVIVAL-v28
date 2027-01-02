# v7: estações, clima e agricultura
- Estações de 7 dias, começando na primavera. Menu de pausa: Agricultura e Clima e calendário.
- Sementes: kit inicial (2 de cada) e arbustos. Colheita vira Comida + 2 sementes.
- Reservatório rega canteiros a até 2 blocos. Estufa ignora estação e tempestade.
## Pendente
- NPCs/comunidade, exploração, rádio/história, animais.
- Roupas de inverno, horta, caixa de sementes, poças, vegetação sazonal desenhada (hoje: tonalidade).

# v8: animais e menu de construção
- Galinheiro e curral trazem o animal; alimente com Comida e colete depois.
- Cão perto do início: ofereça comida para domesticar; OK alterna seguir/ficar.
- Coelhos, aves e veados surgem pelo mapa.

# v9: moradores, comunidade, rádio e história
- 6 sobreviventes; ajudar, convidar (precisa de cama livre), alimentar e receber a produção.
- Torre de rádio, campanha de 6 capítulos, laboratório trancado com cartão.
## Pendente
- Cavernas, bunkers, vilarejos, instalações subterrâneas, cofres e salas secretas.
- Missões secundárias dos NPCs, áreas de trabalho, roupas de inverno, horta, caixa de sementes, poças.

# v11: cavernas
- 3 entradas no mapa; interior escuro, aranhas, cristais, ferro, chave, parede rachada (picareta) e cofre.
- Receita nova: Lanterna de cristal.

# v12: pedidos dos moradores
- Um pedido por sobrevivente, liberado depois de ajudá-lo. Menu de pausa: Pedidos dos moradores.
- Morador com pedido concluído produz em dobro.

# v27: vilarejos e bunkers
- Dois vilarejos com entulho e um bunker cada: gerador, porta blindada, armários, chave e caixa militar (colete tático).

# v28
- Minimapa desenhado uma só vez (menos travas). Animação de morte com quadros próprios. Medidor de desempenho em Configurações.

# v33
- Pedras de vários tipos e tamanhos, chão da montanha variado. Inimigos mortos não mudam mais de lado.

# v32
- Ferramentas espelhadas ao virar (machado não fica mais de cabeça para baixo). Janela de parede lateral. Novo: Portão.

# v31
- Cerca desenhada corretamente na vertical e nos cantos. Nova construção: Janela de pedra.

# v43
- Novo: "Mover móvel" (no menu de construção, dentro de casa). Mantém os itens guardados e não custa material.

# v56
- Ícones próprios para fibra, tecido, couro, sucata, vidro, peças, componentes e armadura (icones.js).
- Mochila: nomes longos em duas linhas.
- Voz do personagem (voz.js) e créditos atualizados.
- Cavernas: espinhos e castiçais do Dungeon Asset Pack (armadilhas.js).
- mundo.js dividido: mundo, abandonadas, ponte, criaturas, conforto, decoracao, baus (mesma ordem de carga).
- Licenças: LICENCAS.md. Testes: ROTEIRO-DE-TESTES.md.

## v84 etapa 6b
- Comunidade abandonada (carroça, poço, cercas, placa, túmulo envelhecidos), salva em P.ab84.
- Migração testada no navegador com save gerado sem a decoração (simulado, não é save real).

# v85
- Chão e árvores por estação, luzes, golpes com a ferramenta (render.js, arte85.js, atlas85.js).
- Fazenda direta, enxada, regador, foice, culturas novas, criação (fazenda85.js); saqueador (saqueador85.js).
- Vila por contexto em P.vila85 e rotina dos moradores (vila85.js). P.dec84 deixou de ser usado.
- Telas, avisos e toque (tela85.js); sons (som85.js); base comum (nucleo85.js).
- v85.1: quem está à frente do jogador responde antes dos objetos vizinhos (aFrente, vila85.js).
- v86: fauna86.js cuida de onde, quando e quantos animais selvagens existem (P.fauna, no save). Ajustes na tabela ESP: quantidade, raio, distância entre iguais, dias para renascer, chance de par.
- v86: ferramentas na mão em render.js, tabela FERR: escala, ponto do cabo onde a mão segura, direção e inclinação; MAO_* é a posição da mão em cada quadro.
- CROPS: só acrescente no fim; o save guarda a posição.
- v87: auditoria. O mapa antigo (quadrado) saiu; todos os marcadores ficam em juntar(), em mapa65.js. Para um marcador novo: tipo em TP e uma linha em juntar().
- v87: MAPA_V (world.js) sobe a cada setObj. Quem guarda listas do mapa (plots, em farm.js) compara esse número para saber quando refazer.
- v88: tipos de casa em casas.js. TIPO lista os modelos do menu; INTEIRA, os desenhados com uma imagem só. cabana, casinha e casapedra saíram do menu, mas continuam em M e BUILD porque existem em jogos salvos. c.vis é o modelo que veste uma casa antiga que tinha fachada escolhida.
- v88: loja da vila. Terreno em loja() (vila85.js), interior e balcão em loja88.js, trocas em banca() (vila85.js). É uma casa com dono:1 e loja:1; quem percorre as casas dos moradores precisa pular c.loja.
- v88: Clara em moradores82.js (fora de P.npc; estado em P.v82.clara). Em vivos, anselmo e lia são sempre 0 e 1.
- v88: perseguição em animais88.js. Tabela C: visão, desistência, velocidade, arranque, curva, dano. PASSO: pixels por ciclo das pernas. Estados em a.est.
- v88: pedras.js escolhe o desenho da pedra pela região (POR). PEDRINHAS88 pinta os enfeites junto com o chão.
- v89: bichos89.js desenha lobo, urso, javali e veado em 8 direções, uma folha por animal (animais82/wolf, bear, boar e stag.png). Tabela B: quadro, linha dos pés, escala, sombra. Blocos: andar, correr, parado, morte; linhas: N, S, O, L, NO, NE, SO, SE. Para pôr outro animal no mesmo formato, basta uma linha em B.
- v90: canteiro e estufa guardam 9 covas em o.cv[fileira*3+coluna] = null ou {c,g,w}. Ler sempre por covas(o) ou plantas(o) (farm.js), que também convertem o formato antigo (o.c, o.g, o.w). Ações em canteiro92.js; terra e plantas desenhadas em arte85.js (o canteiro é chão, não entra na lista de objetos). Colheitas contadas em contar().
- v91: perseguição em animais88.js. reto(): o corpo passa em linha reta; rota(): caminho por quadrados (caminho(), people.js); desvio(): escolhe entre os dois. solta() (enemies.js) tira do obstáculo quem nasce encostado. Mortos entram na lista de desenho com y-1e5. Oficina: a última aba é a Mochila (S.ehMochila); UI.volta devolve à tela de origem.
- v92: canteiro92.js cuida de tudo do canteiro. agora(): o que OK faz (abrir, cuidar, não dá). impede(): motivo do lugar inválido. interfaceCanteiro(i): tela dos 9 slots, com S.els como a mochila. Dados e crescimento continuam em farm.js (o.cv, covas, grow).
- v93: em canteiro92.js, press('b') com a enxada na mão sai do modo; a variável antes guarda o que estava equipado.
- v94: clima94.js cuida do tempo: previsão (P.wx.fila), transições, chuva, poças (P.umid), raios, neblina, sol, lua e a tela Clima e calendário. farm.js só tem as estações (pickWx), o frio e as plantas. CLIMA94.choveu(a,b) diz quantos minutos choveu entre dois momentos (vale para o tempo dormindo). CLIMA94.definir(clima, minutos) força um tempo para testar; CLIMA94.raio(x,y) faz cair um raio. Sons da chuva, do vento e do trovão em som85.js.
- v94: fonte/ é a origem das duas versões. `python3 ferramentas/montar.py` gera o .wgt e o .html; o número vem de VERSAO (nucleo85.js). Os botões de toque ficam em ferramentas/celular.html.
- v95: vila95.js é a vila viva. Os 10 sobreviventes novos ficam em P.vila95.s (fora de P.npc, porque as missões contam P.npc) e a ficha de cada um na tabela G95. PROF95 são as 6 profissões; o mesmo motor (trabalhar) move os novos e os 6 da história com n.home e n.role. A lista ROLE de casas73.js ficou só com "buscar água". Tudo que produzem vai para P.vila95.est (armazém). Longe da tela o trabalho é contado pelo relógio (contas).
- v95: a casa "moradia" (casas.js) nasce como obra (P.casas[id].ob, de 0 a 9) e, pronta, tem 2 camas. Árvore cortada por lenhador vira broto95 e volta em 2 dias. Tela com UI.cheia=1 esconde os botões de toque no celular.
- v96: animais96.js cuida de todo animal manso: conquistar, seguir, pastar, comer, dormir, produzir e lutar. A tabela E diz o jeito de cada espécie. Mansos ficam em P.an com dom:1 (o cão continua em animals.js). O lobo selvagem é inimigo (foes) até ser conquistado; EST88.lobo e step são desviados por distraido() enquanto ele come. A pose de comer é montada a partir da própria folha (CAB). Itens novos: ovo, leite, la, omelete, queijo.
- v96: fauna86.js ganhou galinhas e vacas selvagens; completa() acrescenta espécies novas em jogos já salvos.
- v97: hordas97.js cuida das hordas noturnas (P.h97). As criaturas da horda ficam em lista própria (L) e só entram em foes depois do motor comum, marcadas com h97. Andam pelo campo de distância até o armazém; construção do jogador custa mais do que dar a volta. Defesas: tabela D (nível em o.n, dano em o.v, salvos no próprio objeto). Sem o jogador por perto, a noite é decidida por forca() contra ameaca().
- v97: a Oficina divide a largura das abas por abaW(); inimigo com vida maior que a da tabela usa e.max.
- v98: cavernas98.js faz o cenário das cavernas (k 0 a 2, parte antiga intacta e parte nova ao sul) e das masmorras (k 10 a 12); masmorras98.js cuida da fauna e dos chefes. Cenário montado por visita numa tela (assar); sala secreta fica desenhada como rocha até ser aberta. P.cav98 guarda chefes, segredos, áreas raras e mapa visto. Veios voltam em 4 dias e a masmorra em 5.
- v98: todo golpe forte de chefe passa por AREA (marca no chão antes do dano). Itens novos: ambar98, safira98, rubi98, nucleo98, cogumelo98 e três amuletos.
- v99: oficina99.js traz máquinas (fornalha, serraria, recicladora: fila em o.q contada por G.time), bancadas (bigorna, costura, alquimia), níveis de ferramenta (P.of99.f), nível de criação (P.of99.nv) e equipamentos. A proteção contra criaturas é uma conta só (OF99.protecao), aplicada em updateEnemies. A flecha da besta acerta chamando o golpe comum, para prêmios e chefes valerem igual.
- v100: agro100.js traz a agricultura avançada. Oito culturas novas no fim de CROPS (o save guarda a posição: nunca inserir no meio), desenhadas numa cópia aumentada do ATLAS. Por planta: s.a (adubo 1 a 3) e s.sec (minutos com sede); a conta do que rende é uma só (AGRO100.rende), usada pelo jogador e pelo morador agricultor. Estufa pequena: o.n é o nível (1 a 3). Estufa de vidro: modelo 'estufagrande' em casas.js, com 12 canteiros de verdade criados na primeira visita; nível em P.casas[id].ne; não conta como moradia. Pomar: o.u (plantio) e o.c (última colheita). A composteira usa o motor de máquinas da v99.
- v101: lar101.js traz construção e decoração. Modelo novo de algo que já existe é o tipo antigo com estilo: {t:'cerca',sk:'cbranca101',r:cor ou direção}; assim hordas, missões, camas, baús e assentos valem sem código novo. Enfeites próprios têm tipo f_*. Tabela K (peças), PISOS e CASA (fachadas desenhadas em DES, cor do telhado em P.casas[id].vis). O catálogo é LAR101.abrir(categoria); a barra de baixo aparece enquanto `placing` existe; build.js guarda a mira em CURSOR101. Para criar uma peça: novo(id,...) e o desenho em ART[id]. Modelos de casa entram sempre no fim de M (casas.js).
- v102: lendas102.js traz quatro chefes lendários na superfície (LD: rubro, neve, raiz, lua). Estado em P.lend.l[k] = {i centro da arena, v vitórias, d dia, vis achada, pago oferenda}. As arenas 11x11 nascem no migrate, só em chão natural e longe de obras (partidas antigas também ganham). A luta usa o motor de golpes exportado pelas masmorras, CAV98.G (area, tiro, efeitos, golpes, barra, arte); inimigos dela têm l102 e são processados fora do updateEnemies comum. FOCO98 move a câmera também na superfície. Relíquias rel_* valem na mochila; troféus f_tr_* entram pelo LAR101.novo.
- v103: pesca103.js traz a pesca. Estado em P.pesca (c cesto, a álbum, i iscas, sel isca na linha, p píer {tile:1 da vila|2 do jogador}, b barco, mu mural, pr prêmios); P.remo = jogador no barco. O píer fica sobre água: W.g continua 1 e blocked/passa liberam o tile. No barco, moveBody só aceita água (REMO). F lista as 20 espécies (lugar, hora, estação, clima, raridade, força) e DP desenha cada uma. A pescaria passa por F_.m: carga, voo, boia, luta. A vara evolui na bigorna (EVO em oficina99.js). O peixe-brasa vive na lava do Poço do Capataz, porque a lava do 1º andar da Mina não tem margem.
- v104: mercado104.js traz cinco mercadores viajantes (Q: tonho, sabina, otto, flora, corvo). Estado em P.mer (m moedas, prox próxima visita, c confiança, enc encomendas, at visita em curso, x tile do tesouro). A carroça ocupa 13 tiles 'mer104' em W.o; ao partir, limpa() devolve o chão e apaga as marcas em W.diff. Não use a propriedade p em objetos de W.o: ela significa plantas. V tem os valores em moedas; compra() nunca fica abaixo de venda(). Bento e as bancas da vila continuam com troca direta. Também corrige a moqueca da v103, que pedia um item inexistente (agora cebola).
- v105: biomas105.js (motor) e bioart105.js (arte) trazem cinco biomas: deserto, floresta congelada, pântano, floresta densa e cidade abandonada. Cada um é um mapa próprio de 96x96 com P.cv.k de 20 a 24, aberto pelos portais 'trilha105' nas bordas do vale (só nascem em terreno livre, nunca em cima de construções). gerar(k) é fixo por partida; mudanças ficam em P.cdone[k] e o progresso em P.bio. W.b guarda o tipo de chão (0 chão, 1 maciço, 2 água, 3 piso, 4 fofo, 5 ponte, 6 gelo liso). O chão é pintado em pedaços de 256x256 aos poucos (pinta é um gerador). Salvar dentro do bioma guarda o jogador na entrada da trilha, como nas cavernas. Recursos voltam após 4 dias; baús não. Não se constrói nos biomas.
