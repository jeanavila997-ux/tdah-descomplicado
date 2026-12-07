import { QuizQuestion, BenefitItem, ChecklistItem, Testimonial, FAQItem, KitModule } from "./types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Como você se sente ao iniciar uma tarefa importante, mas entediante?",
    options: [
      {
        text: "Abro 15 abas, arrumo a mesa, faço um café e acabo não começando.",
        score: 3,
        feedback: "Paralisia por análise! O cérebro TDAH busca dopamina rápida antes de começar."
      },
      {
        text: "Começo com muita energia, mas perco o foco nos primeiros 10 minutos.",
        score: 2,
        feedback: "Falta de novidade sustentável! O hiperfoco inicial esvazia rápido sem micro-recompensas."
      },
      {
        text: "Consigo fazer de forma consistente, apenas com esforço normal.",
        score: 1,
        feedback: "Ótimo! Você tem estratégias sólidas, mas sempre há margem para economizar energia mental."
      }
    ]
  },
  {
    id: 2,
    question: "Onde estão seus objetos de uso diário (chaves, carteira, óculos) agora?",
    options: [
      {
        text: "Não tenho a menor ideia, sempre perco pelo menos 15 minutos procurando.",
        score: 3,
        feedback: "Fadiga de busca! A falta de âncoras visuais cria micro-estresse acumulado."
      },
      {
        text: "Acho que sei, mas se mudarem de lugar eu entro em desespero.",
        score: 2,
        feedback: "Rigidez espacial! Você depende de um cenário fixo para não se desorganizar."
      },
      {
        text: "Eles têm um lugar fixo e estão lá agora.",
        score: 1,
        feedback: "Perfeito! Você já implementou a regra de ouro das barreiras de atrito zero."
      }
    ]
  },
  {
    id: 3,
    question: "Qual o seu maior desafio com projetos de médio/longo prazo?",
    options: [
      {
        text: "A sensação de que a data final está 'tão longe' que simplesmente não consigo agir.",
        score: 3,
        feedback: "Miopia temporal! O TDAH enxerga apenas o 'Agora' ou 'Não Agora'."
      },
      {
        text: "Desisto na metade porque a empolgação inicial desapareceu completamente.",
        score: 2,
        feedback: "Tédio cognitivo! Sem novidades periódicas, o projeto vira um fardo insustentável."
      },
      {
        text: "Consigo concluir a maior parte, mas sofro com ansiedade na reta final.",
        score: 1,
        feedback: "Quase lá! Fatiar o final em micro-metas vai zerar essa ansiedade de entrega."
      }
    ]
  }
];

export const benefitItems: BenefitItem[] = [
  {
    id: 1,
    emoji: "🎯",
    title: "Hiperfoco sob Demanda",
    description: "Aprenda a ativar seu canal natural de hiperfoco sem precisar esperar a pressão extrema ou o pânico da data de entrega.",
    focusPoint: "Menos correria na véspera da entrega."
  },
  {
    id: 2,
    emoji: "⏳",
    title: "Fatiamento de Tempo",
    description: "Técnicas de micro-tempo desenhadas para contornar a miopia temporal. Transforme o 'Não Agora' em metas simples de 5 minutos.",
    focusPoint: "Zera a paralisia inicial."
  },
  {
    id: 3,
    emoji: "🧠",
    title: "Memória de Trabalho Blindada",
    description: "Implemente um 'Segundo Cérebro' digital e físico de atrito zero, liberando sua cabeça de tentar lembrar de compromissos.",
    focusPoint: "Menos coisas para guardar de cabeça."
  },
  {
    id: 4,
    emoji: "⚖️",
    title: "Gerenciamento de Dopamina",
    description: "Estruture suas tarefas com ganchos de recompensa imediata, mantendo seu cérebro motivado mesmo nas atividades chatas.",
    focusPoint: "Aumenta a energia diária."
  }
];

