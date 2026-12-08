---
id: "02"
slug: rlm
titulo: "Raciocínio Lógico e Matemático"
bloco: "Conhecimentos Básicos"
peso: medio
---

# 02 · Raciocínio Lógico e Matemático

**Edital (Anexo V-B, nível superior):** itens 1 a 8.

**Abordagem:** conceitual, como decidido. As regras de lógica e de contagem são conhecimento matemático estável.

**Fonte de apoio:** apostila **Editora Solução**, RLM (Rafael Oliveira). A apostila é do edital de nível médio e não cobre os itens 7 (arranjos, combinações e permutações) e 8 (probabilidade), que só o nível superior pede. Esses dois itens estão escritos sem fonte externa.

**Questões:**
- **reais:** Selecon · **Câmara de Cuiabá 2021**, Analista (Q8 a Q12) e Técnico (Q6 a Q9), **EMGEPRON 2021** e **LIMPURB Cuiabá 2022**, com o gabarito oficial;
- **reais:** Selecon · **Câmara de Várzea Grande 2022**, Técnico em Informática (Q26 a Q30), com o gabarito oficial;
- **da apostila:** questões **Selecon**, com o gabarito da apostila;
- **autorais:** marcadas como tal.

**Questões da apostila deixadas de fora:**
- **9:** a figura não veio na extração.
- **12:** o gabarito da apostila marca "A" (bicondicional), mas o correto é "C". Ficou fora por divergência.
- **13:** a sequência é ambígua.

## 1 · Operações com conjuntos
> **Edital:** item 1, "Operações com conjuntos".
> **Fonte:** apostila Editora Solução, RLM, cap. 1.

### Resumo
**Operações:**
- **União** A ∪ B: está em A **ou** em B.
- **Interseção** A ∩ B: está em A **e** em B.
- **Diferença** A − B: está em A e **não** em B.
- **Complementar:** o que falta para o universo.

**Contagem de elementos:**
- Dois conjuntos: **n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**.
- Três conjuntos: **n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C)**.
- No **diagrama de Venn**, comece pelo **centro** (os três) e vá para fora.

**Inclusão e diferença:**
- **A ⊂ B** significa que todo elemento de A está em B. Então **A ∪ B = B** e **A ∩ B = A**.
- **C − B = C** significa que C não tem nada em comum com B: **C ∩ B = ∅**.

**Distributiva:** (A ∩ B) ∪ C = (A ∪ C) ∩ (B ∪ C).

### O que mais cai
- Problemas de pesquisa com dois ou três conjuntos.
- Interpretar M − (P ∪ Q).
- Consequências de A ⊂ B.

> **FIXAÇÃO**
> 1. n(A∪B) = n(A) + n(B) − n(A∩B).
> 2. Venn: preencher **do centro para fora**.
> 3. "**Exatamente dois**" = interseções duplas **menos** o triplo.

> **FLASHCARDS**
> P: Qual a fórmula de n(A ∪ B)? || R: n(A) + n(B) − n(A ∩ B).
> P: Se A ∪ B = B, o que se conclui? || R: A ⊂ B: todo elemento de A é de B.
> P: O que significa x ∈ M − (P ∪ Q)? || R: x está em M e não está em P nem em Q.

## 2 · Números reais e raciocínio sequencial
> **Edital:** item 2, "Raciocínio lógico numérico: problemas envolvendo operações com números reais e raciocínio sequencial".
> **Fonte:** apostila Editora Solução, RLM, cap. 2.

### Resumo
**Sequências:** procure a regra nas **diferenças** entre termos.
- Exemplo: 2, 6, 12, 20, 30… têm diferenças 4, 6, 8, 10 (+2 a cada passo).
- Outras regras comuns: produto (n·(n+1)), recorrência (Sn = n·Sn−1, que é o **fatorial**) e alternância.

**Fatorial:** n! = n·(n−1)·…·1. Exemplos: 5! = 120, 8! = 40.320.

**Problemas com números reais:**
- Monte a equação pelo enunciado.
- Converta unidades (horas → minutos).
- Use progressão aritmética quando o valor cresce de forma constante a cada dia.
- **Intervalos de datas:** a interseção de períodos é a parte comum. Conte os dias **inclusive** (do dia 9 ao 10 = 2 dias).

### O que mais cai
Próximo termo de sequência, fatorial por recorrência, problemas de tempo e de intervalos.

> **FIXAÇÃO**
> 1. Sequência: **diferenças** e, se não der, **diferenças das diferenças**.
> 2. Sn = n·Sn−1 com S1 = 1 → **Sn = n!**
> 3. Dias de *a* a *b*, inclusive = **b − a + 1**.

> **FLASHCARDS**
> P: Quanto vale 8!? || R: 40.320.
> P: Quantos dias há do dia 20 ao dia 25, inclusive? || R: 6 (25 − 20 + 1).
> P: Qual o próximo termo de 2, 6, 12, 20, 30, 42, 56, 72? || R: 90 (as diferenças crescem de 2 em 2: a próxima é 18).

## 3 · Proposições, conectivos, negação e tabela-verdade
> **Edital:** item 3, "Conceito de proposição: valores lógicos; conectivos, negação e tabela-verdade. Tautologias. Condição necessária e suficiente".
> **Fonte:** apostila Editora Solução, RLM, cap. 3. Tautologia e condição necessária/suficiente: conceito de lógica proposicional, item do nível superior.

