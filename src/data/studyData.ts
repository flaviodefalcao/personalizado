import type {
  DiagnosticMessage,
  JourneyEdge,
  JourneyNode,
  LevelKey,
  LevelOption,
  Principle,
  RankingStat,
  SuggestedContentData,
  TopicVideoResource,
} from '../types'

export const levelOptions: LevelOption[] = [
  {
    key: 'aprendiz',
    title: 'Aprendiz',
    subtitle: 'Nivel iniciante',
    descriptor: 'Base em construcao',
    aura: '#ff7a59',
    summary: 'Comeca pela fundacao, com explicacoes guiadas e desafios curtos.',
    mascot: 'A',
  },
  {
    key: 'padawan',
    title: 'Padawan',
    subtitle: 'Nivel intermediario',
    descriptor: 'Ritmo consistente',
    aura: '#0b8f87',
    summary: 'Ja domina o basico e precisa conectar conteudos com mais estrategia.',
    mascot: 'P',
  },
  {
    key: 'mestre',
    title: 'Mestre',
    subtitle: 'Nivel avancado',
    descriptor: 'Performance refinada',
    aura: '#2956d7',
    summary: 'Busca eficiencia maxima, revisao inteligente e desafios de alto nivel.',
    mascot: 'M',
  },
]

export const principles: Principle[] = [
  {
    title: 'Estudo personalizado',
    description:
      'Cada aluno parte de um ponto diferente. A plataforma combina metas, repertorio atual, ambicao e ritmo de assimilacao para desenhar uma trilha realmente individual.',
    accent: 'Personalizado',
  },
  {
    title: 'Aprendizado adaptativo',
    description:
      'A cada acerto, erro e repeticao, o sistema recalibra o nivel das questoes, o tipo de explicacao e a ordem dos topicos para manter o desafio na medida certa.',
    accent: 'Adaptativo',
  },
  {
    title: 'Progressao gamificavel',
    description:
      'XP, rankings, metas semanais e recompensas tornam o progresso visivel. O aluno percebe evolucao concreta e ganha incentivo continuo para voltar ao jogo.',
    accent: 'Gamificacao',
  },
]

export const diagnosticMessages: Record<number, DiagnosticMessage> = {
  5: {
    label: 'Insuficiente',
    detail:
      'Serve so para um pulso inicial. O sistema ainda enxerga pouco do seu padrao real de desempenho.',
  },
  10: {
    label: 'Pouco',
    detail:
      'Ja aponta tendencias, mas ainda deixa lacunas grandes no diagnostico adaptativo.',
  },
  15: {
    label: 'Boa amostra inicial',
    detail:
      'Entrega um retrato util para comecar a personalizacao, com margem para ajustes posteriores.',
  },
  20: {
    label: 'Suficiente, mas nao ideal',
    detail:
      'Permite sugerir nivel e proximo passo com mais seguranca, embora ainda haja ruido.',
  },
  25: {
    label: 'Diagnostico confiavel',
    detail:
      'Um ponto forte para iniciar a jornada adaptativa sem cansar demais o aluno.',
  },
  30: {
    label: 'Otimo equilibrio',
    detail:
      'Combina profundidade de leitura do aluno com tempo de prova ainda razoavel.',
  },
  35: {
    label: 'Alta precisao adaptativa',
    detail:
      'A plataforma consegue distinguir melhor entre dificuldade pontual e padrao real de aprendizagem.',
  },
  40: {
    label: 'Quase maximo',
    detail:
      'Excelente para personalizacao fina, ranking inicial e calibragem da trilha de estudos.',
  },
  45: {
    label: 'Maxima eficiencia',
    detail:
      'A leitura fica mais completa possivel para iniciar o plano de estudo com alta confiabilidade.',
  },
}