export const checklistItems: ChecklistItem[] = [
  {
    id: 1,
    struggle: "Esquecer reuniões importantes, datas ou compromissos combinados",
    solution: "Seção 2 do Kit ensina a configurar Alertas de Atrito Zero que buzinam no seu ouvido sem te irritar.",
    tag: "Esquecimento"
  },
  {
    id: 2,
    struggle: "Começar uma atividade e acabar limpando o quarto ou abrindo 30 abas",
    solution: "O método de Barreiras de Entrada Inversa bloqueia as distrações antes que você decida começar.",
    tag: "Distração"
  },
  {
    id: 3,
    struggle: "Sentir paralisia e angústia diante de tarefas muito grandes",
    solution: "A planilha 'Quebrador de Blocos' desmonta qualquer projeto complexo em micro-passos ridiculamente fáceis.",
    tag: "Procrastinação"
  },
  {
    id: 4,
    struggle: "Perder chaves, documentos, óculos ou telefone dentro de casa",
    solution: "O protocolo 'Âncoras de Visibilidade' dita onde e como colocar itens vitais usando contraste visual.",
    tag: "Perda de Foco"
  },
  {
    id: 5,
    struggle: "Trabalhar até a exaustão num dia e passar os 3 dias seguintes sem energia",
    solution: "Regulação de Ritmo Dopaminérgico ensina você a descansar ativamente ANTES de entrar em colapso.",
    tag: "Energia"
  }
];

// Depoimentos: deixe vazio até ter relatos reais de compradores, com autorização por
// escrito para nome e foto. A seção some da landing enquanto a lista estiver vazia.
// Os três exemplos anteriores usavam fotos de banco de imagem e foram removidos.
export const testimonials: Testimonial[] = [];

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "O e-book serve para quem NÃO tem diagnóstico oficial de TDAH?",
    answer: "Com certeza! Qualquer pessoa com mentes aceleradas, dificuldades de foco, procrastinação severa ou sobrecarga diária pode usar as técnicas de atrito zero. O material não é tratamento e não substitui acompanhamento profissional."
  },
  {
    id: 2,
    question: "Em quanto tempo vou começar a ver resultados?",
    answer: "Depende da sua rotina. Os capítulos são curtos e cada técnica foi pensada para ser testada em poucos minutos, então dá para começar a aplicar já no primeiro módulo."
  },
  {
    id: 3,
    question: "Como funciona a garantia de 7 dias?",
    answer: "Você tem 7 dias, contados da compra, para pedir o reembolso, sem precisar explicar o motivo. É só pedir pela Cakto ou mandar um e-mail. Devolvemos 100% do valor pago."
  },
  {
    id: 4,
    question: "O material é em vídeo ou texto?",
    answer: "É um kit digital híbrido super otimizado: Guias de leitura rápida (com tipografia otimizada e Bionic Reading), planilhas de atrito zero para o Notion/Excel e guias em áudio de 5 minutos para ouvir em qualquer lugar."
  }
];

export const kitModules: KitModule[] = [
  {
    id: 1,
    title: "Módulo 1: O Hack do Hiperfoco Consciente",
    subtitle: "Como domar a onda dopaminérgica do TDAH",
    duration: "45 min de leitura / 5 min p/ aplicar",
    points: [
      "A física da paralisia: por que você trava antes de começar e como destravar",
      "O protocolo de Aquecimento Cognitivo em 3 minutos",
      "Como usar o barulho branco estruturado para induzir foco rápido"
    ],
    cognitiveBenefit: "Troca a correria de última hora por um começo mais calmo."
  },
  {
    id: 2,
    title: "Módulo 2: O Segundo Cérebro de Atrito Zero",
    subtitle: "Nunca mais gaste energia tentando lembrar das coisas",
    duration: "1 hora de leitura / Template pronto incluso",
    points: [
      "A regra dos 3 cliques para salvar qualquer informação essencial",
      "Como estruturar pastas físicas e digitais sem criar uma pilha de bagunça",
      "Estratégia de lembretes invisíveis que funcionam no subconsciente"
    ],
    cognitiveBenefit: "Zera a fadiga de memória de curto prazo."
  },
  {
    id: 3,
    title: "Módulo 3: Planejamento Não Linear",
    subtitle: "Calendários e listas que aceitam a flutuação do seu humor",
    duration: "50 min de leitura / Planner customizado incluso",
    points: [
      "Por que as listas tradicionais falham miseravelmente com o TDAH",
      "O método de 'Gavetas de Energia' para planejar de acordo com o seu ânimo",
      "A técnica de micro-compensações semanais para manter a constância"
    ],
    cognitiveBenefit: "Ajuda a distribuir o esforço ao longo da semana."
  },
  {
    id: 4,
    title: "Bônus Exclusivo: O Guia de Áudio de Resgate de Foco",
    subtitle: "Sessões guiadas de 5 minutos para reverter crises de procrastinação",
    duration: "6 áudios de 5 minutos",
    points: [
      "Áudio de resgate de emergência quando você travar",
      "Sessão guiada de desaceleração mental pós-trabalho",
      "Pausa guiada de respiração para recomeçar a tarefa"
    ],
    cognitiveBenefit: "Áudios curtos para retomar a tarefa quando travar."
  }
];