### Resumo
**Proposição:** frase declarativa com um valor lógico, **V ou F**. Perguntas, ordens e exclamações **não** são proposições.

| Conectivo | Símbolo | É falso só quando… |
|---|---|---|
| **e** (conjunção) | p ∧ q | **algum** é F (só é V com V e V) |
| **ou** (disjunção) | p ∨ q | **os dois** são F |
| **se… então** (condicional) | p → q | **V → F** ("Vera Fischer") |
| **se e somente se** (bicondicional) | p ↔ q | os valores são **diferentes** |

**Tautologia:** sempre V, como **p ∨ ¬p**.
**Contradição:** sempre F, como p ∧ ¬p.

**Condição suficiente e necessária:** em **p → q**, p é **suficiente** para q, e q é **necessária** para p.

**Tabela-verdade:** tem **2ⁿ linhas**, sendo n o número de proposições simples.

### O que mais cai
- Valores que tornam a condicional **falsa** (antecedente V e consequente F).
- Identificar a tautologia.

> **FIXAÇÃO**
> 1. Condicional só é F em **V → F**.
> 2. **p ∨ ¬p** = tautologia.
> 3. p → q: p é **suficiente**, q é **necessária**.

> **FLASHCARDS**
> P: Quando "Se p, então q" é falsa? || R: Só quando p é verdadeira e q é falsa.
> P: O que é tautologia? Dê um exemplo. || R: Proposição sempre verdadeira, como p ∨ ¬p.
> P: Em "Se p, então q", quem é condição suficiente e quem é necessária? || R: p é suficiente para q; q é necessária para p.
> P: Quantas linhas tem a tabela-verdade com 3 proposições? || R: 2³ = 8.

## 4 · Equivalências, negações e implicações
> **Edital:** item 5, "Equivalências e implicações lógicas", e a negação do item 3.
> **Fonte:** apostila Editora Solução, RLM, caps. 3 e 5.

### Resumo
**Negações (De Morgan):**
- ¬(p ∧ q) ≡ **¬p ∨ ¬q**: troca "e" por "ou" e nega as duas.
- ¬(p ∨ q) ≡ **¬p ∧ ¬q**.
- ¬(p → q) ≡ **p ∧ ¬q**: mantém a primeira, **e**, nega a segunda.

**Equivalências da condicional p → q:**
- **¬q → ¬p** (contrapositiva): inverte e nega.
- **¬p ∨ q**: nega a primeira, **ou**, mantém a segunda.

**Atenção:** **q → p** (recíproca) e **¬p → ¬q** (inversa) **não** são equivalentes.

**Da disjunção para a condicional:** p ∨ q ≡ ¬p → q ≡ ¬q → p.

### O que mais cai
Contrapositiva (Câmara 2021 Analista e apostila), negação de "e" e de "ou", transformar "ou" em "se… então".

> **FIXAÇÃO**
> 1. **Contrapositiva:** inverte e nega (¬q → ¬p).
> 2. **Nega o "e"** → "ou" com as duas negadas. **Nega o "ou"** → "e" com as duas negadas.
> 3. **Nega o "se… então"** → **mantém e nega**: p ∧ ¬q.

> **FLASHCARDS**
> P: Qual a equivalente de "Se p, então q" pela contrapositiva? || R: "Se não q, então não p".
> P: Qual a negação de "p e q"? || R: "Não p ou não q".
> P: Qual a negação de "Se p, então q"? || R: "p e não q".
> P: "p ou q" equivale a qual condicional? || R: "Se não p, então q" (ou "Se não q, então p").

## 5 · Argumentação, diagramas lógicos e quantificadores
> **Edital:** itens 4 ("Argumentação lógica, estruturas lógicas e diagramas lógicos") e 6 ("Quantificadores universal e existencial").
> **Fonte:** apostila Editora Solução, RLM, cap. 4.

### Resumo
**Quantificadores:**
- **Universal (∀):** "todo".
- **Existencial (∃):** "algum", "existe", "pelo menos um".

**Negações:**
- ¬(**Todo** A é B) = **Algum/pelo menos um** A **não** é B. (**Não** é "nenhum".)
- ¬(**Algum** A é B) = **Nenhum** A é B.
- ¬(**Nenhum** A é B) = **Algum** A é B.

**Diagramas:**
- **"Todo A é B"**: o conjunto A fica **dentro** de B (A ⊂ B). Daí: se x é A, então x é B; e, pela contrapositiva, **se x não é B, então x não é A**.

**Argumento válido:** a conclusão decorre **necessariamente** das premissas. Teste com o diagrama ou procurando um caso em que as premissas sejam V e a conclusão F.

### O que mais cai
Negação de "todo" (Câmara 2021 e apostila) e conclusões de "Todo A é B".

> **FIXAÇÃO**
> 1. Negar **todo** → **pelo menos um… não**.
> 2. Negar **algum** → **nenhum**.
> 3. "Todo A é B" → **não B ⇒ não A**.

> **FLASHCARDS**
> P: Qual a negação de "Todos os cuiabanos são contadores"? || R: "Pelo menos um cuiabano não é contador".
> P: Qual a negação de "Algum A é B"? || R: "Nenhum A é B".
> P: De "Todo alfa é beta" conclui-se o quê sobre quem não é beta? || R: Não é alfa.

