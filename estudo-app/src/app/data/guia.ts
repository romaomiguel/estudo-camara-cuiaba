/**
 * Conteúdo da página "Guia do concurso": estrutura da prova, estratégia, fontes e como treinar.
 * Regras da prova: Edital nº 001/2026-CMC (consolidado em 26/10/2026), itens 1.4, 9.1 e 9.2.
 *
 * Os links de "Fontes usadas" são as mesmas fontes citadas nos tópicos (linha "Fonte:" de cada
 * aula). Os de tipo "busca" são pesquisas prontas para o que não tem endereço oficial estável.
 */
import { conteudoDe, tituloLimpo } from './disciplinas';

export type TipoLink = 'oficial' | 'estudo' | 'busca';

export interface Link {
  rotulo: string;
  url: string;
  tipo: TipoLink;
}

export interface Recurso {
  titulo: string;
  descricao: string;
  links: Link[];
}

export interface GrupoMaterial {
  id: string;
  titulo: string;
  icone: string;
  intro?: string;
  recursos: Recurso[];
}

export const ROTULO_LINK: Record<TipoLink, string> = {
  oficial: 'Fonte oficial',
  estudo: 'Material de estudo',
  busca: 'Pesquisa pronta',
};

const busca = (rotulo: string, consulta: string): Link => ({
  rotulo,
  url: `https://www.google.com/search?q=${encodeURIComponent(consulta)}`,
  tipo: 'busca',
});

// ------------------------------------------------------------------ estrutura da prova

/** Quadro do item 9.1.3 (nível superior), conferido na tabela da página 15 do edital. */
export const LINHAS_PROVA = [
  {
    area: 'Conhecimentos Básicos',
    disciplinas: 'Língua Portuguesa; Raciocínio Lógico e Matemático; Noções de Informática',
    questoes: 15,
    pontos: '1,00',
    total: 15,
  },
  {
    area: 'Conhecimentos Gerais',
    disciplinas: 'História e Geografia de MT; Noções de Ética e Filosofia; Relações Interpessoais; Noções de Administração Pública',
    questoes: 15,
    pontos: '1,00',
    total: 15,
  },
  {
    area: 'Conhecimentos Específicos',
    disciplinas: 'Legislação; disciplina específica do cargo (TI)',
    questoes: 40,
    pontos: '1,75',
    total: 70,
  },
];

export const REGRAS_PROVA: { icone: string; titulo: string; texto: string }[] = [
  {
    icone: 'quiz',
    titulo: 'Etapas (item 1.4)',
    texto:
      'Prova objetiva (70 questões de 4 alternativas, 100 pontos) e prova discursiva, no mesmo dia: domingo, 20/12/2026, de manhã para Analista Legislativo. Para nível superior há ainda avaliação de títulos (classificatória, até 9 pontos).',
  },
  {
    icone: 'rule',
    titulo: 'Habilitação na objetiva (item 9.1.5)',
    texto: 'No mínimo 40 pontos (40%) e não zerar nenhuma das três áreas. Quem não atingir é eliminado.',
  },
  {
    icone: 'edit_note',
    titulo: 'Prova discursiva (itens 9.2.2 a 9.2.8)',
    texto:
      'Tema de conhecimento específico do cargo, de 20 a 30 linhas, 100 pontos (80 de conteúdo e 20 de correção formal), sem consulta, à caneta azul ou preta. Só é corrigida para quem foi habilitado na objetiva e ficou até 20 vezes o número de vagas (mais empatados). Texto com menos de 20 linhas leva nota zero.',
  },
];

// ------------------------------------------------------------------ estratégia

export interface PassoEstrategia {
  titulo: string;
  texto: string;
  /** Ids de disciplinas do app (rota /disciplina/:id). */
  disciplinas: string[];
}

export const ESTRATEGIA: PassoEstrategia[] = [
  {
    titulo: 'Específicos: TI e Legislação',
    texto:
      '70 dos 100 pontos (40 questões de 1,75). O edital não diz quantas são de cada disciplina. Legislação é cobrada na letra da lei.',
    disciplinas: ['ti', 'legislacao'],
  },
  {
    titulo: 'Conhecimentos Básicos',
    texto: '15 questões de 1 ponto. Português e RLM têm muitas questões reais da Selecon para treinar.',
    disciplinas: ['portugues', 'rlm', 'informatica'],
  },
  {
    titulo: 'Conhecimentos Gerais',
    texto:
      '15 questões de 1 ponto. Zerar uma área elimina, então não deixe nenhuma de lado. Adm. Pública caiu muito na Câmara 2021; História e Geografia de MT exige memória de datas e nomes.',
    disciplinas: ['mato-grosso', 'etica', 'relacoes', 'adm-publica'],
  },
];

