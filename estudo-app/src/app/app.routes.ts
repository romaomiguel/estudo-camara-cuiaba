import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Plenário · Estudo Câmara de Cuiabá',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'edital',
    title: 'Edital verticalizado · Plenário',
    loadComponent: () => import('./pages/edital/edital').then((m) => m.Edital),
  },
  {
    path: 'cronograma',
    title: 'Cronograma · Plenário',
    loadComponent: () => import('./pages/cronograma/cronograma').then((m) => m.Cronograma),
  },
  {
    path: 'calendario',
    title: 'Calendário do plano · Plenário',
    loadComponent: () => import('./pages/calendario/calendario').then((m) => m.Calendario),
  },
  {
    path: 'simulado',
    title: 'Simulados · Plenário',
    loadComponent: () => import('./pages/simulado/simulado').then((m) => m.Simulado),
  },
  {
    path: 'desempenho',
    title: 'Desempenho · Plenário',
    loadComponent: () => import('./pages/desempenho/desempenho').then((m) => m.Desempenho),
  },
  {
    path: 'guia',
    title: 'Guia do concurso · Plenário',
    loadComponent: () => import('./pages/guia/guia').then((m) => m.Guia),
  },
  {
    path: 'disciplina/:id',
    title: 'Disciplina · Plenário',
    loadComponent: () => import('./pages/disciplina/disciplina').then((m) => m.Disciplina),
  },
  { path: '**', redirectTo: '' },
];
