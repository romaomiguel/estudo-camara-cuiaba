import { Injectable, computed, effect, signal } from '@angular/core';
import { DISCIPLINAS, conteudoDe } from '../data/disciplinas';
import { AULAS_JA_ESTUDADAS, DIAS_JA_ESTUDADOS } from '../data/calendario';

export type Tema = 'auto' | 'claro' | 'escuro';

/** Etapas do edital verticalizado: ler a aula, revisar e treinar com questões. */
export type Etapa = 'teoria' | 'revisao' | 'questoes';

export interface Resultado {
  acertos: number;
  total: number;
  /** Melhor nota (em acertos) já obtida no quiz completo. */
  melhor: number;
  data: string;
}

/** Rodada de questões em andamento numa disciplina (para continuar depois de fechar o app). */
export interface RodadaSalva {
  /** Ids das questões da rodada, na ordem. */
  fila: string[];
  indice: number;
  escolha: number | null;
  respondida: boolean;
  acertos: number;
  /** Ids das questões erradas até agora. */
  erradas: string[];
  terminou: boolean;
  completa: boolean;
}

export interface SimuladoFeito {
  data: string;
  segundos: number;
  total: number;
  acertos: number;
  /** Nota projetada para a prova de 100 pontos (null se faltou alguma área). */
  nota: number | null;
  porDisciplina: Record<string, { acertos: number; total: number }>;
}

export interface Plano {
  /** Dia em que o plano começa (AAAA-MM-DD). */
  inicio: string;
  /** Aulas do plano, no formato "disciplina/topico". */
  aulas: string[];
}

interface Estado {
  /** Ids dos tópicos já estudados (teoria), por disciplina. */
  estudados: Record<string, string[]>;
  revisados: Record<string, string[]>;
  praticados: Record<string, string[]>;
  resultados: Record<string, Resultado>;
  simulados: SimuladoFeito[];
  /** Dias (AAAA-MM-DD) em que houve atividade de estudo. */
  dias: string[];
  plano: Plano | null;
  tema: Tema;
  /** Dias do calendário do plano marcados como feitos (AAAA-MM-DD). */
  calendario: string[];
  /** Já importou os dias marcados no plano em .docx (só acontece uma vez). */
  importouPlano: boolean;
  /** Rodada de questões em andamento, por disciplina. */
  rodadas: Record<string, RodadaSalva>;
}

const CHAVE = 'estudo-cuiaba:v1';
const VAZIO: Estado = {
  estudados: {},
  revisados: {},
  praticados: {},
  resultados: {},
  simulados: [],
  dias: [],
  plano: null,
  tema: 'auto',
  calendario: [],
  importouPlano: false,
  rodadas: {},
};

export const paraIso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const doIso = (iso: string): Date => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
};

/** Todas as aulas (tópicos) de todas as disciplinas, na ordem das apostilas. */
export const todasAsAulas = (): string[] =>
  DISCIPLINAS.flatMap((d) => (conteudoDe(d.id)?.topicos ?? []).map((t) => `${d.id}/${t.id}`));

/** Guarda o progresso no navegador (localStorage), sem precisar de servidor. */
@Injectable({ providedIn: 'root' })
export class ProgressoService {
  private readonly estado = signal<Estado>(this.carregar());

  readonly tema = () => this.estado().tema;
  readonly plano = computed(() => this.estado().plano as Plano);
  readonly simulados = computed(() => this.estado().simulados);