export const journeyNodes: JourneyNode[] = [
  {
    id: 'leitura-tabelas',
    title: 'Leitura de tabelas',
    shortTitle: 'tab',
    layer: 0,
    row: 0,
    statusByLevel: {
      aprendiz: 'active',
      padawan: 'mastered',
      mestre: 'mastered',
    },
  },
  {
    id: 'media-variacao',
    title: 'Media e variacao',
    shortTitle: 'x',
    layer: 1,
    row: 0,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'active',
      mestre: 'mastered',
    },
  },
  {
    id: 'fracoes',
    title: 'Fracoes',
    shortTitle: '1/2',
    layer: 0,
    row: 2,
    statusByLevel: {
      aprendiz: 'mastered',
      padawan: 'mastered',
      mestre: 'mastered',
    },
  },
  {
    id: 'razao-proporcao',
    title: 'Razao e proporcao',
    shortTitle: 'R:P',
    layer: 1,
    row: 2,
    statusByLevel: {
      aprendiz: 'active',
      padawan: 'mastered',
      mestre: 'mastered',
    },
  },
  {
    id: 'porcentagem',
    title: 'Porcentagem',
    shortTitle: '%',
    layer: 2,
    row: 1,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'active',
      mestre: 'mastered',
    },
  },
  {
    id: 'regra-de-tres',
    title: 'Regra de tres',
    shortTitle: '3x',
    layer: 2,
    row: 3,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'active',
      mestre: 'mastered',
    },
  },
  {
    id: 'juros-descontos',
    title: 'Juros e descontos',
    shortTitle: 'J%',
    layer: 3,
    row: 1,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'active',
    },
  },
  {
    id: 'escalas-proporcionais',
    title: 'Escalas proporcionais',
    shortTitle: 'esc',
    layer: 3,
    row: 3,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'mastered',
    },
  },
  {
    id: 'proporcao-composta',
    title: 'Proporcao composta',
    shortTitle: 'mix',
    layer: 4,
    row: 2,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'active',
    },
  },
  {
    id: 'leitura-graficos',
    title: 'Leitura de graficos',
    shortTitle: 'graf',
    layer: 2,
    row: 0,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'mastered',
    },
  },
  {
    id: 'probabilidade',
    title: 'Probabilidade basica',
    shortTitle: 'P',
    layer: 3,
    row: 0,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'active',
    },
  },
  {
    id: 'geometria',
    title: 'Geometria plana',
    shortTitle: 'm2',
    layer: 0,
    row: 5,
    statusByLevel: {
      aprendiz: 'active',
      padawan: 'mastered',
      mestre: 'mastered',
    },
  },
  {
    id: 'perimetro-area',
    title: 'Perimetro e area',
    shortTitle: 'A/P',
    layer: 1,
    row: 5,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'active',
      mestre: 'mastered',
    },
  },
  {
    id: 'semelhanca-escala',
    title: 'Semelhanca e escala',
    shortTitle: '~',
    layer: 2,
    row: 5,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'active',
    },
  },
  {
    id: 'area-volume',
    title: 'Area e volume',
    shortTitle: 'V',
    layer: 3,
    row: 5,
    statusByLevel: {
      aprendiz: 'locked',
      padawan: 'locked',
      mestre: 'locked',
    },
  },
]

export const journeyEdges: JourneyEdge[] = [
  { from: 'leitura-tabelas', to: 'media-variacao' },
  { from: 'media-variacao', to: 'leitura-graficos' },
  { from: 'leitura-graficos', to: 'probabilidade' },
  { from: 'fracoes', to: 'razao-proporcao' },
  { from: 'razao-proporcao', to: 'porcentagem' },
  { from: 'razao-proporcao', to: 'regra-de-tres' },
  { from: 'porcentagem', to: 'juros-descontos' },
  { from: 'regra-de-tres', to: 'escalas-proporcionais' },
  { from: 'juros-descontos', to: 'proporcao-composta' },
  { from: 'escalas-proporcionais', to: 'proporcao-composta' },
  { from: 'geometria', to: 'perimetro-area' },
  { from: 'perimetro-area', to: 'semelhanca-escala' },
  { from: 'semelhanca-escala', to: 'area-volume' },
]