## 6 · Contagem: princípios aditivo e multiplicativo, arranjos, combinações e permutações
> **Edital:** item 7, "Problemas de contagem: Princípio Aditivo e Princípio Multiplicativo. Arranjos, combinações e permutações".
> **Fonte:** apostila Editora Solução, RLM, cap. 6 (princípios aditivo e multiplicativo). Arranjos, combinações e permutações: conceito matemático, item só do nível superior.

### Resumo
**Princípios:**
- **Aditivo:** casos **excludentes** (um **ou** outro) → **soma**.
- **Multiplicativo:** etapas sucessivas (uma **e** outra) → **produto**. Em restrições, comece pela etapa mais restrita.
  - Exemplo: 3 dígitos com o 1º igual ao 3º e o do meio diferente: 10 · 9 · 1 = **90**.

**Fórmulas:**
- **Permutação (todos, ordem importa):** Pn = **n!**
  - Com repetição: n!/(a!·b!…). Exemplo: VOTO = 4!/2! = 12.
- **Arranjo (parte, ordem importa):** A(n,p) = **n!/(n−p)!**
  - Exemplo: presidente e vice entre 7: 7·6 = 42.
- **Combinação (parte, ordem não importa):** C(n,p) = **n!/[p!(n−p)!]**
  - Exemplo: comissão de 3 entre 7: 35.

**Teste decisivo:** trocar a ordem gera um resultado novo?
- **Sim** → arranjo ou permutação.
- **Não** → combinação.

### O que mais cai
Princípio multiplicativo com restrição (CEP, senha), conjuntos com o princípio aditivo, e comissões (combinação) × cargos distintos (arranjo).

> **FIXAÇÃO**
> 1. **E** → multiplica. **OU** (excludente) → soma.
> 2. A ordem importa → **arranjo**. Não importa → **combinação**.
> 3. C(n,p) = A(n,p)/p!

> **FLASHCARDS**
> P: Qual a fórmula da combinação C(n,p)? || R: n! / [p! · (n − p)!].
> P: Escolher presidente e vice é arranjo ou combinação? || R: Arranjo: a ordem (o cargo) importa.
> P: Quantos anagramas tem a palavra VOTO? || R: 4!/2! = 12.

## 7 · Noções de probabilidade
> **Edital:** item 8, "Noções de Probabilidade".
> **Fonte:** conceito matemático, item só do nível superior; não está na apostila de nível médio.

### Resumo
**Probabilidade:** P(A) = **casos favoráveis / casos possíveis**, entre 0 e 1 (0% a 100%).

**Complementar:** P(não A) = 1 − P(A).

**União ("ou"):** **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**. Não conte duas vezes a interseção.

**Interseção ("e"):** com eventos **independentes**, **P(A ∩ B) = P(A) · P(B)**.

**Por tabela:** some pela linha ou coluna, sem repetir células.
- Exemplo: "mulher **ou** contador" = todas as mulheres + **homens** contadores.

### O que mais cai
Probabilidade a partir de uma **tabela** (Câmara 2021 Analista: mulher ou contador).

> **FIXAÇÃO**
> 1. P = favoráveis / possíveis.
> 2. "Ou" → soma **menos** a interseção.
> 3. "E" com independentes → **multiplica**.

> **FLASHCARDS**
> P: Qual a fórmula de P(A ou B)? || R: P(A) + P(B) − P(A e B).
> P: Se P(A) = 0,3, quanto vale P(não A)? || R: 0,7.
> P: Como se calcula P(A e B) para eventos independentes? || R: P(A) · P(B).

## 45 questões
**1.** *(Selecon · Câmara Municipal de Cuiabá · Analista Legislativo · 2021)* Considerando três conjuntos A, B e C não vazios tais que A ⊂ B e C − B = C. Portanto, necessariamente, é verdade que:
a) algum elemento de A é elemento de C b) nenhum elemento de A é elemento de C c) algum elemento de B é elemento de C d) nenhum elemento de B é elemento de A

**2.** *(Selecon · Câmara Municipal de Cuiabá · Técnico Legislativo · 2021)* Considere-se os conjuntos: M = pessoas que são técnicos legislativos; P = pessoas que têm mais do que 50 anos; Q = pessoas que nasceram em Cuiabá. Se João pertence ao conjunto M – (P ∪ Q), então, necessariamente, João:
a) tem 50 anos ou menos e não nasceu em Cuiabá b) nasceu em Cuiabá e é um técnico legislativo c) não é um técnico legislativo e não nasceu em Cuiabá d) é um técnico legislativo e possui exatamente 50 anos

**3.** *(Selecon · Câmara Municipal de Cuiabá · Técnico Legislativo · 2021)* Sobre um grupo de 80 turistas que foi visitar pelo menos um de dois parques de Cuiabá, Parque Mãe Bonifácia e Parque das Águas, sabe-se que: 50 turistas visitaram o Parque Mãe Bonifácia; n turistas visitaram ambos os parques; 70 turistas visitaram apenas um dos dois parques. O valor de n é igual a:
a) 25 b) 20 c) 15 d) 10

