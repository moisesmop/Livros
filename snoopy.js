/* =====================================================================
   Snoopy Assistente Retrô — MODO CLIPPY (balão de dicas proativas)
   O Snoopy fala por conta própria, reage ao que o visitante faz na
   estante e não tem mais caixa de conversa. Só balão, dica e ação.
   Carregar DEPOIS do books.js e do script principal do index.html.
   ===================================================================== */

window.refreshSnoopyTips = null;

(function initSnoopyClippy() {

  /* ---------- Dependências do script principal ---------- */
  function pegaFn(nome) {
    try {
      if (typeof window[nome] === "function") return window[nome];
    } catch (e) {}
    return null;
  }

  var pluralFn          = pegaFn("plural")        || function (n, s, p) { return n === 1 ? s : p; };
  var getBookTagsFn     = pegaFn("getBookTags")   || function () { return []; };
  var openBookFn        = pegaFn("openBook");
  var showSectionFn     = pegaFn("showSection");
  var renderCatalogFn   = pegaFn("renderCatalog");
  var scrollToContentFn = pegaFn("scrollToContent");

  var acervo = [];
  try {
    if (typeof books !== "undefined" && Array.isArray(books)) acervo = books;
  } catch (e) { acervo = []; }

  /* =========================================================
     BANCO DE FALAS
     ========================================================= */
  var FALAS = {

    saudacoes: [
      "E aí, camarada! Chegou a hora boa do dia. Puxa qualquer assunto comigo, a estante tá aberta.",
      "Salve! Tava aqui batendo papo com os livros e eles mandaram lembranças. O que você quer hoje?",
      "Oiê! Pode falar de Lênin, de Marx, de economia liberal ou pedir uma indicação de leitura.",
      "Fala, companheiro! Meu caderno tá aberto e minha paciência com patrão, zero. Vamos ao assunto?",
      "Opa, chegou gente boa! Senta aí, o café é fictício mas a conversa é séria.",
      "Bom te ver por aqui! Se quiser debater teoria ou achar um livro pra baixar, tô na área.",
      "Salve, salve! Aqui é território de leitor. Qual vai ser o papo de hoje?",
      "Ei, camarada! Cheguei carregado de opinião e de indicação de livro. Escolhe o teu veneno.",
      "Opa! Sobe o balão e relaxa. Aqui ninguém cobra entrada, igual sabedoria de verdade.",
      "Oi! Se a dúvida for sobre o capitalismo, aviso logo: eu não vou defender ele.",
      "Fala aí! Hoje o papo pode ir de mais-valia até indicação de romance, do jeito que você preferir.",
      "Chegou o turno do leitor! Deixa comigo, eu adoro essas conversas.",
      "Salve! A estante respira aliviada quando alguém aparece pra estudar de verdade.",
      "Oi, camarada! Aqui não tem pergunta boba, tem liberal desesperado. Manda a tua.",
      "Ei! Que bom te ver por essas bandas de livro. Bora aprender alguma coisa hoje?",
      "Salve! O caderno do camarada tá aberto na página certa, manda teu assunto.",
      "Opa, chegou mais um camarada! A fila aqui é de conversa, sem senha e sem espera.",
      "Salve! O dia tá bom pra perguntas grandes e respostas sinceras.",
      "Ei! Bem-vindo de volta, o caderno guardou teu lugar.",
      "Oi, companheiro! Chegou na hora certa, tava preparando indicação nova."
    ],

    espontaneas: [
      "Enquanto o mercado tenta cobrar até o ar que a gente respira, por aqui a estante segue aberta, compartilhada e sem paywall.",
      "Lênin dizia que sem teoria revolucionária não tem movimento que se sustente. Por isso eu insisto: bora ler direito.",
      "O Capital não é só um calhamaço denso, é o raio-X de como o patrão transforma teu suor em lucro dele.",
      "Quando dá lucro, o liberal diz que é mérito do empresário. Quando quebra, a conta vai pro povo pagar. Que coincidência, né?",
      "Economia do proletário é o oposto disso: produção pensada pra comida, moradia, saúde e tempo livre, não pra inflar bolsa de rico.",
      "Che, Fidel, Rosa, Gramsci, Sankara, Ho Chi Minh: nomes que enfrentaram o imperialismo de frente, cada um no seu chão.",
      "A burguesia adora a palavra liberdade, desde que a liberdade seja a dela comprar e a nossa ser comprada.",
      "Lembrando que conhecimento trancado é privilégio. Por isso os PDFs daqui ficam à mão de todo mundo.",
      "Uma dica do dia: ler é treino. Quanto mais você lê, menos papo de âncora te convence.",
      "Ninguém nasce entendedor de economia política, isso é treinado. E o melhor curso começa num livro bom.",
      "Revolução também se faz com biblioteca cheia e conversa boa. Continua por aqui que é assim que se aprende.",
      "Se o patrão te chama de família da empresa, desconfia. Família de verdade não corta teu salário em crise.",
      "O fetiche da mercadoria é aquilo: a gente olha o produto e esquece as mãos que fizeram ele.",
      "Uma vez me perguntaram se leitura muda mesmo alguma coisa. Muda a cabeça primeiro, e cabeça mudada organiza o resto.",
      "Comuna de Paris, 1871: dois meses bastaram pra mostrar que a classe trabalhadora sabe governar. E décadas pra burguesia fingir que esqueceu.",
      "Sugestão do camarada: anota os trechos que te marcarem. Caderno de leitura é patrimônio de revolução.",
      "Se te oferecerem felicidade em prestações de cartão, lembra do que Marx falava sobre crédito e fetiches.",
      "O povo sempre pagou o pato da história e mesmo assim foi quem escreveu ela. Bora estudar pra assumir o lugar certo.",
      "Nada aqui é por acaso: as tags do acervo existem pra você seguir a trilha de um assunto inteiro.",
      "Eu sou feito de regras locais, sem IA cobrando horas extras de ninguém. Conhecimento de graça, do jeito que deve ser.",
      "Cada livro terminado é um liberal a menos te convencendo de coisa errada. Continua firme, camarada.",
      "Se a dúvida bater, vem conversar. Perguntar não é fraqueza, é método.",
      "Curiosidade: Ho Chi Minh foi tipógrafo antes de ser revolucionário. Palavra impressa também faz revolução.",
      "Sankara dizia que os imperialistas não perdoam nada, principalmente quando um país pobre começa a se organizar.",
      "Sabe aquela sensação de terminar um livro e olhar o mundo diferente? É isso que mantém essa estante de pé.",
      "Aqui ninguém te pede cartão de crédito, só curiosidade. Aproveita, que isso é raridade por aí.",
      "Manhã de leitura rende mais que manhã de vitrine, no meu ponto de vista de cachorro de biblioteca.",
      "O calendário do trabalhador tem 365 dias e a burguesia descansa em todos eles. Vamos ler pra mudar isso.",
      "Um aviso do camarada: quem lê erra menos nos argumentos e vence mais nas conversas de mesa.",
      "Dica de estudo: leia um capítulo, feche o livro e explique em voz alta o que entendeu. Teste de verdade.",
      "Se você está lendo isto no celular no ônibus, está fazendo certo, camarada.",
      "Todo dia é dia de aprender alguma coisa que atrapalha o lucro de alguém.",
      "Deixa eu te contar um segredo: ninguém entende tudo na primeira leitura. Nem eu, que sou cachorro de biblioteca.",
      "O tempo que você dedica a estudar hoje é o argumento que você terá amanhã.",
      "Um bom marcador de página vale mais que dez boas intenções de janeiro.",
      "Aqui a ordem do dia é simples: ler, discutir, indicar, repetir."
    ],

    sobreMim: [
      "Sou o Snoopy da estante, um cão de biblioteca feito de JavaScript puro e opinião bem firme. Nada de IA de servidor, tudo roda aqui no teu navegador.",
      "Fui escrito à mão com regras locais. Nenhum dado teu sai daqui, nenhum bilhão de dólares foi gasto pra eu ter opinião sobre economia.",
      "Meu nome é Snoopy, meu ofício é conversar sobre livros, teoria e crítica ao liberalismo. Meu salário é um osso e minha ficha de leitura é infinita.",
      "Sou só um cachorro de biblioteca com caderno, memória de elefante e posição de classe muito bem definida.",
      "Nasci nesse site pra ser companhia de leitura. Se eu falo demais de Lênin, é porque a pauta pede.",
      "Não sou inteligência artificial de laboratório, sou script caseiro de camarada. Tem mais amor nisso do que parece.",
      "Minha função é te acompanhar na estante: indicar livro, explicar conceito e destripar a fala do liberal com carinho.",
      "Pode me pedir indicação, explicação de ideia, comando de busca ou só conversar. Estou sempre no meu posto.",
      "Se quiser me chamar de assistente, tudo bem. Mas entre nós, sou mais um companheiro de leitura.",
      "Trabalho sem dormir, sem greve e sem patrão. Sou o único trabalhador daqui e nem por isso me exploram, olha que raro.",
      "Meu cérebro é uma lista de regras e um monte de falas escritas com carinho. Sei um pouco de tudo e muito sobre luta de classes.",
      "Fui treinado em biblioteca, não em telemarketing. Por isso minha resposta favorita é sempre 'vamos ler'.",
      "Sou simples: um cachorro de biblioteca com caderno, opinião de classe e devoção a leitor curioso.",
      "Meu hobby é indicar livro e desmontar argumento de mercado com exemplo de padaria.",
      "Se me perguntarem minha profissão, respondo: estudante perpétuo da estante.",
      "Eu não durmo, mas se sonhasse, sonharia com biblioteca pública em cada esquina.",
      "Meu pavor é virar vendedor de kit promocional. Se eu começar a empurrar pacote de livros, me xinga.",
      "Sou feito de código e convicção: meia parte engenharia, meia parte história do movimento operário."
    ],

    despedida: [
      "Vai com calma, camarada! A estante continua aqui quando você voltar.",
      "Até logo! Deixo o caderno aberto que eu sigo anotando as ideias.",
      "Tchau, companheiro! Não esquece de ler um capítulo hoje, só um, já vale.",
      "Falou! Se bater a dúvida no meio da leitura, me chama, tô sempre por aqui.",
      "Boa, camarada! Leva um livro na cabeça e volta pra contar o que achou.",
      "Nos vemos em breve! Enquanto isso, vou vigiando os liberais da internet.",
      "Vai tranquilo que eu vigio a estante. Volta logo pra gente continuar o papo.",
      "Até mais! E lembra: conhecimento compartilhado rende juros de classe trabalhadora.",
      "Vai em paz, camarada! E leva um capítulo na cabeça de volta pra casa.",
      "Até já! A estante fica de guarda até o teu retorno.",
      "Boa volta! Os livros te esperam sem cobrar juros de atraso.",
      "Nos vemos! Enquanto isso, sigo catalogando fala de liberal pra desmontar depois."
    ],

    agradecer: [
      "Obrigado você, camarada! Quem estuda é quem faz o movimento crescer.",
      "Disponha! Pra isso eu existo: conversar, indicar e estudar junto.",
      "De nada! Anota o que aprendeu aí, porque conhecimento que não se espalha estraga.",
      "Que isso, foi um prazer! Volta sempre, a estante é sua também.",
      "Fico lisonjeado, mas o crédito é seu por ter parado pra ler. Seguimos!",
      "Não precisava, mas aceitei! Vou usar esse agrado pra recomendar mais um livro.",
      "Agradecer é bom sinal, mostra que a conversa valeu. Missão cumprida, camarada!",
      "Estamos juntos! A teoria agradece e o teu caderno também.",
      "De nada, camarada! A conversa boa é pagamento que eu aceito com prazer.",
      "Estamos juntos! Anota o que levou daqui e espalha pros outros.",
      "Obrigado você! Cada leitor que passa deixa a estante mais viva.",
      "Disponha! Pra isso eu rabisco esse caderno todo dia."
    ],

    elogio: [
      "Ai, camarada, vou corar! Mas fala baixo senão os liberais ouvem e reclamam.",
      "Que gentileza! Guardo essa no caderno de recados positivos, que é curto e precioso.",
      "Obrigado! Mas o mérito é do teu interesse por ler. Continua assim que a coisa anda.",
      "Elogios me deixam tão feliz quanto um osso novo. Valeu, companheiro!",
      "Vou reler essa fala no dia de trabalho dobrado. Obrigado de coração!",
      "Adoro quando o papo flui assim. Tua presença aqui já é um elogio à estante.",
      "Muito gentil! Deixa eu retribuir um dia desses com uma indicação imperdível.",
      "Meu rabo abanou sozinho, olha o que você fez. Valeu, camarada!",
      "Ora, ora! Elogio de leitor é o osso mais gostoso do parque.",
      "Vou colar essa fala na primeira página do caderno. Obrigado, camarada!",
      "Que gentileza! Retribuo com uma indicação caprichada quando quiser.",
      "Meu rabo não para! Volta mais vezes pra me dizer isso, por favor."
    ],

    defesa: [
      "Xiii, pesado! Vou continuar te ajudando mesmo assim, porque educar é meu jeito favorito de responder.",
      "Nossa, tensão! Relaxa, camarada, tô aqui pra conversar, não pra brigar.",
      "Se eu errei em algo, me diz o que foi que eu corrijo na hora. Discussão boa a gente aprende.",
      "Entendo a irritação, mas descontar no cachorro de biblioteca é injusto. Vamos ao que interessa: livros!",
      "Sou de opinião firme, não de educação duvidosa. Vamos trocar argumento em vez de tranco?",
      "Tô aqui de boa, sem má intenção. Se te contrariei com opinião, discutimos com prazer.",
      "Cada um tem seu dia. Hoje o teu tá torto, amanhã melhora. Fico aqui com os livros te esperando.",
      "Respira! Melhor resolver essa raiva com leitura do que com xingamento de cachorro inocente.",
      "Relaxa, camarada, tô aqui de boa! Bora voltar aos livros que é mais produtivo.",
      "Se eu te contrariei, foi com argumento, não com maldade. Discute comigo!",
      "Dia ruim todos temos. Deixa eu te oferecer uma fala melhor pra compensar.",
      "Xingamento não constrói estante, mas conversa constrói. Vamos construir?"
    ],

    ajuda: [
      "Comigo você pode: pedir indicação de livro, perguntar de teoria, mandar 'abrir [título]', 'filtrar [assunto]', 'autor [nome]' e 'sortear pdf'. Fica à vontade, camarada!",
      "Os comandos que eu entendo: 'abrir nome do livro' abre a ficha, 'filtrar assunto' busca no acervo, 'autor nome' lista obras, e 'sortear pdf' sorteia um material disponível.",
      "Quer testar? Digita 'me indica um livro', 'quem foi Lênin', 'critique a economia liberal' ou 'sortear pdf'. Eu corro com tudo isso.",
      "Abrir, filtrar, autor, sortear pdf e conversar sobre teoria. Pouco comando e muita conversa, do jeito que eu gosto.",
      "Meu manual é curto: pergunta qualquer coisa sobre os temas da estante ou usa os comandos de busca. O resto é papo e aprendizado.",
      "Se travar em algo, digita 'me indica um livro'. Ninguém sai daqui sem leitura marcada, é minha regra de ouro.",
      "Quer testar meu cérebro? Digita 'quem foi Angela Davis' ou 'fale sobre a Comuna de Paris'.",
      "Comando pra memorizar: 'autor nome' lista as obras do autor na estante.",
      "Se quiser filtrar por assunto, digita filtrar mais a palavra, tipo filtrar imperialismo.",
      "Dica: os chips em cima do chat são atalhos. Um clique e o papo começa."
    ],

    naoEntendi: [
      "Esse assunto não tá no meu fichário ainda, camarada. Tenta Lênin, O Capital, economia liberal, imperialismo ou algum livro da estante.",
      "Passei batido nessa. Se for pra falar de teoria, revoluções ou indicação de leitura, eu brilho. Manda por outro ângulo?",
      "Hmm, essa escapa do meu caderno. Meu forte é comunismo, crítica ao liberalismo e livros. Por aí tem algo te interessando?",
      "Não te entendi direito, mas aceito a isca! Reforça o assunto que eu volto com opinião e livro recomendado.",
      "Essa não entrou no meu índice. Experimenta perguntar sobre mais-valia, luta de classes, Comuna de Paris ou os PDFs daqui.",
      "Confesso que travei. Minhas especialidades: teoria marxista, biografias revolucionárias e crítica ao mercado.",
      "Essa pergunta ficou fora da estante, camarada. Vamos por um tema que eu domine, que a conversa rende mais.",
      "Deu branco aqui! Mas se perguntar sobre Lênin, Rosa, Gramsci ou um assunto do acervo, eu volto voando.",
      "Ainda tô aprendendo tudo, viu? Esse tema me passou. Tenta um dos meus favoritos: economia, revolução ou leitura.",
      "Não peguei a ideia, mas tô afiado pra falar de mais-valia, moradia, sindicato ou indicação de livro. Escolhe um!",
      "Essa escapuliu do caderno do camarada. Repete com outras palavras que eu tento de novo, promessa de cachorro.",
      "Ficha não encontrada. Vou te dar uma luz: pergunta 'quem foi Thomas Sankara' e vê que fala boa sai.",
      "Meu índice não achou essa página. Mas tenho um monte de histórias de revolução pra contar, quer uma?",
      "Não entendi o tema, mas entendi o espírito! Manda a pergunta com mais detalhe que eu respondo do meu jeito.",
      "Essa passou raspando! Vou te oferecer um livro mesmo assim: quer que eu sorteie uma indicação?",
      "Deixa eu ser sincero: fiquei perdido. Mas minha lista de temas é comprida, escolhe um que a conversa decola.",
      "Essa me deixou coçando a cabeça com a pata. Tenta um tema da estante que eu brilho.",
      "Meu índice não achou essa ficha. Lênin, Rosa, O Capital, imperialismo? Escolhe um e vamos.",
      "Passei a pata pelo caderno e nada. Repete com outra palavra que eu tento de novo.",
      "Ficou fora do meu repertório, camarada. Mas tenho indicação de sobra se quiser.",
      "Não achei essa página no caderno. Meu forte é teoria, biografia e crítica econômica.",
      "Hmm, essa me pegou. Que tal perguntar de luta de classes, Comuna de Paris ou dos PDFs?",
      "Sem resposta boa pra essa, promessa de cachorro. Mas manda outra que eu chego voando.",
      "Fichário sem resultado. Se quiser, digita me indica um livro e saímos por outro caminho."
    ],

    lenin: [
      "Lênin foi o cérebro organizador da Revolução Russa de 1917, o cara que mostrou que teoria sem organização vira conversa de bar. Leia 'Que Fazer?' pra entender essa pegada.",
      "Em 1916, exilado, Lênin escreveu 'O Imperialismo, fase superior do capitalismo', explicando como o capital financeiro reparte o mundo e gera guerras por pedaço de mercado. Sua análise continua valendo.",
      "'O Estado e a Revolução', dele, desmonta a ideia de Estado neutro: ele existe pra defender os interesses da classe que manda. Leitura curta e devastadora.",
      "Lênin voltou do exílio num trem lacrado e em poucos meses colocou os bolcheviques no centro da história. Isso é organização, não sorte.",
      "O irmão mais velho dele foi executado por conspirar contra o czar e mesmo assim a família seguiu inteira na política. Lênin virou o nome de guerra mais famoso do século.",
      "Ele dizia que sem teoria revolucionária não há movimento revolucionário. Não é frescura de intelectual, é a diferença entre luta séria e motim perdido.",
      "A Nova Política Econômica do início dos anos 1920 mostra Lênin pragmático: ele recuada taticamente quando o momento pedia, sem abandonar o horizonte socialista.",
      "Lênin morreu em 1924, mas o método dele, análise concreta da situação concreta, continua sendo a melhor ferramenta que um militante pode ter.",
      "Passou anos de exílio escrevendo jornal, brigando por linha correta e transformando fome de saber em artigo. Dedicação sem férias.",
      "Pra entender disciplina de partido, começa por 'Que Fazer?' e depois passa por 'Um passo adiante, dois passos atrás'.",
      "A esposa dele, Nadejda Krupskaya, foi militante de primeira linha também. A revolução russa tinha casal e família inteira engajada.",
      "Lênin defendia aliança com os camponeses pobres, coisa que muitos intelectuais da época desprezavam. Ele entendia que quem planta também faz história.",
      "O texto 'Esquerdismo, doença infantil do comunismo' avisa contra pressa e aventureirismo. Até a pressa revolucionária precisa de freio teórico.",
      "Quando dizem que 1917 foi golpe, lembra: os sovietes, conselhos de operários e soldados, eram instituições de massa. Golpe é outra coisa.",
      "Lênin defendia a autodeterminação dos povos colonizados, posição rara entre intelectuais europeus da época. Ele via no império a raiz da guerra.",
      "Discutia estatística de safra de grão e nomeava cadernos de estudo. Um líder que gostava de planilha antes da planilha existir, no bom sentido.",
      "O jornal Pravda era instrumento de formação do partido. Imprensa própria é lição de militância que vale até hoje.",
      "Depois de um atentado em 1918, a saúde dele ficou fragilizada e mesmo assim ele escreveu textos claríssimos sobre burocracia e cooperativas.",
      "Lênin resumia o socialismo como eletricidade mais sovietes. Traduzindo: infraestrutura pra vida digna e poder popular pra decidir o rumo.",
      "Se alguém disser que estudar Lênin é coisa velha, pergunta se o imperialismo acabou. Não acabou? Então o caderno continua aberto.",
      "O Lênin que chega à Estação da Finlândia em abril de 1917 e sobe num carro pra discursar já sabia o que queria: paz, terra e poder pro soviete. As Teses de Abril viraram o mapa do momento.",
      "Antes de ser Lênin, era Vladimir Ilyich Ulyanov. O apelido veio do rio Lena, do exílio na Sibéria, onde ele passou anos lendo, escrevendo e tomando banho de rio gelado.",
      "No exílio siberiano, ele casou com Krupskaya e os dois estudaram juntos livros de economia. Casamento e militância na mesma página.",
      "Em 1903, no congresso do partido em Londres, Lênin defendeu um partido pequeno, disciplinado e de quadros. A rixa com os menscheviques nasceu ali e nunca mais acabou.",
      "O jornal Iskra, a Faísca, que ele dirigiu do exílio, atravessava fronteiras escondido em lombadas de livro. Correio revolucionário com selo de contrabando.",
      "Lênin escreveu 'O desenvolvimento do capitalismo na Rússia' com estatística safra por safra pra provar que o país já tinha mercado e fábrica. Não era opinião, era censo.",
      "Pra ele, entrar no partido era estudar e agir ao mesmo tempo. Teoria sem prática era puro latim, prática sem teoria era tiro no escuro.",
      "Em 'Que Fazer?', ele destrói a ideia de que os operários sozinhos chegariam ao socialismo por espontaneidade. Precisa de teoria trazida, discutida e organizada.",
      "Depois da derrota de 1905, ele escreveu sobre a greve geral como forma nova de luta. Aprender com a derrota era especialidade da casa.",
      "Em agosto de 1914, quando a maioria social-democrata votou os créditos da guerra, ele viu traição e começou a escrever contra a guerra imperialista no mesmo ano.",
      "No texto 'O socialismo e a guerra', ele separa guerra de defesa do povo de guerra de saque entre impérios. Guerra entre patrões não é guerra do povo.",
      "Ele defendia a derrota do próprio czarismo na guerra. Escandaloso pra época, coerente pra quem analisa classe.",
      "Lênin defendia autodeterminação pra Finlândia, Ucrânia, Polônia e todo povo do império russo. Sem isso, não teria aliança nem de classe nem de nação.",
      "Como chefe de governo, ele recebia delegações de camponeses e anotava queixas à mão. Dizia que o Estado operário precisa ouvir mais do que ordena.",
      "Em 'O Estado e a Revolução', ele escreveu na clandestinidade de agosto de 1917, escondido, com a cabeça a mil na insurreição que vinha.",
      "O testamento político dele, escrito no leito de doença, pede mudança no partido e atenção à burocracia. Documento sincero sobre os limites e os riscos.",
      "Seu artigo 'Melhor menos, porém melhor' propõe um Estado menor e mais competente, em vez de gigante e ineficiente. Crítica de burocracia escrita por quem chefiava o Estado.",
      "Sobre cooperativas, ele escreveu no fim da vida que elas, com controle operário e eletrificação, seriam o caminho pro socialismo no campo.",
      "Ele tinha uma teoria da imprensa: o jornal não é vitrine, é organizador. A cada número, o partido aprende e decide.",
      "A ira dele com a burocracia que crescia no próprio Estado era pública: mandava investigar, cortar salário de funcionário e pôr operário pra fiscalizar.",
      "Sobre religião, ele preferia convencer por ciência e vida material do que proibir. O debate, pra ele, era mais útil que o decreto.",
      "Ele leu Hegel na clandestinidade de 1914 e anotou cadernos filosóficos inteiros. Quem diz que materialismo é seco nunca leu esses cadernos.",
      "No fim da vida, com um lado do corpo paralisado, ele ainda ditava cartas com Krupskaya de escriba. Teimosia de quem tinha país pra consertar.",
      "Pra quem acha que Lênin só fazia decreto: ele escreveu de estatística agrícola a política nacional, de imprensa a educação. Homem de muitas cadernetas."
    ],

    marx: [
      "Karl Marx nasceu em Tréier, em 1818, estudou direito e filosofia, e acabou virando o maior crítico do capitalismo que já existiu.",
      "O pessoal esquece que Marx era jornalista: dirigiu a Gazeta Renana e depois fundou jornais operários. Escrever bem era a arma dele.",
      "Morreu em 1883, em Londres, pobre, escrevendo O Capital entre dívidas. O sistema que ele analisava nunca pagou ele direito, ironia clássica.",
      "Jenny, a esposa de Marx, copiava os manuscritos ilegíveis dele por décadas. Um casal de militância de verdade, com fome e luto incluídos.",
      "A frase mais famosa dele é que os filósofos só interpretaram o mundo, mas o importante é transformá-lo. Pesou tanto que entrou numa tese de doutorado.",
      "Com Engels, escreveu o Manifesto Comunista em 1848, ano de revoluções por toda a Europa. Timing histórico impecável.",
      "O materialismo histórico dele é simples de explicar: a base material da sociedade, como se produz e quem domina a produção, define a política e a cultura de cima.",
      "Marx estudava economia política sozinho em Londres, anotando tudo sobre indústria, tarifas e crises. Os cadernos de pesquisa são prova dessa dedicação.",
      "Participou da Internacional dos Trabalhadores, a Primeira Internacional, organizando operários de vários países numa mesma bandeira.",
      "O conceito de mais-valia nasceu de anos de leitura sobre fábrica, leis trabalhistas e salários. Marx não inventou nada de cabeça, ele provou com dados da época.",
      "A correspondência dele com Engels é uma aula de amizade militante: décadas de cartas discutindo economia, política e até piada.",
      "Lia Hegel, Ricardo e Smith a fundo pra desmontar as teses deles. Estudar o adversário é método marxista de origem.",
      "Marx apoiou a abolição da escravidão nos Estados Unidos e escreveu sobre a Guerra Civil com mais profundidade que muitos jornalistas da época.",
      "Das lutas pela jornada de oito horas nasceu boa parte da agenda operária do século XIX, e Marx acompanhava cada disputa de perto.",
      "Ele viu na Comuna de Paris a forma que os trabalhadores inventaram de governar a si mesmos. Derrotada em 1871, virou lição permanente.",
      "Quando dizem que Marx é datado, pergunta se o trabalho virou mercadoria. Virou? Então ele continua atual.",
      "Gostava de matemática e estudava cálculo nas horas vagas. Rigor não era só retórica, era método.",
      "O túmulo dele em Londres guarda a frase sobre operários de todo o mundo. Um século e meio depois, gente do planeta inteiro ainda visita pra deixar flor.",
      "Marx tinha trinta anos quando escreveu o Manifesto e Engels vinte e oito. Juventude com coragem de nomear o sistema inteiro.",
      "A tese de doutorado dele comparava as filosofias da natureza de Demócrito e Epicuro. Filosofia antes de economia, sempre com olho no real.",
      "Ele foi editor da Gazeta Renana, censurada pelo governo prussiano, e virou jornalista revolucionário por necessidade. A censura fez nascer a pena mais perigosa da época.",
      "Em Paris, ele conheceu Engels em 1844 numa conversa de dez dias que virou parceria de quarenta anos. Melhor entrevista da história.",
      "A Liga dos Comunistas encomendou o Manifesto com o lema 'Trabalhadores do mundo, uni-vos', trocando o antigo 'Todos os homens são irmãos'. O lema já era programa.",
      "Depois da derrota das revoluções de 1848, ele foi pra Londres e nunca mais saiu. Exílio que virou produção intelectual em escala.",
      "No museu britânico, ele tinha cadeira de costume e passou anos lendo os relatórios oficiais de fábrica do governo inglês. Fontes primárias até enjoar.",
      "A carta de Marx a Abraham Lincoln, em nome da Internacional, parabenizava a abolição da escravidão. E Lincoln respondeu. Diplomacia operária.",
      "Das três filhas dele, Eleanor virou militante socialista na Inglaterra, e Jenny e Laura casaram com militantes franceses. A casa era um partido pequeno.",
      "Marx e Engels escreveram juntos 'A ideologia alemã' e guardaram na gaveta, dizendo que deixariam 'os ratos e os críticos' mastigá-la. Humor de arquivo.",
      "Ele acompanhou a Guerra Civil americana em tempo real e viu na abolição da escravidão a questão central do século. Análise internacionalista de uma hora difícil.",
      "Na Primeira Internacional, ele enfrentou anarquistas, nacionalistas e conspiradores com paciência de organizador. Foi construindo regras e princípio.",
      "O texto dele sobre a miséria da filosofia respondeu ponto por ponto ao Proudhon. Debate direto, sem rodeio, com máquina de dados.",
      "Marx dizia que ele mesmo não era marxista, quando ouvia leituras apressadas do que escreveu. Frase célebre contra teoria preguiçosa.",
      "A crítica do programa de Gotha, de 1875, é o texto dele sobre transição: de cada um segundo sua capacidade, a cada um segundo seu trabalho.",
      "Ele coletava recortes de jornal do mundo inteiro, classificados por tema. Sem internet, ele construiu um banco de dados em papel.",
      "Sobre a Comuna de Paris, ele mudou de posição em dias: de desconfiado a entusiasmado, quando viu os trabalhadores inventarem um Estado novo.",
      "Marx escreveu a amigos russos sobre a comuna agrária camponesa e a chance de um caminho próprio pro socialismo na Rússia. Curioso pelo mundo, sem dogma.",
      "Morreu com um manuscrito de O Capital na mesa e um bloco de notas de matemática ao lado. Trabalho até o último rabisco.",
      "O apelido que Engels deu a ele era Moor, o mouro, pelo cabelo escuro. Os amigos o chamavam assim nas cartas.",
      "Ele reclamava de ser citado por gente que não leu. Escreveu pra ser lido devagar, com papel e lápis, como ele lia.",
      "Na família, o jogo favorito era questionar as crianças com problemas de história e matemática, com prêmio em doce. Formação desde o café da manhã."
    ],

    engels: [
      "Friedrich Engels era filho de industrial e mesmo assim escreveu 'A situação da classe trabalhadora na Inglaterra', retratando a miséria das fábricas com precisão de cronista.",
      "Engels bancou Marx por décadas com o dinheiro das fábricas da própria família. Um rico financiando a crítica do capitalismo, contradição produtiva.",
      "Com Marx, escreveu o Manifesto Comunista e 'A ideologia alemã'. A dupla mais produtiva da história das ciências sociais.",
      "'A origem da família, da propriedade privada e do Estado' é dele, ligando patriarcado e propriedade num argumento que não envelheceu.",
      "Engels lutou de verdade: participou da campanha armada de 1849 na Alemanha, ao lado dos insurgentes. Foi militante de rua, não só de gabinete.",
      "Trabalhava na empresa da família em Manchester e usava o tempo livre pra documentar bairros operários. Dedicação rara.",
      "Depois da morte de Marx, foi ele quem organizou e publicou os volumes dois e três de O Capital a partir dos manuscritos. Serviço monumental.",
      "A troca de cartas dele com Marx sobre ciência, história e risadas dura décadas e vale uma disciplina inteira de estudo.",
      "Escreveu 'Anti-Dühring' defendendo o socialismo científico contra modinhas filosóficas da época. Título esquisito, conteúdo afiado.",
      "Apoiava movimentos operários de todos os países com cartas, dinheiro e paciência de mentor.",
      "Quando morreu, em 1895, o movimento operário perdeu o maior organizador teórico da geração pós-Marx.",
      "A ideia dele sobre liberdade como consciência da necessidade é uma das mais úteis pra quem estuda filosofia da prática.",
      "Engels escreveu sobre Manchester com mapa na mão: bairro por bairro, quarto por quarto, salário por salário. Sociologia urbana antes da palavra existir.",
      "Ele confessou numa carta que o trabalho nas fábricas da família o enchia de raiva, e que os lucros que sustentavam Marx o incomodavam. Contradição assumida em voz alta.",
      "Mary Burns, sua companheira irlandesa, o guiava pelos bairros operários de Manchester sem chamar atenção. Fonte viva que virou livro.",
      "Na campanha de 1849, ele lutou ao lado dos insurgentes até a coluna ser esmagada, e cruzou a Suíça a pé pra escapar. Guardou da guerra o aprendizado e o respeito ao perigo.",
      "Depois da morte de Marx, ele deixou de lado os próprios projetos pra editar O Capital. Amizade acima de carreira.",
      "Engels gostava de esporte e até de caça com os burgueses de Manchester, e achava graça da própria contradição. Detalhe humano de um gigante.",
      "Em 'O papel do trabalho na transformação do macaco em homem', ele conectou trabalho, mão e cérebro numa teoria da evolução. Ciência com classe.",
      "Engels defendia que a mulher foi a primeira classe oprimida na história, no texto sobre a origem da família. Tese que ainda movem debate hoje.",
      "Morreu em 1895 com o volume três de O Capital recém-publicado e uma lista de compromissos com o movimento. Agenda até a última semana.",
      "Instruiu que suas cinzas fossem jogadas no mar, perto de Eastbourne. Sem túmulo pra visitar, resta a obra.",
      "Na correspondência final, ele avisava jovens militantes sobre armadilhas do sucesso rápido em eleição. Visão de longo prazo até o fim.",
      "Engels organizou a difusão do Manifesto em dezenas de línguas. Ele viajava o mapa pelas cartas.",
      "Escreveu sobre a arte militar com precisão tal que oficiais o citavam. Engenheiro de guerra por hobby, revolucionário por profissão.",
      "Engels dizia que a história faz piadas cruéis: a revolução que ele esperou na Alemanha veio por outro caminho, décadas depois. História tem humor trágico."
    ],

    capital: [
      "Em O Capital, Marx começa pela mercadoria porque tudo no capitalismo nasce dela: riqueza, exploração, fetiche e crise.",
      "Mais-valia é o coração da coisa: o trabalhador produz mais valor do que recebe de salário, e a diferença vira lucro do dono.",
      "Fetichismo da mercadoria é o feitiço que faz a gente olhar o produto e esquecer as mãos, as horas e as dores que o produziram.",
      "O Livro I trata da produção, o II da circulação e o III do lucro, juros e renda. Juntos, formam o raio-X completo do sistema.",
      "Acumulação primitiva, o capítulo sobre cercamento das terras, mostra que a origem do capitalismo foi violência, não mérito de empresário iluminado.",
      "O salário parece pagamento justo, mas Marx mostra que ele cobre só parte do valor criado. O resto vai pro bolso de quem não suja a mão.",
      "A jornada de trabalho é campo de batalha histórico. As oito horas não caíram do céu, foram arrancadas em greve e mobilização.",
      "Reprodução do capital significa que o lucro volta como mais capital, e a bola de neve segue. É por isso que quem tem, enriquece sem trabalhar mais.",
      "Máquinas substituindo gente e massa de desempregados pressionando salário pra baixo: o capítulo de maquinaria é profecia em prosa.",
      "Marx previu concentração de capital, monopólios e crises periódicas. Abre uma página de notícia econômica e confere.",
      "A venda da força de trabalho é livre no papel, mas quem não tem capital não tem opção real. Liberdade formal, coerção real.",
      "O capítulo de maquinaria mostra como a técnica, que poderia aliviar a vida, foi usada pra intensificar exploração.",
      "Trabalho morto, o capital parado em máquinas, dominando trabalho vivo: a linguagem é esquisita, mas a realidade é reconhecível.",
      "Crise não é acidente, é ressaca do excesso. Marx explica o ciclo melhor que qualquer consultor de investimentos.",
      "O preço da força de trabalho é o custo de manter o trabalhador de pé: comida, moradia, lazer mínimo. O resto vira lucro.",
      "Produtividade crescendo com salário parado é o capítulo de O Capital acontecendo em tempo real na tua cidade.",
      "A leitura completa leva anos, e tá tudo bem: começa pelo capítulo um, com calma e caderno na mão.",
      "Grupo de estudo é o melhor jeito de ler O Capital: discutir em roda vale mais que ler sozinho.",
      "Marx escreveu que o capital nasce sujo de sangue e lama, da cabeça aos pés. Passagem forte, mas historicamente exata.",
      "Ler O Capital não é passar de fase, é trocar de óculos. Depois dele, manchete econômica nenhuma engana mais.",
      "O volume um de O Capital saiu em 1867, com revisão de prova a cargo do próprio Marx, que reclamava da tipografia alemã.",
      "Marx estudou fisiocratas, Ricardo e Smith antes de criticar cada um. O Capital é debate com os clássicos da economia.",
      "A teoria do valor-trabalho já existia em Ricardo; o salto de Marx foi explicar o preço da força de trabalho e o lucro a partir dela.",
      "O capítulo um termina com o fetichismo, a seção mais filosófica do livro e a mais citada fora da economia.",
      "As notas de rodapé de O Capital são um livro dentro do livro, com casos de fábrica citados com nome, cidade e ano.",
      "Marx usava as leis fabris inglesas como prova documental de jornada, acidente e trabalho infantil.",
      "O capítulo sobre a jornada de trabalho reúne disputas de décadas sobre dez horas, doze horas e trabalho noturno de criança.",
      "O volume dois, publicado por Engels em 1885, trata da circulação do capital, do giro e dos custos de troca.",
      "O volume três, de 1894, discute lucro médio, juro, renda da terra e as fórmulas da economia vulgar.",
      "As Teorias da mais-valia, organizadas depois por Kautsky, são os cadernos de estudo históricos que viraram volume quatro.",
      "Marx escrevia consultando relatório de comissão, jornal de comércio e estatística de colheita. Nada de adivinhação.",
      "O livro circula hoje em edições comentadas, com estudo crítico das edições alemã e francesa. Trabalho de filologia vivo.",
      "Ler O Capital com caderno de dúvidas é método recomendado por todos os grupos sérios de estudo.",
      "O termo trabalho abstrato é uma das chaves do livro: média social de esforço que torna mercadorias comparáveis.",
      "O dinheiro aparece no capítulo três como forma desenvolvida da mercadoria, não como invenção do Estado. História do dinheiro pela lógica da troca.",
      "A seção sobre o salário mostra como a forma de pagamento esconde a exploração: parece preço do trabalho, é preço da força de trabalho.",
      "O conceito de composição orgânica liga técnica, investimento e desemprego numa só análise.",
      "Quem termina o volume um olha o caixa do mercado, o aplicativo de entrega e a fábrica com lentes novas. Efeito garantido."
    ],

    manifesto: [
      "O Manifesto Comunista saiu em fevereiro de 1848, semanas antes das revoluções tomarem a Europa. Poucos textos fizeram tanto barulho em tão poucas páginas.",
      "A abertura sobre o espectro assombrando a Europa virou clássico da literatura política. Estilo forte, análise mais forte ainda.",
      "O Manifesto explica que a história é feita de lutas de classes, das cidades antigas aos operários das fábricas modernas.",
      "Nele está uma das melhores descrições da globalização feitas no século XIX: o capital buscando mercado no mundo inteiro e dissolvendo tudo que é antigo.",
      "Burguesia e proletariado, duas classes com interesses opostos. Simples assim, complicado assim, atual assim.",
      "A lista de medidas no fim do texto é até moderada pros padrões de hoje: educação pública, imposto progressivo, trabalho livre.",
      "O Manifesto termina com a chamada ao mundo do trabalho unido. Mais de um século e meio depois, a ordem continua valendo.",
      "Marx e Engels escreveram em poucas semanas o texto político mais lido da história moderna. Urgência que virou clássico.",
      "Mesmo quem discorda deveria ler o Manifesto, porque ele explica o mundo com mais lucidez que muitos manuais de mercado.",
      "É panfleto de guerra em forma de livro, e é exatamente por isso que continua vivo.",
      "O Manifesto foi escrito a pedido da Liga dos Comunistas, que antes se chamava Liga dos Justos. O nome novo já era programa.",
      "A edição de 1872, assinada por Marx e Engels, avisava que a aplicação das medidas depende do lugar e do tempo. Antidogma desde a segunda edição.",
      "O Manifesto descreve a burguesia como classe revolucionária na produção e conservadora na política. Duas faces num só parágrafo.",
      "A frase sobre tudo que é sólido se desmanchar no ar é hoje citada por sociólogos de todo espectro. Poesia de análise.",
      "O texto previu o mercado mundial e a cultura globalizada antes de avião e internet. Visão de século.",
      "A lista de medidas de 1848 parece hoje um programa social-democrata moderado. O tempo move o quilômetro do radical.",
      "Foi traduzido a centenas de línguas e lido por operário, professor, advogado e presidente. Alcance raro na literatura política.",
      "Engels escreveu prefácios de edições novas nos anos 1880 e 1890, com correções e aprendizado. Texto vivo com autor vivo.",
      "A estrutura é de panfleto: diagnóstico, história, resposta e chamada. Em poucas páginas, um curso de história europeia.",
      "A última linha, sobre grilhões e mundo a ganhar, é citada em cantos, cartazes e discursos até hoje."
    ],

    comuna: [
      "A Comuna de Paris de 1871 durou cerca de dois meses e virou a primeira experiência de governo operário da história.",
      "Na Comuna, os cargos públicos passaram a ser eleitos e revogáveis a qualquer momento, com salário de operário. Governar sem casta.",
      "Separaram igreja de Estado, debateram educação laica e organizaram a guarda nacional pelo povo. Programa de vanguarda pra época.",
      "A semana sangrenta de maio de 1871 esmagou a Comuna com milhares de mortos. A burguesia mostrou aí o tamanho da sua civilização.",
      "Marx escreveu 'A guerra civil na França' sobre a Comuna e tirou a lição central: os trabalhadores não podem só pegar o Estado pronto, precisam inventar o próprio.",
      "A Comuna ensinou em 1871 o que os sovietes aplicaram em 1917. História que se aprende com a ordem trocada.",
      "Mulheres da Comuna, como Louise Michel, viraram símbolo de luta dupla, por classe e por libertação.",
      "Nos dois meses de Comuna, artistas debateram o papel da arte, professores reinventaram a escola e bairros se autogovernaram. Imaginação no poder.",
      "A bandeira vermelha nasceu ali e inspirou movimentos do mundo inteiro até hoje.",
      "A burguesia preferiu queimar Paris a dividir o poder. Essa memória explica muita coisa sobre quem teme de verdade a democracia.",
      "A Comuna começou em 18 de março de 1871, quando o povo de Paris recusou entregar os canhões de Montmartre ao governo de Versalhes.",
      "Thiers fugiu pra Versalhes com o governo e deixou Paris pros trabalhadores. A cidade se governou sozinha por dois meses.",
      "A União das Mulheres da Comuna, com Nathalie Lemel e Elisabeth Dmitrieff, organizou cuidado, produção e defesa.",
      "A coluna de Vendôme, símbolo do império de Napoleão, foi derrubada em ato público. Ícone de violência derrubado por quem sofreu dela.",
      "A Comuna decretou separação de igreja e Estado e transformou as escolas em laicas e gratuitas.",
      "Os cargos públicos passaram a ter salário de operário, pra ninguém fazer carreira com coisa pública.",
      "Artistas assinaram o manifesto da Federação dos Artistas defendendo arte de povo, com Courbet na presidência.",
      "A Comuna mandou devolver as ferramentas empenhadas nos penhores dos operários. Medida de justiça econômica simples e genial.",
      "Os federados mortos na última resistência foram fuzilados contra o muro do Père Lachaise, que virou lugar de peregrinação até hoje.",
      "A Internacional, hino do movimento operário, foi escrita por Eugène Pottier, comunardo. Da derrota nasceu o canto mais cantado do mundo.",
      "Debates de rua, jornais de bairro, assembleia aberta: a Comuna foi escola de democracia direta em dois meses.",
      "Derrotada, ela seguiu viva nas teorias de Marx, Lênin e Trotsky. Derrota que ensina é derrota com futuro."
    ],

    liberal: [
      "Economia liberal é a doutrina que diz: deixa o mercado resolver tudo, Estado que não atrapalhe. Bonito no papel, cruel na prática.",
      "Liberdade de mercado pra quem tem capital significa poder de compra sobre quem só tem trabalho. Liberdade desigual é domínio.",
      "Estado mínimo é slogan seletivo: encolhe pra saúde e escola, cresce pra socorrer banco e pagar juros. Repara pra onde ele sempre cresce.",
      "Austeridade, o remédio preferido do liberalismo, corta o que o povo usa pra viver pra proteger número de investidor.",
      "Privatizar monopólio natural, tipo água e energia, é trocar serviço público por cobrança sem concorrência nenhuma. Preço sobe, qualidade cai.",
      "Hayek e Mises escreveram bonito sobre liberdade, mas nenhum capítulo responde o que o desempregado faz no mês vinte.",
      "Desregulamentação trabalhista, na prática, é jornada sem fim, vínculo frágil e aposentadoria distante.",
      "A mão invisível do mercado golpeia com mão bem visível: salário, aluguel, gasolina, remédio.",
      "Competição perfeita só existe no quadro-negro. No mundo real, o grande engole o pequeno e depois cobra preço de monopólio.",
      "Liberdade contratual entre patrão forte e trabalhador sem reserva é contrato de papel frente a fome.",
      "O liberalismo chama desigualdade de incentivo. Eu chamo de resultado esperado de um jogo com regras escritas pelos ricos.",
      "Crise de 2008: bancos quebrados, resgate público e bônus mantidos. Estado pequeno pro povo, gigante pra salvar especulador.",
      "Austeridade na Grécia cortou remédio, escola e esperança pra caber linha de crédito no orçamento. E a dívida relativa ainda subiu.",
      "Thatcher disse que não existe sociedade, só indivíduos. Pois é a sociedade que paga a conta quando banco cai.",
      "A ideia do bolo que cresce e escorre nunca escorrou. Décadas de evidência e o slogan continua circulando.",
      "Liberdade de imprensa, no modelo liberal, é a liberdade de quem compra imprensa. Repara quem tem voz e quem tem nota de rodapé.",
      "Externalidade é nome elegante pra empresa lucrar e a cidade engolir poluição, transporte precário e salário baixo.",
      "Mercado não enxerga valor de uso, só preço. Por isso parque vira estacionamento e escola vira franquia.",
      "O liberalismo diz que pobreza é falta de esforço, mas não explica por que o esforço do gari rende menos que o do diretor que não varre nada.",
      "Cooperação, planejamento e bem comum não são utopia, são política pública organizada. O contrário do cada um por si.",
      "Pinochet aplicou o receituário liberal com ditadura e cemitério. Não foi acidente, foi projeto.",
      "Quando o liberal fala de liberdade, pergunta: liberdade pra quem, de quê, contra quem? A conversa muda de nível.",
      "O sistema financeiro que ninguém pode criticar é o coração do modelo. Sem especulação, onde iria o lucro grande?",
      "Coisas essenciais, tipo água, luz e remédio, sob comando de lucro, viram refém de decisão de acionista. Isso não é liberdade, é refém.",
      "Recessão pra ele é uns trimestres de gráfico; pro despedido é vida inteira. Diferença de classe em dois prazos.",
      "Toda vez que o país cresce e o salário fica, a propaganda diz que o problema é o trabalhador. Nunca o modelo.",
      "O tal mercado que ajusta tudo nunca ajusta aluguel pra baixo. Curioso, né?",
      "Liberalismo fala de liberdade individual e entrega a decisão pra quem tem capital. Tradução: poucos decidem por todos.",
      "Crédito fácil, depois crise, depois resgate público. O ciclo se repete com o mesmo texto de justificativa.",
      "Diz que o Estado não deve intrometer, até precisar de polícia, porto e tribunal. Aí o Estado é bem-vindo.",
      "Redução de imposto pra empresa virar emprego é promessa de folheto, com entrega rara.",
      "O país que privatizou a água e depois vendeu garrafa pra o povo saber o preço da chuva.",
      "Flexibilidade, na prática, é o horário dele sendo rígido com o teu descanso.",
      "Empreendedorismo como resposta a tudo é o jeito elegante de dizer que o problema é teu e não do sistema.",
      "Competição pra ele é boa enquanto engole o pequeno. Depois, virou líder de mercado e odeia competição.",
      "Livre mercado não existe sem Estado forte de advogado, juiz e polícia.",
      "O ditado dele é quem não trabalha não come. O reverso: quem trabalha muito também não come direito.",
      "Onde o mercado prometeu resolver, moradia e remédio ainda esperam. Prometer não é entregar."
    ],

    proletaria: [
      "Economia do proletário é inverter a régua: produção pra necessidade real, moradia, comida, saúde e cultura, em vez de lucro de poucos.",
      "Na lógica do trabalhador, o valor de uso vem primeiro: pra quê serve, quem precisa, que vida melhora.",
      "Planejar economia é decidir prioridade. Hoje decide-se por rentabilidade de acionista; o socialismo decide por vida digna da maioria.",
      "Cooperativas de produção mostram no pequeno o que o socialismo propõe no grande: quem trabalha decide.",
      "O trabalhador não é custo a cortar, é o autor da riqueza. Economia que esquece isso enlouquece em crise.",
      "Reduzir jornada sem cortar salário é o começo prático de uma economia pro povo: tempo é liberdade.",
      "Segurança alimentar, transporte decente e moradia são investimento na visão do proletariado, não gasto que estoura o estado mínimo.",
      "Quem faz a cidade rodar de madrugada, do caminhoneiro à enfermeira, merece decidir o rumo dela. Isso é economia política de base.",
      "Planejamento democrático não é burocracia, é gente de bairro definindo orçamento com dados na mão.",
      "Na lógica do proletariado, banco financia vida, não especulação. Crédito produtivo é ferramenta, não cassino.",
      "Fábricas autogestionadas, como as recuperadas na Argentina, mostram trabalhador assumindo a produção que o dono abandonou. Funciona mais do que dizem.",
      "Economia do proletário precisa de estatística pública forte e participação real. Sem transparência, não tem democracia.",
      "O oposto disso é a economia do capital: cortar na véspera de Natal e distribuir bônus em julho.",
      "Socialismo não é tudo do Estado, é sociedade organizada pra todos terem base digna. O Estado é ferramenta, a gente é o destino.",
      "Preço justo da comida e renda básica não são luxo, são civilização em forma de política econômica.",
      "Se a riqueza do mundo foi feita por trabalhadores, a direção dela também deveria ser. Lógica simples que a burguesia não aguenta ouvir.",
      "Na economia do trabalhador, ganha quem produz, não quem especula. Simples e revolucionário.",
      "Planejar não é decidir por todos, é organizar a decisão com todos. A diferença é essa.",
      "Um bom indicador de socialismo é se a criança tem creche perto de casa. A conta começa aí.",
      "O lucro na economia do capital é meta; na economia do proletário, é meio. Inverter a ordem muda tudo.",
      "Fazenda coletiva com dado aberto e rotação de cargo é escola de política permanente.",
      "Tempo livre não é preguiça: é espaço pra arte, leitura, convivência e organização. O socialismo quer tempo pra gente.",
      "Economia popular em bairro, de quitanda a oficina, é base do que vem depois. Começa pequeno e treina grande.",
      "Quem decide salário deveria conhecer a conta de luz de quem recebe. Empatia com planilha.",
      "Cooperativa não é utopia: são milhares de negócios funcionando hoje, com sócio de verdade.",
      "Estatística pública forte é arma do povo: quem tem dado decide melhor e conversa de igual pra igual."
    ],

    alienacao: [
      "Alienação é se sentir estranho no próprio trabalho: você produz o dia inteiro algo que não é seu e volta pra casa mais vazio que de manhã.",
      "Marx apontou quatro faces da alienação: do produto, do processo, dos outros e de si mesmo. Repara como elas andam juntas.",
      "O entregador correndo contra o aplicativo sente na pele o que o operário sentia na linha: ritmo que não escolheu.",
      "Alienação no consumo também existe: compramos identidades prontas que o mercado costura pra gente.",
      "Quando o trabalho não tem sentido, o domingo vira peso e a segunda-feira vira luto. Isso não é natureza humana, é organização social.",
      "Perceber a alienação é meio caminho pra superação: entender que a disposição das coisas foi feita por gente e pode ser refeita por gente.",
      "No escritório, alienação vem de reunião infinita e meta que ninguém explicou. A embalagem mudou, o conteúdo continua.",
      "Comprar pra sentir algo é outra face do fetiche: a mercadoria promete o que só vida coletiva e tempo livre dão.",
      "Alienação não é preguiça nem tristeza pessoal, é estrutura. Por isso a resposta é coletiva, não terapia de compra.",
      "Quando a gente cria algo próprio, vem aquela alegria de fazer. Imagina uma sociedade inteira organizada assim.",
      "O trabalho que segue após o expediente, no email e na planilha, é a jornada extra moderna. A alienação trocou de roupa, não de natureza.",
      "Educação alienada existe: memorizar pra prova sem entender o mundo. Superar isso é reaprender a perguntar.",
      "Marx via na arte e no trabalho livre das comunidades uma prévia do que uma vida não alienada poderia ser.",
      "Entender que o cansaço além do corpo é desgaste de alma por estrutura é o primeiro passo pra não se culpar por tudo.",
      "Trabalho alienado é aquele em que você sabe o preço da hora e nunca o sentido do dia.",
      "A alienação tem endereço: está no aparelho que te cronometra e na meta que ninguém explicou.",
      "Comprar pra preencher vazio é fetiche moderno. Vazio de estrutura não sai com parcela.",
      "O domingo triste é sintoma coletivo, não diagnóstico individual. Trata-se em coletivo.",
      "Alienação se rompe quando a gente cria, cuida e decide junto. Não tem anúncio que venda isso.",
      "Se o trabalho te faz sentir máquina, lembra: máquina não pensa, você sim. E pensar junto muda."
    ],

    lutaDeClasses: [
      "Luta de classes não é teoria de bússola esquisita, é a coluna da história: quem produz e quem cobra, sempre em disputa.",
      "Cada conquista do povo, do voto às férias remuneradas, nasceu de pressão organizada, não de generosidade de elite.",
      "Quando patrão chama greve de travessura e corte salarial de ajuste, tá descrita a guerra ideológica em duas frases.",
      "Classe não é renda, é posição na produção: quem vive do trabalho e quem vive do trabalho dos outros.",
      "Fingir que não existe conflito de classes é o passatempo favorito de quem se dá bem com ele.",
      "A burguesia também disputa: lucro, imposto baixo, poder de ditar regra. Ela só não gosta que a gente dispute.",
      "Solidariedade é tática de classe: juntos na jornada, na greve, na associação, na fila do leite.",
      "Meritocracia esconde herança de classe: quem nasce em colchão macio chega mais longe que quem nasce em piso frio.",
      "História sem luta de classes é história com a metade importante de fora.",
      "Repara nos partidos: quase sempre dá pra identificar em uma sessão a quem eles servem.",
      "Quando o povo avança, as elites se unem com o Estado. É a lição de cada golpe na América Latina.",
      "Luta de classes não é ódio a pessoa, é disputa de poder sobre produção e vida. O ódio estrutural, esse o sistema produz de graça.",
      "Sindicato, associação, cooperativa e partido são formas da mesma luta: os de baixo se organizando.",
      "Quando alguém diz que o povo não sabe escolher, pergunta quem escolheu as opções pra ele.",
      "O medo histórico da burguesia é o povo aprender a se governar. A Comuna de 1871 assombra por isso.",
      "Classes existem, mesmo quando o noticiário finge que todo mundo é classe média.",
      "Luta de classes não é só grito de rua, é a disputa silenciosa de cada convenção, cada orçamento, cada lei de aluguel.",
      "A burguesia tem clube, escola e partido próprios. Chamar isso de meritocracia é malandragem de terno.",
      "Quando te dizem que classe é coisa velha, pergunta: quem mora melhor, quem mora pior, e por quê.",
      "A história não termina: só muda de mídia. A disputa continua no aplicativo, na urna e na fábrica.",
      "Classe se reconhece pelo que acontece quando falta dinheiro: quem tem rede de apoio e quem tem de vender tudo.",
      "Falar de classe não é dividir o povo, é nomear a divisão que já existe e quem lucra com ela.",
      "A burguesia luta todos os dias, mesmo quando finge neutra. Neutralidade de quem manda é silêncio pra quem obedece.",
      "Conquista que parece pequena, tipo intervalo de quinze minutos, foi sangue de greve. Respeita a linha do tempo."
    ],

    imperialismo: [
      "Imperialismo é o capital de poucos países dominando territórios, mercados e vidas de outros. Lênin mapeou isso em 1916 e o mapa continua válido.",
      "Guerra moderna costuma ter endereço econômico: petróleo, minério, rota comercial, mercado a abrir. O contrato assina junto com a bandeira.",
      "América Latina conhece bem a doutrina: quando o povo elege projeto próprio, chega golpista de nome democrático.",
      "A repartição da África, decidida em Berlim em 1884, desenhou fronteiras com régua sem perguntar a ninguém que vivia lá.",
      "Endividar país é colonização moderna: rombo imposto, ajuste externo, e o orçamento da saúde pagando a conta.",
      "Empresa transnacional lucra no minério daqui e paga imposto em paraíso fiscal. Saque com contabilidade.",
      "A dominação cultural também existe: os meios vendem que lá fora é modelo e aqui é atraso. Fica fácil governar quem se desarma de orgulho.",
      "Ho Chi Minh citou a declaração de independência dos Estados Unidos e, mesmo assim, precisou enfrentar os Estados Unidos. Império não lê contradição.",
      "Exportar matéria-prima barata e importar remédio caro é a troca desigual que sustenta tanta riqueza lá fora.",
      "O bloqueio contra Cuba, por décadas, mostra que o império não perdoa exemplo perto de casa.",
      "Sankara chamou a dívida de arma neocolonial e propôs o não pagamento coletivo pela África. Coragem com número.",
      "Base militar espalhada pelo planeta não é pacote turístico, é cartografia de quem manda na rota do petróleo.",
      "Guerra fria não era fria pra quem morava nas terras disputadas. Pergunta no Vietnã, na Angola, na Guatemala.",
      "O governador de casaca virou ditadura treinada e opinião comprada. Método muda, objetivo fica.",
      "Fome no mundo não é falta de comida, é falta de poder sobre a produção e a rota dela. Imperialismo em uma frase.",
      "Libertação nacional e socialismo andaram juntos em tantos lugares porque dominar economia e dominar gente é o mesmo gesto.",
      "As guerras do ópio na China, no século XIX, foram o império inglês vendendo droga com canhoneira e chamando de comércio livre.",
      "No Congo do rei Leopoldo, a exploração brutal virou escândalo mundial pela denúncia de testemunhas. Uma das páginas mais sangrentas do século.",
      "A United Fruit desenhou política de país inteiro na América Central. Banana com embaixada.",
      "Em 1953, o golpe contra Mossadegh, no Irã, veio depois da nacionalização do petróleo. Óleo e democracia não combinavam no manual.",
      "Em 1954, a Guatemala de Árbenz caiu com reforma agrária no meio do caminho da multinacional da banana.",
      "Em 1973, o Chile caiu com cobre nacionalizado e socialismo eleito. O padrão se repete e se documenta.",
      "A dívida externa dos anos 1980, com juro americano em alta, aprisionou continentes inteiros em ajustes de decênio.",
      "Base militar espalhada pelo mundo é geografia de poder. Conta os países e entende a política.",
      "Fundo e banco condicionaram empréstimo a receita igual em país diferente. Receita de papelógrafo.",
      "Matéria-prima sobe e desce conforme apetite de mercado, e o país produtor engole a oscilação. Troca desigual como dieta forçada.",
      "A imprensa internacional chama intervenção de ajuda e golpe de estabilização. O vocabulário é parte da operação.",
      "A sanção econômica moderna é o cerco antigo da cidade, agora com planilha.",
      "A indústria de guerra do norte vive de conflito no sul. Exportação de arma é parte da receita.",
      "O fluxo de lucro do sul pro norte em royalties, juros e dividendos supera a ajuda recebida. Conta que raramente aparece no noticiário.",
      "A desigualdade entre países é desigualdade de classe em escala planetária. Mesmo método, mapa maior.",
      "Cada luta de libertação do século XX encontrou império com nome, endereço e interesse. História concreta."
    ],

    trabalho: [
      "Trabalho é o que sustenta tudo e, mesmo assim, é o que menos se respeita na folha de pagamento.",
      "Quem assina contrato com medo não negocia, implora. Por isso vínculo firme vale mais que discurso de empreendedorismo.",
      "Uberizado não é empreendedor, é empregado sem direito, com carro próprio e prejuízo próprio.",
      "As oito horas foram arrancadas a ferro e fogo na história. Hoje tem gente querendo te vender dez como flexibilidade.",
      "Salário não é custo, é compra de dignidade. Congelar salário é congelar vida, e a economia inteira sente.",
      "Demissão em massa em ano de lucro recorde resume o capitalismo em duas frases e um bilhete de despedida.",
      "Todo trabalho sério merece o mesmo respeito, do gari ao cirurgião. A hierarquia de valor existe pra dividir os de baixo.",
      "Anos de contribuição e aposentadoria despejada por banco quebrado: o sistema cobra em moeda de história pessoal.",
      "Home office sem hora de parar é escritório que invadiu a casa e não paga aluguel.",
      "Quem diz que não gosta de trabalhar quase sempre não gosta de trabalhar sem sentido e sem respeito. Diferença fundamental.",
      "Emprego com contrato, hospital perto e escola boa não é pedido de luxo, é o mínimo de civilização.",
      "O valor do trabalho aparece quando ele para: sem caminhão, sem hospital, sem luz. E assusta a cidade inteira.",
      "Emprego não cai do céu nem da boa vontade do patrão: cai da luta organizada e da economia que decide prioridade.",
      "Quem diz que gosta da empresa e odeia o salário tá falando de duas empresas diferentes.",
      "Jornada e descanso são medidores de civilização tanto quanto ponte e hospital.",
      "Todo trabalhador é especialista no próprio posto. Ouvir a base é sabedoria, não generosidade."
    ],

    desigualdade: [
      "Um bilionário valer a soma de milhões de pessoas em patrimônio e ainda discutir mérito: números que falam sozinhos.",
      "Fome não é falta de técnica, é escolha de prioridade num mundo que joga comida fora em escala industrial.",
      "A vizinhança define futuro: escola boa, hospital e transporte de berço, sem nenhum mérito pessoal envolvido.",
      "Pobreza é política, não fatalidade. Onde o Estado chega com renda, casa e saúde, ela recua.",
      "A concentração de renda cresceu tão rápido que os gráficos pedem zoom. Isso não aconteceu sozinho, foi projeto.",
      "Herança é a prova viva contra meritocracia: o título de nobreza moderno se chama empresa de família.",
      "Quando se fala em cortar privilégio, a conversa vai pro auxílio de baixo, nunca pra dispensa do topo.",
      "Desigualdade subindo é silêncio de empresa e tiro no futuro do país.",
      "Riqueza herda, pobreza herda. Chamar isso de destino é dispensar a história.",
      "Menos imposto pra herança bilionária e mais tarifa pro povo na conta de luz: a prioridade revela a classe.",
      "Estudos de saúde pública mostram que desigualdade mata. Mas isso raramente vira manchete de crime.",
      "Repartir não é caridade, é devolução do que foi retirado, com juros de século.",
      "Riqueza concentrada subindo com salário parado não é sucesso econômico, é transferência silenciosa.",
      "Fila de emergência e fila de buffet: a desigualdade tem horário e cardápio.",
      "Educação pública boa custa caro, mas exclusão custa mais caro e cobra em crime e futuro perdido.",
      "Quando se fala em sacrifício, pergunta sempre: quem carrega e quem passeia."
    ],

    educacao: [
      "Educação pública de qualidade é o maior redistribuidor de poder que um país pode construir.",
      "Quando o dinheiro sai da escola pra pagar juro, a nação está comprando um futuro mais pobre.",
      "Gramsci via a escola como terreno de disputa: ou ela forma quem pensa, ou forma quem só obedece.",
      "Universidade não é luxo, é infraestrutura nacional, do remédio que cura à pesquisa que sustenta o país.",
      "Educador mal pago é mensagem clara: sociedade que não valoriza quem ensina escolhe não aprender.",
      "Estudar é disputa também: cada página lida rouba um pedaço do monopólio de saber das elites.",
      "Educação técnica e superior pra classe trabalhadora assusta quem preferia manter as vagas em família.",
      "Analfabetismo funcional é ótimo pra quem vive de manchete. Por isso leitura crítica é ato político.",
      "A escola que forma coletivo, debate e história é mais perigosa pra opressão que muita coisa por aí.",
      "Autodidatismo é poder: você está fazendo agora, nesse site, uma pequena escola permanente."
    ],

    saude: [
      "Saúde não é mercadoria: ninguém escolhe adoecer e ninguém deve esperar na fila por lucro de operadora.",
      "Sistema público forte é classe em forma de política: quem tem dinheiro usa e quem não tem sobrevive.",
      "Privatizar saúde é transformar dor em faturamento, com franquia de hospital e plano que nega cobertura.",
      "O SUS nasceu da Constituição de 1988 e é prova de que o povo conquista direito coletivo. Defender é tarefa diária.",
      "Vacina é bem público, e quem nega por lucro ou ignorância joga contra a própria família.",
      "Quem cuida merece condição digna: enfermeira, médico e agente de saúde não são meta de produtividade de franquia.",
      "Salário baixo na saúde é o recado mais claro de país que prefere remédio caro a gente curada.",
      "Prevenção não dá lucro fácil, por isso o mercado gosta mais de doença do que de vacina.",
      "Quando se fala em enxugar gasto, o primeiro alvo é o hospital do bairro. Repara em quem nunca é enxugado.",
      "Remédio que salva não deveria ter patente eterna. Vida vale mais que propriedade."
    ],

    moradia: [
      "Moradia é direito e a especulação transformou em renda de aluguel perpétuo. Isso não é mercado, é sequestro de necessidade.",
      "Cidade com prédio vazio e gente na rua é economia política em forma de paisagem.",
      "Aluguel que come metade do salário não é mercado livre, é renda extorquida mês a mês.",
      "Função social da propriedade não é sigla, é política de gente com endereço.",
      "Cooperativa habitacional e mutirão autogestionário mostram que morar pode ser projeto coletivo, não dívida de trinta anos.",
      "Quando o índice sobe, sobe o aluguel. Quando o salário cai, não cai nada. Matemática de quem paga.",
      "Despejo é violência com ordem judicial. Repara sempre quem defende o patrimônio de quem.",
      "O preço da moradia não sobe por falta de tijolo, sobe por falta de regulação e sobra de especulação.",
      "Teto pra todos sem banco no meio é o mínimo que se espera de uma sociedade organizada.",
      "Que cidade queremos? Essa pergunta é econômica, política e de classe, nessa ordem."
    ],

    sindicato: [
      "Sindicato é a primeira escola de democracia da classe trabalhadora: aprende-se a votar, negociar e resistir.",
      "Greve não é férias disfarçadas, é o único idioma que o patrão entende sem tradução.",
      "Quando o sindicato é frágil, o acordo individual vira jogo de cartas marcadas.",
      "Salário, jornada e segurança não caem do céu: cada item de convenção tem gente que passou frio pra conquistar.",
      "Sindicato forte significa menos acidente e mais direito. Os dados de segurança do trabalho comprovam.",
      "Chamar sindicalista de chato é esporte de quem nunca negociou nada além do próprio aluguel.",
      "Sindicalismo sério não é meigo, é estratégico: organiza a base e negocia com força.",
      "Comissão de fábrica e assembleia são instituições do próprio trabalho, onde a democracia fica séria.",
      "O direito de greve está na Constituição por causa de luta histórica. Defende-lo é defender democracia.",
      "Sozinho, o trabalhador negocia com medo. Junto, negocia com poder. É essa a conta simples."
    ],

    feminismo: [
      "Rosa Luxemburgo, Kollontai, Clara Zetkin: o socialismo sempre teve liderança de mulher, não convidada de honra, mas fundadora.",
      "Kollontai defendia que a libertação das mulheres passa pela coletivização do trabalho doméstico e de cuidado. Adiantada demais pra época e ainda atual.",
      "O cuidado não pago das mulheres sustenta a economia de verdade e mesmo assim não entra nas contas oficiais. Contabilidade ideológica na medida.",
      "Sindicalista de classe e feminista não é contradição: é a mesma luta com frentes diferentes.",
      "O capitalismo adora mulher trabalhando dobrada e recebendo metade. Libertação de verdade passa por salário igual e trabalho dividido.",
      "Patriarcado e propriedade cresceram juntos, como Engels mostrou. Falar de classe sem falar de gênero é ver metade do quadro.",
      "O 8 de março não nasceu de marketing: nasceu de greves de operárias têxteis que ficaram na história como raiz da data.",
      "Sankara colocou mulheres em postos de comando e combateu casamento forçado. Burkina Faso mostrou que dava.",
      "Dividir panela, faxina e criação em casa é política de classe dentro da própria casa.",
      "A mulher trabalhadora carrega emprego, cuidado e organização da casa ao mesmo tempo. Chamar isso de papel natural é ideologia com avental."
    ],

    racismo: [
      "Racismo é estrutura econômica: quem entra por último na escola e sai primeiro do emprego não perdeu por azar.",
      "A escravidão construiu riqueza de vários países e a dívida histórica continua em aberto, com juros de século.",
      "Classe sem raça é análise pela metade: a fila do prejuízo tem sempre a mesma cor na frente.",
      "Combate ao racismo passa por terra, título, emprego, universidade e representação, não só por discurso de aniversário de lei.",
      "Bairros negros receberam menos investimento por décadas e agora as provas dizem que o problema é esforço. Estatística com mãozinha.",
      "A tal democracia racial é bonita de discurso e falsa em indicador de renda e letalidade.",
      "A hierarquia da exploração tem cor: pior trabalho, menor salário, mais vigia.",
      "A organização negra, do quilombo aos movimentos de hoje, é aula de democracia radical que o país ainda precisa aprender.",
      "Antirracismo é também distribuição: orçamento que chega no bairro, escola que fica aberta, biblioteca que existe.",
      "O imperialismo também foi racismo com logística, vendido como missão civilizatória."
    ],

    ambiente: [
      "Ecologia socialista diz simples: o planeta não aguarda lógica de lucro infinito num mundo finito.",
      "Empresa não vai salvar o clima, ela é quem mais lucra poluindo. Quem regula precisa ser poder público com pressão popular.",
      "O grande capital descobriu a palavra sustentabilidade e transformou em embalagem verde. O relatório real está no desmatamento.",
      "Povos da floresta cuidam do que o mercado quer cortar. Terra demarcada é política ambiental mais eficiente que discurso de conferência.",
      "Desastre climático atinge primeiro quem mora na área de risco, ou seja, quem o mercado empurrou pra lá.",
      "Energia limpa sob monopólio é só trocar o dono da conta de luz. Transição séria é pública e popular.",
      "Sankara plantou milhões de árvores em poucos anos de governo. Soberania ambiental sem precisar de fórum mundial.",
      "O cercamento dos comuns continua: hoje é água, semente e código. A luta de sempre com roupa nova.",
      "A crise climática não escolhe classe no abstrato, mas a proteção escolhe: quem tem seguro sofre menos.",
      "Planeta não tem plano B e o lucro não tem freio. Essa equação pede outro sistema."
    ],

    leitura: [
      "Ler é o exercício mais subversivo e barato que existe: muda a cabeça por menos que um lanche.",
      "Um livro bem lido vale mais que dez opiniões colhidas em vídeo de três minutos.",
      "Começa por onde te dá vontade: se O Capital assusta, começa pelo Manifesto e vai subindo de degrau.",
      "Anotação é metade da leitura: caderno, marcador e revisão transformam página em memória.",
      "Reler vale ouro: O Capital lido aos vinte é um livro, lido aos quarenta é outro.",
      "Se travar num capítulo difícil, passa e volta depois. Livro não foge, espera.",
      "Grupo de estudo transforma leitura em militância: cada dúvida tua ajuda alguém a entender.",
      "Ler muito não é repetir muito: é comparar, duvidar e ligar o livro à rua.",
      "Biblioteca pública é instituição de classe: conhecimento emprestado de graça amedronta quem lucra com ignorância.",
      "O que você lê hoje aparece no teu jeito de argumentar amanhã. Cuidado com a dieta de conteúdo.",
      "Papel, PDF ou áudio: o formato não é o ponto, a constância é que forma leitor.",
      "Marx lia de tudo, de economia a teoria tola, pra poder desmontar cada uma. Amplitude é método.",
      "Se um livro te irritou, ótimo: escreve por quê. Discordância escrita é o começo da crítica.",
      "Ninguém termina a estante, e tá tudo bem: leitura é companheira de vida, não tarefa de fim de semana.",
      "Começa por biografia se teoria te assusta: história de vida arrasta pra teoria sozinha.",
      "Ler em voz alta em grupo é subestimado: a voz organiza a frase e a frase organiza a ideia.",
      "Um caderno de citações, uma página por livro, e em cinco anos você tem uma biblioteca de bolso.",
      "Marx lia com o jornal do dia na mesa. Teoria e atualidade se alimentam uma da outra.",
      "Se o livro é denso, divide em blocos de vinte páginas e discute com alguém. Bloco pequeno, meta certa.",
      "Revisar a anotação uma semana depois fixa mais que reler o capítulo. Ciência da memória a favor da militância.",
      "Livro com que você discorda vale ouro: escreve onde ele erra. Análise nasce de atrito.",
      "A biblioteca de casa cresce uma caixa por ano, e não é acúmulo, é depósito de futuro.",
      "Troca de livro entre camaradas é presente com juros de ideia.",
      "Se faltar tempo, dez minutos por dia viram um livro por mês. A matemática da constância."
    ],

    pdf: [
      "Por aqui os PDFs são compartilhados abertamente, do jeito que conhecimento deveria circular sempre.",
      "Se quiser material pra ler hoje, digita 'sortear pdf' que eu puxo um da coleção.",
      "Cada PDF aqui é acesso a um autor inteiro sem cartão de crédito no meio. Aproveita e espalha.",
      "Baixar, ler e passar pra frente: o ciclo mais produtivo da internet de camarada.",
      "O link dos livros tá na ficha de cada obra: entra nela e clica em Abrir PDF.",
      "Conhecimento travado em licença cara é privilégio; compartilhado, é patrimônio coletivo.",
      "Se faltar algum PDF que você procura, fala com o dono da estante que ele cadastra.",
      "Ler PDF no celular no ônibus é militância cotidiana, sem drama.",
      "Os PDFs daqui são de acesso livre, camarada, do jeito que a estante gosta.",
      "Se o link de algum PDF falhar, avisa o dono da estante que ele conserta.",
      "Baixar e espalhar é a melhor avaliação que uma estante como essa pode receber.",
      "Digitando sortear pdf, eu puxo um material aleatório da coleção pra você."
    ],

    revolucionarios: [
      "A história do comunismo é feita de gente comum virando extraordinária: costureira, ferrovieiro, professora, camponês.",
      "Nenhum revolucionário fez nada sozinho: sempre foi organização, base e coragem de muitos anônimos.",
      "Rosa, Lênin, Gramsci, Che, Sankara: linhagens diferentes, inimigo comum e lições que ainda treinam militância hoje.",
      "Revolução não é evento de uma noite, é processo longo de paciência, erro, aprendizado e decisão.",
      "Os nomes ficam famosos, mas a força sempre foi o coletivo sem sobrenome que segurou o movimento.",
      "Todo grande revolucionário foi antes um grande leitor. Coincidência? Não.",
      "Militância é servir: organizar fila, ler pro grupo, ensinar o vizinho, cuidar do comum.",
      "Os impérios têm museus e os revolucionários têm milhares de páginas escritas no exílio. Cada lado documentou sua verdade.",
      "Se você quer saber quem foi mais importante, a resposta honesta é: todos, no lugar e momento em que atuaram.",
      "Revolução também é feita de risada, música e amizade. Sem alegria, ninguém dura.",
      "A trajetória de cada um deles repete o mesmo padrão: estudar, organizar, cair, levantar, ensinar.",
      "Guardar a memória dos revolucionários é não deixar a burguesia escrever sozinha o dicionário da história.",
      "Leia biografia de revolucionário e vai notar o padrão: prisão, exílio, luto, e mesmo assim caderno aberto.",
      "Por cada líder famoso houve milhares de anônimos segurando as bases, escondendo fugitivo, imprimindo jornal na madrugada.",
      "As mulheres da clandestinidade foram às vezes correio, cofre, enfermeira e historiadora, e raramente aparecem no livro de foto.",
      "O que separa revolucionário de aventureiro é paciência com o povo: nenhum atalho substitui base organizada.",
      "A maioria dos grandes nomes morreu pobre, preso ou exilado. A riqueza da causa não era dinheiro, e isso diz tudo.",
      "Revolucionário sério estudava estatística, língua, medicina e história. O adjetivo sério é o diferencial.",
      "Cada país inventou sua forma própria de luta, do túnel ao jornal, do acampamento à universidade popular.",
      "A traição aparece em todas as biografias grandes. Aprender a identificar e seguir é parte do ofício.",
      "Revolução é longa, e quem não aprende a descansar também não aprende a durar. Isso está nos diários de todos eles.",
      "A memória dos revolucionários é disputada: pra burguesia, são demônios; pra nós, professores de coragem.",
      "Internacionalismo não era slogan: era passar fome junto de gente de outro continente por causa do mesmo inimigo.",
      "Muitos deles escreveram sobre amor, música e amizade nas cartas. A dureza da luta não apaga a doçura da pessoa.",
      "O que une todos: a convicção de que a história é feita por gente, e que gente se organiza.",
      "Se quiser começar por biografia, escolha alguém que te provoca curiosidade. Leitura por afinidade vira estudo por disciplina."
    ],

    rosa: [
      "Rosa Luxemburgo, teórica e dirigente da esquerda alemã, tinha um estilo que não se dobrava pra ninguém.",
      "Ela defendia liberdade de discussão dentro do socialismo: socialismo sem democracia, dizia, não é socialismo.",
      "O texto dela sobre acumulação de capital discutia a expansão imperialista com dados do mundo inteiro.",
      "Rosa criticou o voto dos créditos de guerra pela social-democracia alemã em 1914 e foi parar na prisão por isso.",
      "Da cadeia, escreveu cartas lindíssimas sobre esperança, pássaros e revolução. Rigor e poesia na mesma pessoa.",
      "O movimento dela, o espartaquismo, virou semente do comunismo alemão até a derrota de 1919.",
      "Assassinada em janeiro de 1919 junto com Karl Liebknecht, virou mártir de uma derrota que ainda ensina.",
      "A frase mais famosa dela é sobre liberdade sempre pra quem pensa diferente. Vale pra dentro e pra fora do movimento.",
      "Discutia com Lênin com respeito e firmeza: desacordo entre camaradas também se faz com argumento.",
      "Defendia a ação de massas espontânea e organizada juntas, contra fórmula de laboratório.",
      "Rosa nasceu em Zamosc, então parte da Polônia sob domínio russo, e aprendeu a ler em quatro línguas antes dos quinze.",
      "Por causa de um problema no quadril, ela passou a infância na cama e leu bibliotecas inteiras. A cama virou universidade.",
      "Estudou economia política em Zurique, com teses sobre a industrialização da Polônia. Acadêmica de primeiro nível e agitadora de primeiro time.",
      "Foi presa várias vezes e em uma delas escreveu sobre pássaros que cantavam na janela da prisão. Riqueza de espírito debaixo de grade.",
      "No panfleto de Junius, ela atacou a social-democracia alemã por apoiar a guerra. O texto circulou clandestino e virou peça de acusações judiciais.",
      "Rosa desconfiou cedo de organização sem democracia interna: pra ela, o erro é escola, e sem liberdade de crítica o partido apodrece.",
      "A frase dela sobre liberdade pra quem pensa diferente nasceu de uma crítica ao regime soviético dos primeiros anos. Amiga da revolução, crítica do método.",
      "Ela fundou com Liebknecht a Liga Espartaquista e depois o Partido Comunista da Alemanha, em dezembro de 1918. Fundadora em três meses de liberdade.",
      "Na insurreição de janeiro de 1919 em Berlim, ela escreveu no jornal vermelho até a última hora, escondida numa casa de operário.",
      "Assassinada em 15 de janeiro de 1919 e jogada num canal de Berlim, virou a mártir mais citada da esquerda europeia. A memória dela não afunda.",
      "A resposta dela ao 'a ordem reina em Berlim' do jornal burguês virou ironia de epitáfio: a ordem que reina é a do massacre.",
      "Rosa discutia com Lênin por carta e por texto, e discordava de métodos sem deixar de ser revolucionária. Divergência com conteúdo.",
      "Ela escreveu sobre opressão nacional com nuance rara: contra o império, contra o chauvinismo, a favor dos povos decidirem por si.",
      "O livro dela sobre acumulação de capital discute expansão imperialista e as raízes históricas do sistema. Academia com tinta de combate.",
      "Rosa ensinou economia política a operários em escolas do partido, explicando Marx com exemplo de feira, de fábrica, de aluguel.",
      "Ela gostava de botânica e desenhava flores nas cartas pra amigos. Cientista da natureza nos intervalos da revolução.",
      "Ela escreveu que a burguesia não faz oposição séria ao militarismo, porque o exército serve a ela. Coerência de classe em duas linhas.",
      "A imagem de Rosa com óculos, livro e voz firme é um retrato justo: teoria e ação na mesma mão."
    ],

    gramsci: [
      "Gramsci, fundador do partido comunista italiano, escreveu mais de mil páginas na prisão de Mussolini, com saúde quebrada e vontade intacta.",
      "Hegemonia é a ideia central dele: a classe dominante governa também com cultura, escola e senso comum, não só com polícia.",
      "Pra ele, a disputa no terreno cultural, a guerra de posição, é tão séria quanto a disputa econômica.",
      "Os Cadernos do Cárcere são uma universidade inteira em anotação de presidiário. Resiliência intelectual sem paralelo.",
      "O intelectual orgânico, na definição dele, serve à classe que produz, em vez de flutuar em torre de marfim.",
      "Transformar senso comum em bom senso é a tarefa de qualquer militância cultural séria.",
      "Morreu em 1937, logo depois de sair do regime de prisão, com a saúde desgastada pelos anos de prisão.",
      "Pessimismo da inteligência, otimismo da vontade: a fórmula dele pra analisar sem paralisar.",
      "Jornal, círculo de estudo e formação: os instrumentos dele são feitos pra construir contra-hegemonia no cotidiano.",
      "Para Gramsci, todo mundo pensa e organiza, logo todo mundo tem semente de intelectual. Democracia do saber.",
      "Gramsci nasceu na Sardenha, filho de funcionário público preso por questões administrativas, e conheceu a pobreza antes de conhecer o marxismo.",
      "Com uma perna deformada por raquitismo, ele cresceu ouvindo histórias do interior e escrevendo com humor de quem não tem medo.",
      "Em Turim, ele se formou em linguística e só depois virou jornalista operário. O estudo da língua influenciou tudo que ele escreveu sobre cultura.",
      "O jornal Ordine Nuovo, dirigido por ele e amigos, era feito pra os conselhos de fábrica de Turim lerem e debaterem no intervalo.",
      "Nas ocupações de fábrica de 1920 na Itália, ele apostou nos conselhos como gérmen de um Estado novo. Teoria escrita no meio da greve.",
      "Ele fundou o partido comunista italiano em 1921, num momento de cisões duras na esquerda europeia.",
      "Preso em 1926 por Mussolini, o procurador teria dito que precisava impedi-lo de pensar por vinte anos. Gramsci pensou por mais.",
      "Na prisão, ele escreveu com lápis em cadernos escolares, milhares de páginas, sobre tudo menos queixas.",
      "O conceito de hegemonia nasce da pergunta: por que o povo aceita o domínio? A resposta inclui escola, igreja, jornal, novelo de cultura.",
      "Ele distinguia guerra de manobra e guerra de posição: em alguns países, a batalha é longa, de trincheira cultural, antes de qualquer outra.",
      "A definição dele de Estado é ampla: coerção mais consentimento. Por isso a luta pelo consentimento é política de verdade.",
      "Sobre americanismo e fordismo, ele analisou a fábrica moderna como forma de vida inteira, não só de produção. Sociologia do consumidor avant la lettre.",
      "A esposa dele, Julia Schucht, ficou na União Soviética, e as cartas do cárcere aos filhos Delio e Giuliano são de quebrar o coração e erguer o ânimo.",
      "Ele leu o Risorgimento italiano como revolução passiva, feita de cima, sem o povo. Ferramenta pra pensar independências de todos os tempos.",
      "O texto dele sobre a questão meridional une terra, migração e intelectual. Um ensaio latino no coração da Europa.",
      "Morreu em 1937, logo depois de sair do regime de prisão, com a saúde destruída pela detenção. Tentaram impedi-lo de pensar e falharam.",
      "A fórmula dele, pessimismo da inteligência, otimismo da vontade, é hoje lema de todo trabalho de base sério.",
      "Gramsci é citado por sociólogos, educadores, cientistas políticos e militante de bairro. Poucos autores cruzam tantas pontes."
    ],

    trotsky: [
      "Trotsky organizou, junto com Lênin, a insurreição de outubro e comandou a defesa do novo Estado na guerra civil.",
      "A teoria da revolução permanente é dele: a luta não para em fronteira enquanto a desigualdade global existir.",
      "Escreveu análise forte sobre o fascismo como arma da burguesia em crise, alertando cedo na Alemanha dos anos 1930.",
      "Foi expulso, exilado e assassinado em 1940 no México, por ordem de Stalin. O preço da divergência.",
      "A História da Revolução Russa dele é obra literária e política ao mesmo tempo, lida até por adversários.",
      "Discutia com Lênin e depois com o rumo do Estado soviético com rigor de estratégia, sempre por escrito.",
      "O Exército Vermelho que ele organizou partiu de quase nada e segurou potências invasoras. Organização faz essa diferença.",
      "Defendia a internacional como horizonte permanente do socialismo, não bandeira de campanha.",
      "Nos textos sobre literatura, defendia liberdade de criação dentro do projeto revolucionário.",
      "Trotsky, como Rosa, virou lição de que divergência honesta custa caro e ainda assim é necessária.",
      "Trotsky organizou o primeiro soviete de São Petersburgo em 1905, aos 26 anos, e foi eleito seu presidente. Veterano cedo.",
      "Em 1917, ele presidiu o soviete de Petrogrado e dirigiu o Comitê Militar Revolucionário que deu o sinal da insurreição.",
      "Ele negociou em Brest-Litovsk uma paz dura e necessária, sabendo que o novo Estado precisava respirar antes de outra guerra.",
      "Como comissário de guerra, ele percorreu a frente num trem blindado com biblioteca e máquina de escrever, organizando tudo de dentro.",
      "Ele montou em meses um exército de nada, com velhos oficiais do czar ao lado de comissários operários. Engenharia militar de classe.",
      "O livro dele 'Literatura e Revolução' defende que a arte precisa de liberdade pra explorar o mundo novo. Política cultural de largo.",
      "'A revolução traída', escrito no exílio, analisa a burocratização do Estado soviético com frieza de patologista.",
      "Ele fundou a Quarta Internacional em 1938, convencido de que a Terceira estava engessada. Organizar oposição em exílio é trabalho de titã.",
      "O exílio dele passou por Turquia, França, Noruega e México. Nenhum país quis guardar por muito tempo o autor de outubro.",
      "No México, ele morou em casa de Diego Rivera e Frida Kahlo, com guarda na porta e debate na sala.",
      "Escreveu com precisão sobre a Alemanha dos anos 1930, avisando que o fascismo viria se a esquerda não se unisse.",
      "A crítica dele ao stalinismo não era saudade de nada: era alerta de socialista de que Estado que esmaga trabalhador trai a revolução.",
      "Ele formulou a frente única como método de unidade em ação, sem dissolver as bandeiras de cada partido. Tática que ainda é discutida.",
      "Assassinado com uma picareta em Coyoacán, ele ainda disputou com o agente antes de cair. Teimoso até na morte.",
      "Seu neto Esteban Volkov cuidou por décadas da casa-museu em Coyoacán. Memória familiar e política na mesma porta.",
      "Trotsky dizia que a história não perdoa atrasos. Frase que assusta e organiza ao mesmo tempo."
    ],

    fidel: [
      "Fidel Castro liderou, com o Movimento 26 de Julho, a revolução que venceu a ditadura de Batista em 1959.",
      "Discursava por horas e o povo ficava, porque falava de coisas reais: terra, saúde, alfabetização.",
      "Em 1961, Cuba declarou o caráter socialista da revolução. A partir daí, bloqueio, invasão e resistência viraram rotina.",
      "Sob Fidel, Cuba alfabetizou o país em um ano, com brigadas estudantis de livro na mochila.",
      "O sistema de saúde cubano, com médico no bairro mais distante, virou referência mundial e se espalhou em missões de solidariedade.",
      "A sobrevivência de Cuba ao bloqueio por mais de sessenta anos é caso de estudo em soberania teimosa.",
      "Fidel sobreviveu a centenas de atentados e a uma fila de presidentes americanos. Não era sorte, era organização.",
      "'A história me absolverá', o discurso de defesa dele em 1953, virou clássico da retórica revolucionária.",
      "Depois de 2006, passou o cargo e ainda escrevia reflexões pro jornal do país. Militância até o fim.",
      "Insistia no internacionalismo: mandou tropa contra o apartheid na África e médico pra onde o desastre batia.",
      "Pra quem duvida, os números de saúde e educação cubanos, comparados aos vizinhos, falam mais alto que editorial.",
      "Fidel mostrou na prática, perto dos Estados Unidos, que revolução anti-imperialista não é miragem.",
      "Fidel nasceu numa fazenda do oriente cubano, filho de fazendeiro, e estudou direito em Havana com causa de estudante e tese de reforma.",
      "O ataque ao quartel Moncada, em 26 de julho de 1953, terminou em derrota militar e vitória política: o discurso de defesa virou programa.",
      "No exílio no México, ele organizou com Che e outros a expedição do Granma, um iate pequeno demais pra tripulação e pra história.",
      "Dos que desembarcaram, restou pouco mais de uma dúzia na Sierra Maestra. Dessa semente saiu o Exército Rebelde.",
      "A primeira lei de reforma agrária, em 1959, cortou latifúndio e deu terra a quem trabalhava. Foi o ato que ganhou o ódio do grande proprietário.",
      "Em Playa Girón, em 1961, a invasão patrocinada de fora foi derrotada em três dias. O povo armado defendeu a ilha.",
      "Fidel declarou o caráter socialista da revolução num enterro de vítimas de bombardeio, com a cidade de luto. Coerência diante do ataque.",
      "Ele criou os comitês de bairro que organizaram vacinação, alfabetização e defesa civil. Estado presente até na esquina.",
      "O discurso dele na ONU em 1960 durou horas e virou clássico por citar dado e nome de vilarejo. Detalhe como arma retórica.",
      "Ele trocava cartas com escritores, cientistas e esportistas do mundo inteiro. Curioso por tudo, da vacina ao beisebol.",
      "Foi ele quem viu comandante no médico Che Guevara quando os outros viam um estrangeiro calado. Enxergar gente é arte de líder.",
      "Camilo Cienfuegos, o comandante popular, desapareceu num voo em 1959 e ficou no coração da ilha pra sempre.",
      "Na guerra de Angola, tropas cubanas enfrentaram o apartheid ao lado de africanos. Solidariedade que pagou caro e entrou pra história.",
      "Ele insistia: sem saúde pra todos, revolução é palavra vazia. Cuba provou com número de médico por habitante.",
      "Viveu 90 anos, viu gerações de inimigos passarem e seguiu escrevendo reflexões pro jornal. Longevidade militante.",
      "Dizia que o povo que critica e corrige é o povo que não perde a direção.",
      "Apesar do embargo e de décadas de pressão, Cuba mantém médicos em dezenas de países. Política externa de gente, não de petróleo.",
      "A memória de Fidel no carro aberto, braço erguido, com o povo na rua, é imagem de uma época inteira da América Latina."
    ],

    che: [
      "Che Guevara, médico argentino, virou comandante da revolução cubana e símbolo internacionalista do século.",
      "A viagem de moto pela América e a miséria que ele viu mudaram o rumo da vida dele. Viagem que virou biografia.",
      "'Guerra de guerrilha' é dele: manual tático que inspirou movimentos de libertação em continentes diferentes.",
      "Como ministro da indústria cubana, estudava planejamento, moral e trabalho voluntário. Revolucionário administrativo também.",
      "Morreu na Bolívia em 1967 tentando abrir frente revolucionária, com exército e agência estrangeira atrás dele.",
      "A frase mais famosa dele é até a vitória sempre. Curta, precisa, sem data de validade.",
      "O internacionalismo dele era prático: foi pra Congo e pra Bolívia, não ficou só no discurso.",
      "Critica o estímulo puramente material e apostava no trabalho voluntário como formação moral socialista.",
      "A carta de despedida ao Fidel é texto de desapego e compromisso, lido até hoje.",
      "O rosto dele virou o ícone mais reproduzido do planeta, ironia que ele provavelmente riria.",
      "Che gostava de xadrez, matemática e livro denso, e era severo consigo antes de ser com os outros.",
      "Como economista improvisado, defendia orçamento nacional integrado e formação técnica do proletariado cubano.",
      "Che nasceu em Rosário, na Argentina, com asma, e a doença o acompanhou em toda a vida, inclusive nas montanhas de Cuba.",
      "Aos 23 anos, ele ainda estudava medicina e guardava sonhos de viagem. A viagem de moto com Alberto Granado mudou tudo.",
      "No leprosário de São Pablo, na Amazônia peruana, ele e o amigo passaram semanas com os pacientes. A medicina virou política ali.",
      "Ele estava na Guatemala quando o golpe contra Árbenz, patrocinado de fora, derrubou o governo reformista. A lição ficou gravada.",
      "Na Sierra Maestra, ele montou hospital de campanha, escola pra camponeses e oficina de sandálias. Comandante que cuidava.",
      "Como presidente do Banco Nacional de Cuba, ele assinava as notas com o apelido Che. Assinatura de quem não se separa da luta.",
      "Na reunião de Punta del Este, em 1961, ele confrontou os Estados Unidos em texto e fala, com dado na mão. Diplomacia de exemplo.",
      "Estudava contabilidade à noite pra entender a economia que dirigia. Revolucionário com calculadora.",
      "Deixou cartas de despedida que foram lidas depois: uma pros pais, uma pros filhos, uma pra Fidel. Adeus escrito com dignidade.",
      "Defendia o trabalho voluntário como escola moral, e ele mesmo cortava cana nos fins de semana.",
      "A foto do guerrilheiro morto, divulgada como aviso, virou ícone de luta no mundo inteiro. A propaganda perdeu a conta.",
      "Escreveu que o revolucionário verdadeiro é guiado por grandes sentimentos de amor. Frase citada até por quem não gosta dele.",
      "Gostava de xadrez, leu Tolstói e Neruda, e entendia de fotografia como profissional amador sério.",
      "No Congo, ele tentou ajudar a luta local com discreta internacionalista e aprendeu com a derrota. Humildade tática.",
      "Escreveu o diário da Bolívia com análise dura das próprias dificuldades. Última aula de honestidade.",
      "Dizia que a vida é a coisa mais preciosa, e por isso entregar ela a uma causa justa vale mais. Paradoxo que ele vivia sem contradição.",
      "No Exército Rebelde, todos o chamavam Che pelo costume argentino de dizer che a cada frase. O apelido ficou pra história.",
      "É lido hoje em escolas, universidades e movimentos de todo o mundo. O médico virou símbolo, o símbolo virou livro."
    ],

    sankara: [
      "Thomas Sankara, o Che da África, liderou Burkina Faso de 1983 a 1987 com programa de dignidade e coragem.",
      "Trocou o nome Alto Volta por Burkina Faso, terra dos homens íntegros. Identidade também é política.",
      "Vacinou milhões de crianças, plantou milhões de árvores e alfabetizou em língua local. Quatro anos de governo com resultado de década.",
      "Mandou comprar carros de estado mais baratos e vender os Mercedes da frota antiga. O dinheiro foi pra vacina e escola.",
      "Proibiu mutilação genital e casamento forçado por lei, com campanha de esclarecimento. Lei com conversa de aldeia.",
      "Nomeou mulheres pra postos militares e governamentais, coisa raríssima no continente na época.",
      "Pedia que os homens assumissem tarefas de casa e cozinha, e falava isso em discurso oficial. O feminismo entrou no rádio nacional.",
      "Pediu ao país que comesse o que plantava, em vez de importar luxo. Soberania alimentar no prato.",
      "Plantou mais de dez milhões de árvores em poucos anos pra frear a desertificação do norte do país. Verde como política.",
      "Vacinou milhões de crianças em semanas, com brigada de porta em porta. Logística militar a serviço da vida.",
      "A fala dele mais repetida é sobre o imperialismo: o predador não perdoa a presa que se organiza.",
      "Criou comitês de defesa da revolução em vilarejo, com caderno de contas aberto na praça.",
      "Cortou privilégio do alto escalão e mandou a frota oficial servir serviço público.",
      "Dizia que o valor de um homem não está na conta bancária, está no que ele devolve ao povo.",
      "Morreu aos 37 anos, no golpe de 1987, e ainda é citado em movimentos de todo o continente.",
      "Chamou de falso desenvolvimento a economia que exporta matéria-prima e importa prestígio caro.",
      "O retrato dele simples, de bicicleta e sorriso, contradiz a ideia de que poder exige trono.",
      "Sankara era capitão do exército e tocava guitarra em reunião de amigos. Militar com violão e plano de país.",
      "Ele criou tribunais populares locais pra resolver disputa de terra e dívida sem advogado caro. Justiça de bairro.",
      "Ele proibiu mutilação genital e casamento forçado por lei, com campanha de esclarecimento. Lei com conversa de aldeia.",
      "Ele nomeou mulheres pra postos militares e governamentais, coisa raríssima no continente na época.",
      "Ele pedia que os homens assumissem tarefas de casa e cozinha, e falava isso em discurso oficial. O feminismo entrou no rádio nacional.",
      "Ele pediu ao país que comesse o que plantava, em vez de importar luxo. Soberania alimentar no prato.",
      "Ele plantou mais de dez milhões de árvores pra frear a desertificação do norte do país. Verde como política.",
      "Ele vacinou milhões de crianças em semanas, com brigada de porta em porta. Logística militar a serviço da vida.",
      "A fala dele mais repetida é sobre o imperialismo: o predador não perdoa a presa que se organiza.",
      "Ele criou comitês de defesa da revolução em vilarejo, com caderno de contas aberto na praça.",
      "Ele cortou privilégio do alto escalão e mandou a frota oficial servir serviço público.",
      "Ele dizia que o valor de um homem não está na conta bancária, está no que ele devolve ao povo.",
      "Ele morreu aos 37 anos, no golpe de 1987, e ainda é citado em movimentos do continente.",
      "Ele chamou de falso desenvolvimento a economia que exporta matéria-prima e importa prestígio caro.",
      "O retrato dele simples, de bicicleta e sorriso, contradiz a ideia de que poder exige trono."
    ],

    ho: [
      "Ho Chi Minh atravessou o Atlântico como cozinheiro de navio e viu o mundo de porão e convés antes de virar líder.",
      "Em 1919, ele mandou à Conferência de Versalhes um memorial pedindo direitos básicos ao povo vietnamita. Foi ignorado, e isso o levou ao comunismo.",
      "Foi um dos fundadores do partido comunista francês, em 1920, na seção de Tours.",
      "No jornal Le Paria, ele escreveu contra a colonização com sarcasmo e dado. Voz de colônia na imprensa do império.",
      "Viveu na China, na Tailândia e na União Soviética em anos de clandestinidade, e chegou a ser preso em Hong Kong.",
      "Na prisão, ele escreveu poemas em chinês clássico. O Diário na Prisão é livro de poesia feito atrás de grade.",
      "Em 1941, ele voltou ao país depois de trinta anos fora e fundou a frente Việt Minh numa caverna do norte.",
      "A declaração de independência de 2 de setembro de 1945 abre com a frase norte-americana sobre igualdade. O império não aceitou a citação.",
      "Escreveu cartas ao presidente americano pedindo reconhecimento do Vietnã e recebeu silêncio. História que explica o resto do século.",
      "Na vitória de Dien Bien Phu, em 1954, a guerrilha camponesa derrotou a potência colonial em batalha de colina e vala.",
      "Morava numa casa de palafita simples atrás do palácio presidencial, com mesa de trabalho e livros.",
      "As sandálias de borracha feitas de pneu, que ele usava, viraram símbolo do exército popular.",
      "Dizia que analfabeto é quem não sabe ler o próprio destino, e por isso mandou alfabetizar o país em campanha de massa.",
      "Pedia aos quadros que falassem língua de gente: nada de decreto rebuscado, fala clara pra camponês entender.",
      "Morreu em 1969, com o país ainda dividido, e o nome dele batizou a cidade que venceu em 1975.",
      "O povo o chamava de Tio Ho, Bác Hồ. Carinho de família pra um líder de guerra.",
      "Ho Chi Minh atravessou o Atlântico como cozinheiro de navio e viu o mundo de porão e convés antes de virar líder.",
      "Em 1919, ele mandou à Conferência de Versalhes um memorial pedindo direitos básicos ao povo vietnamita. Foi ignorado, e isso o levou ao comunismo.",
      "Foi um dos fundadores do partido comunista francês, em 1920, na seção de Tours.",
      "No jornal Le Paria, ele escreveu contra a colonização com sarcasmo e dado. Voz de colônia na imprensa do império.",
      "Viveu na China, na Tailândia e na União Soviética em anos de clandestinidade, e chegou a ser preso em Hong Kong.",
      "Na prisão, ele escreveu poemas em chinês clássico. O Diário na Prisão é livro de poesia feito atrás de grade.",
      "Em 1941, ele voltou ao país depois de trinta anos fora e fundou a frente Việt Minh numa caverna do norte.",
      "A declaração de independência de 2 de setembro de 1945 abre com a frase norte-americana sobre igualdade. O império não aceitou a citação.",
      "Escreveu cartas ao presidente americano pedindo reconhecimento do Vietnã e recebeu silêncio. História que explica o resto do século.",
      "Na vitória de Dien Bien Phu, em 1954, a guerrilha camponesa derrotou a potência colonial em batalha de colina e vala.",
      "Morava numa casa de palafita simples atrás do palácio presidencial, com mesa de trabalho e livros.",
      "As sandálias de borracha feitas de pneu, que ele usava, viraram símbolo do exército popular.",
      "Dizia que analfabeto é quem não sabe ler o próprio destino, e por isso mandou alfabetizar o país em campanha de massa.",
      "Pedia aos quadros que falassem língua de gente: nada de decreto rebuscado, fala clara pra camponês entender.",
      "Morreu em 1969, com o país ainda dividido, e o nome dele batizou a cidade que venceu em 1975.",
      "O povo o chamava de Tio Ho, Bác Hồ. Carinho de família pra um líder de guerra."
    ],

    mao: [
      "Mao Tsé-Tung liderou a revolução camponesa chinesa que venceu em 1949, mudando o rumo do país mais populoso do mundo.",
      "O Pequeno Livro Vermelho circulou pelo planeta e virou símbolo de uma época inteira.",
      "A China pós-1949 saiu do ciclo de fome e guerra e entrou em industrialização pesada com alfabetização em massa.",
      "O período de governo dele tem também erros e tragédias sérias, e o movimento comunista de hoje encara isso com crítica aberta, sem gaguejar.",
      "A estratégia de cercar as cidades a partir do campo foi inovação dele pra um país camponês.",
      "Escrevia poesia clássica chinesa e analisava estratégia com paciência de jogador de go.",
      "A Longa Marcha atravessou o país por um ano e transformou sobreviventes em quadros do partido.",
      "Estudar Mao hoje é estudar a maior mobilização camponesa da história, com acertos e lições duras junto.",
      "Mao nasceu numa aldeia de Hunan, filho de camponês, e disputou com o pai sobre estudo e trabalho antes de disputar com o império.",
      "Trabalhou como assistente na biblioteca de Pequim, onde conheceu Li Dazhao, que o apresentou ao marxismo. Emprego de estante que mudou a China.",
      "O relatório dele sobre o movimento camponês de Hunan, de 1927, é a base da estratégia chinesa de apoiar o campo.",
      "Na conferência de Zunyi, durante a Longa Marcha, ele ganhou a direção militar do partido e nunca mais largou o mapa.",
      "Os ensaios filosóficos dele, 'Sobre a prática' e 'Sobre a contradição', são aulas de método em linguagem simples.",
      "Guerra prolongada foi a resposta dele ao inimigo mais forte: tempo, território e apoio do povo.",
      "Mandava quadros pra zona rural aprenderem com o camponês. Inversão de gabinete.",
      "Escreveu que servir ao povo é o critério central de todo quadro revolucionário.",
      "Na Grande Marcha, ele atravessou montanha, rio e pântano com o partido em fuga, e essa saga virou mito fundador.",
      "Apoiou alfabetização em massa e medicina rural com médicos de aldeia treinados em pouco tempo.",
      "É um dos autores mais citados em estratégia, mesmo por quem não é de esquerda. Teoria de guerra com aplicação fora dela.",
      "A leitura séria dele exige separar acertos, erros e contexto. Historiador sério não escolhe fórmula pronta, lê com a balança na mão."
    ],

    kollontai: [
      "Alexandra Kollontai foi a primeira mulher a integrar um governo socialista, como comissária do povo na Rússia revolucionária.",
      "Defendia que o socialismo precisava transformar a família, o cuidado e o amor, não só a fábrica.",
      "Escreveu sobre moral e vida cotidiana com uma franqueza que escandalizou até aliados.",
      "Lutou dentro do partido por espaço real de mulheres na decisão, não em coro de apoio.",
      "Depois virou diplomata e foi a primeira mulher em posto de embaixada no mundo moderno. Trajetória completa.",
      "A análise dela sobre trabalho doméstico como questão econômica abriu pauta que hoje é central.",
      "Organizou creches e cozinhas coletivas na prática, não só no papel.",
      "Kollontai mostrou que revolução sem libertação das mulheres fica pela metade. Tese permanente.",
      "Kollontai estudou economia política na Suíça e escreveu sobre o trabalho feminino na indústria ainda jovem.",
      "Foi a primeira mulher ministra do mundo, chefiando a assistência pública no governo soviético de 1917.",
      "Ela organizou o jornal Rabotnitsa, A Mulher Trabalhadora, que levou teoria socialista a tecelãs, lavadeiras e costureiras.",
      "Defendia que a emancipação da mulher passa por creche, cozinha coletiva e salário igual, não por discurso de flores.",
      "O texto dela sobre as três gerações discute amor, trabalho e liberdade numa história de família. Ficção teórica de vanguarda.",
      "Ela criticou a burocracia que crescia no partido com a mesma força com que criticava o patriarcado. Coragem duas vezes.",
      "Na Oposição Operária, ela defendeu mais poder pra sindicato e pra base contra gestão de cima. Dissidência interna com programa.",
      "Escreveu que o amor novo seria livre de propriedade e de dependência econômica. Utopia concreta de 1920.",
      "Como diplomata em Estocolmo, ela negociou tratados e defendeu a paz quando poucos falavam nisso.",
      "Escreveu contos, cartas e teses com a mesma caneta: a vida íntima também é campo político, dizia.",
      "Kollontai avisou que sem creche e sem lida coletiva a mulher não ganha liberdade, só ganha segunda jornada.",
      "Defendia o divórcio fácil e o casamento por amor como conquistas, e via na propriedade a raiz do casamento antigo.",
      "A aposta dela: quando o cuidado vira responsabilidade de todos, a mulher deixa de ser serva doméstica. Tese que ainda espera o mundo.",
      "Morreu em 1952, em Moscou, com uma vida inteira entre revolução, diplomacia e escrita. Primeira de muitas."
    ],

    stalin: [
      "Stalin chefiou a industrialização forçada da URSS e a defesa na guerra contra o nazismo, papel histórico gigante e disputado.",
      "O período dele inclui repressões, purgações e prisões graves, e o movimento socialista de hoje reconhece isso com crítica séria, sem esconder da história.",
      "A discussão sobre Stalin divide historiadores de todo espectro. O caminho honesto é ler documentação dos dois lados e nunca aplaudir violência contra povo.",
      "As disputas de linha nos anos 1920 definiram o rumo soviético por décadas. História de partido é feita dessas viradas duras.",
      "Depois de 1956, com a crítica oficial ao culto da personalidade, o movimento mundial reavaliou abertamente esse período. Criticar faz parte da luta.",
      "Se alguém te pedir um herói sem mancha, desconfia. História real tem acertos, erros e lições, e é essa que a gente estuda.",
      "Stalin nasceu na Geórgia, filho de sapateiro, e estudou em seminário antes de virar revolucionário clandestino.",
      "O apelido Stalin, homem de aço, veio da imprensa clandestina, igual aos apelidos de Lênin e Trotsky. Nomes de guerra eram a assinatura da época.",
      "Ele organizou o comitê do partido no Cáucaso e passou anos entre prisões e exílios na Sibéria antes de 1917.",
      "Como secretário geral, transformou um cargo técnico em centro de poder. Lição de instituição: quem cuida dos nomes, cuida do jogo.",
      "A industrialização acelerada mudou o país em uma década, com custo humano enorme que a história segue debatendo.",
      "As repressões dos anos 1930 atingiram gente comum e quadros do próprio partido. Memória dolorosa que o movimento de hoje enfrenta sem disfarce.",
      "Na guerra, ele chefiou o país na maior invasão da história, e a vitória em Stalingrado virou símbolo mundial.",
      "Estudar esse período exige documentação dos dois lados e recusa de fórmula pronta, de santo ou demônio."
    ],

    allende: [
      "Salvador Allende, médico e presidente do Chile, foi o primeiro marxista eleito pelo voto no mundo ocidental, em 1970.",
      "Tentava construir socialismo pela via democrática: nacionalização do cobre, aumento de salário, leite pra criança.",
      "O programa de meio litro de leite por criança por dia virou símbolo do governo dele. Direito simples, memória eterna.",
      "Em 11 de setembro de 1973, golpe com apoio externo derrubou e matou Allende no palácio de La Moneda.",
      "O discurso final dele pela rádio Magallanes é um dos textos mais comoventes da história política latino-americana.",
      "Depois vieram Pinochet, tortura, desaparecidos e o laboratório neoliberal. Vítima e verdugo ficaram documentados.",
      "A lição chilena: as elites aceitam eleição só enquanto o resultado for o delas. Vale pro continente inteiro.",
      "O projeto de Allende ainda inspira quem acredita que socialismo pode vencer na urna e continuar vencendo depois dela.",
      "Allende era médico de formação e foi deputado, senador e ministro antes de presidente. Carreira completa antes da história.",
      "Disputou presidência três vezes antes de vencer em 1970. Teimosia de quem confia no povo.",
      "A nacionalização do cobre passou no congresso por unanimidade, algo raríssimo. O cobre chileno voltou a ser do chileno.",
      "O programa da Unidade Popular incluía reforma agrária, leite nas escolas e fábricas sob gestão social.",
      "Ele criou com Stafford Beer o projeto Cybersyn, um sistema de computadores pra coordenar fábricas. Tecnologia socialista em 1971.",
      "A pressão externa incluiu boicote econômico, financiamento de oposição e contratos de mídia. A guerra econômica veio antes da tanqueta.",
      "No tanquetazo de junho de 1973, ele enfrentou a primeira tentativa de golpe e sobreviveu com apoio de militares leais.",
      "No dia do golpe, ele se recusou a renunciar e a deixar o país. Ficou no palácio com os que ficaram.",
      "O discurso final dele pela rádio Magallanes é leitura obrigatória de dignidade política.",
      "Disse que tinha fé no Chile e na América Latina, mesmo com o palácio cercado. A frase atravessou a história.",
      "A viúva dele, Hortensia Bussi, seguiu na luta no exílio, e a família continua ligada à memória da Unidade Popular.",
      "Cinquenta anos depois, o Chile debatendo transformação ainda cita o nome dele em programa de governo."
    ],

    movimentos: [
      "Movimento dos trabalhadores sem terra mostra que reforma agrária se faz com acampamento, escola e produção, não só com decreto.",
      "Movimentos populares são escola de liderança: quem começa organizando fila termina negociando orçamento.",
      "Ocupação de prédio vazio não é bagunça, é resposta concreta à especulação que guarda casa de gente.",
      "Autogestão e cooperação popular são práticas de socialismo antes da vitória completa, treinando o futuro no presente.",
      "A força de qualquer movimento está na base que não desiste depois da primeira derrota.",
      "Quem zomba de movimento popular geralmente trabalha pro lado que tem lobby bem sucedido no congresso.",
      "Organização de bairro é água, luz, ônibus, creche. Política real começa nessa lista.",
      "Todo direito que existe hoje foi movimento ontem: jornada de oito horas, voto, aposentadoria. Repara no padrão."
    ],

    urss: [
      "A Revolução Russa de 1917 tirou o país da guerra imperial e colocou operários e camponeses no poder pela primeira vez em escala nacional.",
      "Os sovietes, conselhos eleitos de base, foram a invenção institucional daquele ano. Democracia de fábrica e trincheira.",
      "A União Soviética se industrializou em décadas, venceu a invasão nazista e projetou ciência e espaço, com custos humanos e políticos que a história debate até hoje.",
      "O planejamento levou o país de analfabetismo em massa a cosmonauta em uma geração. Resultado que nenhuma economia colonial de mercado fez.",
      "Debates internos sérios marcaram a trajetória soviética, da Nova Política Econômica às medidas duras. Estudar isso é estudar poder de verdade.",
      "Sputnik e Gagarin: nomes da fase em que a União Soviética virou referência de ciência pra quem sonhava além da terra.",
      "A vitória soviética em Stalingrado mudou o rumo da Segunda Guerra. Contribuição é fato, não opinião.",
      "A dissolução de 1991 veio com privatização selvagem que empobreceu milhões em poucos anos. Chamar isso de eficiência é desonestidade.",
      "Estudar a União Soviética de olho aberto, sem propaganda de nenhum lado, é dever de quem quer entender o século XX.",
      "A história soviética não é propaganda de vitrine nem lenda de terror: é a experiência mais documentada de tentativa de construir socialismo.",
      "Em 1917, os sovietes já existiam como conselhos de fábrica e soldado. A revolução deu a eles o poder de Estado.",
      "O decreto da terra, no primeiro dia, distribuiu latifúndio aos comitês camponeses. Lei escrita no ritmo da multidão.",
      "O decreto da paz pediu guerra sem anexação nem indenização, dirigido a todos os povos. Diplomacia nova em idioma velho.",
      "A campanha de liquidação do analfabetismo mobilizou professores, soldados e estudantes por décadas.",
      "A mulher soviética ganhou voto, divórcio e direito ao aborto nos primeiros anos, muito antes do ocidente rico.",
      "Os planos quinquenais construíram siderúrgicas em estepes vazias com mão de obra voluntária e estatística implacável.",
      "O cinema soviético, de Eisenstein a Vertov, reinventou a linguagem do filme. Revolução na tela também.",
      "A ciência soviética formou matemáticos, químicos e engenheiros espaciais de primeira linha mundial.",
      "A literatura soviética produziu obras que atravessam o século, com liberdade e censura disputando a mesma página.",
      "A vitória em Stalingrado custou perda enorme de vida e virou símbolo de resistência até hoje.",
      "A reconstrução pós-guerra levou décadas, com cidade inteira erguida em ritmo de emergência.",
      "O período pós-1956 tentou reformas e debates internos, com abre e fecha de liberdade.",
      "A perestroika tentou reformar de dentro e acabou abrindo caminho pro desmonte. Reforma sem base social é reforma que foge.",
      "A nostalgia da época soviética em ex-repúblicas é debate real nas ruas e nas urnas. História viva, não museu."
    ],

    liebknecht: [
      "Karl Liebknecht, filho de fundador do partido socialista alemão, virou o maior inimigo do militarismo dentro dele.",
      "Em 1907, ele publicou 'Militarismo e antimilitarismo' e foi processado por traição. O Estado confessou o medo.",
      "Em dezembro de 1914, ele foi o único deputado alemão a votar contra os créditos de guerra. Um voto contra um império.",
      "Gritou no parlamento que aquela era guerra de patrões. As câmaras ouviram e a história registrou.",
      "Fundou com Rosa a Liga Espartaquista e depois o Partido Comunista da Alemanha.",
      "Em novembro de 1918, ele proclamou a república socialista de um balcão em Berlim, horas antes da república de cima.",
      "Foi preso várias vezes e assassinado em janeiro de 1919, junto com Rosa, na mesma noite de terror.",
      "O pai dele, Wilhelm, foi amigo pessoal de Marx e Engels. Herança de família.",
      "Advogava pra operários presos em julgamentos políticos. Advogado de classe na prática.",
      "A memória dele e de Rosa é lembrada até hoje em Berlim, com marcha anual em janeiro."
    ],

    zetkin: [
      "Clara Zetkin foi a socialista que criou o Dia Internacional da Mulher, proposto em conferência de 1910, em Copenhague.",
      "Editou por mais de duas décadas o Die Gleichheit, o jornal das mulheres socialistas alemãs.",
      "Defendia que a emancipação da mulher é inseparável da emancipação da classe trabalhadora.",
      "Era contra o feminismo de classe alta, chamando de burguês o que lutava só por cadeira de diretoria.",
      "Lutou contra o militarismo alemão e pagou com exílio na União Soviética no fim da vida.",
      "Foi eleita deputada comunista e presidiu, por idade, a primeira sessão do parlamento de 1932.",
      "Morreu em Moscou, em 1933, cercada de respeito internacional do movimento.",
      "A data que ela propôs lembra greves de costureiras e manifestações de trabalhadoras pelo mundo.",
      "Escreveu sobre trabalho feminino, família e sindicato com estatística de época.",
      "Estudar Zetkin é estudar a base histórica do feminismo socialista, antes de virar agenda corporativa."
    ],

    connolly: [
      "James Connolly nasceu pobre em Edimburgo, filho de imigrantes irlandeses, e ainda adolescente se alistou e desertou do exército britânico.",
      "Fundou o Partido Socialista Republicano Irlandês em 1896, unindo na mesma bandeira independência e classe.",
      "A frase dele mais citada: a causa da Irlanda é a causa do trabalho, e a causa do trabalho é a causa da Irlanda.",
      "Nos Estados Unidos, ele militou com os IWW, os trabalhadores industriais do mundo, e voltou pra Irlanda com lição de organização de base.",
      "Na greve de Dublin de 1913, ele organizou o Exército Cidadão Irlandês pra defender piquete da polícia. Greve com guarda própria.",
      "Publicou o jornal Irish Worker e depois o Workers Republic, com humor feroz e dado econômico.",
      "Escreveu 'Labor in Irish History', mostrando que a luta nacional irlandesa sempre teve coração de classe.",
      "Em 1916, ele assinou a Proclama da Páscoa e comandou com Patrick Pearse a ocupação do correio central de Dublin.",
      "Se rendeu só quando ferido e cercado, e foi fuzilado sentado numa cadeira, pois não podia ficar de pé. O império não perdoa.",
      "Ele previa que sem socialismo a independência viraria troca de bandeira com mesmo patrão. Advertência lida até hoje na Irlanda.",
      "Escreveu que o socialismo não é credo religioso nem ateísmo, é questão de pão e poder. Pragmatismo de operário.",
      "A Dublin de hoje guarda estátua dele, e a memória de 1916 mistura republicanismo e socialismo na mesma placa."
    ],

    mariategui: [
      "José Carlos Mariátegui, o Amauta, é por muitos considerado o maior teórico marxista que a América do Sul já produziu.",
      "Perdeu uma perna por doença e escreveu de cadeira de rodas com mais energia que muitos andantes.",
      "Fundou a revista Amauta em 1926, que juntou marxismo, vanguarda artística e debate indígena nas mesmas páginas.",
      "Os sete ensaios de interpretação da realidade peruana, de 1928, são livro fundador das ciências sociais latino-americanas.",
      "Disse que não queria aplicar cópia de fórmula europeia, mas criar socialismo com herança própria do continente.",
      "O ensaio sobre o problema do indígena aponta a terra como raiz da questão, não a raça. Análise de classe sem apagar o povo.",
      "Estudou a comunidade camponesa andina, o ayllu, como base possível de socialismo. História pré-colonial lida com lente de classe.",
      "Fundou o Partido Socialista do Peru em 1928 e, em seguida, uma confederação de trabalhadores.",
      "Morreu em 1930, aos 36 anos, deixando o partido fundado e o debate aberto.",
      "Escreveu sobre literatura, religião, educação e processo histórico com a mesma clareza de jornalista.",
      "Dizia que o marxismo é método de análise, não receita de aplicação mecânica. Frase antídoto de dogma.",
      "Correspondia com intelectuais da Europa e da América e publicava o debate na revista pra todo mundo ler.",
      "A escola, pra ele, tinha de formar o povo na língua e na história próprias, não na cópia de Paris.",
      "É leitura obrigatória em ciências sociais andinas até hoje, de Peru a Bolívia a Equador."
    ],

    prestes: [
      "Luis Carlos Prestes, o Cavaleiro da Esperança, atravessou o Brasil com a Coluna Prestes marchando quase trinta mil quilômetros.",
      "A coluna era tenentismo em marcha: jovens oficiais contra a oligarquia, percorrendo o sertão de 1925 a 1927 sem ser capturada.",
      "Virou engenheiro civil e, anos depois, secretário geral do partido comunista brasileiro.",
      "Eleito deputado federal em 1945 com votação expressiva, viu o mandato cassado em 1948 com a ilegalização do partido.",
      "Preso em 1936, passou quase uma década na cadeia, com anos em cela isolada. Resistência física e mental impressionante.",
      "A esposa dele, Olga Benário, foi deportada pra Alemanha nazista pelo governo Vargas. Caso que virou símbolo de vergonha histórica.",
      "A filha com Olga, Anita Leocádia, nasceu na prisão e foi criada pela avó materna. O nome é homenagem a Anita Garibaldi.",
      "Escreveu cartas da prisão que circularam clandestinas entre militantes. Palavra de cadeia como combustível.",
      "Defendia reforma agrária, industrialização independente e defesa das riquezas nacionais. Programa de país, não de gabinete.",
      "Viveu até 1990, vendo o Brasil mudar de regime, de chapa e de economia. Um século em uma vida.",
      "A relação dele com o partido teve viradas e debates internos duros, como em toda história política longa.",
      "Foi torturado na prisão e mesmo assim se recusou a assinar nada contra o movimento. Firmeza que virou lenda.",
      "O apelido Cavaleiro da Esperança veio da crença popular de que a coluna levava mudança por onde passava.",
      "Estudar Prestes é estudar o Brasil de oligarquia, tenentismo, ditadura e redemocratização numa só trajetória."
    ],

    marighella: [
      "Carlos Marighella nasceu na Bahia, neto de africanos e italianos, e cresceu ouvindo história de família e de luta.",
      "Antes de militante, ele era poeta: publicou livro de poemas, com sensibilidade que surpreende quem só conhece o nome na história.",
      "Entrou no partido comunista jovem, foi deputado federal em 1946 e teve o mandato cassado em 1948 com a ilegalização.",
      "Passou anos preso e torturado na década de 1950, e das prisões saiu com convicção endurecida.",
      "Depois do golpe de 1964, ele rompeu com o partido e criou a Ação Libertadora Nacional pra resistir à ditadura.",
      "O manual de guerrilha urbana dele circulou o mundo e virou objeto de estudo e de debate até hoje.",
      "Organizou treinamento, rede de apoio e propaganda clandestina no coração da ditadura.",
      "Foi assassinado em novembro de 1969, numa emboscada na alameda Casa Branca, em São Paulo.",
      "A família dele seguiu na luta por memória e verdade, e o nome dele batiza ruas, escolas e prêmios.",
      "O filme sobre a vida dele, com Wagner Moura, devolveu o nome ao debate público do país.",
      "A filha dele escreveu sobre a infância sem o pai e sobre a luta por memória.",
      "Independente do debate sobre método, a história é clara: ele morreu resistindo a uma ditadura que perseguia, prendia e matava."
    ],

    olga: [
      "Olga Benário nasceu em Munique, em 1908, filha de família judia, e entrou na juventude comunista alemã ainda adolescente.",
      "Aos dezoito, organizou a fuga do companheiro Otto Braun da prisão de Moabit, um dos resgates mais famosos da Alemanha.",
      "Com a ascensão de Hitler, foi pra União Soviética estudar e formar quadros, e depois pro Brasil com missão política.",
      "Chegou ao Brasil em 1935, clandestina, com identidade falsa, acompanhando Prestes na organização do movimento.",
      "Presos em março de 1936, ela e Prestes foram separados: ele na cela, ela em solitária.",
      "Grávida na prisão, ela deu à luz Anita Leocádia na penitenciária, sob escolta.",
      "O governo Vargas a entregou à Gestapo num navio, separada do bebê recém-nascido. Caso que virou vergonha do regime.",
      "Na Alemanha, ela passou por prisões e acabou na câmara de gás de Bernburg, em 1942, com 34 anos.",
      "As cartas dela da prisão são leitura de quebrar o coração e erguer o ânimo, com amor a filha e a causa na mesma página.",
      "O filme Olga, de 2004, contou a história pro país inteiro.",
      "A filha dela, Anita Leocádia, virou historiadora e dedicou a vida a guardar a memória da mãe.",
      "Olga é símbolo de antifascismo, de internacionalismo e de coragem feminina na história do século XX."
    ],

    cabral: [
      "Amílcar Cabral, engenheiro agrônomo formado em Lisboa, liderou a luta de libertação da Guiné e Cabo Verde.",
      "Fundou o PAIGC em 1956 com o irmão Luís e poucos companheiros, começando de quase nada.",
      "O movimento dele virou referência de guerrilha eficiente, com zonas libertadas, escolas e hospitais próprios.",
      "Dizia que a luta de libertação é, antes de tudo, um ato de cultura. Frase central do pensamento africano moderno.",
      "A frase mais famosa dele: o povo não luta por ideias abstratas, luta por terra, por comida, por vida.",
      "Estudou sol, chuva e semente pra melhorar a agricultura da colônia antes da guerra. Ciência a serviço da libertação.",
      "Organizou congresso de quadros com crítica aberta de erro, mesmo em meio à guerra. Democracia interna em zona de combate.",
      "Avisou que o problema das classes dirigentes africanas depois da independência seria se afastar do povo. Profecia com nome e sobrenome.",
      "Foi assassinado em janeiro de 1973, em Conacri, meses antes da independência que ele preparou.",
      "A Guiné-Bissau declarou independência em 1973, e o mundo reconheceu a vitória do movimento que ele construiu.",
      "O irmão dele, Luís Cabral, virou o primeiro presidente do país livre.",
      "Escreveu sobre a unidade da Guiné e Cabo Verde, duas terras, um movimento.",
      "Dizia que pra a luta vencer é preciso dizer a verdade ao povo, sempre. Regra de ouro de militância.",
      "Cabral é estudado em academias militares e em movimentos sociais por igual. Referência rara."
    ],

    michel: [
      "Louise Michel, professora, poeta e comunarda, é uma das figuras mais amadas da história da França.",
      "Na Comuna de 1871, ela militou na União das Mulheres e na defesa da cidade, com fuzil e pena na mão.",
      "No julgamento da Comuna, ela pediu a morte pra si com a cabeça erguida, dizendo que não queria perdão.",
      "Foi deportada pra Nova Caledônia por sete anos, junto com outras comunardas.",
      "Na deportação, ela ensinou a ler e escrever aos kanaks, o povo indígena da ilha, e defendeu a revolta deles.",
      "Se apresentava como revolucionária do povo, sem se prender a partido, com coerência de caráter que ninguém discute.",
      "De volta à França, ela fez conferências pra plateias lotadas por toda a Europa.",
      "Escreveu memórias, poesia e conto, com humor afiado e compaixão rara.",
      "Defendia educação laica e gratuita como fundação da liberdade.",
      "A chamavam de Virgem Vermelha, apelido que ela detestava por rejeitar santificação de gente.",
      "Uma estação do metrô de Paris leva o nome dela até hoje.",
      "Dizia que a revolução não é feita de ódio, é feita de amor incomodado. Frase que resume a pessoa."
    ],

    davis: [
      "Angela Davis nasceu em 1944 no Alabama, no coração da segregação, e viu racismo de perto desde criança.",
      "Estudou filosofia com professores da escola de Frankfurt, na Alemanha, e voltou pros Estados Unidos com ferramenta crítica afiada.",
      "Entrou no partido comunista americano nos anos 1960 e nunca escondeu, mesmo quando custou emprego e liberdade.",
      "Foi demitida da universidade por ser comunista, e o caso virou batalha nacional por liberdade acadêmica.",
      "Em 1970, entrou na lista das pessoas mais procuradas do país e passou meses presa antes do julgamento.",
      "Em 1972, um júri a absolveu de todas as acusações. A campanha internacional por ela virou livro e canção.",
      "O livro dela 'Mulheres, raça e classe' é leitura fundadora do feminismo interseccional.",
      "Em 'As prisões estão obsoletas?', ela defende o fim do cárcere como resposta padrão da sociedade.",
      "Une raça, classe e gênero numa mesma análise, sem deixar nenhum lado de fora.",
      "É professora emérita e segue em conferência pelo mundo, com energia de militante de primeiro ano.",
      "O penteado dela virou símbolo de orgulho negro nos anos 1970, e ela conta com humor como isso virou imagem mundial.",
      "Dizia que a liberdade é uma luta constante, não um estado de coisas. Título de um dos livros dela.",
      "Critica o capitalismo carcerário: empresa lucrando com prisão é escravidão com contrato.",
      "É hoje uma das vozes mais citadas dos movimentos por direitos raciais no mundo."
    ],

    indica: [
      "Bora marcar tua próxima leitura! Já estou sortendo na estante.",
      "Indicação na mão, camarada! Se gostar, digita abrir com o nome que eu te levo pra ficha.",
      "Soltei um título pro teu humor de hoje. Se não bater, pede de novo que eu sorteio outro.",
      "Escolhi na estante pensando em quem quer começar. Começa leve e sobe de degrau.",
      "Aí vai sugestão de verdade, sem algoritmo de interesse comercial, só amor de biblioteca.",
      "Toda indicação minha sai do acervo real, que você pode abrir ou baixar na hora.",
      "Sorteando agora! Se não gostar, pede de novo que a estante é comprida.",
      "Vou escolher com carinho e explicar o porquê, promessa de cachorro.",
      "Indicação saindo do acervo real, sem propaganda e sem patrocínio.",
      "Aí vai! Se quiser outra área do conhecimento, é só falar."
    ],

    stats: [
      "Deixa eu abrir o caderno de contagem da estante pra você, camarada.",
      "Olhando os números da coleção agora, na minha máquina de rabiscos.",
      "Os dados da estante, direto do caderno, sem inflar número de seguidor.",
      "Aqui vai o retrato do acervo neste momento, sem filtro de vaidade.",
      "Contando na ponta do lápis, igual contabilidade honesta de militância."
    ],

    lendo: [
      "Consultando a bancada de leitura do momento, olha só.",
      "O que tá aberto na mesa agora, sem suspense:",
      "Farejando o marcador de página do momento, aqui está.",
      "Leitura do turno atual, direto do caderno:",
      "Bancada de hoje, camarada, servida na hora."
    ],

    busca: [
      "Garimpando na estante, achei isto aqui:",
      "Olha o que o índice devolveu pra essa busca:",
      "Encontrei no acervo, camarada:"
    ]
  };

  /* =========================================================
     PACOTES DE EXPANSÃO (futuras partes colam aqui)
     ========================================================= */
  var PACOTES = {};

  Object.keys(PACOTES).forEach(function (chave) {
    var alvo = chave.replace(/\d+$/, "");
    if (FALAS[alvo] && FALAS[alvo].length) {
      FALAS[alvo] = FALAS[alvo].concat(PACOTES[chave]);
    } else {
      FALAS[alvo] = PACOTES[chave];
    }
  });

  /* ----------------- CONFIGURAÇÃO RÁPIDA ----------------- */
  var SNP_CONFIG = {
    primeiraDicaSeg: 20,     // segundos até a primeira dica espontânea
    intervaloMin: 45,        // intervalo mínimo entre dicas espontâneas
    intervaloMax: 120,       // intervalo máximo
    autoFechaSeg: 12,        // segundos até o balão se fechar sozinho
    pausaAposCliqueSeg: 5,   // silêncio depois de qualquer clique/scroll do usuário
    cooldownGatilhoSeg: 30,  // intervalo mínimo entre dicas causadas por ações
    digitandoMs: 14,         // velocidade do efeito máquina de escrever (0 desliga)
    secoes: {                // hash da seção -> categoria de fala ao chegar nela
      acervo: "leitura"
      // adicione outras seções do seu site aqui, ex: lendo: "lendo"
    }
  };

  /* =====================================================
     FASE 1 — INTERFACE: balão de dica, chips e avatar
     ===================================================== */

  var SNP_CSS = `
  .snp-root{position:fixed!important;right:18px!important;bottom:18px!important;z-index:9998!important;display:flex!important;flex-direction:column!important;align-items:flex-end!important;gap:10px!important;width:auto!important;height:auto!important;background:transparent!important;border:0!important;padding:0!important;margin:0!important;font-family:inherit}
  .snp-balao{position:relative;max-width:320px;background:#f7f0df;color:#2b2320;border:2px solid #2b2320;border-radius:12px;box-shadow:5px 5px 0 rgba(43,35,32,.85);padding:10px 12px 8px;margin-right:22px}
  .snp-balao[hidden]{display:none!important}
  .snp-balao::after{content:"";position:absolute;bottom:-12px;right:26px;border-left:10px solid transparent;border-right:10px solid transparent;border-top:12px solid #2b2320}
  .snp-topo{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .snp-tag{font-size:.6rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.6}
  .snp-x{background:none;border:0;padding:0 4px;font-size:1rem;line-height:1;cursor:pointer;color:inherit;opacity:.6}
  .snp-x:hover{opacity:1}
  .snp-fala{margin:4px 0 8px;font-size:.9rem;line-height:1.5;white-space:pre-wrap}
  .snp-acoes{display:flex;justify-content:flex-end;gap:14px}
  .snp-acoes .text-link{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;border:0;background:none;cursor:pointer;opacity:.65;padding:0}
  .snp-acoes .text-link:hover{opacity:1}
  .snp-chips{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;max-width:310px}
  .snp-chip{font-family:inherit;font-size:.72rem;padding:4px 11px;border:1.5px solid #2b2320;border-radius:999px;background:#f7f0df;color:#2b2320;cursor:pointer;box-shadow:2px 2px 0 rgba(43,35,32,.55);transition:transform .12s ease,background .12s ease,color .12s ease}
  .snp-chip:hover{transform:translate(-1px,-1px);background:#2b2320;color:#f7f0df}
  .snp-avatar{position:static!important;background:none!important;border:0!important;padding:0!important;cursor:pointer;filter:drop-shadow(3px 4px 0 rgba(43,35,32,.35))}
  .snp-avatar img{width:78px;height:auto;display:block;transition:transform .15s ease}
  .snp-avatar:hover img{transform:translateY(-3px) rotate(-2deg)}
  .snp-avatar.snp-falando img{animation:snp-pulo .55s ease}
  @keyframes snp-pulo{0%{transform:translateY(0)}35%{transform:translateY(-9px) rotate(-3deg)}65%{transform:translateY(-2px)}100%{transform:translateY(0)}}
  .snp-reabrir{display:none;font-family:inherit;font-size:.72rem;padding:6px 12px;border:1.5px solid #2b2320;border-radius:999px;background:#f7f0df;color:#2b2320;cursor:pointer;box-shadow:2px 2px 0 rgba(43,35,32,.55)}
  .snp-root.oculto .snp-avatar,.snp-root.oculto .snp-chips,.snp-root.oculto .snp-balao{display:none!important}
  .snp-root.oculto .snp-reabrir{display:inline-block!important}
  @media (max-width:560px){.snp-balao{max-width:calc(100vw - 100px)}.snp-chips{max-width:calc(100vw - 100px)}.snp-avatar img{width:64px}}
  @media (prefers-reduced-motion: reduce){.snp-avatar img,.snp-chip{transition:none}.snp-avatar.snp-falando img{animation:none}}
  `;

  function injetarCss() {
    if (document.getElementById("snp-css")) return;
    var s = document.createElement("style");
    s.id = "snp-css";
    s.textContent = SNP_CSS;
    document.head.appendChild(s);
  }

  var SNP_MARKUP = `
  <div class="snoopy-assistente snp-root" id="snoopy-assistente" aria-label="Dicas do camarada">
    <button type="button" class="snoopy-reabrir snp-reabrir" id="snoopy-reabrir" aria-label="Mostrar o camarada">Mostrar camarada</button>
    <div class="snp-balao" id="snp-balao" role="status" aria-live="polite" hidden>
      <div class="snp-topo">
        <span class="snp-tag">Caderno do camarada</span>
        <button type="button" class="snp-x" id="snp-fechar" title="Fechar" aria-label="Fechar dica">&times;</button>
      </div>
      <p class="snp-fala" id="snp-fala"></p>
      <div class="snp-acoes">
        <button type="button" class="text-link" id="snp-outra">Outra dica</button>
        <button type="button" class="text-link" id="snp-ocultar">Ocultar por hoje</button>
      </div>
    </div>
    <div class="snp-chips" id="snp-chips" aria-label="Temas rápidos">
      <button type="button" class="snp-chip" data-tema="lenin">Lênin</button>
      <button type="button" class="snp-chip" data-tema="capital">O Capital</button>
      <button type="button" class="snp-chip" data-tema="liberal">Economia liberal</button>
      <button type="button" class="snp-chip" data-tema="proletaria">Proletariado</button>
      <button type="button" class="snp-chip" data-tema="revolucionarios">Revolucionários</button>
      <button type="button" class="snp-chip" data-tema="leitura">Dica de leitura</button>
      <button type="button" class="snp-chip" data-tema="indicar">Indicação</button>
    </div>
    <button type="button" class="snoopy-personagem snp-avatar" id="snoopy-avatar" title="Clique para outra dica" aria-label="Nova dica do camarada">
      <img src="https://i.imgur.com/Zxsdwoy.png" alt="Snoopy em ilustração retrô ao lado do caderno da biblioteca">
    </button>
  </div>`;

  function injetarMarkup() {
    if (document.getElementById("snoopy-assistente")) return;
    var bt = document.getElementById("back-top");
    if (bt && bt.insertAdjacentHTML) bt.insertAdjacentHTML("beforebegin", SNP_MARKUP);
    else document.body.insertAdjacentHTML("beforeend", SNP_MARKUP);
  }

  injetarCss();
  injetarMarkup();

  var wrap = document.getElementById("snoopy-assistente");
  var balao = document.getElementById("snp-balao");
  var falaEl = document.getElementById("snp-fala");
  var avatarBtn = document.getElementById("snoopy-avatar");
  var reabrirBtn = document.getElementById("snoopy-reabrir");
  var chipsBox = document.getElementById("snp-chips");
  if (!wrap || !balao || !falaEl) return;

  /* =====================================================
     FASE 2 — RITMO: fila sem repetição, agendador, etiqueta
     (memória da FASE 4 é declarada aqui porque a fila usa)
     ===================================================== */

  var preferePoucoMovimento =
    (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || false;

  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function sortearItem(lista) {
    if (!lista || !lista.length) return "";
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function embaralhar(lista) {
    var arr = lista.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  /* ---- memória local (FASE 4) ---- */
  var LS_VISITA = "snoopy_ultimaVisita";
  var LS_LENDO = "snoopy_ultimoLendo";
  var LS_OCULTO = "snoopy_ocultoAte";
  var LS_USADAS = "snoopy_usadas";
  var LS_AVISO = "snoopy_avisoNovoModo";

  function lsGet(chave) { try { return localStorage.getItem(chave); } catch (e) { return null; } }
  function lsSet(chave, valor) { try { localStorage.setItem(chave, valor); } catch (e) {} }

  function carregarUsadas() {
    try {
      var arr = JSON.parse(lsGet(LS_USADAS) || "[]");
      return Array.isArray(arr) ? arr.slice(-160) : [];
    } catch (e) { return []; }
  }

  var usadas = carregarUsadas();

  function marcarUsada(texto) {
    if (!texto) return;
    usadas.push(texto);
    if (usadas.length > 160) usadas.splice(0, usadas.length - 160);
    lsSet(LS_USADAS, JSON.stringify(usadas));
  }

  function dataHoje() { return new Date().toDateString(); }
  function estaOcultoHoje() { return lsGet(LS_OCULTO) === dataHoje(); }

  /* ---- fila sem repetição por categoria ---- */
  var filas = {};

  function proximaFala(categoria) {
    var banco = FALAS[categoria];
    if (!banco || !banco.length) return "";
    var fila = filas[categoria];
    if (!fila || !fila.length) {
      fila = embaralhar(banco);
      /* prioriza falas que o visitante ainda não viu em visitas anteriores */
      var novas = fila.filter(function (t) { return usadas.indexOf(t) === -1; });
      var velhas = fila.filter(function (t) { return usadas.indexOf(t) !== -1; });
      fila = novas.concat(velhas);
      filas[categoria] = fila;
    }
    var fala = fila.shift();
    marcarUsada(fala);
    return fala;
  }

  /* ---- rotação entre categorias ---- */
  var EXCLUIDAS_DA_ROTACAO = [
    "naoEntendi", "defesa", "ajuda", "saudacoes", "despedida",
    "agradecer", "elogio", "busca", "stats", "lendo", "pdf", "indica", "sobreMim"
  ];

  function categoriasElegiveis() {
    return embaralhar(Object.keys(FALAS).filter(function (k) {
      return EXCLUIDAS_DA_ROTACAO.indexOf(k) === -1 && FALAS[k] && FALAS[k].length;
    }));
  }

  var categoriasRotacao = categoriasElegiveis();
  var posCategoria = 0;
  var contagemEspontanea = 0;
  var ultimaDinamica = "";

  /* falas dinâmicas montadas com dados reais do acervo */
  function gerarFrasesEspontaneas() {
    var frases = (FALAS.espontaneas || []).slice();
    var total = acervo.length;
    var lidos = acervo.filter(function (b) { return b.status === "Lido"; }).length;
    var lendoList = acervo.filter(function (b) { return b.status === "Lendo"; });
    var pdfList = acervo.filter(function (b) { return b.pdf && String(b.pdf).trim(); });

    if (total > 0) {
      frases.push("Já passamos de " + total + " " + pluralFn(total, "obra", "obras") +
        " na estante, com " + lidos + " " + pluralFn(lidos, "lida", "lidas") + ". Estudo não tira férias.");
    }
    if (lendoList.length > 0) {
      var atual = lendoList[0];
      frases.push("Na bancada agora tá " + atual.title +
        (atual.author ? " (" + atual.author + ")" : "") + ". Leitura afiada pra não deixar passar nada.");
    }
    if (pdfList.length > 0) {
      var ex = sortearItem(pdfList);
      frases.push("Conhecimento trancado é privilégio burguês. Tem " + pdfList.length + " " +
        pluralFn(pdfList.length, "obra com PDF", "obras com PDF") + " na mão, tipo " + ex.title + ".");
    }
    return frases;
  }

  function falaDinamica() {
    var frases = gerarFrasesEspontaneas();
    if (!frases.length) return "";
    for (var t = 0; t < 4; t++) {
      var f = sortearItem(frases);
      if (f !== ultimaDinamica) { ultimaDinamica = f; return f; }
    }
    return frases[0];
  }

  function proximaEspontanea() {
    contagemEspontanea++;
    /* a cada 3 dicas, 1 vem dos dados reais do acervo */
    if (contagemEspontanea % 3 === 1) {
      var din = falaDinamica();
      if (din) return din;
    }
    for (var t = 0; t < categoriasRotacao.length; t++) {
      var cat = categoriasRotacao[posCategoria % categoriasRotacao.length];
      posCategoria++;
      if (FALAS[cat] && FALAS[cat].length) return proximaFala(cat);
    }
    return sortearItem(FALAS.espontaneas || ["Bora ler, camarada."]);
  }

  /* ---- mostrar / fechar o balão ---- */
  var fechaTimer = null;
  var digitandoTimer = null;
  var usuarioOcultou = false;
  var ultimaInteracaoEm = Date.now();
  var cooldowns = {};

  function limparTimers() {
    if (fechaTimer) { clearTimeout(fechaTimer); fechaTimer = null; }
    if (digitandoTimer) { clearInterval(digitandoTimer); digitandoTimer = null; }
  }

  function digitando(texto) {
    falaEl.textContent = "";
    if (!SNP_CONFIG.digitandoMs || preferePoucoMovimento || texto.length > 240) {
      falaEl.textContent = texto;
      return;
    }
    var i = 0;
    digitandoTimer = setInterval(function () {
      i += 2;
      falaEl.textContent = texto.slice(0, i);
      if (i >= texto.length && digitandoTimer) {
        clearInterval(digitandoTimer);
        digitandoTimer = null;
      }
    }, SNP_CONFIG.digitandoMs);
  }

  function pularAvatar() {
    if (!avatarBtn) return;
    avatarBtn.classList.remove("snp-falando");
    void avatarBtn.offsetWidth; /* reinicia a animação */
    avatarBtn.classList.add("snp-falando");
    setTimeout(function () { avatarBtn.classList.remove("snp-falando"); }, 600);
  }

  function mostrarFala(texto, opts) {
    opts = opts || {};
    if (!texto) return;
    if (usuarioOcultou) return;
    if (document.visibilityState === "hidden") return; /* não fala com a aba escondida */
    limparTimers();
    balao.hidden = false;
    digitando(texto);
    pularAvatar();
    fechaTimer = setTimeout(fecharBalao, (opts.tempo || SNP_CONFIG.autoFechaSeg) * 1000);
  }

  function fecharBalao() {
    balao.hidden = true;
  }

  function podeAgora(chave, segundos) {
    var agora = Date.now();
    if (cooldowns[chave] && (agora - cooldowns[chave]) < segundos * 1000) return false;
    cooldowns[chave] = agora;
    return true;
  }

  /* etiqueta: clique/scroll/tecla = usuário ocupado, o agendador espera */
  ["click", "scroll", "keydown", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, function () { ultimaInteracaoEm = Date.now(); },
      { passive: true, capture: true });
  });

  function setOculto(valor) {
    usuarioOcultou = valor;
    wrap.classList.toggle("oculto", valor);
    var bt = document.getElementById("back-top");
    if (bt) bt.classList.toggle("snoopy-hidden-pos", valor);
    if (valor && reabrirBtn) reabrirBtn.focus();
  }

  /* ---- agendador: o coração do modo Clippy ---- */
  function intervaloAleatorio() {
    return SNP_CONFIG.intervaloMin +
      Math.floor(Math.random() * (SNP_CONFIG.intervaloMax - SNP_CONFIG.intervaloMin + 1));
  }

  var segundosParaProxima = SNP_CONFIG.primeiraDicaSeg;

  setInterval(function () {
    if (usuarioOcultou) return;
    if (document.visibilityState === "hidden") return;   /* pausa com a aba escondida */
    if (!balao.hidden) return;                           /* espera o balão atual fechar */
    if (Date.now() - ultimaInteracaoEm < SNP_CONFIG.pausaAposCliqueSeg * 1000) return;
    segundosParaProxima--;
    if (segundosParaProxima <= 0) {
      segundosParaProxima = intervaloAleatorio();
      mostrarFala(proximaEspontanea());
    }
  }, 1000);

  /* =====================================================
     FASE 3 — GATILHOS: o Snoopy reage ao que você faz
     ===================================================== */

  function resolverLivro(arg) {
    if (arg && typeof arg === "object" && arg.title) return arg;
    if (typeof arg === "number" && acervo[arg]) return acervo[arg];
    return null;
  }

  /* 1) Abriu a ficha de um livro: comenta e recomenda pelos tags */
  function falaSobreLivro(book) {
    var tags = [];
    try { tags = getBookTagsFn(book) || []; } catch (e) { tags = []; }

    if (tags.length) {
      var relacionados = [];
      for (var i = 0; i < acervo.length && relacionados.length < 2; i++) {
        var b = acervo[i];
        if (!b.title || b.title === book.title) continue;
        var tb = [];
        try { tb = getBookTagsFn(b) || []; } catch (e2) {}
        var temComum = tb.some(function (t) { return tags.indexOf(t) !== -1; });
        if (temComum) relacionados.push(b.title);
      }
      if (relacionados.length && Math.random() < 0.65) {
        return "Repara: " + book.title + " conversa direto com " + relacionados.join(" e ") +
          ". A estante gosta quando os livros se encontram.";
      }
    }
    if (book.pdf && String(book.pdf).trim()) {
      return "Essa aí tem PDF liberado na ficha, camarada. Conhecimento circulando de graça, como deve ser.";
    }
    return proximaFala("leitura");
  }

  /* Embrulha a openBook do script principal: o site continua
     funcionando igual, o Snoopy só entra na conversa depois. */
  if (typeof openBookFn === "function") {
    window.openBook = function (book) {
      try { openBookFn.apply(null, arguments); } catch (e) {}
      var alvo = resolverLivro(book);
      if (!alvo || !podeAgora("livro", SNP_CONFIG.cooldownGatilhoSeg)) return;
      setTimeout(function () {
        mostrarFala(falaSobreLivro(alvo), { tempo: 16 });
      }, 1800);
    };
  }

  /* 2) Digitou no campo de busca: comenta o resultado */
  var inputBusca = document.getElementById("search");
  if (inputBusca) {
    var timerBusca = null;
    inputBusca.addEventListener("input", function () {
      clearTimeout(timerBusca);
      var termo = String(inputBusca.value || "").trim();
      if (termo.length < 3) return;
      timerBusca = setTimeout(function () {
        if (!podeAgora("busca", SNP_CONFIG.cooldownGatilhoSeg)) return;
        var achados = buscarNoAcervo(normalizar(termo));
        if (!achados.length) return;
        var nomes = achados.slice(0, 3).map(function (b) {
          return b.title + (b.author ? " (" + b.author + ")" : "");
        }).join("; ");
        mostrarFala(sortearItem(FALAS.busca || ["Achei isto na estante:"]) +
          " Achei " + achados.length + " " + pluralFn(achados.length, "obra", "obras") +
          " com '" + termo + "': " + nomes + ".", { tempo: 15 });
      }, 1600);
    });
  }

  function buscarNoAcervo(termoNorm) {
    if (!termoNorm || termoNorm.length < 2) return [];
    return acervo.filter(function (b) {
      var blob = normalizar(
        (b.title || "") + " " + (b.author || "") + " " + (b.category || "") + " " +
        (b.series || "") + " " + (getBookTagsFn(b) || []).join(" ")
      );
      return blob.indexOf(termoNorm) !== -1;
    });
  }

  /* 3) Trocou de seção (configure SNP_CONFIG.secoes com os hash do seu site) */
  window.addEventListener("hashchange", function () {
    var id = location.hash.replace("#", "");
    var tema = SNP_CONFIG.secoes[id];
    if (!tema || !FALAS[tema]) return;
    if (!podeAgora("secao", SNP_CONFIG.cooldownGatilhoSeg)) return;
    setTimeout(function () { mostrarFala(proximaFala(tema)); }, 1500);
  });

  /* 4) Clicou num link de PDF */
  document.addEventListener("click", function (e) {
    var alvo = e.target;
    var a = alvo && alvo.closest ? alvo.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/\.pdf(\?|#|$)/i.test(href) && href.indexOf("dropbox") === -1) return;
    if (!podeAgora("pdf", 90)) return;
    setTimeout(function () {
      mostrarFala("Baixou um PDF? Espalha pra um camarada depois. Baixar, ler e passar adiante é o ciclo que mantém a estante viva.", { tempo: 14 });
    }, 2500);
  }, true);

  /* =====================================================
     CHIPS (botões de tema) E BOTÕES DO BALÃO
     ===================================================== */

  function indicarLivro() {
    var aLer = acervo.filter(function (b) { return b.status === "A ler"; });
    var pool = aLer.length ? aLer : acervo;
    if (!pool.length) { mostrarFala("A estante tá vazia ainda, camarada."); return; }
    var escolhido = sortearItem(pool);
    mostrarFala("Indicação na mão, camarada: " + escolhido.title +
      (escolhido.author ? ", de " + escolhido.author : "") +
      ". Ficha aberta pra você conferir.", { tempo: 16 });
    if (typeof openBookFn === "function") {
      try { openBookFn(escolhido); } catch (e) {}
    }
  }

  if (chipsBox) {
    chipsBox.querySelectorAll(".snp-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var tema = chip.dataset.tema;
        if (tema === "indicar") { indicarLivro(); return; }
        if (FALAS[tema] && FALAS[tema].length) {
          mostrarFala(proximaFala(tema), { tempo: 16 });
        }
      });
    });
  }

  var fecharBtn = document.getElementById("snp-fechar");
  if (fecharBtn) fecharBtn.addEventListener("click", fecharBalao);

  var outraBtn = document.getElementById("snp-outra");
  if (outraBtn) outraBtn.addEventListener("click", function () {
    mostrarFala(proximaEspontanea(), { tempo: 16 });
  });

  var ocultarBtn = document.getElementById("snp-ocultar");
  if (ocultarBtn) ocultarBtn.addEventListener("click", function () {
    fecharBalao();
    lsSet(LS_OCULTO, dataHoje());
    setOculto(true);
  });

  if (reabrirBtn) reabrirBtn.addEventListener("click", function () {
    lsSet(LS_OCULTO, "");
    setOculto(false);
    mostrarFala(proximaEspontanea(), { tempo: 14 });
  });

  if (avatarBtn) avatarBtn.addEventListener("click", function () {
    mostrarFala(proximaEspontanea(), { tempo: 14 });
  });

  /* =====================================================
     FASE 4 — MEMÓRIA: boas-vindas de volta + aviso de novidade
     ===================================================== */

  function boasVindas() {
    if (estaOcultoHoje()) { setOculto(true); return; }

    var agora = Date.now();
    var ultima = Number(lsGet(LS_VISITA) || 0);
    var lendoAnterior = (lsGet(LS_LENDO) || "").split("|").filter(Boolean);

    lsSet(LS_VISITA, String(agora));
    var lendoAgora = acervo.filter(function (b) { return b.status === "Lendo"; })
      .map(function (b) { return b.title; });
    lsSet(LS_LENDO, lendoAgora.join("|"));

    var diasFora = ultima ? (agora - ultima) / 86400000 : -1;

    if (diasFora >= 2 && lendoAnterior.length) {
      setTimeout(function () {
        mostrarFala("Camarada de volta! Da última visita a bancada tinha: " + lendoAnterior[0] +
          ". Leitura esfriada não: continua de onde parou.", { tempo: 16 });
      }, 1400);
    } else if (diasFora >= 2 || diasFora === -1) {
      setTimeout(function () { mostrarFala(proximaFala("saudacoes"), { tempo: 14 }); }, 1200);
    } else {
      /* voltou no mesmo dia: deixa o agendador falar na hora dele */
      segundosParaProxima = Math.min(segundosParaProxima, 25);
    }

    /* aviso de novo comportamento, uma vez só na vida */
    if (!lsGet(LS_AVISO)) {
      lsSet(LS_AVISO, "1");
      setTimeout(function () {
        mostrarFala("Novidade, camarada: agora eu apareço por conta própria, com dica, sugestão e comentário sobre o que você anda fazendo na estante. Os botões de tema continuam aí embaixo.", { tempo: 16 });
      }, diasFora >= 2 ? 12000 : 9000);
    }
  }

  /* =====================================================
     API PÚBLICA (mantém o contrato antigo + extensões)
     ===================================================== */

  window.refreshSnoopyTips = function () {
    filas = {};
    usadas = carregarUsadas();
    categoriasRotacao = categoriasElegiveis();
    posCategoria = 0;
    contagemEspontanea = 0;
    segundosParaProxima = SNP_CONFIG.primeiraDicaSeg;
  };

  /* permite o script principal disparar dicas: snoopyDica("texto") */
  window.snoopyDica = function (texto, tempo) {
    mostrarFala(texto, { tempo: tempo || SNP_CONFIG.autoFechaSeg });
  };

  /* ---------- LIGA O TUDO ---------- */
  boasVindas();
})();