import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AreaDia, CALENDARIO, DiaCalendario } from '../../data/calendario';
import { conteudoDe, disciplinaPorId, tituloLimpo } from '../../data/disciplinas';
import { ProgressoService, doIso, paraIso } from '../../services/progresso.service';

interface Celula {
  iso: string;
  numero: number;
  dia?: DiaCalendario;
}

interface Mes {
  chave: string;
  nome: string;
  celulas: (Celula | null)[];
}

const ICONE_AREA: Record<AreaDia, string> = {
  TI: 'memory',
  Legislação: 'history_edu',
  Base: 'menu_book',
  Questões: 'quiz',
  Simulado: 'timer',
  Discursiva: 'edit_note',
  Revisão: 'replay',
  Prova: 'flag',
};

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

@Component({
  selector: 'app-calendario',
  imports: [DatePipe, RouterLink, MatButtonModule, MatCheckboxModule, MatIconModule],
  templateUrl: './calendario.html',
  styleUrl: './calendario.scss',
})
export class Calendario {
  protected readonly progresso = inject(ProgressoService);
  protected readonly icone = ICONE_AREA;
  protected readonly semanaNomes = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  protected readonly hoje = paraIso(new Date());

  private readonly porData = new Map(CALENDARIO.map((d) => [d.data, d]));

  /** Dia aberto no painel: hoje, se estiver no plano; senão o primeiro dia não feito. */
  protected readonly selecionado = signal<string>(
    this.porData.has(this.hoje) ? this.hoje : (CALENDARIO.find((d) => d.data >= this.hoje) ?? CALENDARIO[0]).data,
  );

  protected readonly meses: Mes[] = this.montarMeses();
  protected readonly mesAtual = signal(
    Math.max(0, this.meses.findIndex((m) => m.chave === this.selecionado().slice(0, 7))),
  );

  protected readonly dia = computed(() => this.porData.get(this.selecionado())!);
  protected readonly total = CALENDARIO.length;
  protected readonly feitos = computed(() => CALENDARIO.filter((d) => this.progresso.diaFeito(d.data)).length);
  protected readonly pendentes = computed(
    () => CALENDARIO.filter((d) => d.data < this.hoje && !this.progresso.diaFeito(d.data)).length,
  );
  protected readonly faltam = computed(() => CALENDARIO.filter((d) => d.data > this.hoje).length);

  protected selecionar(iso: string): void {
    if (this.porData.has(iso)) this.selecionado.set(iso);
  }

  protected irParaHoje(): void {
    const alvo = this.porData.has(this.hoje) ? this.hoje : (CALENDARIO.find((d) => d.data >= this.hoje) ?? CALENDARIO[0]).data;
    this.selecionado.set(alvo);
    this.mesAtual.set(Math.max(0, this.meses.findIndex((m) => m.chave === alvo.slice(0, 7))));
  }

  protected data(iso: string): Date {
    return doIso(iso);
  }

  protected rotuloTipo(d: DiaCalendario): string {
    return d.tipo === 'prova' ? 'Dia da prova' : d.tipo === 'sabado' ? 'Sábado: prática' : d.tipo === 'domingo' ? 'Domingo: simulado/revisão' : 'Dia de estudo';
  }

  /** "ti/item-7-..." -> nome curto da aula e da disciplina, para o link. */
  protected aula(chave: string): { disciplina: string; topico: string; nome: string; materia: string } {
    const [disciplina, topico] = chave.split('/');
    const t = conteudoDe(disciplina)?.topicos.find((x) => x.id === topico);
    return {
      disciplina,
      topico,
      nome: t ? tituloLimpo(t.titulo) : topico,
      materia: disciplinaPorId(disciplina)?.nome ?? disciplina,
    };
  }

  protected estudada(chave: string): boolean {
    const [d, t] = chave.split('/');
    return this.progresso.estudado(d, t);
  }

  protected estado(iso: string): 'feito' | 'atrasado' | 'hoje' | 'futuro' {
    if (this.progresso.diaFeito(iso)) return 'feito';
    if (iso === this.hoje) return 'hoje';
    return iso < this.hoje ? 'atrasado' : 'futuro';
  }

  private montarMeses(): Mes[] {
    const meses: Mes[] = [];
    const primeiro = doIso(CALENDARIO[0].data);
    const ultimo = doIso(CALENDARIO[CALENDARIO.length - 1].data);
    for (let m = new Date(primeiro.getFullYear(), primeiro.getMonth(), 1); m <= ultimo; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) {
      const celulas: (Celula | null)[] = [];
      const vazio = (m.getDay() + 6) % 7; // semana começa na segunda
      for (let i = 0; i < vazio; i++) celulas.push(null);
      const dias = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= dias; d++) {
        const iso = paraIso(new Date(m.getFullYear(), m.getMonth(), d));
        celulas.push({ iso, numero: d, dia: this.porData.get(iso) });
      }
      meses.push({ chave: paraIso(m).slice(0, 7), nome: `${MESES[m.getMonth()]} ${m.getFullYear()}`, celulas });
    }
    return meses;
  }
}