**4.** *(Selecon · 2025 · via Apostila Editora Solução)* Uma empresa de jogos, que produz jogos de Estratégia, Luta e Aventura, realiza uma pesquisa em um determinado shopping. São entrevistadas 230 pessoas ao total. O resultado da pesquisa foi: 73 pessoas jogam jogos de Estratégia; 106 pessoas jogam jogos de Luta; 102 pessoas jogam jogos de Aventura; 36 pessoas jogam jogos de Luta e Aventura; 33 pessoas jogam jogos de Luta e Estratégia; 35 pessoas jogam jogos de Estratégia e Aventura; e 15 pessoas jogam os três jogos. Quando todos os dados foram apurados, o número de pessoas que não jogam nenhum dos três jogos é igual a:
a) 38 pessoas b) 40 pessoas c) 42 pessoas d) 44 pessoas

**5.** *(Selecon · 2025 · via Apostila Editora Solução)* Em uma pesquisa de mercado, 1200 pessoas foram entrevistadas sobre o consumo dos produtos A, B e C. Sabe-se que 150 consomem apenas A, 200 consomem apenas B, 250 consomem apenas C. Além disso, 100 consomem A e B, 80 consomem B e C e 70 consomem A e C. Se 30 pessoas consomem os três produtos, então o número de pessoas que consomem exatamente dois produtos é igual a:
a) 80 b) 160 c) 220 d) 280

**6.** *(Selecon · 2025 · via Apostila Editora Solução)* Sejam A, B e C três conjuntos. A expressão (A ∩ B) ∪ C é equivalente a:
a) (A ∩ C) ∪ (B ∪ C) b) A ∪ (B ∩ C) c) (A ∪ B) ∩ C d) (A ∪ C) ∩ (B ∪ C)

**7.** *(Selecon · 2025 · via Apostila Editora Solução)* Uma empresa está dividida em dois departamentos: vendas e entregas. Nesse contexto, 18 funcionários trabalham no departamento de vendas, 10 trabalham no departamento de entregas e existem 4 funcionários que trabalham em ambos os departamentos. O total de funcionários dessa empresa é:
a) 32 b) 28 c) 26 d) 24

**8.** *(Selecon · 2025 · via Apostila Editora Solução)* Em relação a um determinado bairro de São José de Quatro Marcos, considere os seguintes conjuntos: Conjunto A = {todas as pessoas que tomaram a vacina A}; Conjunto B = {todas as pessoas que tomaram a vacina B}. Se A ∪ B = B, então é necessariamente verdadeiro que:
a) Se Marta tomou a vacina A, então Marta tomou a vacina B b) Se Marta tomou a vacina B, então Marta tomou a vacina A c) Se Marta não tomou a vacina B, então Marta tomou a vacina A d) Se Marta não tomou a vacina A, então Marta não tomou a vacina B

**9.** *(Selecon · 2025 · via Apostila Editora Solução)* Dada a sequência 2; 6; 12; 20; 30; 42; 56; 72; ... O próximo número será igual a:
a) 90 b) 84 c) 94 d) 124

**10.** *(Selecon · 2025 · via Apostila Editora Solução)* A arqueóloga Michelle estuda uma civilização antiga que usava a sequência de números Sn para medir o tempo (1, 2, 6, 24, 120, ...). Ela percebe que essa sequência não é aritmética nem geométrica, mas é definida por uma relação de recorrência. Se a sequência for definida pela relação Sn = n · Sn−1 para n ≥ 2 e S1 = 1, o valor do 8º termo S8 é igual a:
a) 5.040 b) 6.720 c) 10.080 d) 40.320

**11.** *(Selecon · 2025 · via Apostila Editora Solução)* Matheus, Patrícia e Anna frequentaram a mesma academia de musculação durante o mês de abril. Enquanto Matheus esteve presente do dia 1 até o dia 10 e do dia 20 até o dia 30 desse mês, Patrícia esteve presente do dia 8 até o dia 25. Anna conseguiu ir à academia do dia 9 até o dia 29. O total de dias em que, durante o mês de abril, Matheus, Patrícia e Anna estiveram na academia durante um mesmo dia é igual a:
a) 7 b) 8 c) 16 d) 17

**12.** *(Selecon · 2024 · via Apostila Editora Solução)* Aurélio trabalha com horário flexível. Em uma segunda-feira, ele iniciou o trabalho às 7h45 da manhã e terminou às 16h35 da tarde. Nos demais dias dessa semana, iniciou o trabalho 6 minutos após o horário de início do dia imediatamente anterior e parou de trabalhar 9 minutos após o horário de término do dia imediatamente anterior. Portanto, nessa semana, de segunda-feira a sexta-feira, Aurélio trabalhou um número de minutos igual a:
a) 2.620 b) 2.680 c) 2.920 d) 2.980

**13.** *(Selecon · 2024 · via Apostila Editora Solução)* A quantidade total de pessoas em três salas é igual a 140. Nenhuma das salas está vazia e uma das salas possui tantas pessoas quanto as outras duas salas juntas. Se a quantidade de pessoas em uma dessas salas é um número divisível por 8, a diferença entre o número de pessoas presentes nas duas salas mais vazias é, no mínimo, igual a:
a) 4 b) 6 c) 8 d) 10