export const REGRA_DE_OURO =
  'Não pode zerar nenhuma área: distribua o estudo, mas dê mais tempo aos Específicos, que valem 70 pontos. A discursiva também é sobre conhecimento específico do cargo.';

// ------------------------------------------------------------------ fontes usadas

const planalto = (rotulo: string, url: string): Link => ({ rotulo, url, tipo: 'oficial' });

export const MATERIAIS: GrupoMaterial[] = [
  {
    id: 'legislacao',
    titulo: 'Edital e legislação municipal',
    icone: 'gavel',
    intro: 'Cobradas na letra da lei. Use sempre o texto oficial atualizado.',
    recursos: [
      {
        titulo: 'Edital nº 001/2026-CMC (consolidado com as retificações 01 e 02)',
        descricao: 'Conteúdo programático (Anexo V), quadro da prova (item 9.1.3) e cronograma.',
        links: [{ rotulo: 'Instituto Selecon', url: 'https://selecon.org.br', tipo: 'oficial' }],
      },
      {
        titulo: 'Lei Orgânica e Regimento Interno (Resolução nº 08/2016)',
        descricao:
          'Textos compilados do portal da Câmara. A apostila usa a LOM com as Emendas até a nº 51/2026 e o Regimento com as Resoluções até a nº 18/2026.',
        links: [{ rotulo: 'Portal legislativo da Câmara', url: 'https://legislativo.camaracuiaba.mt.gov.br', tipo: 'oficial' }],
      },
      {
        titulo: 'LC nº 93/2003 (Estatuto dos Servidores)',
        descricao: 'Cópia não oficial do Jusbrasil, aprovada para uso.',
        links: [
          { rotulo: 'Jusbrasil', url: 'https://www.jusbrasil.com.br/legislacao/594089/lei-complementar-93-03', tipo: 'estudo' },
        ],
      },
      {
        titulo: 'LC nº 235/2011 (Plano de Cargos), com a LC nº 609/2026',
        descricao: 'Texto consolidado. Vale a redação até a LC 609/2026, como pede o edital.',
        links: [busca('Buscar o texto consolidado', 'Lei Complementar 235/2011 Cuiabá consolidada')],
      },
    ],
  },
  {
    id: 'federal',
    titulo: 'Leis federais e jurisprudência',
    icone: 'account_balance',
    intro: 'Textos conferidos no Planalto e no portal do STF.',
    recursos: [
      {
        titulo: 'Administração Pública',
        descricao: 'Constituição (arts. 2º, 5º, 18, 37, 41, 70 e 71), Lei 9.784/1999, Lei 4.717/1965, CTN (art. 78) e Súmula 473.',
        links: [
          planalto('Constituição', 'https://planalto.gov.br/ccivil_03/constituicao/constituicao.htm'),
          planalto('Lei 9.784/1999', 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm'),
          planalto('Lei 4.717/1965', 'https://planalto.gov.br/ccivil_03/leis/l4717.htm'),
          planalto('CTN', 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm'),
          { rotulo: 'Súmula 473 (STF)', url: 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=1602', tipo: 'oficial' },
        ],
      },
      {
        titulo: 'Leis cobradas em TI e Informática',
        descricao: 'Lei 14.133/2021, LGPD (13.709/2018) e LAI (12.527/2011).',
        links: [
          planalto('Lei 14.133/2021', 'https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2021/Lei/L14133.htm'),
          planalto('LGPD', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'),
          planalto('LAI', 'https://planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12527.htm'),
        ],
      },
    ],
  },
  {
    id: 'ti',
    titulo: 'TI: documentação oficial',
    icone: 'terminal',
    intro: 'As fontes de cada tópico de TI estão na linha "Fonte" da aula. Estas são as principais.',
    recursos: [
      {
        titulo: 'Scrum, Git e Docker',
        descricao: 'Guia do Scrum 2020 e documentações oficiais.',
        links: [
          { rotulo: 'Scrum Guides', url: 'https://scrumguides.org', tipo: 'oficial' },
          { rotulo: 'Git', url: 'https://git-scm.com/book/pt-br/v2', tipo: 'oficial' },
          { rotulo: 'Docker', url: 'https://docs.docker.com', tipo: 'oficial' },
        ],
      },
      {
        titulo: 'Web, redes e segurança',
        descricao: 'MDN Web Docs, RFCs da IETF e Cartilha de Segurança do CERT.br.',
        links: [
          { rotulo: 'MDN Web Docs', url: 'https://developer.mozilla.org/pt-BR/', tipo: 'oficial' },
          { rotulo: 'RFC Editor', url: 'https://www.rfc-editor.org', tipo: 'oficial' },
          { rotulo: 'Cartilha CERT.br', url: 'https://cartilha.cert.br', tipo: 'oficial' },
        ],
      },
    ],
  },
  {
    id: 'provas',
    titulo: 'Provas da Selecon usadas nas questões',
    icone: 'fact_check',
    intro:
      'As questões reais do app vêm destas provas, sempre com o gabarito oficial: Câmara de Cuiabá 2021 (Analista e Técnico), EMGEPRON 2021, CREA-RJ 2023, LIMPURB Cuiabá 2022 e Boa Vista-RR 2019.',
    recursos: [
      {
        titulo: 'Páginas dos concursos na Selecon',
        descricao: 'Provas e gabaritos oficiais.',
        links: [
          { rotulo: 'EMGEPRON 2021', url: 'https://selecon.org.br/concursos/emgepron-2021-rj/', tipo: 'oficial' },
          { rotulo: 'Gabarito CREA-RJ 2023', url: 'https://selecon.org.br/wp-content/uploads/2023/03/GAB-CREA-OFIC-ANALISTA-DE-TI.pdf', tipo: 'oficial' },
        ],
      },
    ],
  },
];

// ------------------------------------------------------------------ itens de TI (vêm do conteúdo)

export interface BlocoTI {
  n: number;
  bloco: string;
  estudar: string;
  onde: string;
}

/** Um bloco por tópico de TI: o item do edital e a fonte vêm direto do .md (sem duplicar texto). */
export const BLOCOS_TI: BlocoTI[] = (conteudoDe('ti')?.topicos ?? []).map((t, i) => ({
  n: i + 1,
  bloco: tituloLimpo(t.titulo),
  estudar: (t.edital ?? '').replace(/\*\*/g, ''),
  onde: (t.fonte ?? '').replace(/\*\*/g, ''),
}));

// ------------------------------------------------------------------ treinar

export const BANCOS_QUESTOES: { nome: string; texto: string; url: string }[] = [
  {
    nome: 'QConcursos',
    texto: 'Banco de questões. Filtre por disciplina e pela banca Selecon.',
    url: 'https://www.qconcursos.com',
  },
  {
    nome: 'TEC Concursos',
    texto: 'Banco de questões, com filtro por banca e estatística de desempenho.',
    url: 'https://www.tecconcursos.com.br',
  },
  {
    nome: 'Instituto Selecon',
    texto: 'Provas e gabaritos oficiais dos concursos da banca.',
    url: 'https://selecon.org.br',
  },
];

export const PASSOS_DISCURSIVA = [
  'Escolha um tema do conteúdo específico de TI do edital (por exemplo, "modelo OSI" ou "política de segurança da informação e ISO 27001").',
  'Escreva de 20 a 30 linhas, à mão, sem consulta, cronometrando o tempo.',
  'Avalie pelos critérios do item 9.2.4: conteúdo (80 pontos: fidelidade ao tema, consistência, fundamentação e progressão) e correção formal (20 pontos).',
];

export const ROTINA =
  'Estude a aula, faça as questões da disciplina, revise os erros e os flashcards, e escreva uma discursiva por semana.';

// ------------------------------------------------------------------ NotebookLM

export interface Prompt {
  titulo: string;
  onde: string;
  texto: string;
}

export const PASSOS_NOTEBOOKLM = [
  'Crie um notebook (por exemplo, "Câmara Cuiabá – Analista TI").',
  'Suba como fontes: o edital, as 4 leis municipais, a Lei 14.133, a LGPD, a LAI e o Scrum Guide.',
  'Gere o guia de estudo, o mapa mental e o áudio.',
  'Confira sempre o número do artigo no texto oficial antes de decorar.',
];

export const PROMPTS: Prompt[] = [
  {
    titulo: 'Guia de estudo organizado',
    onde: 'Chat do notebook',
    texto:
      'Com base somente nas fontes deste notebook, monte um guia de estudo para o cargo Analista Legislativo - TI. Organize por tema. Em cada tema: resumo objetivo, pontos que mais caem em prova e 3 a 5 questões de revisão com gabarito comentado. Cite de qual fonte veio cada parte.',
  },
  {
    titulo: 'Pontos de maior incidência nas leis',
    onde: 'Chat do notebook, depois de subir as leis',
    texto:
      'Resuma os pontos da Lei Orgânica e do Regimento Interno com números, prazos e quóruns, com base nas fontes. Cite o artigo de cada ponto.',
  },
  {
    titulo: 'Podcast de revisão',
    onde: 'Personalizar a Visão geral em áudio',
    texto:
      'Foco em prova de concurso público, nível superior. Explique como revisão para quem já estudou, com exemplos práticos, citando o artigo ou a fonte de cada ponto.',
  },
];
