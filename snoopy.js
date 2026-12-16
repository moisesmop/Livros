/* =====================================================================
   Snoopy Assistente Retrô — MODO CLIPPY (balão de dicas contextuais)
   Usa as MESMAS classes do layout original (o visual vem do seu CSS).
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
     BANCO DE FALAS (INFORMAÇÕES, FRASES E ANÁLISES)
     ========================================================= */
  var FALAS = {

    saudacoes: [
      "Marx escreveu que os filósofos só interpretaram o mundo de diferentes maneiras, e que a questão é transformá-lo.",
      "Lênin dizia que sem teoria revolucionária não dá pra ter movimento revolucionário.",
      "No Manifesto Comunista, Marx e Engels resumem que a história até aqui é a história das lutas de classes.",
      "Rosa Luxemburgo falava que a liberdade é sempre a liberdade de quem pensa diferente.",
      "Gramsci tinha aquela ideia de juntar o pessimismo da inteligência com o otimismo da vontade.",
      "A frase de pedir o impossível sendo realista virou marca do Maio de 68 e de muita gente na esquerda.",
      "A ideia de que solidariedade é a ternura dos povos aparece muito nas lutas da América Latina.",
      "Fidel falava que o dever de todo revolucionário é fazer a revolução na prática.",
      "Che Guevara dizia que é preciso endurecer sem perder a ternura jamais.",
      "Em 1916, Lênin escreveu que o imperialismo é a fase superior do capitalismo.",
      "Na Primeira Internacional ficou a ideia de que a libertação dos trabalhadores tem que ser feita pelos próprios trabalhadores.",
      "Uma boa teoria costuma ser a coisa mais prática que existe na hora de entender o que tá acontecendo."
    ],

    espontaneas: [
      "Trabalhadores de todos os países, uni-vos é como fecha o Manifesto Comunista de 1848.",
      "Marx e Engels escreveram que tudo que é sólido se desmancha no ar, falando de como o mercado mexe com tudo.",
      "Marx dizia que a história se repete, primeiro como tragédia e depois como farsa.",
      "Em O Capital, Marx compara o capital a trabalho morto que só ganha vida sugando trabalho vivo.",
      "Marx chamava a religião de suspiro da criatura oprimida, o coração de um mundo sem coração.",
      "No Manifesto, quem não tem nada a perder a não ser as cadeias tem um mundo inteiro pra ganhar.",
      "Lênin insistia em olhar a realidade como ela é de verdade, não como a gente gostaria que fosse.",
      "A escola e a educação podem ajudar a libertar ou só ensinar a obedecer, dependendo de quem organiza.",
      "Amílcar Cabral dizia que a luta de libertação é, antes de mais nada, um ato de cultura.",
      "Cabral lembrava que o povo luta por comida, terra, vida melhor e paz, não por ideia solta no ar.",
      "Frantz Fanon apontava que o colonialismo não manda só no presente, ele mexe até no jeito como o povo vê o próprio passado.",
      "Rosa Luxemburgo defendia a democracia junto com o socialismo, sem separar os dois.",
      "Che Guevara escreveu que a revolução verdadeira é guiada por grandes sentimentos de amor.",
      "Che também falava que se o presente é de luta, o futuro pertence a quem luta.",
      "Coragem na militância quase nunca é não sentir medo, é seguir mesmo sentindo medo porque a causa importa.",
      "No feminismo socialista aparece muito a ideia de que quem é oprimido não ganha liberdade de presente, conquista.",
      "A Comuna de Paris, em 1871, durou pouco mais de dois meses e teve mandatos revogáveis, salário de operário e separação entre Igreja e Estado.",
      "Em 1917, os bolcheviques resumiram o momento com paz, terra e pão, e todo o poder pros sovietes.",
      "Thomas Sankara mudou o nome do país de Alto Volta pra Burkina Faso, terra das pessoas íntegras, e fez campanhas fortes de vacina, árvores e alfabetização.",
      "José Carlos Mariátegui publicou em 1928 os Sete ensaios sobre o Peru, juntando marxismo, terra e povos indígenas.",
      "Alexandra Kollontai entrou no primeiro governo soviético em 1917 e defendia creches e cozinhas coletivas pra aliviar o trabalho doméstico.",
      "Clara Zetkin propôs em 1910, em Copenhague, um dia internacional de luta das mulheres trabalhadoras.",
      "Em 1945, Ho Chi Minh escreveu a Declaração de Independência do Vietnã puxando ideias de igualdade e liberdade pra cobrar os países coloniais.",
      "Salvador Allende foi eleito presidente do Chile em 1970 pela Unidade Popular e encampou o cobre junto com programas de leite pras crianças.",
      "Mais-valia é a diferença entre o valor que o trabalhador produz e o salário que ele recebe, que é de onde sai o lucro.",
      "Fetiche da mercadoria é quando a gente olha um produto pronto e esquece as pessoas e o trabalho que fizeram aquilo existir.",
      "Acumulação primitiva é o processo histórico violento, com cercamentos e pilhagem, que jogou gente sem terra no mercado de trabalho.",
      "Gramsci usava hegemonia pra explicar que quem manda também molda ideias, escola, mídia e senso comum.",
      "Guerra de posição, em Gramsci, é o trabalho paciente de construir base, cultura e organização no dia a dia.",
      "Internacionalismo é entender que o trabalhador de um país tem mais em comum com o de outro do que com o patrão."
    ],

    sobreMim: [
      "Aqui é só um fichário local da estante que vai soltando citações, dados e notas conforme você mexe na página.",
      "Tudo isso roda direto no navegador, sem mandar dado teu pra lugar nenhum.",
      "Os assuntos daqui giram em torno de teoria comunista, história operária, anti-imperialismo e os livros do catálogo."
    ],

    despedida: [
      "A luta continua por aí, e a estante fica aqui guardando o que você marcou.",
      "Cada leitura que você faz soma no repertório daqui pra frente."
    ],

    agradecer: [
      "Ler ajuda a clarear muita coisa, e a estante segue aberta.",
      "Estudar também faz parte de se organizar."
    ],

    elogio: [
      "Ideia boa só cresce quando circula.",
      "Persistência faz diferença quando o caminho é longo."
    ],

    defesa: [
      "Aqui ficam só citações, história e informações do catálogo.",
      "O acervo continua disponível pra você olhar no seu ritmo."
    ],

    ajuda: [
      "Você pode buscar por título, autor ou tag, ou filtrar por status e categoria na estante."
    ],

    naoEntendi: [
      "Não achei nada disso nesse trecho. Tenta buscar por Marx, Lênin, Rosa, Gramsci, imperialismo, mais-valia ou algum autor.",
      "O foco daqui é teoria comunista, movimentos revolucionários, crítica ao liberalismo e os livros da estante."
    ],

    lenin: [
      "Em Que fazer? (1902), Lênin escreveu que sem teoria revolucionária não existe movimento revolucionário.",
      "Em O Estado e a revolução (1917), Lênin diz que a liberdade no capitalismo continua parecida com a das antigas repúblicas escravistas: liberdade pros donos.",
      "Lênin definiu o imperialismo como a fase do capitalismo em que os monopólios e o capital financeiro tomam a frente.",
      "Uma das ideias centrais de Lênin é fazer análise concreta da situação concreta, em vez de repetir fórmula pronta.",
      "O Estado e a revolução (1917) trata do papel do Estado na luta de classes e analisa os sovietes e a Comuna de Paris.",
      "Em O imperialismo, fase superior do capitalismo (1916), ele mostra como bancos, indústrias grandes e disputa de territórios se ligam.",
      "Nas Teses de Abril (1917), Lênin defendeu avançar da derrubada do czarismo pro poder dos sovietes."
    ],

    marx: [
      "Marx escreveu nas Teses sobre Feuerbach que os filósofos só interpretaram o mundo, e que o desafio é transformá-lo.",
      "Em O 18 de Brumário, Marx lembra que as pessoas fazem a própria história, mas não nas condições que elas bem entendem.",
      "No prefácio de 1859, Marx explica que a vida material e social das pessoas molda a consciência delas.",
      "A frase de cada um segundo suas capacidades e pra cada um segundo suas necessidades vem da Crítica ao programa de Gotha (1875).",
      "Em O Capital, Marx escreve que o capital surge pingando sangue e lama por todos os lados.",
      "Marx passou anos no Museu Britânico, em Londres, lendo relatórios de fábrica, dados e livros de economia pra escrever O Capital."
    ],

    engels: [
      "No Anti-Dühring, Engels escreve que a liberdade não é fugir das leis da natureza, mas entender como elas funcionam.",
      "Engels argumentou que o trabalho teve papel decisivo na formação do ser humano.",
      "Em A situação da classe trabalhadora na Inglaterra (1845), Engels registrou de perto como viviam e trabalhavam os operários em Manchester.",
      "Em A origem da família, da propriedade privada e do Estado (1884), Engels liga propriedade privada, família e Estado."
    ],

    capital: [
      "O Capital começa dizendo que a riqueza das sociedades capitalistas aparece como uma imensa coleção de mercadorias.",
      "Na lógica de Marx, o lucro passa pela força de trabalho, que consegue criar mais valor do que custa pra ser mantida.",
      "O Livro I de O Capital foca na produção, o Livro II na circulação e o Livro III no lucro, nos juros e na renda da terra.",
      "No capítulo sobre jornada de trabalho, Marx reúne relatos e leis sobre horas de trabalho e exploração infantil."
    ],

    manifesto: [
      "O Manifesto Comunista começa dizendo que um espectro ronda a Europa, o espectro do comunismo.",
      "Logo no começo, o Manifesto afirma que a história até então foi a história das lutas de classes.",
      "O Manifesto fala de como o capitalismo mexe em tudo e faz o que parecia sólido se desmanchar no ar.",
      "Escrito por Marx e Engels pra Liga dos Comunistas em 1848, o Manifesto resume a crítica ao capitalismo e a organização dos trabalhadores."
    ],

    comuna: [
      "Sobre a Comuna de Paris, Marx escreveu que ela devia ser um corpo de trabalho, decidindo e executando ao mesmo tempo, e não só um parlamento de discurso.",
      "A Comuna de Paris, em 1871, foi a primeira experiência longa de governo operário, com cargos revogáveis e salário equiparado ao de trabalhador.",
      "Durante a Comuna, operários e artistas criaram cooperativas e defenderam escola pública laica e gratuita.",
      "A repressão de maio de 1871, chamada de Semana Sangrenta, esmagou a Comuna e deixou lições profundas pro movimento operário."
    ],

    liberal: [
      "O liberalismo econômico aposta que o mercado se ajusta sozinho, mas na prática costuma deixar concentração de renda e crises no caminho.",
      "Em momentos de crise, políticas de austeridade costumam apertar serviço público e gasto social enquanto protegem outros interesses.",
      "A crítica marxista ao liberalismo aponta que falar em liberdade de contrato esconde a desigualdade entre quem tem capital e quem só tem o próprio trabalho."
    ],

    proletaria: [
      "Numa economia voltada pros trabalhadores, a prioridade sai do lucro puro e vai pra moradia, saúde, comida, transporte e educação.",
      "Cooperativas, fábricas recuperadas e planejamento popular tentam dar mais voz a quem faz o trabalho acontecer."
    ],

    alienacao: [
      "Nos Manuscritos de 1844, Marx fala da alienação como esse estranhamento em que o trabalhador não se reconhece no que produz nem no ritmo imposto.",
      "Quando o trabalho vira só obrigação sem sentido ou sem escolha, ele pesa muito mais do que deveria."
    ],

    lutaDeClasses: [
      "A história de toda sociedade até hoje é a história das lutas de classes, como diz o Manifesto de 1848.",
      "Coisas como jornada menor, férias, sindicato e aposentadoria vieram de pressão coletiva e disputa de interesses."
    ],

    imperialismo: [
      "Lênin analisou o imperialismo mostrando o peso dos monopólios, dos grandes bancos, da exportação de capital e da disputa por territórios e matérias-primas.",
      "Na América Latina, na África e na Ásia, as lutas anti-imperialistas misturam soberania, terra e controle das riquezas do país."
    ],

    trabalho: [
      "Na tradição do valor-trabalho, é o trabalho humano que gera a maior parte da riqueza que circula na sociedade.",
      "Reduzir a jornada sem cortar salário sempre esteve entre as bandeiras clássicas de quem trabalha."
    ],

    desigualdade: [
      "Quando muita riqueza fica concentrada na mão de pouca gente, fica claro que isso é resultado de escolhas econômicas e políticas, não de mágica."
    ],

    educacao: [
      "Gramsci via a escola como um espaço importante onde se formam visões de mundo e quadros da sociedade.",
      "Abrir o acesso a livro, ciência e pensamento crítico ajuda muita gente a não engolir qualquer história pronta."
    ],

    saude: [
      "Encarar a saúde como direito de todo mundo e serviço público bate de frente com a ideia de transformar doença e cuidado em negócio."
    ],

    moradia: [
      "A disputa entre tratar moradia como direito básico ou como ativo financeiro aparece todo dia nas cidades."
    ],

    sindicato: [
      "Muita gente chama sindicato de escola de luta porque é ali que os trabalhadores aprendem a se juntar e negociar de forma coletiva."
    ],

    feminismo: [
      "Alexandra Kollontai defendia que a libertação das mulheres passa por dividir o trabalho doméstico e criar serviços coletivos, como creches e cozinhas.",
      "Clara Zetkin ligou a luta das mulheres trabalhadoras à organização da classe trabalhadora e à oposição à guerra e ao fascismo."
    ],

    racismo: [
      "O racismo se mistura com a história da escravidão e da colonização e aparece até hoje no emprego, na renda, na moradia e no acesso a direitos."
    ],

    ambiente: [
      "A crítica ambiental ligada ao socialismo aponta que não dá pra sustentar lucro infinito num planeta que tem limites físicos."
    ],

    leitura: [
      "Ler um livro bom vira quase uma conversa, principalmente quando você anota, questiona e liga o texto com o que vê em volta.",
      "Marcar ideias, voltar num capítulo difícil e comparar autores ajuda muito mais do que passar o olho correndo."
    ],

    pdf: [
      "Ter PDF disponível facilita muito estudar, trocar material e ler sem depender de pagar caro por cada arquivo."
    ],

    revolucionarios: [
      "Tem uma comparação famosa que diz que revolução não é fruta madura que cai sozinha, precisa de organização pra acontecer.",
      "Nas histórias de militância, a firmeza costuma andar junto com a ligação com as pessoas comuns."
    ],

    rosa: [
      "Rosa Luxemburgo escreveu que a liberdade é sempre a liberdade de quem pensa de outro jeito.",
      "A expressão socialismo ou barbárie ficou muito conhecida nos textos de Rosa Luxemburgo durante a Primeira Guerra.",
      "Entre os livros de Rosa Luxemburgo estão Reforma ou revolução?, Acumulação do capital e Greve de massas, partido e sindicatos."
    ],

    gramsci: [
      "Em L'Ordine Nuovo, Gramsci escreveu sobre estudar com inteligência e agir com entusiasmo.",
      "Nos Cadernos do cárcere, ficou famosa a frase de ser pessimista pela inteligência e otimista pela vontade.",
      "Gramsci escreveu cerca de três mil páginas nos cadernos da prisão, falando de hegemonia, Estado, cultura e educação."
    ],

    trotsky: [
      "Na História da Revolução Russa, Trotsky descreve a revolução como o momento em que as massas entram direto na decisão do próprio destino.",
      "A revolução permanente, na formulação de Trotsky, aponta que em países de desenvolvimento tardio o proletariado acaba tendo que assumir tarefas que a burguesia não leva até o fim."
    ],

    fidel: [
      "A história me absolverá ficou marcado como o encerramento da defesa de Fidel Castro após o ataque ao quartel Moncada, em 1953.",
      "Na tradição da revolução cubana, sempre se insistiu que mudança de verdade exige luta, sacrifício e persistência no dia a dia."
    ],

    che: [
      "Hasta la victoria siempre ficou famoso na carta de despedida de Che Guevara, em 1965.",
      "Costumam atribuir a Che a frase de que se você consegue sentir indignação diante de qualquer injustiça no mundo, então somos companheiros.",
      "Em O socialismo e o homem em Cuba (1965), Che escreveu que o revolucionário verdadeiro é guiado por grandes sentimentos de amor."
    ],

    sankara: [
      "Thomas Sankara dizia que não existe desenvolvimento de verdade sem a participação das mulheres.",
      "Também aparece muito nos discursos de Sankara a ideia de que quem não se rebela contra a própria submissão acaba aceitando virar escravo.",
      "Sankara criticou a dívida externa como forma de dominação e incentivou a produção local de comida em Burkina Faso."
    ],

    ho: [
      "Ho Chi Minh colocava a independência e a liberdade acima de tudo na luta do Vietnã.",
      "Há uma frase muito associada a Ho Chi Minh que diz que plantar árvore rende por dez anos, e formar gente rende por cem."
    ],

    mao: [
      "Mao Tsé-Tung resumiu o método de investigação com a frase de que sem investigar não se tem direito de falar.",
      "Servir ao povo virou uma das ideias mais repetidas nos textos de Mao sobre a relação com camponeses e trabalhadores."
    ],

    kollontai: [
      "Em A situação social da mulher (1921), Alexandra Kollontai analisou o peso do trabalho doméstico e a importância de serviços coletivos."
    ],

    stalin: [
      "O período de Stalin na URSS junta industrialização rápida, vitória na Segunda Guerra Mundial e episódios duros de repressão e perseguição política."
    ],

    allende: [
      "No discurso de 11 de setembro de 1973, Salvador Allende disse ter fé no Chile e no seu destino, mesmo no meio do golpe."
    ],

    movimentos: [
      "Organização costuma ser o que dá força de verdade quando muita gente se junta por uma mesma pauta."
    ],

    urss: [
      "A Revolução de Outubro de 1917 criou o primeiro Estado soviético, mudou profundamente a terra, a indústria e a sociedade russa e durou até 1991."
    ],

    liebknecht: [
      "Durante a Primeira Guerra Mundial, Karl Liebknecht ficou conhecido por dizer que o principal inimigo estava dentro do próprio país."
    ],

    zetkin: [
      "Clara Zetkin passou décadas na imprensa socialista voltada às mulheres e na organização internacional das trabalhadoras."
    ],

    connolly: [
      "James Connolly dizia que a causa do trabalho é a causa da Irlanda e que a causa da Irlanda é a causa do trabalho."
    ],

    mariategui: [
      "José Carlos Mariátegui escreveu que o socialismo na América Latina não deve ser só cópia ou imitação, mas criação própria."
    ],

    prestes: [
      "Entre 1925 e 1927, a Coluna Prestes rodou cerca de 25 mil quilômetros pelo interior do Brasil enfrentando as oligarquias da época."
    ],

    marighella: [
      "Carlos Marighella começou na militância no PCB nos anos 1940 e, depois de 1964, fundou a ALN na resistência armada contra a ditadura."
    ],

    olga: [
      "Olga Benário Prestes militou na Alemanha e no Brasil, foi deportada pelo governo Vargas em 1936 e morreu em Bernburg em 1942."
    ],

    cabral: [
      "Amílcar Cabral pedia pra não esconder nada, não contar mentira, não inventar vitória falsa e não mentir pra si mesmo."
    ],

    michel: [
      "Louise Michel participou da Comuna de Paris de 1871 e continuou militando e dando aulas depois do exílio na Nova Caledônia."
    ],

    davis: [
      "Angela Davis tem uma frase muito conhecida dizendo que já não aceita as coisas que não pode mudar, e sim que está mudando as coisas que não pode aceitar."
    ],

    statusLido: [
      "Mais um título marcado como lido na estante. Bom ritmo de leitura.",
      "Marcado como lido. Guardar as ideias principais ajuda a não deixar o livro virar só título riscado."
    ],

    statusLendo: [
      "Passou pra lendo. Esse é o momento bom pra ir marcando trechos e dúvidas.",
      "Marcado como lendo na estante."
    ],

    statusALer: [
      "Entrou na fila de a ler. A estante vai segurando a vez dele.",
      "Marcado como a ler no catálogo."
    ],

    indica: [
      "Um título que apareceu agora no catálogo:",
      "Uma opção que saiu do acervo:"
    ],

    stats: [
      "Os números do catálogo agora estão assim:",
      "Dá uma olhada no resumo do acervo:"
    ],

    lendo: [
      "Tá marcado como lendo na estante:",
      "Na lista de leitura atual do catálogo:"
    ],

    busca: [
      "O que bateu com a busca no acervo:",
      "Achei isso no catálogo:"
    ]
  };

  /* Trilhas de leitura conectadas por assunto/título */
  var TRILHAS_LEITURA = [
    {
      rx: /\b(manifesto|comunista)\b/,
      sugestao: "Depois do Manifesto, costuma fazer sentido ir pra O Capital ou pra textos sobre a Comuna de Paris e a luta de classes."
    },
    {
      rx: /\b(que fazer|tese de abril|estado e a revolucao|imperialismo)\b/,
      sugestao: "Na linha de Lênin, ler O Estado e a revolução junto com O imperialismo ajuda a juntar organização e disputa global."
    },
    {
      rx: /\b(capital|mais valia|mercadoria)\b/,
      sugestao: "Em O Capital, ir devagar nos primeiros capítulos sobre mercadoria e jornada de trabalho já muda bastante a leitura do dia a dia."
    },
    {
      rx: /\b(cadernos do carcere|hegemonia|intelectual)\b/,
      sugestao: "As notas de Gramsci ganham força quando cruzadas com história da educação, imprensa e cultura popular."
    },
    {
      rx: /\b(mulher|feminis|kollontai|zetkin|angela davis)\b/,
      sugestao: "Cruzar gênero, raça e classe costuma abrir leituras que dão conta do trabalho real e da história social completa."
    }
  ];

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
    primeiraDicaSeg: 8,
    intervaloMin: 18,
    intervaloMax: 38,
    autoFechaSeg: 11,
    pausaAposCliqueSeg: 3,
    cooldownGatilhoSeg: 7,
    digitandoMs: 12,
    secoes: { acervo: "leitura" }
  };

  /* ---------- CSS mínimo + estados visuais do Snoopy ---------- */
  function injetarCss() {
    if (document.getElementById("snp-css")) return;
    var s = document.createElement("style");
    s.id = "snp-css";
    s.textContent = [
      "#snoopy-balao.snoopy-balao--fechado{display:none!important}",
      ".snoopy-personagem.snp-falando img{animation:snp-pulo .55s ease}",
      ".snoopy-personagem.snp-estado-leitura img{filter:contrast(1.04)}",
      ".snoopy-personagem.snp-estado-citacao img{transform:rotate(-1.5deg)}",
      ".snoopy-personagem.snp-estado-alerta img{transform:scale(1.03)}",
      ".snoopy-personagem.snp-estado-calmo img{opacity:.96}",
      ".snp-link-livro{display:inline;background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}",
      "@keyframes snp-pulo{0%{transform:translateY(0)}35%{transform:translateY(-9px) rotate(-3deg)}65%{transform:translateY(-2px)}100%{transform:translateY(0)}}",
      "@media (prefers-reduced-motion:reduce){.snoopy-personagem.snp-falando img{animation:none}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  /* ---------- MARKUP (classes originais do seu layout) ---------- */
  var SNP_MARKUP = `
  <div class="snoopy-assistente" id="snoopy-assistente" aria-label="Dicas da biblioteca">
    <button type="button" class="snoopy-reabrir" id="snoopy-reabrir" aria-label="Mostrar assistente da biblioteca">
      Mostrar estante
    </button>
    <div class="snoopy-balao snoopy-balao--fechado" id="snoopy-balao">
      <div class="snoopy-balao-topo">
        <span class="snoopy-balao-tag">Fichário da estante</span>
        <button type="button" class="text-link" id="snoopy-fechar" title="Fechar">&times;</button>
      </div>
      <div class="snoopy-chat-log" id="snoopy-chat-log" role="log" aria-live="polite" aria-atomic="false">
        <div class="snoopy-msg snoopy-msg--bot" id="snoopy-fala"></div>
      </div>
      <div class="snoopy-balao-acoes">
        <button type="button" class="text-link" id="snoopy-proxima">Outra nota</button>
        <button type="button" class="text-link" id="snoopy-ocultar">Ocultar</button>
      </div>
    </div>
    <button type="button" class="snoopy-personagem snp-estado-calmo" id="snoopy-avatar" title="Próxima nota" aria-label="Próxima nota do fichário">
      <img src="https://i.imgur.com/Zxsdwoy.png" alt="Snoopy em ilustração retrô ao lado do fichário da biblioteca">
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
  var balao = document.getElementById("snoopy-balao");
  var falaEl = document.getElementById("snoopy-fala");
  var avatarBtn = document.getElementById("snoopy-avatar");
  var reabrirBtn = document.getElementById("snoopy-reabrir");
  if (!wrap || !balao || !falaEl) return;

  /* =====================================================
     RITMO: fila sem repetição, agendador, memória
     ===================================================== */

  var preferePoucoMovimento =
    (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || false;

  var livrosAbertosNaSessao = [];
  var inicioSessaoEm = Date.now();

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

  /* ---- memória local ---- */
  var LS_VISITA = "snoopy_ultimaVisita";
  var LS_LENDO = "snoopy_ultimoLendo";
  var LS_STATUS = "snoopy_mapaStatus";
  var LS_OCULTO = "snoopy_ocultoAte";
  var LS_USADAS = "snoopy_usadas";

  function lsGet(chave) { try { return localStorage.getItem(chave); } catch (e) { return null; } }
  function lsSet(chave, valor) { try { localStorage.setItem(chave, valor); } catch (e) {} }

  function carregarUsadas() {
    try {
      var arr = JSON.parse(lsGet(LS_USADAS) || "[]");
      return Array.isArray(arr) ? arr.slice(-180) : [];
    } catch (e) { return []; }
  }

  var usadas = carregarUsadas();

  function marcarUsada(texto) {
    if (!texto) return;
    usadas.push(texto);
    if (usadas.length > 180) usadas.splice(0, usadas.length - 180);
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
    "agradecer", "elogio", "busca", "stats", "lendo", "pdf", "indica", "sobreMim",
    "statusLido", "statusLendo", "statusALer"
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

  function gerarFrasesEspontaneas() {
    var frases = (FALAS.espontaneas || []).slice();
    var total = acervo.length;
    var lidos = acervo.filter(function (b) { return b.status === "Lido"; }).length;
    var lendoList = acervo.filter(function (b) { return b.status === "Lendo"; });
    var pdfList = acervo.filter(function (b) { return b.pdf && String(b.pdf).trim(); });

    if (total > 0) {
      frases.push("Tem " + total + " " + pluralFn(total, "obra", "obras") +
        " no catálogo, com " + lidos + " " + pluralFn(lidos, "marcada como lida", "marcadas como lidas") + ".");
    }
    if (lendoList.length > 0) {
      var atual = lendoList[0];
      frases.push("Tá marcado como lendo agora: " + atual.title +
        (atual.author ? ", de " + atual.author : "") + ".");
    }
    if (pdfList.length > 0) {
      var ex = sortearItem(pdfList);
      frases.push("Há " + pdfList.length + " " +
        pluralFn(pdfList.length, "obra com PDF disponível", "obras com PDF disponíveis") +
        ", tipo " + ex.title + ".");
    }
    if (livrosAbertosNaSessao.length >= 3) {
      frases.push("Você já abriu " + livrosAbertosNaSessao.length +
        " fichas nesta visita, passando por " + livrosAbertosNaSessao.slice(-2).join(" e ") + ".");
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
    if (contagemEspontanea % 2 === 1) {
      var din = falaDinamica();
      if (din) return din;
    }
    for (var t = 0; t < categoriasRotacao.length; t++) {
      var cat = categoriasRotacao[posCategoria % categoriasRotacao.length];
      posCategoria++;
      if (FALAS[cat] && FALAS[cat].length) return proximaFala(cat);
    }
    return sortearItem(FALAS.espontaneas || ["Sem teoria revolucionária não dá pra ter movimento revolucionário, como dizia Lênin."]);
  }

  /* ---- mostrar / fechar o balão + estados visuais ---- */
  var fechaTimer = null;
  var digitandoTimer = null;
  var usuarioOcultou = false;
  var ultimaInteracaoEm = Date.now();
  var cooldowns = {};

  function aplicarEstadoAvatar(estado) {
    if (!avatarBtn) return;
    avatarBtn.classList.remove("snp-estado-leitura", "snp-estado-citacao", "snp-estado-alerta", "snp-estado-calmo");
    avatarBtn.classList.add(estado || "snp-estado-calmo");
  }

  function limparTimers() {
    if (fechaTimer) { clearTimeout(fechaTimer); fechaTimer = null; }
    if (digitandoTimer) { clearInterval(digitandoTimer); digitandoTimer = null; }
  }

  function renderizarConteudoFala(alvoEl, conteudo) {
    alvoEl.textContent = "";
    if (!conteudo || typeof conteudo === "string") {
      alvoEl.textContent = conteudo || "";
      return;
    }
    if (conteudo.prefixo) alvoEl.appendChild(document.createTextNode(conteudo.prefixo));
    if (conteudo.livroLink) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "snp-link-livro";
      btn.textContent = conteudo.livroLink;
      btn.addEventListener("click", function () {
        var obj = resolverLivro(conteudo.livroLink);
        if (obj && typeof openBookFn === "function") {
          try { openBookFn(obj); } catch (e) {}
        }
      });
      alvoEl.appendChild(btn);
    }
    if (conteudo.sufixo) alvoEl.appendChild(document.createTextNode(conteudo.sufixo));
  }

  function textoPlano(conteudo) {
    if (!conteudo) return "";
    if (typeof conteudo === "string") return conteudo;
    return (conteudo.prefixo || "") + (conteudo.livroLink || "") + (conteudo.sufixo || "");
  }

  function digitando(conteudo) {
    var cheio = textoPlano(conteudo);
    if (typeof conteudo === "object" && conteudo && conteudo.livroLink) {
      renderizarConteudoFala(falaEl, conteudo);
      return;
    }
    falaEl.textContent = "";
    if (!SNP_CONFIG.digitandoMs || preferePoucoMovimento || cheio.length > 240) {
      falaEl.textContent = cheio;
      return;
    }
    var i = 0;
    digitandoTimer = setInterval(function () {
      i += 2;
      falaEl.textContent = cheio.slice(0, i);
      if (i >= cheio.length && digitandoTimer) {
        clearInterval(digitandoTimer);
        digitandoTimer = null;
      }
    }, SNP_CONFIG.digitandoMs);
  }

  function pularAvatar() {
    if (!avatarBtn) return;
    avatarBtn.classList.remove("snp-falando");
    void avatarBtn.offsetWidth;
    avatarBtn.classList.add("snp-falando");
    setTimeout(function () { avatarBtn.classList.remove("snp-falando"); }, 600);
  }

  function mostrarFala(conteudo, opts) {
    opts = opts || {};
    var plain = textoPlano(conteudo);
    if (!plain) return;
    if (usuarioOcultou) return;
    if (document.visibilityState === "hidden") return;
    limparTimers();
    aplicarEstadoAvatar(opts.estado || "snp-estado-citacao");
    balao.classList.remove("snoopy-balao--fechado");
    digitando(conteudo);
    pularAvatar();
    fechaTimer = setTimeout(fecharBalao, (opts.tempo || SNP_CONFIG.autoFechaSeg) * 1000);
  }

  function fecharBalao() {
    balao.classList.add("snoopy-balao--fechado");
    aplicarEstadoAvatar("snp-estado-calmo");
  }

  function podeAgora(chave, segundos) {
    var agora = Date.now();
    if (cooldowns[chave] && (agora - cooldowns[chave]) < segundos * 1000) return false;
    cooldowns[chave] = agora;
    return true;
  }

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

  /* ---- agendador automático ---- */
  function intervaloAleatorio() {
    return SNP_CONFIG.intervaloMin +
      Math.floor(Math.random() * (SNP_CONFIG.intervaloMax - SNP_CONFIG.intervaloMin + 1));
  }

  var segundosParaProxima = SNP_CONFIG.primeiraDicaSeg;

  setInterval(function () {
    if (usuarioOcultou) return;
    if (document.visibilityState === "hidden") return;
    if (Date.now() - ultimaInteracaoEm < SNP_CONFIG.pausaAposCliqueSeg * 1000) return;
    segundosParaProxima--;
    if (segundosParaProxima <= 0) {
      segundosParaProxima = intervaloAleatorio();
      mostrarFala(proximaEspontanea(), { estado: "snp-estado-citacao" });
    }
  }, 1000);

  /* =====================================================
     GATILHOS CONTEXTUAIS (LIVROS, STATUS, TRILHAS, TELA)
     ===================================================== */

  var MAPA_ASSUNTO = [
    { rx: /\b(lenin|vladimir|bolchevique|soviete|imperialismo)\b/, tema: "lenin" },
    { rx: /\b(marx|karl|mais valia|alienacao|fetichismo)\b/, tema: "marx" },
    { rx: /\b(engels|friedrich|manchester)\b/, tema: "engels" },
    { rx: /\b(capital|mercadoria|lucro)\b/, tema: "capital" },
    { rx: /\b(manifesto|1848)\b/, tema: "manifesto" },
    { rx: /\b(comuna|paris|1871)\b/, tema: "comuna" },
    { rx: /\b(liberal|neoliberal|mercado|austeridade)\b/, tema: "liberal" },
    { rx: /\b(proletar|trabalhador|operari|classe)\b/, tema: "lutaDeClasses" },
    { rx: /\b(rosa|luxemburgo)\b/, tema: "rosa" },
    { rx: /\b(gramsci|hegemonia)\b/, tema: "gramsci" },
    { rx: /\b(trotsky|leon)\b/, tema: "trotsky" },
    { rx: /\b(fidel|cuba)\b/, tema: "fidel" },
    { rx: /\b(che|guevara)\b/, tema: "che" },
    { rx: /\b(sankara|burkina)\b/, tema: "sankara" },
    { rx: /\b(ho chi minh|vietna)\b/, tema: "ho" },
    { rx: /\b(mao|china)\b/, tema: "mao" },
    { rx: /\b(kollontai)\b/, tema: "kollontai" },
    { rx: /\b(allende|chile)\b/, tema: "allende" },
    { rx: /\b(mariategui|peru)\b/, tema: "mariategui" },
    { rx: /\b(cabral|guine|cabo verde)\b/, tema: "cabral" },
    { rx: /\b(angela davis|racismo|raca)\b/, tema: "davis" },
    { rx: /\b(feminis|mulher|zetkin|louise michel)\b/, tema: "feminismo" },
    { rx: /\b(sindicato|greve)\b/, tema: "sindicato" },
    { rx: /\b(moradia|aluguel|terra)\b/, tema: "moradia" },
    { rx: /\b(saude|sus)\b/, tema: "saude" },
    { rx: /\b(educacao|escola)\b/, tema: "educacao" },
    { rx: /\b(ambiente|clima|ecologia)\b/, tema: "ambiente" },
    { rx: /\b(urss|uniao sovietica|revolucao russa)\b/, tema: "urss" }
  ];

  function detectarTemaDeTexto(texto) {
    var n = normalizar(texto);
    if (!n) return null;
    for (var i = 0; i < MAPA_ASSUNTO.length; i++) {
      if (MAPA_ASSUNTO[i].rx.test(n)) return MAPA_ASSUNTO[i].tema;
    }
    return null;
  }

  function resolverLivro(arg) {
    if (arg && typeof arg === "object" && arg.title) return arg;
    if (typeof arg === "number" && acervo[arg]) return acervo[arg];
    if (typeof arg === "string" && arg.trim()) {
      var alvoNorm = normalizar(arg);
      for (var i = 0; i < acervo.length; i++) {
        var tNorm = normalizar(acervo[i].title);
        if (tNorm === alvoNorm || (alvoNorm.length >= 6 && tNorm.indexOf(alvoNorm) !== -1)) {
          return acervo[i];
        }
      }
    }
    return null;
  }

  function buscarTrilhaLeitura(textoCombinado) {
    var n = normalizar(textoCombinado);
    for (var i = 0; i < TRILHAS_LEITURA.length; i++) {
      if (TRILHAS_LEITURA[i].rx.test(n)) return TRILHAS_LEITURA[i].sugestao;
    }
    return null;
  }

  function falaSobreLivro(book) {
    var tags = [];
    try { tags = getBookTagsFn(book) || []; } catch (e) { tags = []; }

    var relacionados = [];
    if (tags.length) {
      for (var i = 0; i < acervo.length && relacionados.length < 3; i++) {
        var b = acervo[i];
        if (!b.title || b.title === book.title) continue;
        var tb = [];
        try { tb = getBookTagsFn(b) || []; } catch (e2) {}
        if (tb.some(function (t) { return tags.indexOf(t) !== -1; })) {
          relacionados.push(b.title);
        }
      }
    }

    var textoCompleto =
      (book.title || "") + " " + (book.author || "") + " " +
      (book.category || "") + " " + tags.join(" ");
    var assuntoTema = detectarTemaDeTexto(textoCompleto);
    var trilha = buscarTrilhaLeitura(textoCompleto);

    var opcoes = [];

    var notaExtra = book.notaSnoopy || book.curiosidade || book.dica;
    if (notaExtra) {
      opcoes.push(String(notaExtra));
    }

    var proxExtra = book.proximo || book.sequencia;
    if (proxExtra) {
      opcoes.push("Na sequência de " + book.title + ", vale olhar " + String(proxExtra) + ".");
    }

    if (trilha) {
      opcoes.push(trilha);
    }

    if (book.author || book.category) {
      opcoes.push(
        "Você abriu " + book.title +
        (book.author ? ", de " + book.author : "") +
        (book.category ? ", na parte de " + book.category : "") +
        (book.status ? " (status: " + book.status + ")" : "") + "."
      );
    }

    if (relacionados.length) {
      var primeiroRel = relacionados[0];
      if (relacionados.length === 1) {
        opcoes.push({
          prefixo: "Na mesma linha de assunto tem ",
          livroLink: primeiroRel,
          sufixo: " aqui no catálogo."
        });
      } else {
        opcoes.push({
          prefixo: "Esse livro puxa assunto parecido com ",
          livroLink: primeiroRel,
          sufixo: " e " + relacionados.slice(1).join(" e ") + " na estante."
        });
      }
    }

    if (book.pdf && String(book.pdf).trim()) {
      opcoes.push("O PDF de " + book.title + " tá disponível na ficha.");
    }

    if (assuntoTema && FALAS[assuntoTema] && FALAS[assuntoTema].length) {
      opcoes.push(proximaFala(assuntoTema));
    }

    if (tags.length) {
      opcoes.push("As tags ligadas a " + book.title + " batem com " + tags.slice(0, 4).join(", ") + ".");
    }

    opcoes.push(proximaFala("leitura"));

    var recentes = usadas.slice(-10);
    var naoRepetidas = opcoes.filter(function (item) {
      return item && recentes.indexOf(textoPlano(item)) === -1;
    });
    var escolhida = sortearItem(naoRepetidas.length ? naoRepetidas : opcoes.filter(Boolean));
    marcarUsada(textoPlano(escolhida));
    return escolhida;
  }

  function registrarAberturaSessao(book) {
    if (!book || !book.title) return;
    if (livrosAbertosNaSessao.indexOf(book.title) === -1) {
      livrosAbertosNaSessao.push(book.title);
    }
    var minutosSessao = Math.floor((Date.now() - inicioSessaoEm) / 60000);
    if (livrosAbertosNaSessao.length === 4 && podeAgora("sessao_4", 120)) {
      setTimeout(function () {
        mostrarFala(
          "Quatro fichas abertas nesta visita, passando por " +
          livrosAbertosNaSessao.slice(-2).join(" e ") +
          (minutosSessao >= 3 ? " em uns " + minutosSessao + " minutos." : "."),
          { tempo: 13, estado: "snp-estado-leitura" }
        );
      }, 3200);
    }
  }

  function acionarFalaLivro(alvo) {
    if (!alvo || !podeAgora("livro", SNP_CONFIG.cooldownGatilhoSeg)) return;
    registrarAberturaSessao(alvo);
    setTimeout(function () {
      mostrarFala(falaSobreLivro(alvo), { tempo: 14, estado: "snp-estado-leitura" });
    }, 650);
  }

  if (typeof openBookFn === "function") {
    window.openBook = function (book) {
      try { openBookFn.apply(null, arguments); } catch (e) {}
      acionarFalaLivro(resolverLivro(book));
    };
  }

  /* Observa mudanças de status de leitura (Lido / Lendo / A ler) */
  function mapaStatusAtual() {
    var m = {};
    acervo.forEach(function (b, idx) {
      if (b && b.title) m[b.title] = b.status || "";
      else if (b) m["#" + idx] = b.status || "";
    });
    return m;
  }

  var ultimoMapaStatus = null;
  function verificarMudancaStatus() {
    var atual = mapaStatusAtual();
    if (!ultimoMapaStatus) {
      try {
        var salvo = JSON.parse(lsGet(LS_STATUS) || "null");
        if (salvo && typeof salvo === "object") ultimoMapaStatus = salvo;
      } catch (e) {}
    }
    if (ultimoMapaStatus) {
      var chaves = Object.keys(atual);
      for (var i = 0; i < chaves.length; i++) {
        var k = chaves[i];
        if (ultimoMapaStatus[k] !== undefined && ultimoMapaStatus[k] !== atual[k] && atual[k]) {
          var st = atual[k];
          var catStatus = st === "Lido" ? "statusLido" : (st === "Lendo" ? "statusLendo" : "statusALer");
          var baseFala = FALAS[catStatus] ? proximaFala(catStatus) : ("Status atualizado para " + st + " em " + k + ".");
          if (podeAgora("status_change", 8)) {
            mostrarFala(k + ": " + baseFala, { tempo: 13, estado: "snp-estado-leitura" });
          }
          break;
        }
      }
    }
    ultimoMapaStatus = atual;
    lsSet(LS_STATUS, JSON.stringify(atual));
  }

  /* Observa abertura de modal/ficha no DOM mesmo se o livro foi aberto de outra forma */
  var ultimoTituloModal = "";
  function inspecionarTelaVisivel() {
    verificarMudancaStatus();
    var modal = document.querySelector(".modal.open, .modal.is-open, .modal.active, [data-book-modal].open, #book-modal:not([hidden])");
    if (modal) {
      var h = modal.querySelector("h1, h2, h3, [data-book-title]");
      var titulo = h ? String(h.textContent || "").trim() : "";
      if (titulo && titulo !== ultimoTituloModal) {
        ultimoTituloModal = titulo;
        acionarFalaLivro(resolverLivro(titulo) || { title: titulo });
      }
    } else {
      ultimoTituloModal = "";
    }
  }

  if (typeof MutationObserver !== "undefined" && document.body) {
    var obsTela = new MutationObserver(function () {
      if (podeAgora("mutacao_tela", 1)) inspecionarTelaVisivel();
    });
    obsTela.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ["class", "hidden", "aria-hidden", "open", "data-status"]
    });
  }

  /* IntersectionObserver para cards e blocos que ficam visíveis na tela */
  var timersVisibilidade = new WeakMap();
  var obsVisivel = null;

  function configurarObservadorVisivel() {
    if (typeof IntersectionObserver === "undefined") return;
    if (obsVisivel) obsVisivel.disconnect();

    obsVisivel = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        var anterior = timersVisibilidade.get(el);
        if (anterior) { clearTimeout(anterior); timersVisibilidade.delete(el); }

        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          var t = setTimeout(function () {
            if (!podeAgora("visivel_item", 16)) return;
            var textoEl = String(
              el.getAttribute("data-title") ||
              el.getAttribute("data-category") ||
              el.getAttribute("data-tag") ||
              el.textContent || ""
            ).trim().slice(0, 100);
            if (!textoEl) return;

            var livroMatch = resolverLivro(textoEl);
            if (livroMatch) {
              var trilha = buscarTrilhaLeitura(livroMatch.title + " " + (livroMatch.author || "") + " " + (livroMatch.category || ""));
              var tema = detectarTemaDeTexto(livroMatch.title + " " + (livroMatch.author || "") + " " + (livroMatch.category || ""));
              var msg = trilha || (tema && FALAS[tema] ? proximaFala(tema) : falaSobreLivro(livroMatch));
              mostrarFala(msg, { tempo: 12, estado: "snp-estado-leitura" });
              return;
            }

            var temaEl = detectarTemaDeTexto(textoEl);
            if (temaEl && FALAS[temaEl] && FALAS[temaEl].length) {
              mostrarFala(proximaFala(temaEl), { tempo: 12, estado: "snp-estado-citacao" });
            } else {
              mostrarFala(proximaEspontanea(), { tempo: 11, estado: "snp-estado-citacao" });
            }
          }, 1200);
          timersVisibilidade.set(el, t);
        }
      });
    }, { threshold: [0.15, 0.5] });

    document.querySelectorAll("article, .book-card, .card, [data-book-id], section").forEach(function (node) {
      if (wrap.contains(node)) return;
      obsVisivel.observe(node);
    });
  }

  /* Reage ao que é digitado na busca */
  var inputBusca = document.getElementById("search");
  if (inputBusca) {
    var timerBusca = null;
    inputBusca.addEventListener("input", function () {
      clearTimeout(timerBusca);
      var termo = String(inputBusca.value || "").trim();
      if (termo.length < 2) return;
      timerBusca = setTimeout(function () {
        if (!podeAgora("busca", SNP_CONFIG.cooldownGatilhoSeg)) return;
        var temaMatch = detectarTemaDeTexto(termo);
        var achados = buscarNoAcervo(normalizar(termo));
        if (achados.length) {
          var nomes = achados.slice(0, 3).map(function (b) {
            return b.title + (b.author ? " (" + b.author + ")" : "");
          }).join("; ");
          mostrarFala(sortearItem(FALAS.busca || ["Achei isso no catálogo:"]) + " " +
            achados.length + " " + pluralFn(achados.length, "obra", "obras") +
            " com '" + termo + "': " + nomes + ".", { tempo: 13, estado: "snp-estado-leitura" });
        } else if (temaMatch && FALAS[temaMatch] && FALAS[temaMatch].length) {
          mostrarFala(proximaFala(temaMatch), { tempo: 13, estado: "snp-estado-citacao" });
        }
      }, 800);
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

  /* Reage a mudança de hash / seção */
  window.addEventListener("hashchange", function () {
    var id = location.hash.replace("#", "");
    var tema = SNP_CONFIG.secoes[id] || detectarTemaDeTexto(id);
    if (!podeAgora("secao", SNP_CONFIG.cooldownGatilhoSeg)) return;
    setTimeout(function () {
      var falaSec = (tema && FALAS[tema]) ? proximaFala(tema) : proximaEspontanea();
      mostrarFala(falaSec, { estado: "snp-estado-citacao" });
    }, 600);
  });

  /* Reage ao que você clica na página (cards, títulos de livro, filtros, tags, links) */
  document.addEventListener("click", function (e) {
    var alvo = e.target;
    if (!alvo || !alvo.closest) return;
    if (wrap.contains(alvo)) return;

    setTimeout(verificarMudancaStatus, 200);

    var linkPdf = alvo.closest("a[href]");
    if (linkPdf) {
      var href = linkPdf.getAttribute("href") || "";
      if (/\.pdf(\?|#|$)/i.test(href) || href.indexOf("dropbox") !== -1) {
        if (!podeAgora("pdf", 25)) return;
        setTimeout(function () {
          mostrarFala(proximaFala("pdf"), { tempo: 12, estado: "snp-estado-alerta" });
        }, 700);
        return;
      }
    }

    var cardLivro = alvo.closest("article, .book-card, .card, [data-book-id], [data-title]");
    if (cardLivro) {
      var tituloCard = String(
        cardLivro.getAttribute("data-title") ||
        (cardLivro.querySelector("h1, h2, h3, h4, .book-title, .title") || {}).textContent ||
        ""
      ).trim();
      var objLivro = resolverLivro(tituloCard);
      if (objLivro) {
        acionarFalaLivro(objLivro);
        return;
      }
    }

    var elementoInterativo = alvo.closest(
      "button, a, [role='tab'], [data-tag], [data-filter], [data-status], [data-category], .tag, .chip, .filtro, .filter-btn"
    );
    if (!elementoInterativo) return;

    var rotulo = String(
      elementoInterativo.getAttribute("data-tag") ||
      elementoInterativo.getAttribute("data-filter") ||
      elementoInterativo.getAttribute("data-status") ||
      elementoInterativo.getAttribute("data-category") ||
      elementoInterativo.textContent || ""
    ).trim();

    if (!rotulo || rotulo.length > 70) return;
    if (!podeAgora("clique_ui", 11)) return;

    var temaClicado = detectarTemaDeTexto(rotulo);
    if (temaClicado && FALAS[temaClicado] && FALAS[temaClicado].length) {
      setTimeout(function () {
        mostrarFala(proximaFala(temaClicado), { tempo: 13, estado: "snp-estado-citacao" });
      }, 600);
      return;
    }

    var achadosRotulo = buscarNoAcervo(normalizar(rotulo));
    if (achadosRotulo.length && rotulo.length >= 2) {
      setTimeout(function () {
        mostrarFala(
          "Em '" + rotulo + "' aparecem " + achadosRotulo.length + " " +
          pluralFn(achadosRotulo.length, "obra", "obras") + ".",
          { tempo: 12, estado: "snp-estado-leitura" }
        );
      }, 600);
      return;
    }

    setTimeout(function () {
      mostrarFala(proximaEspontanea(), { tempo: 11, estado: "snp-estado-citacao" });
    }, 700);
  }, true);

  /* Rolagem pela página */
  var ultimaRolagemDica = 0;
  window.addEventListener("scroll", function () {
    var agora = Date.now();
    if (agora - ultimaRolagemDica < 24000) return;
    if (window.scrollY < 250) return;
    if (!podeAgora("scroll_cat", 24)) return;
    ultimaRolagemDica = agora;
    setTimeout(function () {
      mostrarFala(proximaEspontanea(), { tempo: 11, estado: "snp-estado-citacao" });
    }, 650);
  }, { passive: true });

  /* =====================================================
     BOTÕES DO BALÃO
     ===================================================== */

  var fecharBtn = document.getElementById("snoopy-fechar");
  if (fecharBtn) fecharBtn.addEventListener("click", fecharBalao);

  var outraBtn = document.getElementById("snoopy-proxima");
  if (outraBtn) outraBtn.addEventListener("click", function () {
    mostrarFala(proximaEspontanea(), { tempo: 14, estado: "snp-estado-citacao" });
  });

  var ocultarBtn = document.getElementById("snoopy-ocultar");
  if (ocultarBtn) ocultarBtn.addEventListener("click", function () {
    fecharBalao();
    lsSet(LS_OCULTO, dataHoje());
    setOculto(true);
  });

  if (reabrirBtn) reabrirBtn.addEventListener("click", function () {
    lsSet(LS_OCULTO, "");
    setOculto(false);
    mostrarFala(proximaEspontanea(), { tempo: 13, estado: "snp-estado-citacao" });
  });

  if (avatarBtn) avatarBtn.addEventListener("click", function () {
    mostrarFala(proximaEspontanea(), { tempo: 13, estado: "snp-estado-citacao" });
  });

  /* =====================================================
     MEMÓRIA DE LEITURA NA ABERTURA
     ===================================================== */

  function boasVindas() {
    ultimoMapaStatus = mapaStatusAtual();
    lsSet(LS_STATUS, JSON.stringify(ultimoMapaStatus));
    configurarObservadorVisivel();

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
        mostrarFala("Da última vez tava marcado como lendo: " + lendoAnterior[0] + ".", { tempo: 13, estado: "snp-estado-leitura" });
      }, 1200);
    } else if (diasFora >= 2 || diasFora === -1) {
      setTimeout(function () { mostrarFala(proximaFala("saudacoes"), { tempo: 13, estado: "snp-estado-citacao" }); }, 1200);
    } else {
      segundosParaProxima = Math.min(segundosParaProxima, 8);
    }
  }

  /* =====================================================
     API PÚBLICA
     ===================================================== */

  window.refreshSnoopyTips = function () {
    filas = {};
    usadas = carregarUsadas();
    categoriasRotacao = categoriasElegiveis();
    posCategoria = 0;
    contagemEspontanea = 0;
    segundosParaProxima = SNP_CONFIG.primeiraDicaSeg;
    ultimoMapaStatus = mapaStatusAtual();
    lsSet(LS_STATUS, JSON.stringify(ultimoMapaStatus));
    configurarObservadorVisivel();
  };

  window.snoopyDica = function (texto, tempo) {
    mostrarFala(texto, { tempo: tempo || SNP_CONFIG.autoFechaSeg });
  };

  /* ---------- LIGA O TUDO ---------- */
  boasVindas();
})();