**14.** *(Selecon · Câmara Municipal de Cuiabá · Analista Legislativo · 2021)* Considerando-se a proposição "Se 2 + 1 = x, então 3 - 4 = y", a única opção que contém, respectivamente, valores de x e y os quais tornam a proposição falsa é:
a) 3 e -1 b) 4 e -1 c) 4 e 1 d) 3 e 1

**15.** *(Selecon · 2025 · via Apostila Editora Solução)* Dentre as opções a seguir, a única que contém uma tautologia é a:
a) P ∨ ¬P b) P ∧ ¬P c) P → ¬P d) (A ∨ B) → A

**16.** *(Autoral · estilo Selecon)* Considere verdadeira a proposição "Se o projeto foi aprovado em plenário, então foi enviado à sanção". Com base nela, é correto afirmar que:
a) ser enviado à sanção é condição suficiente para o projeto ter sido aprovado b) ser aprovado em plenário é condição suficiente para o projeto ser enviado à sanção c) ser aprovado em plenário é condição necessária para o projeto ser enviado à sanção d) ser enviado à sanção é condição necessária e suficiente para a aprovação

**17.** *(Selecon · Câmara Municipal de Cuiabá · Analista Legislativo · 2021)* Considere-se a seguinte proposição: Se Rodrigo é contador, então Isabel não é analista legislativa. Uma proposição equivalente à proposição acima é:
a) Se Rodrigo não é contador, então Isabel é analista legislativa. b) Se Rodrigo não é contador, então Isabel não é analista legislativa. c) Se Isabel é analista legislativa, então Rodrigo não é contador. d) Se Isabel é analista legislativa, então Rodrigo é contador.

**18.** *(Selecon · 2025 · via Apostila Editora Solução)* A detetive Sofia está analisando a equivalência da declaração condicional: "Se o professor Olavo estava na biblioteca, então a fórmula não foi roubada." Dessa forma, a proposição que é logicamente equivalente à declaração original de Sofia corresponde a:
a) se a fórmula foi roubada, então o professor Olavo estava na biblioteca b) o professor Olavo não estava na biblioteca e a fórmula foi roubada c) se a fórmula não foi roubada, então o professor Olavo não estava na biblioteca d) o professor Olavo não estava na biblioteca ou a fórmula não foi roubada

**19.** *(Selecon · Câmara Municipal de Cuiabá · Técnico Legislativo · 2021)* Considere-se a proposição abaixo: Maria não é contadora ou João é analista. A negação lógica dessa proposição está corretamente indicada na seguinte opção:
a) Maria não é contadora e João não é analista. b) Maria é contadora ou João não é analista. c) Maria é contadora e João não é analista. d) Maria é contadora ou João é analista.

**20.** *(Selecon · 2025 · via Apostila Editora Solução)* George, durante uma partida de futebol, pensou o seguinte: "Eu vou driblar esse adversário e vou fazer o cruzamento para meu companheiro". A sentença que representa a negação lógica do que George pensou é:
a) Eu vou driblar esse adversário e não vou fazer o cruzamento para meu companheiro. b) Eu não vou driblar esse adversário ou vou fazer o cruzamento para meu companheiro. c) Eu não vou driblar esse adversário e não vou fazer o cruzamento para meu companheiro. d) Eu não vou driblar esse adversário ou não vou fazer o cruzamento para meu companheiro.

**21.** *(Selecon · 2024 · via Apostila Editora Solução)* O promotor de um caso na justiça dos EUA afirmou: "A sentença de prisão perpétua deve ser retirada e deve ser substituída por uma sentença de 50 anos de prisão". A negação lógica da afirmação do promotor é:
a) A sentença de prisão perpétua não deve ser retirada e não deve ser substituída por uma sentença de 50 anos de prisão. b) A sentença de prisão perpétua não deve ser retirada ou não deve ser substituída por uma sentença de 50 anos de prisão. c) A sentença de prisão perpétua deve ser retirada ou deve ser substituída por uma sentença de 50 anos de prisão. d) A sentença de prisão perpétua não deve ser retirada e deve ser substituída por uma sentença de 50 anos de prisão.

**22.** *(Selecon · Câmara Municipal de Cuiabá · Analista Legislativo · 2021)* Dizer que a afirmação "Todos os cuiabanos são contadores" é falsa, do ponto de vista lógico, equivale a dizer que a seguinte afirmação é verdadeira:
a) Pelo menos um cuiabano não é contador. b) Nenhum cuiabano é contador. c) Nenhum contador é cuiabano. d) Pelo menos um contador não é cuiabano.

**23.** *(Selecon · 2025 · via Apostila Editora Solução)* Durante uma confraternização de fim de ano, Rodrigo afirmou: "Todos os pratos desse restaurante são ótimos". A negação lógica da afirmação feita por Rodrigo é:
a) Nenhum prato desse restaurante é ótimo. b) Nenhum prato desse restaurante não é ótimo. c) Todos os pratos desse restaurante não são ótimos. d) Existe pelo menos um prato desse restaurante que não é ótimo.

**24.** *(Selecon · 2024 · via Apostila Editora Solução)* Considere verdadeira a seguinte afirmação: Todo alfa é beta. Logo, também é necessariamente verdadeira a seguinte afirmação:
a) Se Diogo é beta, então Diogo é alfa. b) Se Diogo é beta, então Diogo não é alfa. c) Se Diogo não é beta, então Diogo não é alfa. d) Se Diogo não é alfa, então Diogo não é beta.

