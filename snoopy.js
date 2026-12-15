/* =====================================================================
   Snoopy Assistente Retrô Conversacional — arquivo externo
   ---------------------------------------------------------------------
   Carregar DEPOIS do books.js e do script principal do index.html,
   porque usa o acervo (`books`) e funções globais de lá:
   plural, getBookTags, openBook, showSection, renderCatalog, scrollToContent.

   Ordem correta no fim do <body>:
     <script src="books.js"></script>
     <script> …script principal… </script>
     <script src="snoopy.js"></script>
   ===================================================================== */

window.refreshSnoopyTips = null;

(function initSnoopyConversacional() {

  /* ---------- Dependências do script principal (com fallback) ---------- */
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

  /* ---------- Markup do assistente (antes estava no HTML) ---------- */
  var MARKUP = `
  <div class="snoopy-assistente" id="snoopy-assistente" aria-label="Assistente da biblioteca">
    <button type="button" class="snoopy-reabrir" id="snoopy-reabrir" aria-label="Mostrar assistente da biblioteca">
      Mostrar camarada
    </button>
    <div class="snoopy-balao" id="snoopy-balao">
      <div class="snoopy-balao-topo">
        <span class="snoopy-balao-tag">Caderno do camarada</span>
        <button type="button" class="text-link" id="snoopy-limpar" title="Limpar conversa">Limpar</button>
      </div>
      <div class="snoopy-chat-log" id="snoopy-chat-log" role="log" aria-live="polite" aria-atomic="false"></div>
      <div class="snoopy-sugestoes" id="snoopy-sugestoes" aria-label="Perguntas rápidas">
        <button type="button" class="snoopy-chip" data-ask="quem foi lenin?">Lênin</button>
        <button type="button" class="snoopy-chip" data-ask="o que e o capital de marx?">O Capital</button>
        <button type="button" class="snoopy-chip" data-ask="critique a economia liberal">Economia liberal</button>
        <button type="button" class="snoopy-chip" data-ask="fale da economia do proletario">Proletariado</button>
        <button type="button" class="snoopy-chip" data-ask="quem sao os revolucionarios comunistas?">Revolucionários</button>
        <button type="button" class="snoopy-chip" data-ask="me indica um livro">Indicação</button>
      </div>
      <form class="snoopy-form" id="snoopy-form">
        <input type="text" class="snoopy-input" id="snoopy-input" placeholder="Puxa assunto com o camarada..." aria-label="Mensagem para o Snoopy" autocomplete="off">
        <button type="submit" class="snoopy-send">Mandar</button>
      </form>
      <div class="snoopy-balao-acoes">
        <button type="button" class="text-link" id="snoopy-proxima">Solta outra</button>
        <button type="button" class="text-link" id="snoopy-ocultar">Ocultar</button>
      </div>
    </div>
    <button type="button" class="snoopy-personagem" id="snoopy-avatar" title="Clique para puxar outra fala" aria-label="Nova fala do assistente">
      <img src="https://i.imgur.com/Zxsdwoy.png" alt="Snoopy em ilustração retrô ao lado do caderno da biblioteca">
    </button>
  </div>`;

  function injetarMarkup() {
    if (document.getElementById("snoopy-assistente")) return;
    var backTopEl = document.getElementById("back-top");
    if (backTopEl && backTopEl.insertAdjacentHTML) {
      backTopEl.insertAdjacentHTML("beforebegin", MARKUP);
    } else {
      document.body.insertAdjacentHTML("beforeend", MARKUP);
    }
  }

  injetarMarkup();

  const wrap = document.getElementById("snoopy-assistente");
  const chatLog = document.getElementById("snoopy-chat-log");
  const form = document.getElementById("snoopy-form");
  const input = document.getElementById("snoopy-input");
  const proxBtn = document.getElementById("snoopy-proxima");
  const ocultBtn = document.getElementById("snoopy-ocultar");
  const reabrirBtn = document.getElementById("snoopy-reabrir");
  const limparBtn = document.getElementById("snoopy-limpar");
  const avatarBtn = document.getElementById("snoopy-avatar");
  const sugestoesBox = document.getElementById("snoopy-sugestoes");

  if (!wrap || !chatLog || !form || !input) return;

  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s?]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function sortearItem(lista) {
    if (!lista || !lista.length) return "";
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function adicionarMensagem(texto, autor) {
    const div = document.createElement("div");
    div.className = "snoopy-msg " + (autor === "user" ? "snoopy-msg--user" : "snoopy-msg--bot");
    div.textContent = texto;
    chatLog.appendChild(div);
    while (chatLog.children.length > 26) {
      chatLog.removeChild(chatLog.firstChild);
    }
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function gerarFrasesEspontaneas() {
    const total = acervo.length;
    const lidos = acervo.filter(b => b.status === "Lido").length;
    const lendoList = acervo.filter(b => b.status === "Lendo");
    const pdfList = acervo.filter(b => b.pdf && String(b.pdf).trim());

    const frases = [
      "E aí, camarada! Enquanto o capital tenta cobrar até o ar que a gente respira, aqui a estante segue aberta, compartilhada e sem paywall.",
      "Lênin já dizia que sem teoria revolucionária não há movimento revolucionário. Bora ler direito antes de cair em papo mole de liberal.",
      "O livro O Capital não é só um calhamaço denso, é o raio-X de como o patrão extrai mais-valia em cima do teu suor todo santo dia.",
      "Economia liberal na prática é simples: quando dá lucro, é mérito do empresário; quando quebra, a conta vai pro lombo do trabalhador.",
      "Economia do proletário é colocar o trabalho a serviço da vida comum, da moradia, da comida e do tempo livre, não atrás de gráfico de bolsa.",
      "Che Guevara, Fidel, Rosa Luxemburgo, Gramsci, Sankara, Ho Chi Minh: cada um encarou o imperialismo e a exploração de frente no seu chão.",
      "A burguesia adora falar de liberdade, mas só aquela liberdade de comprar e vender gente disfarçada de emprego.",
      "Puxa assunto aí embaixo: Lênin, O Capital, economia liberal, economia do proletário, revolucionários ou qualquer livro da estante."
    ];

    if (total > 0) {
      frases.push(
        "Já passamos de " + total + " " + pluralFn(total, "obra", "obras") +
        " na estante, com " + lidos + " " + pluralFn(lidos, "lida", "lidas") + ". Estudo não tira férias."
      );
    }

    if (lendoList.length > 0) {
      const atual = lendoList[0];
      frases.push(
        "Na bancada agora tá " + atual.title +
        (atual.author ? " (" + atual.author + ")" : "") + ". Leitura afiada pra não deixar passar nada."
      );
    }

    if (pdfList.length > 0) {
      const ex = sortearItem(pdfList);
      frases.push(
        "Conhecimento trancado é privilégio burguês. Tem " + pdfList.length + " " +
        pluralFn(pdfList.length, "obra com PDF", "obras com PDF") + " na mão, tipo " + ex.title + "."
      );
    }

    return frases;
  }

  let indiceEspontaneo = 0;

  function falarEspontaneo() {
    const lista = gerarFrasesEspontaneas();
    const fala = lista[indiceEspontaneo % lista.length];
    indiceEspontaneo += 1;
    adicionarMensagem(fala, "bot");
  }

  function buscarNoAcervo(termoNorm) {
    if (!termoNorm || termoNorm.length < 2) return [];
    return acervo.filter(b => {
      const blob = normalizar(
        (b.title || "") + " " +
        (b.author || "") + " " +
        (b.category || "") + " " +
        (b.series || "") + " " +
        getBookTagsFn(b).join(" ")
      );
      return blob.includes(termoNorm);
    });
  }

  function responderPergunta(perguntaOriginal) {
    const q = normalizar(perguntaOriginal);
    if (!q) {
      return "Fala aí, camarada. Manda tua dúvida sobre Lênin, Marx, O Capital, economia liberal ou pede um livro da estante.";
    }

    /* Comandos diretos de navegação e busca */
    if (q.startsWith("abrir ")) {
      const alvo = q.slice(6).trim();
      const encontrados = buscarNoAcervo(alvo);
      if (encontrados.length > 0) {
        const escolhido = encontrados[0];
        if (openBookFn) openBookFn(escolhido);
        return "Já abri a ficha de " + escolhido.title +
          (escolhido.author ? ", de " + escolhido.author : "") + ". Dá uma olhada nas notas e trechos.";
      }
      return "Não achei nada com '" + perguntaOriginal.slice(6).trim() + "' na estante pra abrir.";
    }

    if (q.startsWith("filtrar ")) {
      const termo = perguntaOriginal.slice(8).trim();
      if (termo) {
        if (showSectionFn) showSectionFn("acervo");
        try { history.replaceState(null, "", "#acervo"); } catch (e) {}
        const searchBox = document.getElementById("search");
        if (searchBox) {
          searchBox.value = termo;
          if (renderCatalogFn) renderCatalogFn();
          if (scrollToContentFn) scrollToContentFn();
        }
        return "Filtrei o acervo por '" + termo + "'. Veja o que apareceu na estante.";
      }
    }

    if (q.startsWith("autor ")) {
      const nomeAutor = perguntaOriginal.slice(6).trim();
      const achados = buscarNoAcervo(normalizar(nomeAutor));
      if (achados.length > 0) {
        const titulos = achados.slice(0, 4).map(b => b.title).join("; ");
        return "Do autor '" + nomeAutor + "' achei " + achados.length + " " +
          pluralFn(achados.length, "obra", "obras") + " aqui: " + titulos + ".";
      }
      return "Não encontrei obras de '" + nomeAutor + "' no acervo por enquanto.";
    }

    if (q.includes("sortear pdf") || q === "pdf aleatorio") {
      const pdfs = acervo.filter(b => b.pdf && String(b.pdf).trim());
      if (!pdfs.length) return "Não há nenhum PDF cadastrado agora, camarada.";
      const escolhido = sortearItem(pdfs);
      return "Sorteei o PDF de " + escolhido.title +
        (escolhido.author ? " (" + escolhido.author + ")" : "") +
        ". Escreve 'abrir " + escolhido.title + "' pra ir direto à ficha.";
    }

    /* Saudações */
    if (/^(oi|ola|opa|e ai|salve|bom dia|boa tarde|boa noite|camarada|companheiro|fala)\b/.test(q)) {
      return sortearItem([
        "E aí, camarada! Tudo firme na luta e nos estudos? Bora falar de Lênin, O Capital, economia liberal ou garimpar um livro aqui.",
        "Salve, companheiro! A estante tá aberta e sem cerca. O que manda hoje?",
        "Fala, camarada! Peguei meu caderno aqui. Quer debater economia política ou achar uma leitura?"
      ]);
    }

    /* Vladimir Lênin */
    if (/(lenin|vladimir|ilitch|imperialismo|que fazer|estado e a revolucao|bolchevique|outubro de 1917)/.test(q)) {
      return sortearItem([
        "Vladimir Lênin foi o dirigente central da Revolução Russa de 1917 e quem deu organização e estratégia concreta ao movimento operário. Em 'O Imperialismo, fase superior do capitalismo', ele mostrou como o capital financeiro e os monopólios repartem o mundo e arrastam povos inteiros pra guerra.",
        "Lênin não ficou só no debate de café: enfrentou o czarismo, articulou os sovietes e mostrou em 'O Estado e a Revolução' que o Estado burguês não é neutro, ele serve pra defender a ordem de classe.",
        "Quando o liberalismo diz que mudança radical é impossível, Lênin lembra que décadas acontecem em semanas quando a classe trabalhadora se organiza com programa claro."
      ]);
    }

    /* O livro O Capital de Karl Marx */
    if (/(o capital|das kapital|mais valia|maisvalia|fetichismo|mercadoria|valor de troca|valor de uso|livro i|livro ii|livro iii)/.test(q)) {
      return sortearItem([
        "Em 'O Capital', Marx desmonta a mercadoria e mostra que o lucro do capitalista nasce da mais-valia: o trabalhador produz muito mais valor durante a jornada do que recebe de volta em salário.",
        "O fetichismo da mercadoria em 'O Capital' explica por que a gente olha um produto na prateleira e esquece as horas de trabalho, o desgaste físico e as relações de exploração que estão ali dentro.",
        "Do Livro I, com a análise da mercadoria, da jornada de trabalho e da acumulação primitiva, até os Livros II e III, sobre circulação, lucro médio e crises, 'O Capital' é o manual mais completo para entender como o sistema funciona por baixo do pano."
      ]);
    }

    /* Economia liberal: definição e crítica */
    if (/(economia liberal|liberalismo economico|laissez faire|estado minimo|privatiz|austeridade|desregulament|mercado livre|livre mercado|neoliberal|hayek|mises|friedman)/.test(q)) {
      return sortearItem([
        "A economia liberal defende o mercado como regulador supremo, privatizações, desregulamentação trabalhista e corte de gastos sociais. Na prática, isso significa liberdade total pro capital especular e arrocho salarial pro trabalhador.",
        "O tal Estado mínimo da economia liberal só encolhe quando é pra cortar saúde, escola, previdência e proteção social; na hora de socorrer banco e grande grupo econômico, o Estado vira gigante num estalo.",
        "Economia liberal vende o conto de que todo mundo negocia em pé de igualdade no mercado, escondendo que quem tem capital dita as regras e quem só tem a força de trabalho precisa aceitar o que sobra.",
        "Austeridade fiscal no receituário liberal quase sempre significa jogar o peso das crises econômicas nas costas de quem vive de salário e serviço público."
      ]);
    }

    /* Enaltecer a economia do proletário */
    if (/(economia do proletario|economia proletaria|proletariado|trabalhador|trabalhadores|coletiva|coletivizacao|planejamento|valor de uso)/.test(q)) {
      return sortearItem([
        "A economia do proletário inverte a lógica: em vez de produzir só o que dá lucro rápido pra acionista, organiza a produção pra atender necessidades reais da classe trabalhadora, como comida, moradia, saúde, cultura e tempo livre.",
        "Quem faz a economia rodar de verdade é o proletariado, da fábrica ao campo, do transporte à entrega e ao cuidado. Quando a classe trabalhadora assume o rumo da produção, a riqueza deixa de ir pro ralo da especulação.",
        "Na economia do proletário, a cooperação e o valor de uso passam na frente da ganância privada. Não existe desenvolvimento digno se a maioria esmagadora vive exausta e endividada."
      ]);
    }

    /* Outros revolucionários importantes da história do comunismo */
    if (/(revolucionari|engels|rosa luxemburgo|gramsci|fidel|che guevara|sankara|ho chi minh|mao|kollontai|trotsky|luxemburgo|guevara)/.test(q)) {
      if (q.includes("engels")) {
        return "Friedrich Engels foi parceiro de vida e de luta de Marx, autor de 'A situação da classe trabalhadora na Inglaterra' e 'A origem da família, da propriedade privada e do Estado'. Tinha faro afiado pra enxergar a miséria operária nas cidades industriais.";
      }
      if (q.includes("rosa") || q.includes("luxemburgo")) {
        return "Rosa Luxemburgo foi uma gigante do marxismo revolucionário, combativa contra o reformismo acomodado e contra a guerra imperialista, defendendo a democracia operária e a ação de massas.";
      }
      if (q.includes("gramsci")) {
        return "Antonio Gramsci pensou a revolução sem tirar os olhos da cultura, da escola, da imprensa e da hegemonia, escrevendo seus Cadernos do Cárcere mesmo trancado pelo fascismo de Mussolini.";
      }
      if (q.includes("fidel") || q.includes("che") || q.includes("guevara") || q.includes("cuba")) {
        return "Fidel Castro e Che Guevara mostraram na prática, bem perto dos Estados Unidos, que a revolução anti-imperialista não é miragem, enfrentando bloqueio, sabotagem e priorizando saúde, educação e solidariedade internacionalista.";
      }
      if (q.includes("sankara")) {
        return "Thomas Sankara liderou a revolução em Burkina Faso com austeridade real no topo, combate à corrupção, defesa da soberania alimentar e emancipação das mulheres antes de ser assassinado num golpe.";
      }
      if (q.includes("ho chi minh") || q.includes("vietna")) {
        return "Ho Chi Minh conduziu a luta de libertação nacional e socialista do Vietnã contra potências coloniais e imperiais com paciência estratégica e força popular impressionante.";
      }
      if (q.includes("mao")) {
        return "Mao Tsé-Tung foi figura central da Revolução Chinesa de 1949, articulando o campesinato e o Partido Comunista na luta contra o feudalismo e o imperialismo.";
      }
      if (q.includes("kollontai")) {
        return "Alexandra Kollontai foi uma das principais vozes revolucionárias a ligar socialismo, trabalho e transformação das relações familiares e da vida cotidiana das mulheres.";
      }
      return sortearItem([
        "Na história do comunismo tem gente de peso: Marx e Engels na base teórica, Lênin na revolução de 1917, Rosa Luxemburgo e Gramsci no debate estratégico, Fidel e Che no Caribe, Thomas Sankara na África e Ho Chi Minh no Sudeste Asiático.",
        "Cada processo revolucionário teve seu próprio terreno, mas todos enfrentaram o mesmo núcleo: a propriedade privada dos meios de produção e a dominação imperialista."
      ]);
    }

    /* Karl Marx em geral */
    if (/(marx|karl|manifesto|materialismo|dialetica)/.test(q)) {
      const marxBooks = buscarNoAcervo("marx");
      const extra = marxBooks.length
        ? " Aqui na estante já tem " + marxBooks.length + " " +
          pluralFn(marxBooks.length, "título ligado a Marx", "títulos ligados a Marx") +
          ", como " + marxBooks[0].title + "."
        : " Se ainda não entrou na estante, 'O Manifesto Comunista' e 'O Capital' merecem prioridade.";
      return sortearItem([
        "Karl Marx não escreveu livro pra enfeitar estante: ele deu ferramenta materialista e histórica pra gente entender como a sociedade de classes se forma, se transforma e pode ser superada." + extra,
        "Ler Marx é parar de achar que a desigualdade é culpa do destino ou de esforço individual e enxergar como a estrutura econômica molda o jogo." + extra
      ]);
    }

    /* Comunismo e socialismo em geral */
    if (/(comunis|socialis|revolucao|luta de classes|burgues|capitalis|patrao|lucro)/.test(q)) {
      return sortearItem([
        "O comunismo, como Marx e Engels definiram, não é uma fôrma pronta inventada na cabeça de alguém, é o movimento real que acaba com a exploração de classe e abre espaço pro desenvolvimento livre de cada um e de todos.",
        "A história de toda sociedade até hoje é a história das lutas de classes. Quem tenta fingir que não existe conflito entre quem vive de renda e quem vive de salário tá só defendendo quem manda."
      ]);
    }

    /* Lendo agora */
    if (/(lendo|atual|agora|leitura atual|estudando)/.test(q)) {
      const lendo = acervo.filter(b => b.status === "Lendo");
      if (!lendo.length) {
        return "Não tem nenhum livro marcado como Lendo agora. Escolhe um da estante e manda ver.";
      }
      const lista = lendo.map(b => b.title + (b.author ? " (" + b.author + ")" : "")).join(", ");
      return "Agora estamos em: " + lista + ". Se quiser abrir, digita 'abrir " + lendo[0].title + "'.";
    }

    /* Estatísticas e acervo */
    if (/(quantos|estatistica|resumo|acervo|total|lidos|numeros)/.test(q)) {
      const total = acervo.length;
      const lidos = acervo.filter(b => b.status === "Lido").length;
      const aLer = acervo.filter(b => b.status === "A ler").length;
      const pdfs = acervo.filter(b => b.pdf && String(b.pdf).trim()).length;
      return "O acervo tem " + total + " " + pluralFn(total, "obra", "obras") +
        ": " + lidos + " " + pluralFn(lidos, "lida", "lidas") +
        ", " + aLer + " a ler e " + pdfs + " com PDF disponível.";
    }

    /* PDFs */
    if (/(pdf|baixar|download|compartilhar|dropbox|arquivo)/.test(q)) {
      const pdfs = acervo.filter(b => b.pdf && String(b.pdf).trim());
      if (!pdfs.length) {
        return "Ainda não há PDFs cadastrados por aqui.";
      }
      const amostra = pdfs.slice(0, 4).map(b => b.title).join(", ");
      return "Temos " + pdfs.length + " " + pluralFn(pdfs.length, "obra com PDF", "obras com PDF") +
        " liberados: " + amostra + (pdfs.length > 4 ? " e outros títulos." : ".");
    }

    /* Indicação / sorteio */
    if (/(indica|suger|recomenda|sorte|aleatori|que livro|qual livro|ler hoje)/.test(q)) {
      if (!acervo.length) return "A estante tá vazia ainda, camarada.";
      const aLer = acervo.filter(b => b.status === "A ler");
      const pool = aLer.length ? aLer : acervo;
      const escolhido = sortearItem(pool);
      return "Vai de " + escolhido.title +
        (escolhido.author ? ", de " + escolhido.author : "") +
        (escolhido.category ? " (" + escolhido.category + ")" : "") +
        ". Se quiser já abrir a ficha, manda 'abrir " + escolhido.title + "'.";
    }

    /* Ajuda / comandos */
    if (/(abnt|citar|citacao|atalho|ajuda|como funciona|comandos|o que voce faz)/.test(q)) {
      return "Pode perguntar sobre Lênin, Marx, O Capital, economia liberal, economia do proletário, revolucionários comunistas, PDFs ou o que tá sendo lido. Também aceito 'abrir [livro]', 'filtrar [assunto]', 'autor [nome]' e 'sortear pdf'.";
    }

    /* Quem é você */
    if (/(quem e voce|seu nome|snoopy|voce e uma ia|inteligencia artificial)/.test(q)) {
      return "Sou o Snoopy da estante, feito só com JavaScript local e regras fixas, sem IA nenhuma e com lado bem tomado na luta de classes.";
    }

    /* Busca dinâmica no acervo por palavra-chave */
    const palavrasSignificativas = q
      .split(" ")
      .filter(p => p.length >= 3 && !["que", "com", "para", "sobre", "livro", "livros", "tem", "algum", "uma", "uns", "das", "dos", "por", "como", "voce", "acha", "fale", "quem", "foi", "sao"].includes(p));

    for (let i = 0; i < palavrasSignificativas.length; i++) {
      const achados = buscarNoAcervo(palavrasSignificativas[i]);
      if (achados.length > 0) {
        const top = achados.slice(0, 3).map(b => b.title + (b.author ? " (" + b.author + ")" : "")).join(", ");
        return "Achei " + achados.length + " " + pluralFn(achados.length, "obra", "obras") +
          " ligadas a '" + palavrasSignificativas[i] + "': " + top +
          ". Quer abrir a primeira? Escreve 'abrir " + achados[0].title + "'.";
      }
    }

    return sortearItem([
      "Esse assunto não tá no meu fichário ainda, camarada. Tenta perguntar sobre Lênin, O Capital, economia liberal, economia do proletário ou puxar algum livro da estante.",
      "Passei batido nessa pergunta aqui. Se o papo for crítica ao liberalismo, revolucionários comunistas ou livros da coleção, manda ver."
    ]);
  }

  function processarEnvio(texto) {
    const limpo = String(texto || "").trim();
    if (!limpo) return;
    adicionarMensagem(limpo, "user");
    const resposta = responderPergunta(limpo);
    adicionarMensagem(resposta, "bot");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    processarEnvio(val);
  });

  if (sugestoesBox) {
    sugestoesBox.querySelectorAll(".snoopy-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const pergunta = chip.dataset.ask || chip.textContent;
        processarEnvio(pergunta);
      });
    });
  }

  if (limparBtn) {
    limparBtn.addEventListener("click", () => {
      chatLog.innerHTML = "";
      indiceEspontaneo = 0;
      falarEspontaneo();
    });
  }

  proxBtn.addEventListener("click", falarEspontaneo);
  avatarBtn.addEventListener("click", falarEspontaneo);

  ocultBtn.addEventListener("click", () => {
    wrap.classList.add("oculto");
    const bt = document.getElementById("back-top");
    if (bt) bt.classList.add("snoopy-hidden-pos");
    if (reabrirBtn) reabrirBtn.focus();
  });

  if (reabrirBtn) {
    reabrirBtn.addEventListener("click", () => {
      wrap.classList.remove("oculto");
      const bt = document.getElementById("back-top");
      if (bt) bt.classList.remove("snoopy-hidden-pos");
      input.focus();
    });
  }

  window.refreshSnoopyTips = function () {
    indiceEspontaneo = 0;
  };

  falarEspontaneo();
})();