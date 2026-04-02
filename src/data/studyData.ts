import type {
  DiagnosticMessage,
  JourneyEdge,
  JourneyNode,
  LevelKey,
  LevelOption,
  Principle,
  RankingStat,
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

export const suggestedContent = {
  topic: 'Razao e proporcao',
  reason:
    'Esse conteudo conecta porcentagem, regra de tres e comparacao de grandezas. Ele acelera a evolucao da trilha inteira.',
  mission: 'Resolver 3 desafios guiados e 1 mini prova focada em escalas, taxas e proporcoes.',
  reward: '240 XP + bonus de consistencia se concluir hoje.',
}

export const suggestedContentByNodeId: Record<
  string,
  {
    topic: string
    reason: string
    mission: string
    reward: string
  }
> = {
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