**25.** *(Selecon · Câmara Municipal de Cuiabá · Técnico Legislativo · 2021)* Ao digitar o CEP (Código de Endereço Postal) de sua residência, João lembrava da sequência de todos os dígitos com exceção dos três últimos, mas sabia apenas que: o primeiro e o terceiro dígitos eram iguais; o dígito do meio era distinto dos outros dois. O número máximo de tentativas distintas que João poderá fazer até conseguir digitar o CEP corretamente é igual a:
a) 100 b) 90 c) 81 d) 80

**26.** *(Autoral · estilo Selecon)* A Câmara precisa formar uma comissão de 3 vereadores, sem distinção de cargos, escolhidos entre 7 vereadores. O número de comissões diferentes que podem ser formadas é:
a) 21 b) 35 c) 210 d) 343

**27.** *(Autoral · estilo Selecon)* Entre 7 vereadores, serão escolhidos um presidente e um vice-presidente para uma comissão, não podendo a mesma pessoa ocupar os dois cargos. O número de maneiras distintas de fazer essa escolha é:
a) 14 b) 21 c) 42 d) 49

**28.** *(Selecon · Câmara Municipal de Cuiabá · Analista Legislativo · 2021)* A tabela a seguir fornece, por sexo e por cargo pretendido, a quantidade total de candidatos inscritos em um concurso público. [Tabela transcrita: Analista Legislativo – 54 homens e 36 mulheres; Contador – 90 homens e 105 mulheres; Controlador Interno – 45 homens e 30 mulheres.] Escolhendo-se ao acaso um dos candidatos inscritos nesse concurso, a probabilidade de a pessoa escolhida ser mulher ou pretender um cargo de contador é de:
a) 62,5% b) 68,2% c) 72,5% d) 78,2%

**29.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Cerca de 38 funcionários de uma empresa responderam um questionário com três perguntas de múltipla escolha. O resultado obtido foi: 18 funcionários acertaram a questão número 1; 25 acertaram a questão número 2; 30 acertaram a questão número 3; 10 acertaram as três questões; 13 acertaram somente uma das questões; nenhum errou as três questões. Se n é o número de funcionários que acertaram somente duas questões desse teste, a soma dos algarismos de n é igual a:
a) 6 b) 7 c) 8 d) 9

**30.** *(Selecon · LIMPURB Cuiabá · Analista de Tecnologia · 2022)* Considere os seguintes conjuntos: A = conjunto formado por todas as pessoas que são engenheiros; B = conjunto formado por todas as pessoas que gostam de desafios; C = conjunto formado por todas as pessoas que possuem capacidade de liderança. Se Marcelo pertence ao conjunto (B – A) – (A ∪ C), então é necessariamente verdade que Marcelo:
a) não gosta de desafios, é engenheiro e possui capacidade de liderança b) gosta de desafios, é engenheiro e possui capacidade de liderança c) não gosta de desafios, não é engenheiro e não possui capacidade de liderança d) gosta de desafios, não é engenheiro e não possui capacidade de liderança

**31.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Retira-se de uma caixa 2/3 do total de n bolas e em seguida 1/5 do restante. Se nessa caixa restaram exatamente 12 bolas, na primeira retirada saiu a seguinte quantidade de bolas:
a) 5 b) 15 c) 30 d) 45

**32.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Na proposição "André é analista de sistema e Raul é engenheiro", o conectivo lógico utilizado denomina-se:
a) condicional b) bicondicional c) disjunção d) conjunção

**33.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* A negação de "Camila é advogada ou Bruno é analista técnico" está corretamente indicada na seguinte opção:
a) Camila não é advogada ou Bruno não é analista técnico. b) Camila não é advogada e Bruno não é analista técnico. c) Camila não é advogada ou Bruno é analista técnico. d) Camila não é advogada e Bruno é analista técnico.

**34.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Um gerente de produção fez a seguinte declaração: "Se o funcionário é bem remunerado, então a produção é alta." Uma proposição logicamente equivalente à do gerente está indicada na seguinte opção:
a) Se a produção não é alta, então o funcionário não é bem remunerado. b) Se a produção não é alta, então o funcionário é bem remunerado. c) Se o funcionário não é bem remunerado, então a produção não é alta. d) Se o funcionário não é bem remunerado, então a produção é alta.

**35.** *(Selecon · LIMPURB Cuiabá · Analista de Tecnologia · 2022)* Considere a seguinte proposição: "Se Maria não atua no tribunal de júri, então Maria é analista de RH". Dessa afirmação, é possível concluir corretamente que:
a) se Maria não é analista de RH, então ela atua no tribunal de júri b) se Maria é analista de RH, então ela não atua no tribunal de júri c) se Maria é analista de RH, então ela atua no tribunal de júri d) se Maria atua no tribunal de júri, então ela não é analista de RH

**36.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Considere as proposições: p: O número de permutações simples de 5 elementos distintos é igual a 120. q: O conjunto A = {1; 2; 3; 4; 5} possui 20 subconjuntos distintos com 3 elementos. Os valores lógicos verdade (V) e falsidade (F) das proposições p e q são, respectivamente:
a) V e V b) F e F c) V e F d) F e V