export const rankingByLevel: Record<LevelKey, RankingStat[]> = {
  aprendiz: [
    { label: 'Ranking hoje', value: '#182', note: '+23 posicoes desde ontem' },
    { label: 'Ranking semanal', value: '#411', note: 'Top 38% da semana' },
    { label: 'XP de hoje', value: '180 XP', note: 'Meta diaria em 72%' },
  ],
  padawan: [
    { label: 'Ranking hoje', value: '#57', note: '+11 posicoes desde ontem' },
    { label: 'Ranking semanal', value: '#129', note: 'Top 16% da semana' },
    { label: 'XP de hoje', value: '420 XP', note: 'Sequencia de 6 dias ativa' },
  ],
  mestre: [
    { label: 'Ranking hoje', value: '#9', note: '+2 posicoes desde ontem' },
    { label: 'Ranking semanal', value: '#21', note: 'Top 3% da semana' },
    { label: 'XP de hoje', value: '780 XP', note: 'Bateu a meta premium do dia' },
  ],
}

export const suggestedContent: SuggestedContentData = {
  topic: 'Razao e proporcao',
  reason:
    'Esse conteudo conecta porcentagem, regra de tres e comparacao de grandezas. Ele acelera a evolucao da trilha inteira.',
  mission: 'Resolver 3 desafios guiados e 1 mini prova focada em escalas, taxas e proporcoes.',
  reward: '240 XP + bonus de consistencia se concluir hoje.',
}

export const suggestedContentByNodeId: Record<string, SuggestedContentData> = {
  'leitura-tabelas': {
    topic: 'Leitura de tabelas',
    reason: 'Ajuda a extrair dados numericos antes de operar com medias, percentuais e comparacoes.',
    mission: 'Ler tabelas curtas e localizar informacoes com rapidez e precisao.',
    reward: '90 XP + bonus de leitura quantitativa.',
  },
  'media-variacao': {
    topic: 'Media e variacao',
    reason: 'Organiza comparacoes entre conjuntos e melhora a leitura de distribuicoes simples.',
    mission: 'Treinar media, amplitude e comparacao entre grupos em um bloco guiado.',
    reward: '150 XP + bonus analitico.',
  },
  porcentagem: {
    topic: 'Porcentagem',
    reason: 'Fortalece interpretacao de descontos, juros e comparacoes diretas.',
    mission: 'Resolver uma sequencia curta de aplicacoes cotidianas e revisar leitura percentual.',
    reward: '120 XP + bonus de base consistente.',
  },
  'regra-de-tres': {
    topic: 'Regra de tres',
    reason: 'Conecta proporcionalidade e problemas de variacao simples, com alto impacto no ENEM.',
    mission: 'Treinar relacoes diretas e inversas com 5 exercicios guiados.',
    reward: '140 XP + selo de fluidez numerica.',
  },
  fracoes: {
    topic: 'Fracoes',
    reason: 'Melhora simplificacao, comparacao de partes e leitura de razoes.',
    mission: 'Rever equivalencia, soma e interpretacao visual de fracoes.',
    reward: '135 XP + bonus de precisao.',
  },
  'razao-proporcao': {
    topic: 'Razao e proporcao',
    reason:
      'Esse conteudo conecta porcentagem, regra de tres e comparacao de grandezas. Ele acelera a evolucao da trilha inteira.',
    mission:
      'Resolver 3 desafios guiados e 1 mini prova focada em escalas, taxas e proporcoes.',
    reward: '240 XP + bonus de consistencia se concluir hoje.',
  },
  'juros-descontos': {
    topic: 'Juros e descontos',
    reason: 'Transforma porcentagem em aplicacao real e reforca variacao relativa em contexto.',
    mission: 'Treinar aumentos, reducoes e juros simples com leitura financeira basica.',
    reward: '170 XP + bonus de aplicacao pratica.',
  },
  'escalas-proporcionais': {
    topic: 'Escalas proporcionais',
    reason: 'Aprofunda regra de tres com mapas, maquetes e leitura de representacao.',
    mission: 'Resolver problemas de escala e conversao proporcional em um bloco progressivo.',
    reward: '185 XP + selo de precisao espacial.',
  },
  'proporcao-composta': {
    topic: 'Proporcao composta',
    reason: 'Leva a proporcionalidade para um nivel mais avancado, com varias grandezas ao mesmo tempo.',
    mission: 'Praticar montagens de relacao multipla e comparacao entre cenarios.',
    reward: '230 XP + conquista de raciocinio composto.',
  },
  geometria: {
    topic: 'Geometria plana',
    reason: 'Abre uma trilha propria de visualizacao espacial, area e leitura de forma.',
    mission: 'Revisar propriedades de figuras planas e relacoes metricas fundamentais.',
    reward: '160 XP + base geometrica consolidada.',
  },
  'perimetro-area': {
    topic: 'Perimetro e area',
    reason: 'Consolida medidas planas e prepara problemas de composicao e comparacao de figuras.',
    mission: 'Praticar calculo de area e perimetro em figuras simples e compostas.',
    reward: '175 XP + bonus de modelagem visual.',
  },
  'semelhanca-escala': {
    topic: 'Semelhanca e escala',
    reason: 'Une geometria e proporcionalidade em uma etapa mais avancada e aplicada.',
    mission: 'Treinar ampliacao, reducao e semelhanca com mapas e figuras geometricas.',
    reward: '205 XP + selo de conexao entre trilhas.',
  },
  'area-volume': {
    topic: 'Area e volume',
    reason: 'Fecha a linha de medidas com leitura espacial mais complexa e visualizacao 3D basica.',
    mission: 'Resolver um modulo final de areas compostas e volumes introdutorios.',
    reward: '220 XP + conquista de fechamento geometrico.',
  },
  'leitura-graficos': {
    topic: 'Leitura de graficos',
    reason: 'Transforma dados visuais em leitura rapida e prepara questoes de interpretacao quantitativa.',
    mission: 'Fazer um bloco de graficos com leitura guiada e comparacao entre eixos.',
    reward: '165 XP + bonus de interpretacao.',
  },
  probabilidade: {
    topic: 'Probabilidade basica',
    reason: 'Fecha a trilha de dados com leitura de chance, frequencia e eventos simples.',
    mission: 'Resolver um bloco final de eventos equiprovaveis e interpretacao de risco.',
    reward: '200 XP + conquista de leitura estatistica.',
  },
}

