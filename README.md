# Estudo · Câmara de Cuiabá — Analista Legislativo (TI)

Sistema de estudo para o concurso da Câmara Municipal de Cuiabá (Edital nº 001/2026-CMC,
banca Instituto Selecon). **Prova objetiva e discursiva: domingo, 20/12/2026.**

App publicado no GitHub Pages: `https://<seu-usuario>.github.io/<nome-do-repositorio>/`.
Funciona no celular e no computador, instala na tela inicial e funciona offline depois do
primeiro acesso.

## O que tem aqui

| Pasta / arquivo | O quê |
|---|---|
| `conteudo/` | As 9 disciplinas em Markdown: tópicos (com item do edital e fonte), resumo, "o que mais cai", fixação, flashcards, questões e gabarito comentado. **É a fonte de todo o conteúdo do app.** |
| `estudo-app/` | O app (Angular + Angular Material, PWA). Veja o [README do app](estudo-app/README.md). |
| `.github/workflows/publicar.yml` | Compila e publica no GitHub Pages a cada push na `main`. |

O conteúdo fica **separado do código**: para corrigir ou ampliar uma aula, edite só o `.md` em
`conteudo/`. O app é gerado a partir dele.

## Regras do conteúdo

- Único referencial do conteúdo programático: o edital consolidado (26/10/2026).
- Cada tópico indica o item do edital e a **fonte** (lei, norma, documentação oficial ou apostila).
- Questões de provas anteriores trazem banca, órgão, cargo e ano, com o **gabarito oficial**.
  Questões autorais vêm marcadas como **Autoral · estilo Selecon**. As da apostila, como
  **Apostila Editora Solução**.
- O que não tem fonte confirmada fica marcado como **pendente de fonte**.

| Disciplina | Área | Arquivo |
|---|---|---|
| Língua Portuguesa | Básicos | `01-portugues.md` |
| Raciocínio Lógico e Matemático | Básicos | `02-rlm.md` |
| Noções de Informática | Básicos | `03-informatica.md` |
| História e Geografia de MT | Gerais | `04-historia-geografia-mt.md` |
| Noções de Ética e Filosofia | Gerais | `05-etica-filosofia.md` |
| Relações Interpessoais | Gerais | `06-relacoes-interpessoais.md` |
| Noções de Administração Pública | Gerais | `07-adm-publica.md` |
| Legislação (LOM, RI, LC 93, LC 235) | Específicos | `08-legislacao.md` |
| Tecnologia da Informação | Específicos | `09-ti.md` |

## Publicar no GitHub Pages (primeira vez)

1. Crie um repositório no GitHub e envie esta pasta (`git init`, `git add -A`, `git commit`,
   `git remote add origin ...`, `git push -u origin main`).
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A aba **Actions** mostra a publicação (cerca de 2 minutos). O endereço aparece no fim.

## Atualizar o conteúdo

1. Edite o `.md` em `conteudo/`.
2. `git add -A && git commit -m "..." && git push`
3. O GitHub recompila e republica sozinho.
4. No app, aparece *"Nova versão do conteúdo disponível"*: toque em **Atualizar**.

## Rodar no computador

```bash
cd estudo-app
npm install
npm start        # http://localhost:4200
```

> O progresso de estudo fica salvo no próprio navegador/aparelho (não vai para o GitHub).
