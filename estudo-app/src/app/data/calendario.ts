/**
 * Calendário do "Plano de Estudos — Analista Legislativo TI (CMC 2026), v2, revisada em 25/11/2026",
 * do próprio aluno. Cada dia traz o assunto de TI, a lei da semana e a matéria de base, com links
 * para as aulas do app. Foram tirados do calendário os itens que a própria v2 marca como fora do
 * edital (WAN, CMMI e IN SGD 01/2019).
 */
export type AreaDia = 'TI' | 'Legislação' | 'Base' | 'Questões' | 'Simulado' | 'Discursiva' | 'Revisão' | 'Prova';
export type TipoDiaCal = 'estudo' | 'sabado' | 'domingo' | 'prova';

export interface ItemDia {
  area: AreaDia;
  texto: string;
  /** Aulas do app no formato "disciplina/topico". */
  links: string[];
}

export interface DiaCalendario {
  /** AAAA-MM-DD */
  data: string;
  semana: number;
  tipo: TipoDiaCal;
  itens: ItemDia[];
}

/** Dias marcados com ☑ no plano (estudados antes de o app existir). */
export const DIAS_JA_ESTUDADOS = ['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-30'];

/** Aulas desses dias, importadas como estudadas e ainda sem revisão. */
export const AULAS_JA_ESTUDADAS = [
  'ti/item-3-engenharia-de-software-processos-requisit',
  'ti/item-4-banco-de-dados-sql-transacoes-trigger-bac',
];

