/* textos/index.js — Índice da aba "Textos" (fonte: marxists.org)
   Copie a página do MIA (Ctrl+S → "Somente HTML") para textos/<id>/
   com o nome exato do campo "file". Capítulo sem arquivo aparece
   como "a copiar" com link do original — nada quebra faltando.
   O leitor extrai o título real do HTML copiado; título genérico ok. */
(function () {
  "use strict";

  function caps(desde, ate, titulos) {
    const out = [];
    for (let n = desde; n <= ate; n++) {
      const f = (n < 10 ? "0" + n : String(n)) + ".htm";
      out.push({ file: f, title: (titulos && titulos[n - desde]) || "Capítulo " + n });
    }
    return out;
  }
  const unico = (title) => [{ file: "01.htm", title: title || "Texto completo" }];

  window.TEXTOS = [
    /* ---- LENIN ---- */
    {
      id: "lenin-mes",
      title: "O Conteúdo Econômico do Populismo",
      author: "Nikolai Lenin",
      year: 1894,
      category: "Economia política",
      universe: "politica",
      description: "Crítica ao populismo russo (narodniks) e ao 'legal-marxismo'. Primeiro grande texto econômico de Lenin.",
      tags: ["lenin", "economia", "populismo", "rússia"],
      source: "https://www.marxists.org/portugues/lenin/1894/mes/",
      chapters: [
        { file: "01.htm", title: "Prefácio à primeira edição" },
        { file: "02.htm", title: "Prefácio à segunda edição" },
        ...caps(3, 41)
      ]
    },
    {
      id: "lenin-duas",
      title: "Duas Táticas da Social-Democracia na Revolução Democrática",
      author: "Nikolai Lenin",
      year: 1905,
      category: "Teoria política",
      universe: "politica",
      description: "A relação entre revolução democrático-burguesa e revolução proletária; o papel do proletariado e do campesinato.",
      tags: ["lenin", "revolução", "tática"],
      source: "https://www.marxists.org/portugues/lenin/1905/duastac/",
      chapters: [{ file: "01.htm", title: "Prefácio" }, ...caps(2, 8)]
    },
    {
      id: "lenin-matecri",
      title: "Materialismo e Empiriocriticismo",
      author: "Nikolai Lenin",
      year: 1909,
      category: "Filosofia",
      universe: "politica",
      description: "Notas críticas sobre a filosofia do empiriomonismo; defesa do materialismo dialético contra o idealismo.",
      tags: ["lenin", "filosofia", "materialismo", "epistemologia"],
      source: "https://www.marxists.org/portugues/lenin/1909/matecri/",
      chapters: caps(1, 6)
    },
    {
      id: "lenin-renegado",
      title: "A Revolução Proletária e o Renegado Kautsky",
      author: "Nikolai Lenin",
      year: 1918,
      category: "Polêmica política",
      universe: "politica",
      description: "Réplica a Kautsky sobre democracia, ditadura do proletariado e a natureza do Estado soviético.",
      tags: ["lenin", "kautsky", "estado", "polêmica"],
      source: "https://www.marxists.org/portugues/lenin/1918/revpro/",
      chapters: caps(1, 5)
    },
    {
      id: "lenin-abril",
      title: "As Teses de Abril",
      author: "Nikolai Lenin",
      year: 1917,
      category: "Documento histórico",
      universe: "politica",
      description: "As tarefas do proletariado na presente revolução: da etapa democrática à poder soviético.",
      tags: ["lenin", "1917", "bolchevique"],
      source: "https://www.marxists.org/portugues/lenin/1917/abril/",
      chapters: unico("As teses de abril")
    },
    {
      id: "lenin-cartas",
      title: "Cartas de Longe",
      author: "Nikolai Lenin",
      year: 1917,
      category: "Documento histórico",
      universe: "politica",
      description: "Cinco cartas escritas em Zurique na revolução de fevereiro: governo provisório, dualidade de poder e táctica bolchevique.",
      tags: ["lenin", "1917", "cartas"],
      source: "https://www.marxists.org/portugues/lenin/1917/cartas/",
      chapters: caps(1, 5)
    },
    {
      id: "lenin-esquerdismo",
      title: "A Enfermidade Infantil do 'Esquerdismo' no Comunismo",
      author: "Nikolai Lenin",
      year: 1920,
      category: "Estratégia política",
      universe: "politica",
      description: "Sobre táctica de compromissos, trabalho parlamentar e união com as massas na luta contra o capital.",
      tags: ["lenin", "esquerdismo", "tática", "comintern"],
      source: "https://www.marxists.org/portugues/lenin/1920/enfanti/",
      chapters: caps(1, 10)
    },

    /* ---- MARX ---- */
    {
      id: "marx-miseria",
      title: "Miséria da Filosofia",
      author: "Karl Marx",
      year: 1847,
      category: "Polêmica política",
      universe: "politica",
      description: "Resposta a Proudhon ('Filosofia da Miséria'): economia política, valor e a luta de classes.",
      tags: ["marx", "proudhon", "economia"],
      source: "https://www.marxists.org/portugues/marx/1847/miseria/",
      chapters: caps(1, 3)
    },
    {
      id: "marx-trabcap",
      title: "Trabalho Assalariado e Capital",
      author: "Karl Marx",
      year: 1849,
      category: "Economia política",
      universe: "politica",
      description: "Artigos no Neue Rheinische Zeitung: salário, capital, lucro e a natureza da exploração.",
      tags: ["marx", "salário", "capital"],
      source: "https://www.marxists.org/portugues/marx/1849/trabcap/",
      chapters: caps(1, 5)
    },
    {
      id: "marx-lutas",
      title: "A Luta de Classes na França, 1848-1850",
      author: "Karl Marx",
      year: 1850,
      category: "História",
      universe: "politica",
      description: "Análise da revolução de 1848 na França: juntinho, reação e ditadura do proletariado.",
      tags: ["marx", "1848", "frança"],
      source: "https://www.marxists.org/portugues/marx/1850/lutas/",
      chapters: caps(1, 4)
    },
    {
      id: "marx-brumario",
      title: "O 18 de Brumário de Luís Bonaparte",
      author: "Karl Marx",
      year: 1852,
      category: "História",
      universe: "politica",
      description: "O golpe de Napoleão III analisado pela luta de classes; 'a história repele-se: uma vez como tragédia, outra como farsa'.",
      tags: ["marx", "bonaparte", "estado"],
      source: "https://www.marxists.org/portugues/marx/1852/brumario/",
      chapters: caps(1, 7)
    },
    {
      id: "marx-intro",
      title: "Introdução à Crítica da Economia Política",
      author: "Karl Marx",
      year: 1857,
      category: "Economia política",
      universe: "politica",
      description: "Prefácio metodológico dos Grundrisse: produção, distribuição, troca e consumo; o método da economia política.",
      tags: ["marx", "método", "grunrisse"],
      source: "https://www.marxists.org/portugues/marx/1857/introducao/",
      chapters: caps(1, 2)
    },
    {
      id: "marx-guerra",
      title: "A Guerra Civil na França",
      author: "Karl Marx",
      year: 1871,
      category: "História",
      universe: "politica",
      description: "Os textos da AIT sobre a Comuna de Paris: a primeira ditadura do proletariado em ação.",
      tags: ["marx", "comuna de paris", "1871"],
      source: "https://www.marxists.org/portugues/marx/1871/guerra/",
      chapters: caps(1, 4)
    },
    {
      id: "marx-capital1",
      title: "O Capital — Volume I (capítulos iniciais)",
      author: "Karl Marx",
      year: 1867,
      category: "Economia política",
      universe: "politica",
      description: "Seções iniciais disponíveis no MIA em português: mercadoria, dinheiro e a mais-valia.",
      tags: ["marx", "o capital", "mais-valia"],
      source: "https://www.marxists.org/portugues/marx/1867/capital1/",
      chapters: caps(1, 4)
    },
    {
      id: "marx-gotha",
      title: "Crítica do Programa de Gotha",
      author: "Karl Marx",
      year: 1875,
      category: "Teoria política",
      universe: "politica",
      description: "Crítica ao programa do partido alemão; origem da fórmula 'de cada qual segundo suas capacidades…'.",
      tags: ["marx", "partido", "socialismo"],
      source: "https://www.marxists.org/portugues/marx/1875/critgo/",
      chapters: [{ file: "01.htm", title: "Nota de Engels" }, ...caps(2, 5)]
    },
    {
      id: "marx-salario",
      title: "Salário, Preço e Lucro",
      author: "Karl Marx",
      year: 1865,
      category: "Economia política",
      universe: "politica",
      description: "Discursos no Conselho Geral da AIT contra Weston: trabalho, salário, lucro e mais-valia.",
      tags: ["marx", "economia", "salário"],
      source: "https://www.marxists.org/portugues/marx/1865/salario/",
      chapters: caps(1, 12)
    },

    /* ---- ENGELS ---- */
    {
      id: "engels-sittrab",
      title: "A Situação da Classe Trabalhadora na Inglaterra",
      author: "Friedrich Engels",
      year: 1845,
      category: "História e pesquisa",
      universe: "politica",
      description: "Pesquisa de campo sobre a condição operária em Manchester: a experiência que fez Engels virar comunista.",
      tags: ["engels", "manchester", "classe operária"],
      source: "https://www.marxists.org/portugues/engels/1845/sittrab/",
      chapters: caps(1, 3)
    },
    {
      id: "engels-dusou",
      title: "Do Socialismo Utópico ao Socialismo Científico",
      author: "Friedrich Engels",
      year: 1880,
      category: "Teoria política",
      universe: "politica",
      description: "As três fontes do marxismo: do utopismo à crítica da economia política e à dialética.",
      tags: ["engels", "socialismo", "marxismo"],
      source: "https://www.marxists.org/portugues/engels/1880/dusou/",
      chapters: [
        { file: "01.htm", title: "I — O socialismo utópico" },
        { file: "02.htm", title: "II — A dialética" },
        { file: "03.htm", title: "III — O socialismo científico" }
      ]
    },
    {
      id: "engels-anti",
      title: "Anti-Dühring",
      author: "Friedrich Engels",
      year: 1878,
      category: "Filosofia",
      universe: "politica",
      description: "Polêmica contra Dühring que expõe de forma sistemática filosofia, economia e socialismo marxistas.",
      tags: ["engels", "dühring", "filosofia"],
      source: "https://www.marxists.org/portugues/engels/1878/anti/",
      chapters: caps(1, 4)
    },
    {
      id: "engels-origem",
      title: "A Origem da Família, da Propriedade Privada e do Estado",
      author: "Friedrich Engels",
      year: 1884,
      category: "Teoria política",
      universe: "politica",
      description: "Materialismo histórico aplicado à família, à propriedade e ao Estado.",
      tags: ["engels", "família", "estado", "propriedade"],
      source: "https://www.marxists.org/portugues/engels/1884/origem/",
      chapters: [{ file: "01.htm", title: "Prefácio à primeira edição" }, ...caps(2, 10)]
    },
    {
      id: "engels-feuerbach",
      title: "Ludwig Feuerbach e o Fim da Filosofia Clássica Alemã",
      author: "Friedrich Engels",
      year: 1886,
      category: "Filosofia",
      universe: "politica",
      description: "A relação entre a filosofia de Hegel, Feuerbach e o materialismo histórico.",
      tags: ["engels", "hegel", "feuerbach"],
      source: "https://www.marxists.org/portugues/engels/1886/feuerbach/",
      chapters: caps(1, 4)
    },
    {
      id: "engels-macaco",
      title: "O Papel do Trabalho na Transformação do Macaco em Homem",
      author: "Friedrich Engels",
      year: 1876,
      category: "Filosofia",
      universe: "politica",
      description: "A mão, o trabalho e a linguagem na evolução humana — ensaio da Dialética da Natureza.",
      tags: ["engels", "evolução", "trabalho"],
      source: "https://www.marxists.org/portugues/engels/1876/macaco/",
      chapters: unico("O papel do trabalho na transformação do macaco em homem")
    },
    {
      id: "engels-autoridade",
      title: "Sobre a Autoridade",
      author: "Friedrich Engels",
      year: 1873,
      category: "Polêmica política",
      universe: "politica",
      description: "Contra o anti-autoritarismo anarquista: revolução e indústria exigem autoridade.",
      tags: ["engels", "anarquismo", "autoridade"],
      source: "https://www.marxists.org/portugues/engels/1873/autoridade/",
      chapters: unico("Sobre a autoridade")
    },

    /* ---- ROSA LUXEMBURGO ---- */
    {
      id: "luxemburgo-reforma",
      title: "Reforma ou Revolução?",
      author: "Rosa Luxemburgo",
      year: 1899,
      category: "Polêmica política",
      universe: "politica",
      description: "Contra Bernstein: 'movimento' versus 'objetivo final', crédito, democracia e crise.",
      tags: ["rosa luxemburgo", "bernstein", "reforma", "revolução"],
      source: "https://www.marxists.org/portugues/luxemburgo/1899/reforma/",
      chapters: caps(1, 8)
    },
    {
      id: "luxemburgo-greve",
      title: "A Greve de Massas",
      author: "Rosa Luxemburgo",
      year: 1906,
      category: "Estratégia política",
      universe: "politica",
      description: "Partido e sindicatos na greve de massas: lições da revolução russa de 1905.",
      tags: ["rosa luxemburgo", "greve", "1905"],
      source: "https://www.marxists.org/portugues/luxemburgo/1906/greve/",
      chapters: caps(1, 6)
    },
    {
      id: "luxemburgo-acum",
      title: "A Acumulação do Capital",
      author: "Rosa Luxemburgo",
      year: 1913,
      category: "Economia política",
      universe: "politica",
      description: "Reprodução ampliada, meio não-capitalista e a dinâmica expansiva do capital.",
      tags: ["rosa luxemburgo", "acumulação", "economia"],
      source: "https://www.marxists.org/portugues/luxemburgo/1913/acum/",
      chapters: caps(1, 4)
    },
    {
      id: "luxemburgo-revrus",
      title: "A Revolução Russa",
      author: "Rosa Luxemburgo",
      year: 1918,
      category: "História e análise",
      universe: "politica",
      description: "Análise crítica da revolução bolchevique: Assembleia Constituinte, liberdade e ditadura.",
      tags: ["rosa luxemburgo", "revolução russa", "democracia"],
      source: "https://www.marxists.org/portugues/luxemburgo/1918/revrus/",
      chapters: caps(1, 4)
    },

    /* ---- TROTSKY ---- */
    {
      id: "trotsky-trrev",
      title: "A Revolução Traída",
      author: "Leon Trotsky",
      year: 1936,
      category: "História e análise",
      universe: "politica",
      description: "O que é a URSS e para onde vai: análise do Estado soviético após a ascensão do stalinismo.",
      tags: ["trotsky", "urss", "stalinismo"],
      source: "https://www.marxists.org/portugues/trotsky/1936/trrev/",
      chapters: caps(1, 11)
    },
    {
      id: "trotsky-revperm",
      title: "A Revolução Permanente",
      author: "Leon Trotsky",
      year: 1930,
      category: "Estratégia política",
      universe: "politica",
      description: "Revolução permanente versus socialismo num só país: réplica a Radek e Stalin.",
      tags: ["trotsky", "revolução permanente"],
      source: "https://www.marxists.org/portugues/trotsky/1930/revperm/",
      chapters: caps(1, 9)
    },
    {
      id: "trotsky-litrev",
      title: "Literatura e Revolução",
      author: "Leon Trotsky",
      year: 1923,
      category: "Cultura",
      universe: "politica",
      description: "Arte, cultura e revolução: o formalismo, o futuro da literatura e a política cultural soviética.",
      tags: ["trotsky", "literatura", "cultura"],
      source: "https://www.marxists.org/portugues/trotsky/1923/litrev/",
      chapters: caps(1, 8)
    },
    {
      id: "trotsky-licoes",
      title: "As Lições de Outubro",
      author: "Leon Trotsky",
      year: 1924,
      category: "História e análise",
      universe: "politica",
      description: "As lições tácticas da insurreição de 1917 para o partido bolchevique.",
      tags: ["trotsky", "outubro", "1917"],
      source: "https://www.marxists.org/portugues/trotsky/1924/licoes/",
      chapters: unico("As lições de outubro")
    },

    /* ---- GRAMSCI ---- */
    {
      id: "gramsci-meridional",
      title: "A Questão Meridional",
      author: "Antonio Gramsci",
      year: 1926,
      category: "Análise política",
      universe: "politica",
      description: "Norte e sul da Itália, intelectuais e a questão da aliança operário-camponesa.",
      tags: ["gramsci", "intelectuais", "italia"],
      source: "https://www.marxists.org/portugues/gramsci/1926/meridional/",
      chapters: caps(1, 2)
    },
    {
      id: "gramsci-conselhos",
      title: "Escritos sobre os Conselhos de Fábrica (1919-1920)",
      author: "Antonio Gramsci",
      year: 1920,
      category: "Análise política",
      universe: "politica",
      description: "A experiência dos conselhos de fábrica em Turim e a democracia operária.",
      tags: ["gramsci", "conselhos", "ordine nuovo"],
      source: "https://www.marxists.org/portugues/gramsci/1919/conselhos/",
      chapters: caps(1, 3)
    },

    /* ---- MARIÁTEGUI ---- */
    {
      id: "mariategui-7ensaios",
      title: "Sete Ensaios de Interpretação da Realidade Peruana",
      author: "José Carlos Mariátegui",
      year: 1928,
      category: "Análise política",
      universe: "politica",
      description: "Economia, questão indígena, terra, educação e religião no Peru — o marxismo americano.",
      tags: ["mariátegui", "peru", "indígena"],
      source: "https://www.marxists.org/portugues/mariategui/1928/7ensaios/",
      chapters: caps(1, 8)
    },

    /* ---- CHE GUEVARA ---- */
    {
      id: "che-socialismo",
      title: "O Socialismo e o Homem em Cuba",
      author: "Ernesto Che Guevara",
      year: 1965,
      category: "Ensaio",
      universe: "politica",
      description: "O novo homem socialista, trabalho e consciência na construção do socialismo.",
      tags: ["che guevara", "socialismo", "consciência"],
      source: "https://www.marxists.org/portugues/guevara/1965/socialismo/",
      chapters: unico("O socialismo e o homem em Cuba")
    },
    {
      id: "che-mensagem",
      title: "Mensagem aos Povos do Mundo pela Tricontinental",
      author: "Ernesto Che Guevara",
      year: 1967,
      category: "Documento histórico",
      universe: "politica",
      description: "'Criar dois, três, muitos Vietnãs': internacionalismo e a luta antiimperialista mundial.",
      tags: ["che guevara", "tricontinental", "internacionalismo"],
      source: "https://www.marxists.org/portugues/guevara/1967/mensagem/",
      chapters: unico("Mensagem aos povos do mundo")
    }
  ];
})();