**37.** *(Selecon · LIMPURB Cuiabá · Analista de Tecnologia · 2022)* Em uma reunião estão presentes 8 profissionais, sendo 4 advogados, 3 engenheiros e 1 arquiteto. Seja n a quantidade máxima de diferentes comissões que podem ser formadas com quatro desses profissionais e com a presença obrigatória do arquiteto. O valor de n é:
a) 45 b) 40 c) 35 d) 30

**38.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Admite-se que a probabilidade de um candidato passar em um concurso seja 2%. Se dois irmãos fazem esse concurso, a probabilidade de apenas um passar é igual a:
a) 2% b) 1% c) 1,96% d) 3,92%

**39.** *(Selecon · EMGEPRON · Analista (nível superior) · 2021)* Em um grupo de 20 analistas de projetos, todos falam inglês ou francês. Se 18 falam inglês e 16 falam francês, escolhendo-se ao acaso um desses analistas, a probabilidade de ele falar apenas um dos idiomas é igual a:
a) 20% b) 30% c) 50% d) 70%

**40.** *(Selecon · LIMPURB Cuiabá · Analista de Tecnologia · 2022)* Um arquiteto apresentou os projetos A e B para a prefeitura de um município. Considere que a probabilidade de o projeto A ser aprovado seja de 80% e que a probabilidade de o projeto B ser aprovado seja de 60%. Se a aprovação de um projeto é independente da aprovação do outro, a probabilidade de somente o projeto B ter sido aprovado é de:
a) 12% b) 15% c) 18% d) 20%

**41.** *(Selecon · Câmara Municipal de Várzea Grande · Técnico em Informática · 2022)* Uma pousada possui N quartos, munidos ou não de lareira e frigobar. Sabe-se que 12 quartos têm lareira, 10 têm frigobar e 8 têm lareira e frigobar. Se dois quartos não têm nem lareira nem frigobar, o valor de N é:
a) 12 b) 16 c) 24 d) 32

**42.** *(Selecon · Câmara Municipal de Várzea Grande · Técnico em Informática · 2022)* Bernardo comemorou seu aniversário em um domingo e, 150 dias depois, aconteceu o casamento de Flávia. Portanto, Flávia se casou no seguinte dia da semana:
a) quarta-feira b) terça-feira c) domingo d) sábado

**43.** *(Selecon · Câmara Municipal de Várzea Grande · Técnico em Informática · 2022)* Uma loja de roupas oferece cinco modelos diferentes de camisas vermelhas, dois modelos diferentes de camisas azuis, quatro modelos diferentes de camisas pretas e três modelos diferentes de camisas brancas. O número máximo de maneiras diferentes de uma pessoa comprar exatamente duas camisas que não sejam da mesma cor corresponde a:
a) 67 b) 69 c) 71 d) 73

**44.** *(Selecon · Câmara Municipal de Várzea Grande · Técnico em Informática · 2022)* Romeu, em um almoço de família, afirmou: "Eu vou comer esse nhoque todo ou não me chamo Romeu". A negação da afirmação de Romeu é:
a) Eu vou comer esse nhoque todo ou me chamo Romeu b) Eu não vou comer esse nhoque todo e me chamo Romeu c) Eu vou comer esse nhoque todo e não me chamo Romeu d) Eu não vou comer esse nhoque todo ou não me chamo Romeu

**45.** *(Selecon · Câmara Municipal de Várzea Grande · Técnico em Informática · 2022)* Dona Lourdes, contando histórias antigas para seus netos, lembrou que disse ao avô deles a seguinte frase P: "Se eu não me caso com você, então eu volto para Portugal". Uma frase logicamente equivalente a P é a seguinte:
a) Se eu me caso com você, então eu volto para Portugal b) Se eu me caso com você, então eu não volto para Portugal c) Se eu volto para Portugal, então eu não me caso com você d) Se eu não volto para Portugal, então eu me caso com você