export const CALENDARIO: DiaCalendario[] = [
  {
    "data": "2026-10-27",
    "semana": 1,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Modelo OSI e TCP/IP",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: provimento, posse e estágio probatório",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: proposições e conectivos",
        "links": [
          "rlm/3-proposicoes-conectivos-negacao-e-tabela-verdad"
        ]
      }
    ]
  },
  {
    "data": "2026-10-28",
    "semana": 1,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Sub-redes e CIDR",
        "links": [
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: provimento, posse e estágio probatório",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: interpretação e pontuação",
        "links": [
          "portugues/1-leitura-interpretacao-e-generos-textuais",
          "portugues/10-pontuacao"
        ]
      }
    ]
  },
  {
    "data": "2026-10-29",
    "semana": 1,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Portas, DNS, DHCP e NAT",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-",
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: provimento, posse e estágio probatório",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: proposições e conectivos",
        "links": [
          "rlm/3-proposicoes-conectivos-negacao-e-tabela-verdad"
        ]
      }
    ]
  },
  {
    "data": "2026-10-30",
    "semana": 1,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Switch, roteador, VLAN e Wi-Fi",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: provimento, posse e estágio probatório",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-"
        ]
      },
      {
        "area": "Base",
        "texto": "Gerais: História de MT colonial",
        "links": [
          "mato-grosso/1-periodo-colonial-bandeirantes-ouro-e-fundacao-",
          "mato-grosso/2-capitania-de-mato-grosso-vila-bela-e-escravida"
        ]
      }
    ]
  },
  {
    "data": "2026-10-31",
    "semana": 1,
    "tipo": "sabado",
    "itens": [
      {
        "area": "TI",
        "texto": "2h de questões de Redes (o cálculo de sub-rede tem que sair de cabeça)",
        "links": [
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-"
        ]
      }
    ]
  },
  {
    "data": "2026-11-01",
    "semana": 1,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Prova antiga da Selecon cronometrada (diagnóstico)",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-02",
    "semana": 2,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Cabeamento T568A/B e IPv6 (feriado)",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-",
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: direitos, deveres, licenças e penalidades",
        "links": [
          "legislacao/lc-93-2003-formas-de-provimento-vacancia-e-remun",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: concordância e regência",
        "links": [
          "portugues/5-concordancia-verbal-e-nominal",
          "portugues/6-regencia-verbal-e-nominal-e-crase"
        ]
      }
    ]
  },
  {
    "data": "2026-11-03",
    "semana": 2,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "CID e criptografia simétrica × assimétrica",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: direitos, deveres, licenças e penalidades",
        "links": [
          "legislacao/lc-93-2003-formas-de-provimento-vacancia-e-remun",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: tabela-verdade e equivalências",
        "links": [
          "rlm/3-proposicoes-conectivos-negacao-e-tabela-verdad",
          "rlm/4-equivalencias-negacoes-e-implicacoes"
        ]
      }
    ]
  },
  {
    "data": "2026-11-04",
    "semana": 2,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Assinatura e certificado digital",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: direitos, deveres, licenças e penalidades",
        "links": [
          "legislacao/lc-93-2003-formas-de-provimento-vacancia-e-remun",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: concordância e regência",
        "links": [
          "portugues/5-concordancia-verbal-e-nominal",
          "portugues/6-regencia-verbal-e-nominal-e-crase"
        ]
      }
    ]
  },
  {
    "data": "2026-11-05",
    "semana": 2,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Malware e ataques",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: direitos, deveres, licenças e penalidades",
        "links": [
          "legislacao/lc-93-2003-formas-de-provimento-vacancia-e-remun",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: tabela-verdade e equivalências",
        "links": [
          "rlm/3-proposicoes-conectivos-negacao-e-tabela-verdad",
          "rlm/4-equivalencias-negacoes-e-implicacoes"
        ]
      }
    ]
  },
  {
    "data": "2026-11-06",
    "semana": 2,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Backup, firewall, ACL, DMZ e IDS/IPS",
        "links": [
          "ti/item-7-seguranca-da-informacao",
          "ti/item-4-banco-de-dados-sql-transacoes-trigger-bac"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: direitos, deveres, licenças e penalidades",
        "links": [
          "legislacao/lc-93-2003-formas-de-provimento-vacancia-e-remun",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Gerais: Império (mineração, Rusga, Guerra do Paraguai)",
        "links": [
          "mato-grosso/3-imperio-crise-da-mineracao-rusga-e-quilombos",
          "mato-grosso/4-imperio-presidentes-guerra-do-paraguai-e-fim-d"
        ]
      }
    ]
  },
  {
    "data": "2026-11-07",
    "semana": 2,
    "tipo": "sabado",
    "itens": [
      {
        "area": "TI",
        "texto": "Questões de Segurança",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Discursiva",
        "texto": "Discursiva 1 (refazer a de Dourados)",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-08",
    "semana": 2,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Questões",
        "texto": "Bloco de 40 questões de Redes e Segurança e revisão",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-",
          "ti/item-7-seguranca-da-informacao"
        ]
      }
    ]
  },
  {
    "data": "2026-11-09",
    "semana": 3,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Comandos Linux",
        "links": [
          "ti/item-6-sistemas-operacionais-windows-e-linux"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: crase e colocação pronominal",
        "links": [
          "portugues/6-regencia-verbal-e-nominal-e-crase",
          "portugues/7-colocacao-pronominal"
        ]
      }
    ]
  },
  {
    "data": "2026-11-10",
    "semana": 3,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Permissões, usuários e serviços no Linux",
        "links": [
          "ti/item-6-sistemas-operacionais-windows-e-linux"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: quantificadores e conjuntos",
        "links": [
          "rlm/5-argumentacao-diagramas-logicos-e-quantificador",
          "rlm/1-operacoes-com-conjuntos"
        ]
      }
    ]
  },
  {
    "data": "2026-11-11",
    "semana": 3,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Windows, CMD e atalhos",
        "links": [
          "ti/item-6-sistemas-operacionais-windows-e-linux",
          "informatica/2-sistemas-operacionais-windows-10-11-e-linux"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: crase e colocação pronominal",
        "links": [
          "portugues/6-regencia-verbal-e-nominal-e-crase",
          "portugues/7-colocacao-pronominal"
        ]
      }
    ]
  },
  {
    "data": "2026-11-12",
    "semana": 3,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "PowerShell e Active Directory",
        "links": [
          "ti/item-6-sistemas-operacionais-windows-e-linux"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: quantificadores e conjuntos",
        "links": [
          "rlm/5-argumentacao-diagramas-logicos-e-quantificador",
          "rlm/1-operacoes-com-conjuntos"
        ]
      }
    ]
  },
  {
    "data": "2026-11-13",
    "semana": 3,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "ISO 27001/27002, SAST/DAST",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "Gerais: República e Era Vargas",
        "links": [
          "mato-grosso/5-primeira-republica-coronelismo-usinas-gado-e-t",
          "mato-grosso/6-era-vargas-questao-fundiaria-governadores-e-di"
        ]
      }
    ]
  },
  {
    "data": "2026-11-14",
    "semana": 3,
    "tipo": "sabado",
    "itens": [
      {
        "area": "TI",
        "texto": "Questões de Sistemas Operacionais",
        "links": [
          "ti/item-6-sistemas-operacionais-windows-e-linux"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026"
        ]
      },
      {
        "area": "Discursiva",
        "texto": "Discursiva 2",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-15",
    "semana": 3,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Revisão",
        "texto": "Revisão de Redes, Segurança e SO + base",
        "links": [
          "ti/item-5-redes-de-computadores-modelos-protocolos-",
          "ti/item-7-seguranca-da-informacao",
          "ti/item-6-sistemas-operacionais-windows-e-linux"
        ]
      }
    ]
  },
  {
    "data": "2026-11-16",
    "semana": 4,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "ITIL v3 e ITIL 4",
        "links": [
          "ti/item-8-governanca-e-gestao-de-ti"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: acentuação e semântica",
        "links": [
          "portugues/3-fonetica-prosodia-e-ortografia",
          "portugues/8-semantica"
        ]
      }
    ]
  },
  {
    "data": "2026-11-17",
    "semana": 4,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "COBIT",
        "links": [
          "ti/item-8-governanca-e-gestao-de-ti"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: contagem",
        "links": [
          "rlm/6-contagem-principios-aditivo-e-multiplicativo-a"
        ]
      }
    ]
  },
  {
    "data": "2026-11-18",
    "semana": 4,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "PMBOK, PDCA e PDTI",
        "links": [
          "ti/item-8-governanca-e-gestao-de-ti"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: acentuação e semântica",
        "links": [
          "portugues/3-fonetica-prosodia-e-ortografia",
          "portugues/8-semantica"
        ]
      }
    ]
  },
  {
    "data": "2026-11-19",
    "semana": 4,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "LGPD e LAI",
        "links": [
          "ti/item-12-lgpd-lai-e-seguranca-de-dados-na-adminis"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: contagem",
        "links": [
          "rlm/6-contagem-principios-aditivo-e-multiplicativo-a"
        ]
      }
    ]
  },
  {
    "data": "2026-11-20",
    "semana": 4,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Lei 14.133 (feriado 20/11)",
        "links": [
          "ti/item-11-contratacao-de-solucoes-de-ti-e-lei-n-14"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Gerais: Geografia de MT",
        "links": [
          "mato-grosso/8-geografia-centro-oeste-geopolitica-e-organizac",
          "mato-grosso/9-aspectos-fisicos-biomas-relevo-e-hidrografia",
          "mato-grosso/10-populacao-economia-fronteira-agricola-e-urban"
        ]
      }
    ]
  },
  {
    "data": "2026-11-21",
    "semana": 4,
    "tipo": "sabado",
    "itens": [
      {
        "area": "TI",
        "texto": "Questões de Governança e LGPD",
        "links": [
          "ti/item-8-governanca-e-gestao-de-ti",
          "ti/item-12-lgpd-lai-e-seguranca-de-dados-na-adminis"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente"
        ]
      },
      {
        "area": "Discursiva",
        "texto": "Discursiva 3",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-22",
    "semana": 4,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Simulado 1 + correção",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-23",
    "semana": 5,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Ciclos de vida e requisitos",
        "links": [
          "ti/item-3-engenharia-de-software-processos-requisit"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno (sex à noite) · LC 235/609 e Lei Orgânica (sáb)",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: coesão e conjunções",
        "links": [
          "portugues/9-textualidade-coesao-coerencia-intertextualidad"
        ]
      }
    ]
  },
  {
    "data": "2026-11-24",
    "semana": 5,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "UML",
        "links": [
          "ti/item-3-engenharia-de-software-processos-requisit"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno (sex à noite) · LC 235/609 e Lei Orgânica (sáb)",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: probabilidade",
        "links": [
          "rlm/7-nocoes-de-probabilidade"
        ]
      }
    ]
  },
  {
    "data": "2026-11-25",
    "semana": 5,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Scrum",
        "links": [
          "ti/item-3-engenharia-de-software-processos-requisit"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno (sex à noite) · LC 235/609 e Lei Orgânica (sáb)",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: coesão e conjunções",
        "links": [
          "portugues/9-textualidade-coesao-coerencia-intertextualidad"
        ]
      }
    ]
  },
  {
    "data": "2026-11-26",
    "semana": 5,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "MER, Peter Chen, ANSI/SPARC e normalização",
        "links": [
          "ti/item-4-banco-de-dados-modelagem-e-sgbd"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno (sex à noite) · LC 235/609 e Lei Orgânica (sáb)",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: probabilidade",
        "links": [
          "rlm/7-nocoes-de-probabilidade"
        ]
      }
    ]
  },
  {
    "data": "2026-11-27",
    "semana": 5,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Discursiva 3 (backup × ransomware, 40 min)",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno (sex à noite) · LC 235/609 e Lei Orgânica (sáb)",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores"
        ]
      },
      {
        "area": "Base",
        "texto": "Gerais: Noções de Administração Pública",
        "links": [
          "adm-publica/1-estado-governo-e-administracao-publica",
          "adm-publica/2-e-3-organizacao-administrativa-administracao-d",
          "adm-publica/4-agentes-publicos-cargo-emprego-e-funcao",
          "adm-publica/5-poderes-administrativos",
          "adm-publica/6-atos-administrativos",
          "adm-publica/7-controle-e-responsabilizacao-da-administracao"
        ]
      }
    ]
  },
  {
    "data": "2026-11-28",
    "semana": 5,
    "tipo": "sabado",
    "itens": [
      {
        "area": "Legislação",
        "texto": "Legislação: LC 235/609 + Lei Orgânica e questões das 4 leis",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lom-camara-municipal-e-vereadores",
          "legislacao/lom-processo-legislativo",
          "legislacao/lom-administracao-servidores-e-bens"
        ]
      }
    ]
  },
  {
    "data": "2026-11-29",
    "semana": 5,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Prova ION Niterói 2025 cronometrada + correção",
        "links": []
      }
    ]
  },
  {
    "data": "2026-11-30",
    "semana": 6,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "SQL, DDL/DML/DCL, trigger, transações, backup e recuperação de BD",
        "links": [
          "ti/item-4-banco-de-dados-sql-transacoes-trigger-bac"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Questões das 4 leis",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Português: revisão pelos erros",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-01",
    "semana": 6,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Pseudocódigo, valor × referência, recursão",
        "links": [
          "ti/item-2-logica-de-programacao-estruturas-de-dados"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Questões das 4 leis",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Informática: atalhos Office/LibreOffice, navegadores, phishing",
        "links": [
          "informatica/3-pacotes-de-escritorio-office-365-e-libreoffice",
          "informatica/4-redes-internet-navegadores-e-correio-eletronic",
          "informatica/6-seguranca-da-informacao"
        ]
      }
    ]
  },
  {
    "data": "2026-12-02",
    "semana": 6,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "POO, pilha, fila, lista, árvore, hash e ordenação",
        "links": [
          "ti/item-2-logica-de-programacao-estruturas-de-dados"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Questões das 4 leis",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Português: revisão pelos erros",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-03",
    "semana": 6,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Testes + Git, CI/CD e Docker",
        "links": [
          "ti/item-3-engenharia-de-software-processos-requisit",
          "ti/item-9-controle-de-versoes-ci-cd-e-conteineres"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Questões das 4 leis",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Informática: atalhos Office/LibreOffice, navegadores, phishing",
        "links": [
          "informatica/3-pacotes-de-escritorio-office-365-e-libreoffice",
          "informatica/4-redes-internet-navegadores-e-correio-eletronic",
          "informatica/6-seguranca-da-informacao"
        ]
      }
    ]
  },
  {
    "data": "2026-12-04",
    "semana": 6,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "HTML, CSS, JS, APIs REST + BI/OLAP",
        "links": [
          "ti/item-3-desenvolvimento-web-e-apis-rest",
          "ti/item-10-analise-de-dados-e-business-intelligence"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Questões das 4 leis",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Gerais: Ética e Relações Interpessoais",
        "links": [
          "etica/1-fundamentos-da-filosofia",
          "etica/2-filosofia-moral-etica-e-moral",
          "etica/4-valores-cultura-e-juizos-de-fato-juizos-de-val",
          "etica/6-racionalismo-etico",
          "etica/7-etica-e-liberdade",
          "relacoes/1-relacoes-humanas-e-integracao",
          "relacoes/2-comunicacao-interpessoal-e-capacidade-de-ouvir",
          "relacoes/3-bom-atendimento-e-postura-profissional",
          "relacoes/4-empatia-inteligencia-emocional-e-argumentacao-"
        ]
      }
    ]
  },
  {
    "data": "2026-12-05",
    "semana": 6,
    "tipo": "sabado",
    "itens": [
      {
        "area": "Questões",
        "texto": "Questões dos temas da semana + leis",
        "links": []
      },
      {
        "area": "Discursiva",
        "texto": "Discursiva 4",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-06",
    "semana": 6,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Simulado 2 + correção",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-07",
    "semana": 7,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Sub-redes e CIDR (refazer cálculos)",
        "links": [
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93: provimento, estágio, licenças, penalidades, PAD",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-",
          "legislacao/lc-93-2003-direito-de-peticao-licencas-e-afastam",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Português: interpretação e pontuação",
        "links": [
          "portugues/1-leitura-interpretacao-e-generos-textuais",
          "portugues/10-pontuacao"
        ]
      }
    ]
  },
  {
    "data": "2026-12-08",
    "semana": 7,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Criptografia, certificado, ataques + identidades e resposta a incidentes",
        "links": [
          "ti/item-7-seguranca-da-informacao"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 93 (continuação)",
        "links": [
          "legislacao/lc-93-2003-provimento-posse-exercicio-e-estagio-",
          "legislacao/lc-93-2003-penalidades-e-processo-disciplinar"
        ]
      },
      {
        "area": "Base",
        "texto": "Lógica: proposições, tabela-verdade, equivalências",
        "links": [
          "rlm/3-proposicoes-conectivos-negacao-e-tabela-verdad",
          "rlm/4-equivalencias-negacoes-e-implicacoes"
        ]
      }
    ]
  },
  {
    "data": "2026-12-09",
    "semana": 7,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "SQL, normalização e trigger",
        "links": [
          "ti/item-4-banco-de-dados-sql-transacoes-trigger-bac",
          "ti/item-4-banco-de-dados-modelagem-e-sgbd"
        ]
      },
      {
        "area": "Legislação",
        "texto": "LC 235 + LC 609",
        "links": [
          "legislacao/lc-235-2011-cargos-da-camara-com-a-lc-609-2026",
          "legislacao/lc-235-2011-evolucao-funcional-e-vencimento",
          "legislacao/lc-235-2011-vantagens-funcoes-comissionadas-e-jo"
        ]
      },
      {
        "area": "Base",
        "texto": "História de MT: colônia e Império",
        "links": [
          "mato-grosso/1-periodo-colonial-bandeirantes-ouro-e-fundacao-",
          "mato-grosso/2-capitania-de-mato-grosso-vila-bela-e-escravida",
          "mato-grosso/3-imperio-crise-da-mineracao-rusga-e-quilombos",
          "mato-grosso/4-imperio-presidentes-guerra-do-paraguai-e-fim-d"
        ]
      }
    ]
  },
  {
    "data": "2026-12-10",
    "semana": 7,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "ITIL, COBIT, PDTI, Scrum, LGPD + riscos e indicadores",
        "links": [
          "ti/item-8-governanca-e-gestao-de-ti",
          "ti/item-3-engenharia-de-software-processos-requisit",
          "ti/item-12-lgpd-lai-e-seguranca-de-dados-na-adminis"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Regimento Interno",
        "links": [
          "legislacao/ri-mesa-diretora-e-presidente",
          "legislacao/ri-sessoes-e-faltas",
          "legislacao/ri-quoruns-votacao-sancao-e-veto"
        ]
      },
      {
        "area": "Base",
        "texto": "Português (concordância, regência, crase) + conjuntos e contagem",
        "links": [
          "portugues/5-concordancia-verbal-e-nominal",
          "portugues/6-regencia-verbal-e-nominal-e-crase",
          "rlm/1-operacoes-com-conjuntos",
          "rlm/6-contagem-principios-aditivo-e-multiplicativo-a"
        ]
      }
    ]
  },
  {
    "data": "2026-12-11",
    "semana": 7,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Caderno de erros de TI",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Lei Orgânica de Cuiabá",
        "links": [
          "legislacao/lom-camara-municipal-e-vereadores",
          "legislacao/lom-processo-legislativo",
          "legislacao/lom-administracao-servidores-e-bens"
        ]
      },
      {
        "area": "Base",
        "texto": "História de MT (República e Era Vargas) + Geografia",
        "links": [
          "mato-grosso/5-primeira-republica-coronelismo-usinas-gado-e-t",
          "mato-grosso/6-era-vargas-questao-fundiaria-governadores-e-di",
          "mato-grosso/8-geografia-centro-oeste-geopolitica-e-organizac"
        ]
      }
    ]
  },
  {
    "data": "2026-12-12",
    "semana": 7,
    "tipo": "sabado",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Simulado 3 no banco (70 questões) + discursiva 5, cronometrado",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-13",
    "semana": 7,
    "tipo": "domingo",
    "itens": [
      {
        "area": "Simulado",
        "texto": "Prova 4 completa às 8h: Câmara de Cuiabá, Analista Legislativo (2021)",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-14",
    "semana": 8,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Corrigir Simulado 3 e Prova 4, anotar os erros",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Artigos marcados na lei seca (prazos da LC 93 e do Regimento)",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Português pelos erros",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-15",
    "semana": 8,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Os 3 temas de TI que mais errou",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Artigos marcados na lei seca (prazos da LC 93 e do Regimento)",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Matemática/Lógica pelos erros",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-16",
    "semana": 8,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Sub-redes + caderno de erros. Conferir local de prova (CCI, Selecon)",
        "links": [
          "ti/item-5-redes-de-computadores-enderecamento-ip"
        ]
      },
      {
        "area": "Legislação",
        "texto": "Artigos marcados na lei seca (prazos da LC 93 e do Regimento)",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Resumo de História e Geografia de MT",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-17",
    "semana": 8,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Revisão leve, só resumos",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Artigos marcados na lei seca (prazos da LC 93 e do Regimento)",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Ética e Adm. Pública",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-18",
    "semana": 8,
    "tipo": "estudo",
    "itens": [
      {
        "area": "TI",
        "texto": "Revisão leve, só resumos",
        "links": []
      },
      {
        "area": "Legislação",
        "texto": "Artigos marcados na lei seca (prazos da LC 93 e do Regimento)",
        "links": []
      },
      {
        "area": "Base",
        "texto": "Leitura leve dos resumos",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-19",
    "semana": 8,
    "tipo": "sabado",
    "itens": [
      {
        "area": "Revisão",
        "texto": "Revisão curta e descanso. Separar documento, CCI e caneta transparente. Dormir cedo.",
        "links": []
      }
    ]
  },
  {
    "data": "2026-12-20",
    "semana": 8,
    "tipo": "prova",
    "itens": [
      {
        "area": "Prova",
        "texto": "PROVA, de manhã. Chegar 1h antes.",
        "links": []
      }
    ]
  }
];
