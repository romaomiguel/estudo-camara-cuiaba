import { Component, computed, input, linkedSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Flashcard } from '../data/modelos';
import { MarkdownComponent } from './markdown';

/** Cartão com a aula de onde veio (para mostrar no canto do cartão). */
export interface CartaoAula extends Flashcard {
  aula: string;
}

interface Baralho {
  fila: CartaoAula[];
  indice: number;
  virado: boolean;
  sabia: number;
  revisar: CartaoAula[];
  terminou: boolean;
}

const novoBaralho = (fila: CartaoAula[]): Baralho => ({
  fila,
  indice: 0,
  virado: false,
  sabia: 0,
  revisar: [],
  terminou: false,
});

/** Embaralha uma cópia (Fisher–Yates). */
function embaralhar<T>(lista: T[]): T[] {
  const c = [...lista];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

/**
 * Flashcards da disciplina: mostra a pergunta, o aluno tenta lembrar, vira o cartão e marca
 * "Sabia" ou "Revisar". No fim, dá para repetir só os que marcou para revisar.
 * Teclado: espaço/Enter vira; seta direita = sabia; seta esquerda = revisar.
 */
@Component({
  selector: 'app-flashcards',
  imports: [MatButtonModule, MatIconModule, MatProgressBarModule, MarkdownComponent],
  host: { '(keydown)': 'tecla($event)' },
  template: `
    @if (!b().terminou) {
      @if (atual(); as c) {
        <div class="topo">
          <span>Cartão {{ b().indice + 1 }} de {{ b().fila.length }}</span>
          <span class="placar"><mat-icon>check_circle</mat-icon> {{ b().sabia }}</span>
        </div>
        <mat-progress-bar mode="determinate" [value]="percentual()" aria-label="Andamento dos cartões" />

        <button
          type="button"
          class="cartao"
          [class.virado]="b().virado"
          (click)="virar()"
          [attr.aria-label]="b().virado ? 'Resposta. Toque para ver a pergunta' : 'Pergunta. Toque para ver a resposta'"
        >
          <span class="aula etiqueta">{{ c.aula }}</span>
          @if (!b().virado) {
            <span class="lado">Pergunta</span>
            <app-markdown class="texto" [texto]="c.pergunta" [inline]="true" />
            <span class="dica"><mat-icon>touch_app</mat-icon> Toque para ver a resposta</span>
          } @else {
            <span class="lado">Resposta</span>
            <app-markdown class="texto" [texto]="c.resposta" [inline]="true" />
          }
        </button>

        <div class="acoes">
          @if (!b().virado) {
            <button mat-flat-button (click)="virar()"><mat-icon>flip</mat-icon> Ver resposta</button>
          } @else {
            <button mat-stroked-button (click)="marcar(false)"><mat-icon>replay</mat-icon> Revisar</button>
            <button mat-flat-button (click)="marcar(true)"><mat-icon>check</mat-icon> Sabia</button>
          }
        </div>
        <p class="atalhos">No computador: espaço vira · → sabia · ← revisar</p>
      } @else {
        <p class="subtitulo">Esta disciplina não tem flashcards.</p>
      }
    } @else {
      <div class="fim">
        <p class="nota"><strong>{{ b().sabia }}</strong> / {{ b().fila.length }}</p>
        <p>{{ b().revisar.length ? 'Repita os que marcou para revisar até zerar.' : 'Você lembrou de todos!' }}</p>
        <div class="acoes">
          @if (b().revisar.length) {
            <button mat-flat-button (click)="repetirRevisar()">
              <mat-icon>replay</mat-icon> Repetir os {{ b().revisar.length }} para revisar
            </button>
          }
          <button mat-stroked-button (click)="recomecar()"><mat-icon>shuffle</mat-icon> Embaralhar tudo de novo</button>
        </div>
      </div>
    }
  `,
  styles: `
    :host { display: block; outline: none; }
    .topo {
      display: flex;
      justify-content: space-between;
      font: var(--mat-sys-label-large);
      color: var(--mat-sys-on-surface-variant);
      margin-bottom: 6px;
    }
    .placar { display: inline-flex; align-items: center; gap: 4px; }
    .placar mat-icon { font-size: 18px; width: 18px; height: 18px; color: var(--ok-border); }
    .cartao {
      all: unset;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      width: 100%;
      min-height: 240px;
      margin-top: 16px;
      padding: 28px 20px 20px;
      border-radius: 20px;
      position: relative;
      cursor: pointer;
      text-align: center;
      background: var(--mat-sys-surface-container-high);
      color: var(--mat-sys-on-surface);
      border: 1px solid var(--mat-sys-outline-variant);
      transition: background 0.2s;
      font: var(--mat-sys-title-medium);
      line-height: 1.5;
    }
    .cartao:focus-visible { outline: 3px solid var(--mat-sys-primary); outline-offset: 2px; }
    .cartao.virado {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
      font: var(--mat-sys-body-large);
    }
    .aula {
      position: absolute;
      top: 10px;
      left: 16px;
      right: 16px;
      text-align: left;
      color: var(--mat-sys-on-surface-variant);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .lado {
      font: var(--mat-sys-label-medium);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.75;
    }
    .dica {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }
    .dica mat-icon { font-size: 18px; width: 18px; height: 18px; }
    .acoes { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 16px; }
    .atalhos {
      text-align: center;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
      margin-top: 12px;
    }
    @media (hover: none) { .atalhos { display: none; } }
    .fim { text-align: center; padding: 24px 0; }
    .nota { font: var(--mat-sys-display-small); margin: 0 0 8px; }
  `,
})
export class Flashcards {
  readonly cartoes = input.required<CartaoAula[]>();

  /** Recomeça (embaralhado) se a disciplina mudar. */
  protected readonly b = linkedSignal<CartaoAula[], Baralho>({
    source: this.cartoes,
    computation: (cs) => novoBaralho(embaralhar(cs)),
  });

  protected readonly atual = computed(() => this.b().fila[this.b().indice]);
  protected readonly percentual = computed(() => {
    const b = this.b();
    return b.fila.length ? (b.indice / b.fila.length) * 100 : 0;
  });

  protected virar(): void {
    this.b.update((b) => ({ ...b, virado: !b.virado }));
  }

  protected marcar(sabia: boolean): void {
    const c = this.atual();
    if (!c) return;
    this.b.update((b) => {
      const ultimo = b.indice + 1 >= b.fila.length;
      return {
        ...b,
        indice: ultimo ? b.indice : b.indice + 1,
        virado: false,
        sabia: b.sabia + (sabia ? 1 : 0),
        revisar: sabia ? b.revisar : [...b.revisar, c],
        terminou: ultimo,
      };
    });
  }

  protected repetirRevisar(): void {
    this.b.set(novoBaralho(embaralhar(this.b().revisar)));
  }

  protected recomecar(): void {
    this.b.set(novoBaralho(embaralhar(this.cartoes())));
  }

  protected tecla(e: KeyboardEvent): void {
    if (this.b().terminou) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.virar();
    } else if (this.b().virado && e.key === 'ArrowRight') this.marcar(true);
    else if (this.b().virado && e.key === 'ArrowLeft') this.marcar(false);
  }
}
