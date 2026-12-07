export interface Topico {
  id: string;
  titulo: string;
  /** Conteúdo em Markdown. */
  conteudo: string;
  /** Macetes curtos mostrados no bloco "Fixação" (vazio = sem bloco). Aceita Markdown inline. */
  fixacao: string[];
  /** Rótulo opcional do bloco, ex.: "números da LC 93". */
  fixacaoTitulo?: string;
  /** Item do edital que o tópico cobre (linha "> **Edital:**" do .md). */
  edital?: string;
  /** De onde saiu o conteúdo: lei, norma, documentação, apostila (linha "> **Fonte:**"). */
  fonte?: string;
  /** Cartões pergunta/resposta (bloco "> **FLASHCARDS**"). */
  flashcards: Flashcard[];
}

export interface Flashcard {
  pergunta: string;
  resposta: string;
}

/** prova = questão de concurso anterior; apostila = questão da apostila; autoral = escrita para o app. */
export type TipoQuestao = 'prova' | 'apostila' | 'autoral';

export const ROTULO_TIPO: Record<TipoQuestao, string> = {
  prova: 'Prova anterior',
  apostila: 'Apostila',
  autoral: 'Autoral',
};

export interface Questao {
  id: string;
  enunciado: string;
  alternativas: string[];
  /** Índice (0 = A) da alternativa correta. */
  correta: number;
  comentario: string;
  /** Banca, órgão, cargo e ano, ou "Autoral · estilo Selecon". */
  origem?: string;
  tipo?: TipoQuestao;
}

export type Area = 'basicos' | 'gerais' | 'especificos';

export interface Disciplina {
  id: string;
  numero: string;
  nome: string;
  /** Versão curta para o menu lateral. */
  nomeCurto: string;
  icone: string;
  area: Area;
  /** Quantidade estimada de questões na prova (o edital fixa só o total por área). */
  questoesProva: number;
  /** Arquivo de origem do conteúdo na série de estudo. */
  arquivo: string;
}

/** Prioridade de estudo anotada no cabeçalho de cada .md. */
export type Peso = 'facil' | 'medio' | 'alto' | 'critico';

export const ROTULO_PESO: Record<Peso, string> = {
  facil: 'fácil',
  medio: 'médio',
  alto: 'alto',
  critico: 'crítico',
};

export interface ConteudoDisciplina {
  peso?: Peso;
  /** Texto de abertura (Markdown) mostrado antes dos tópicos. */
  intro?: string;
  topicos: Topico[];
  questoes: Questao[];
}

export const NOME_AREA: Record<Area, string> = {
  basicos: 'Conhecimentos Básicos',
  gerais: 'Conhecimentos Gerais',
  especificos: 'Conhecimentos Específicos',
};