### GABARITO COMENTADO
1. **(b)** A está dentro de B, e C não toca B (C ∩ B = ∅). Logo A ∩ C = ∅. *Gabarito oficial (Analista 2021, Q9).*
2. **(a)** Está em M e fora de P e de Q: tem até 50 anos e não nasceu em Cuiabá. *Gabarito oficial (Técnico 2021, Q6).*
3. **(d)** Ambos = 80 − 70 = **10**. *Gabarito oficial (Técnico 2021, Q8).*
4. **(a)** União = 73 + 106 + 102 − 36 − 33 − 35 + 15 = 192. Nenhum = 230 − 192 = **38**. *Gabarito da apostila.*
5. **(b)** Exatamente dois = (100 − 30) + (80 − 30) + (70 − 30) = **160**. *Gabarito da apostila.*
6. **(d)** Propriedade distributiva da união sobre a interseção. *Gabarito da apostila.*
7. **(d)** 18 + 10 − 4 = **24**. *Gabarito da apostila.*
8. **(a)** A ∪ B = B significa A ⊂ B: quem tomou A tomou B. *Gabarito da apostila.*
9. **(a)** As diferenças vão 4, 6, …, 16. A próxima é 18: 72 + 18 = **90**. *Gabarito da apostila.*
10. **(d)** S8 = 8! = **40.320**. *Gabarito da apostila.*
11. **(b)** Dias comuns: 9 e 10 (2 dias) + 20 a 25 (6 dias) = **8**. *Gabarito da apostila.*
12. **(b)** Segunda = 530 min. Cada dia soma +3 min. Total: 5 × 530 + 3 × (0 + 1 + 2 + 3 + 4) = 2.650 + 30 = **2.680**. *Gabarito da apostila.*
13. **(b)** A sala maior tem 70 pessoas, e as outras somam 70. Uma delas é múltiplo de 8 (70 não é): 32 e 38 dão diferença **6**; 40 e 30 dão 10. *Gabarito da apostila.*
14. **(d)** Para ser falsa, precisa de antecedente V (x = 3) e consequente F (y ≠ −1): **3 e 1**. *Gabarito oficial (Analista 2021, Q10).*
15. **(a)** P ∨ ¬P é sempre verdadeira. *Gabarito da apostila.*
16. **(b)** Em p → q, p é condição suficiente para q. *Conferido pela regra lógica (autoral).*
17. **(c)** Contrapositiva: inverte e nega. *Gabarito oficial (Analista 2021, Q8).*
18. **(d)** p → q ≡ ¬p ∨ q. (A alternativa a é a recíproca, que não equivale.) *Gabarito da apostila.*
19. **(c)** Pela lei de De Morgan: ¬(¬p ∨ q) = p ∧ ¬q. *Gabarito oficial (Técnico 2021, Q7).*
20. **(d)** A negação de "e" é "ou" com as duas negadas. *Gabarito da apostila.*
21. **(b)** Mesma regra: nega as duas e troca "e" por "ou". *Gabarito da apostila.*
22. **(a)** A negação de "todo" é "pelo menos um… não". *Gabarito oficial (Analista 2021, Q11).*
23. **(d)** Mesma regra. *Gabarito da apostila.*
24. **(c)** Contrapositiva de "se alfa, então beta". *Gabarito da apostila.*
25. **(b)** 10 opções para o 1º dígito, 9 para o do meio e 1 para o último (igual ao 1º): **90**. *Gabarito oficial (Técnico 2021, Q9).*
26. **(b)** C(7,3) = 7·6·5 / 3! = **35**. *Conferido pela fórmula (autoral).*
27. **(c)** A(7,2) = 7·6 = **42**. *Conferido pela fórmula (autoral).*
28. **(c)** Total = 360. Mulheres = 171; homens contadores = 90. (171 + 90)/360 = **72,5%**. *Gabarito oficial (Analista 2021, Q12).*
29. **(a)** n = 38 − 10 − 13 = 15 → 1 + 5 = **6**. *Gabarito oficial (EMGEPRON 2021, Q13).*
30. **(d)** Está em B, fora de A e fora de C. *Gabarito oficial (LIMPURB 2022, Q9).*
31. **(c)** n · (1/3) · (4/5) = 12 → n = 45. A primeira retirada foi 2/3 de 45 = **30**. *Gabarito oficial (Q19).*
32. **(d)** "E" = conjunção. *Gabarito oficial (Q14).*
33. **(b)** A negação de "ou" é "e" com as duas negadas. *Gabarito oficial (Q15).*
34. **(a)** Contrapositiva. (A alternativa c é a inversa, que não equivale.) *Gabarito oficial (Q16).*
35. **(a)** Contrapositiva: ¬RH → atua no júri. *Gabarito oficial (LIMPURB, Q10).*
36. **(c)** 5! = 120 (V). C(5,3) = 10, não 20 (F). *Gabarito oficial (Q18).*
37. **(c)** Com o arquiteto fixo, escolhem-se 3 entre os 7 restantes: C(7,3) = **35**. *Gabarito oficial (LIMPURB, Q12).*
38. **(d)** 2 × 0,02 × 0,98 = 0,0392 = **3,92%**. *Gabarito oficial (Q12).*
39. **(b)** Falam os dois: 18 + 16 − 20 = 14. Falam só um: 6. 6/20 = **30%**. *Gabarito oficial (Q20).*
40. **(a)** P(A não aprovado) × P(B aprovado) = 0,2 × 0,6 = **12%**. *Gabarito oficial (LIMPURB, Q11).*
41. **(b)** Com algum dos dois: 12 + 10 − 8 = 14. Mais os 2 sem nenhum: N = **16**. *Gabarito oficial (Câmara de Várzea Grande 2022, Técnico em Informática, Q26).*
42. **(a)** 150 = 7 × 21 + 3. Três dias depois de domingo = **quarta-feira**. *Gabarito oficial (Câmara de Várzea Grande 2022, Técnico em Informática, Q27).*
43. **(c)** Pares de cores: 5·2 + 5·4 + 5·3 + 2·4 + 2·3 + 4·3 = 10 + 20 + 15 + 8 + 6 + 12 = **71**. *Gabarito oficial (Câmara de Várzea Grande 2022, Técnico em Informática, Q28).*
44. **(b)** ~(p ∨ ~q) = ~p ∧ q: não vou comer **e** me chamo Romeu. *Gabarito oficial (Câmara de Várzea Grande 2022, Técnico em Informática, Q29).*
45. **(d)** Contrapositiva: (~p → q) ≡ (~q → p). "Se não volto para Portugal, então me caso com você." *Gabarito oficial (Câmara de Várzea Grande 2022, Técnico em Informática, Q30).*