  /** Dias seguidos de estudo (conta de hoje ou de ontem para trás). */
  readonly sequencia = computed(() => {
    const dias = new Set(this.estado().dias);
    let dia = new Date();
    if (!dias.has(paraIso(dia))) dia.setDate(dia.getDate() - 1);
    let n = 0;
    while (dias.has(paraIso(dia))) {
      n++;
      dia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() - 1);
    }
    return n;
  });

  readonly diasDeEstudo = computed(() => this.estado().dias.length);

  constructor() {
    effect(() => this.salvar(this.estado()));
  }

  // ------------------------------------------------------------ etapas por aula

  private lista(e: Estado, etapa: Etapa): Record<string, string[]> {
    return etapa === 'teoria' ? e.estudados : etapa === 'revisao' ? e.revisados : e.praticados;
  }

  marcado(etapa: Etapa, disciplina: string, topico: string): boolean {
    return this.lista(this.estado(), etapa)[disciplina]?.includes(topico) ?? false;
  }

  total(etapa: Etapa, disciplina: string): number {
    return this.lista(this.estado(), etapa)[disciplina]?.length ?? 0;
  }

  alternar(etapa: Etapa, disciplina: string, topico: string): void {
    this.estado.update((e) => {
      const lista = this.lista(e, etapa);
      const atuais = lista[disciplina] ?? [];
      const marcando = !atuais.includes(topico);
      const novos = marcando ? [...atuais, topico] : atuais.filter((t) => t !== topico);
      const campo = etapa === 'teoria' ? 'estudados' : etapa === 'revisao' ? 'revisados' : 'praticados';
      const proximo = { ...e, [campo]: { ...lista, [disciplina]: novos } };
      return marcando ? this.comAtividade(proximo) : proximo;
    });
  }

  estudado(disciplina: string, topico: string): boolean {
    return this.marcado('teoria', disciplina, topico);
  }

  totalEstudados(disciplina: string): number {
    return this.total('teoria', disciplina);
  }

  alternarEstudado(disciplina: string, topico: string): void {
    this.alternar('teoria', disciplina, topico);
  }

  // ------------------------------------------------------------ questões e simulados

  resultado(disciplina: string): Resultado | undefined {
    return this.estado().resultados[disciplina];
  }

  /** Registra o fim de uma rodada completa do quiz. */
  registrarResultado(disciplina: string, acertos: number, total: number): void {
    this.estado.update((e) => {
      const anterior = e.resultados[disciplina];
      const melhor = Math.max(acertos, anterior?.total === total ? anterior.melhor : 0);
      const resultado: Resultado = { acertos, total, melhor, data: new Date().toISOString() };
      return this.comAtividade({ ...e, resultados: { ...e.resultados, [disciplina]: resultado } });
    });
  }

  rodada(disciplina: string): RodadaSalva | undefined {
    return this.estado().rodadas[disciplina];
  }

  /** Guarda a rodada a cada resposta; assim sair e voltar ao app não perde nada. */
  salvarRodada(disciplina: string, rodada: RodadaSalva): void {
    this.estado.update((e) => ({ ...e, rodadas: { ...e.rodadas, [disciplina]: rodada } }));
  }

  registrarSimulado(feito: SimuladoFeito): void {
    this.estado.update((e) => this.comAtividade({ ...e, simulados: [feito, ...e.simulados].slice(0, 50) }));
  }

  // ------------------------------------------------------------ plano e tema

  /** Recomeça o plano de hoje em diante, só com as aulas ainda não estudadas. */
  replanejar(): void {
    this.estado.update((e) => ({
      ...e,
      plano: {
        inicio: paraIso(new Date()),
        aulas: todasAsAulas().filter((c) => {
          const [d, t] = c.split('/');
          return !(e.estudados[d]?.includes(t) ?? false);
        }),
      },
    }));
  }

  definirTema(tema: Tema): void {
    this.estado.update((e) => ({ ...e, tema }));
  }

  // ------------------------------------------------------------ calendário do plano

  diaFeito(iso: string): boolean {
    return this.estado().calendario.includes(iso);
  }

  readonly diasFeitos = computed(() => this.estado().calendario.length);

  alternarDia(iso: string): void {
    this.estado.update((e) => ({
      ...e,
      calendario: e.calendario.includes(iso) ? e.calendario.filter((d) => d !== iso) : [...e.calendario, iso],
    }));
  }

  // ------------------------------------------------------------ internos

  /** Traz para o app o que já foi estudado no plano em .docx: dias feitos e aulas lidas, sem marcar revisão. */
  private importarPlano(e: Estado): Estado {
    if (e.importouPlano) return e;
    const estudados = { ...e.estudados };
    for (const chave of AULAS_JA_ESTUDADAS) {
      const [d, t] = chave.split('/');
      const atuais = estudados[d] ?? [];
      if (!atuais.includes(t)) estudados[d] = [...atuais, t];
    }
    return {
      ...e,
      estudados,
      calendario: [...new Set([...e.calendario, ...DIAS_JA_ESTUDADOS])],
      dias: [...new Set([...e.dias, ...DIAS_JA_ESTUDADOS])].sort(),
      importouPlano: true,
    };
  }


  private comAtividade(e: Estado): Estado {
    const hoje = paraIso(new Date());
    return e.dias.includes(hoje) ? e : { ...e, dias: [...e.dias, hoje].slice(-400) };
  }

  private carregar(): Estado {
    let lido: Estado = VAZIO;
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto) lido = { ...VAZIO, ...(JSON.parse(bruto) as Partial<Estado>) };
    } catch {
      /* armazenamento indisponível ou corrompido */
    }
    lido = this.importarPlano(lido);
    return lido.plano
      ? lido
      : { ...lido, plano: { inicio: paraIso(new Date()), aulas: todasAsAulas() } };
  }

  private salvar(estado: Estado): void {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch {
      /* modo privado ou cota cheia: o progresso só não persiste */
    }
  }
}