export const topicVideosByNodeId: Record<string, TopicVideoResource[]> = {
  'leitura-tabelas': [
    {
      id: 'leitura-tabelas-1',
      title: 'Graficos e Tabelas para o ENEM',
      channel: 'Semana da matematica',
      url: 'https://www.youtube.com/watch?v=XzZGAwfKs_k',
      durationLabel: '14 min',
      teachingStyle: 'explicacao guiada com exemplos de ENEM',
      priority: 1,
    },
    {
      id: 'leitura-tabelas-2',
      title: 'Dica rapida de graficos e tabelas',
      channel: 'Minuto Produtivo',
      url: 'https://www.youtube.com/watch?v=n7JQbsv-eOs',
      durationLabel: '3 min',
      teachingStyle: 'revisao curta e objetiva',
      priority: 2,
    },
  ],
  'media-variacao': [
    {
      id: 'media-variacao-1',
      title: 'Media aritmetica e media ponderada em 3 minutos',
      channel: 'Canal de matematica',
      url: 'https://www.youtube.com/watch?v=nRxl0WUplf4',
      durationLabel: '3 min',
      teachingStyle: 'revisao rapida e direta',
      priority: 1,
    },
    {
      id: 'media-variacao-2',
      title: 'Media aritmetica simples, mediana e moda',
      channel: 'Prof. Gis',
      url: 'https://www.youtube.com/watch?v=wMjNqebDLu4',
      durationLabel: '15 min',
      teachingStyle: 'explicacao mais completa',
      priority: 2,
    },
  ],
  fracoes: [
    {
      id: 'fracoes-1',
      title: 'Comparacao de fracoes para ENEM',
      channel: 'Canal curto de matematica',
      url: 'https://www.youtube.com/watch?v=k7AIIyOnOUk',
      durationLabel: '1 min',
      teachingStyle: 'atalho visual e direto',
      priority: 1,
    },
    {
      id: 'fracoes-2',
      title: 'Fracoes em revisao curta',
      channel: 'Short de matematica',
      url: 'https://www.youtube.com/watch?v=rhy52Zw2-Fo',
      durationLabel: '0,5 min',
      teachingStyle: 'microrevisao',
      priority: 2,
    },
  ],
  'razao-proporcao': [
    {
      id: 'razao-proporcao-1',
      title: 'Razao e Proporcao explicadas com exemplos praticos',
      channel: 'Canal de matematica',
      url: 'https://www.youtube.com/watch?v=p3Qec3Rl_s4',
      durationLabel: '5 min',
      teachingStyle: 'fundamento com exemplos',
      priority: 1,
    },
    {
      id: 'razao-proporcao-2',
      title: 'Razao e Proporcao: 80% erram',
      channel: 'Canal de shorts',
      url: 'https://www.youtube.com/watch?v=e2Z9KFsHEXI',
      durationLabel: '0,5 min',
      teachingStyle: 'alerta de erro comum',
      priority: 2,
    },
  ],
  porcentagem: [
    {
      id: 'porcentagem-1',
      title: 'Como calcular porcentagem',
      channel: 'Quer Que Desenhe',
      url: 'https://www.youtube.com/watch?v=b0AQkMYvWU8',
      durationLabel: '4,5 min',
      teachingStyle: 'visual e didatico',
      priority: 1,
    },
    {
      id: 'porcentagem-2',
      title: 'Como acertar porcentagem no ENEM',
      channel: 'Canal de revisao',
      url: 'https://www.youtube.com/watch?v=tg-z5Dd49dk',
      durationLabel: '3,5 min',
      teachingStyle: 'foco em prova',
      priority: 2,
    },
  ],
  'regra-de-tres': [
    {
      id: 'regra-de-tres-1',
      title: 'Regra de tres simples e composta',
      channel: 'Resumo de matematica',
      url: 'https://www.youtube.com/watch?v=CQFFaa9fmS0',
      durationLabel: '10 min',
      teachingStyle: 'passo a passo completo',
      priority: 1,
    },
    {
      id: 'regra-de-tres-2',
      title: 'Regra de 3 composta em 1 minuto',
      channel: 'Canal curto de matematica',
      url: 'https://www.youtube.com/watch?v=y4EIaAsG6bA',
      durationLabel: '2 min',
      teachingStyle: 'revisao expressa',
      priority: 2,
    },
  ],
  'juros-descontos': [
    {
      id: 'juros-descontos-1',
      title: 'Aprenda juros simples em 6 minutos',
      channel: 'Canal de matematica',
      url: 'https://www.youtube.com/watch?v=WFN5dxBTMgA',
      durationLabel: '6,5 min',
      teachingStyle: 'fundamento direto',
      priority: 1,
    },
    {
      id: 'juros-descontos-2',
      title: 'Matematica financeira basica para ENEM',
      channel: 'Canal ENEM',
      url: 'https://www.youtube.com/watch?v=UByudQUOZrw',
      durationLabel: '16 min',
      teachingStyle: 'explicacao mais completa',
      priority: 2,
    },
  ],
  'escalas-proporcionais': [
    {
      id: 'escalas-proporcionais-1',
      title: 'Escala: como calcular',
      channel: 'Resumo de matematica para o ENEM',
      url: 'https://www.youtube.com/watch?v=sHodS_IEimU',
      durationLabel: '7 min',
      teachingStyle: 'aplicacao em prova',
      priority: 1,
    },
    {
      id: 'escalas-proporcionais-2',
      title: 'Como interpretar questoes com escalas',
      channel: 'Resumo de matematica para o ENEM',
      url: 'https://www.youtube.com/watch?v=se85E_cZ6fA',
      durationLabel: '2 min',
      teachingStyle: 'atalho de leitura',
      priority: 2,
    },
  ],
  'proporcao-composta': [
    {
      id: 'proporcao-composta-1',
      title: 'Regra de 3 composta em 1 minuto',
      channel: 'Canal curto de matematica',
      url: 'https://www.youtube.com/watch?v=y4EIaAsG6bA',
      durationLabel: '2 min',
      teachingStyle: 'resumo super curto',
      priority: 1,
    },
    {
      id: 'proporcao-composta-2',
      title: 'Regra de tres composta',
      channel: 'Short de matematica',
      url: 'https://www.youtube.com/watch?v=3SDzjzHTm0M',
      durationLabel: '1 min',
      teachingStyle: 'microrevisao',
      priority: 2,
    },
  ],
  'leitura-graficos': [
    {
      id: 'leitura-graficos-1',
      title: 'Graficos e Tabelas para o ENEM',
      channel: 'Semana da matematica',
      url: 'https://www.youtube.com/watch?v=XzZGAwfKs_k',
      durationLabel: '14 min',
      teachingStyle: 'interpretacao guiada',
      priority: 1,
    },
    {
      id: 'leitura-graficos-2',
      title: 'Dica rapida de graficos e tabelas',
      channel: 'Minuto Produtivo',
      url: 'https://www.youtube.com/watch?v=n7JQbsv-eOs',
      durationLabel: '3 min',
      teachingStyle: 'revisao curta',
      priority: 2,
    },
  ],
  probabilidade: [
    {
      id: 'probabilidade-1',
      title: 'Probabilidade',
      channel: 'Quer Que Desenhe',
      url: 'https://www.youtube.com/watch?v=blEUTcx16N8',
      durationLabel: '7 min',
      teachingStyle: 'visual e intuitivo',
      priority: 1,
    },
    {
      id: 'probabilidade-2',
      title: 'Probabilidade: aprenda em 13 min',
      channel: 'Canal de matematica',
      url: 'https://www.youtube.com/watch?v=iNCkGogNtKI',
      durationLabel: '13 min',
      teachingStyle: 'explicacao mais completa',
      priority: 2,
    },
  ],
  geometria: [
    {
      id: 'geometria-1',
      title: 'Geometria plana ENEM revisao',
      channel: 'Canal de revisao',
      url: 'https://www.youtube.com/watch?v=EzGf1UEnnsY',
      durationLabel: '18 min',
      teachingStyle: 'revisao ampla',
      priority: 1,
    },
    {
      id: 'geometria-2',
      title: 'Triangulos e geometria plana',
      channel: 'Quer Que Desenhe',
      url: 'https://www.youtube.com/watch?v=IsCaApNtYas',
      durationLabel: '5 min',
      teachingStyle: 'visual e objetivo',
      priority: 2,
    },
  ],
  'perimetro-area': [
    {
      id: 'perimetro-area-1',
      title: 'Areas de figuras planas ENEM',
      channel: 'Canal de matematica',
      url: 'https://www.youtube.com/watch?v=Bp3fTuqZfTs',
      durationLabel: '7 min',
      teachingStyle: 'passo a passo de area',
      priority: 1,
    },
    {
      id: 'perimetro-area-2',
      title: 'Area e perimetro rapido e facil',
      channel: 'Canal curto de matematica',
      url: 'https://www.youtube.com/watch?v=gZCbR8o8rRs',
      durationLabel: '0,5 min',
      teachingStyle: 'revisao expressa',
      priority: 2,
    },
  ],
  'semelhanca-escala': [
    {
      id: 'semelhanca-escala-1',
      title: 'Triangulos e semelhanca',
      channel: 'Quer Que Desenhe',
      url: 'https://www.youtube.com/watch?v=IsCaApNtYas',
      durationLabel: '5 min',
      teachingStyle: 'visual e aplicado',
      priority: 1,
    },
    {
      id: 'semelhanca-escala-2',
      title: 'Semelhanca de triangulos no ENEM',
      channel: 'Resolucao de prova',
      url: 'https://www.youtube.com/watch?v=5cT-lvBLQrE',
      durationLabel: '4,5 min',
      teachingStyle: 'questao comentada',
      priority: 2,
    },
  ],
  'area-volume': [
    {
      id: 'area-volume-1',
      title: 'Areas e volumes',
      channel: 'Videoaulas Poliedro',
      url: 'https://www.youtube.com/watch?v=cMPJkPnJtCc',
      durationLabel: '6,5 min',
      teachingStyle: 'resumo de vestibular',
      priority: 1,
    },
    {
      id: 'area-volume-2',
      title: 'Geometria espacial para ENEM',
      channel: 'Quer Que Desenhe',
      url: 'https://www.youtube.com/watch?v=zJ0YjUMEfjI',
      durationLabel: '6 min',
      teachingStyle: 'introducao visual',
      priority: 2,
    },
  ],
}
