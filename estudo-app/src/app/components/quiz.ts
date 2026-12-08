import { Component, ElementRef, computed, effect, inject, input, linkedSignal, untracked } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { Questao, ROTULO_TIPO } from '../data/modelos';
import { ProgressoService, RodadaSalva } from '../services/progresso.service';
import { MarkdownComponent } from './markdown';

interface Rodada {
  fila: Questao[];
  indice: number;
  escolha: number | null;
  respondida: boolean;
  acertos: number;
  erradas: Questao[];
  terminou: boolean;
  /** Rodada com todas as questões (só ela conta para a "melhor nota"). */
  completa: boolean;
}

const novaRodada = (fila: Questao[], completa: boolean): Rodada => ({
  fila,
  indice: 0,
  escolha: null,
  respondida: false,
  acertos: 0,
  erradas: [],
  terminou: false,
  completa,
});

@Component({
  selector: 'app-quiz',
  imports: [
    MatCardModule,
    MatRadioModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatExpansionModule,
    MarkdownComponent,
  ],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz {
  private readonly progresso = inject(ProgressoService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly disciplinaId = input.required<string>();
  readonly questoes = input.required<Questao[]>();

  protected readonly letras = 'ABCDEFGH';
  protected readonly rotuloTipo = ROTULO_TIPO;

  /** Retoma a rodada salva da disciplina; se não houver (ou o conteúdo mudou), começa uma nova. */
  protected readonly r = linkedSignal<Questao[], Rodada>({
    source: this.questoes,
    computation: (qs) => untracked(() => this.restaurar(qs)) ?? novaRodada(qs, true),
  });

  constructor() {
    // Cada mudança na rodada (resposta, próxima, refazer) vai para o navegador.
    effect(() => {
      const r = this.r();
      const id = untracked(() => this.disciplinaId());
      untracked(() => this.progresso.salvarRodada(id, this.paraSalvar(r)));
    });
  }

  private paraSalvar(r: Rodada): RodadaSalva {
    return {
      fila: r.fila.map((q) => q.id),
      indice: r.indice,
      escolha: r.escolha,
      respondida: r.respondida,
      acertos: r.acertos,
      erradas: r.erradas.map((q) => q.id),
      terminou: r.terminou,
      completa: r.completa,
    };
  }

  private restaurar(qs: Questao[]): Rodada | null {
    const salva = this.progresso.rodada(this.disciplinaId());
    if (!salva) return null;
    const porId = new Map(qs.map((q) => [q.id, q]));
    const fila = salva.fila.map((id) => porId.get(id));
    if (!fila.length || fila.some((q) => !q) || salva.indice >= fila.length) return null;
    // Rodada completa antiga, mas a matéria ganhou questões: acrescenta as novas no fim.
    const novas = salva.completa ? qs.filter((q) => !salva.fila.includes(q.id)) : [];
    return {
      fila: [...(fila as Questao[]), ...novas],
      indice: salva.indice,
      escolha: salva.escolha,
      respondida: salva.respondida,
      acertos: salva.acertos,
      erradas: salva.erradas.map((id) => porId.get(id)).filter((q): q is Questao => !!q),
      terminou: salva.terminou && !novas.length,
      completa: salva.completa,
    };
  }

  protected readonly atual = computed(() => this.r().fila[this.r().indice]);
  protected readonly total = computed(() => this.r().fila.length);
  protected readonly acertou = computed(() => this.r().escolha === this.atual()?.correta);
  protected readonly percentual = computed(() => {
    const r = this.r();
    return r.fila.length ? ((r.indice + (r.respondida ? 1 : 0)) / r.fila.length) * 100 : 0;
  });
  protected readonly melhor = computed(() => this.progresso.resultado(this.disciplinaId()));

  protected escolher(evento: MatRadioChange): void {
    if (this.r().respondida) return;
    this.r.update((r) => ({ ...r, escolha: evento.value as number }));
  }

  protected responder(): void {
    const { escolha } = this.r();
    const questao = this.atual();
    if (escolha === null || !questao) return;
    const certa = escolha === questao.correta;
    this.r.update((r) => ({
      ...r,
      respondida: true,
      acertos: r.acertos + (certa ? 1 : 0),
      erradas: certa ? r.erradas : [...r.erradas, questao],
    }));
  }

  protected proxima(): void {
    const r = this.r();
    if (r.indice + 1 >= r.fila.length) {
      this.r.update((x) => ({ ...x, terminou: true }));
      if (r.completa) {
        this.progresso.registrarResultado(this.disciplinaId(), r.acertos, r.fila.length);
      }
    } else {
      this.r.update((x) => ({ ...x, indice: x.indice + 1, escolha: null, respondida: false }));
    }
    this.voltarAoTopo();
  }

  protected refazerTudo(): void {
    this.r.set(novaRodada(this.questoes(), true));
    this.voltarAoTopo();
  }

  protected refazerErradas(): void {
    this.r.set(novaRodada(this.r().erradas, false));
    this.voltarAoTopo();
  }

  protected mensagem(acertos: number, total: number): string {
    const taxa = total ? acertos / total : 0;
    if (taxa === 1) return 'Perfeito! Gabaritou.';
    if (taxa >= 0.8) return 'Muito bom! Falta pouco para dominar.';
    if (taxa >= 0.6) return 'Bom caminho. Revise os pontos que errou.';
    return 'Vale reler os tópicos e tentar de novo.';
  }

  private voltarAoTopo(): void {
    // O rolamento acontece no mat-sidenav-content, não na janela.
    this.host.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
