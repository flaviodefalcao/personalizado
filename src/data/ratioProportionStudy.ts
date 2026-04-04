import type {
  LevelKey,
  PracticeDifficulty,
  PracticeOption,
  PracticeQuestion,
  StudyModule,
  StudyContentStep,
} from '../types'

type EnemOptionLetter = 'A' | 'B' | 'C' | 'D' | 'E'

type EnemQuestionSeed = {
  id: string
  year: number
  difficultyRank: number
  skill: string
  stem: string
  prompt: string
  options: Array<{ letter: EnemOptionLetter; text: string }>
  correctOption: EnemOptionLetter
  topDistractor?: EnemOptionLetter
  hasChartOrTable?: boolean
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function difficultyFromRank(rank: number): PracticeDifficulty {
  if (rank <= 15) return 'dificil'
  if (rank <= 30) return 'medio'
  return 'facil'
}

function difficultyValueFromRank(rank: number): number {
  const normalizedRank = clamp(rank, 1, 45)
  return Number((0.1 + ((45 - normalizedRank) / 44) * 0.8).toFixed(2))
}

function diagnosticWeightFromRank(
  rank: number,
  hasChartOrTable: boolean,
): number {
  const difficulty = difficultyFromRank(rank)
  const base =
    difficulty === 'dificil' ? 1.1 : difficulty === 'medio' ? 1.02 : 0.95
  return Number((base + (hasChartOrTable ? 0.04 : 0)).toFixed(2))
}

function expectedSecondsForDifficulty(
  difficulty: PracticeDifficulty,
  hasChartOrTable: boolean,
): number {
  const base =
    difficulty === 'dificil' ? 140 : difficulty === 'medio' ? 110 : 85
  return base + (hasChartOrTable ? 20 : 0)
}

function explanationFromSkill(
  skill: string,
  correctOption: EnemOptionLetter,
): string {
  const skillLower = skill.toLowerCase()

  if (skillLower.includes('escala')) {
    return `A alternativa ${correctOption} respeita a escala pedida no enunciado, com a conversao correta entre a medida representada e a medida real.`
  }

  if (
    skillLower.includes('proporcion') ||
    skillLower.includes('grandezas') ||
    skillLower.includes('dependencia')
  ) {
    return `A alternativa ${correctOption} preserva a relacao proporcional correta entre as grandezas e aplica o fator de escala no sentido pedido.`
  }

  if (skillLower.includes('representacoes algebricas')) {
    return `A alternativa ${correctOption} e a expressao que modela corretamente a relacao entre as grandezas descritas no problema.`
  }

  if (skillLower.includes('unidades de medida')) {
    return `A alternativa ${correctOption} e a unica que mantem a razao com as unidades corretas e coerentes com a definicao apresentada.`
  }

  return `A alternativa ${correctOption} traduz corretamente a relacao de razao e proporcao exigida pelo enunciado.`
}

function optionsFromEnemSeed(
  options: EnemQuestionSeed['options'],
  correctOption: EnemOptionLetter,
  topDistractor?: EnemOptionLetter,
): PracticeOption[] {
  return options.map((optionItem) => {
    let quality: PracticeOption['quality'] = 'random'
    let rationale = 'Nao preserva a relacao proporcional pedida no enunciado.'

    if (optionItem.letter === correctOption) {
      quality = 'targeted'
      rationale = 'Mantem a relacao correta entre as grandezas comparadas.'
    } else if (topDistractor && optionItem.letter === topDistractor) {
      quality = 'near'
      rationale = 'E uma distracao plausivel, mas erra o fator ou a leitura da razao.'
    }

    return {
      text: optionItem.text,
      quality,
      rationale,
    }
  })
}

function enemQuestion(seed: EnemQuestionSeed): PracticeQuestion {
  const difficulty = difficultyFromRank(seed.difficultyRank)
  return {
    id: seed.id,
    kc: 'razao_proporcao',
    topic: 'Razao e proporcao',
    type: 'multiple_choice',
    difficulty,
    difficultyValue: difficultyValueFromRank(seed.difficultyRank),
    diagnosticWeight: diagnosticWeightFromRank(
      seed.difficultyRank,
      seed.hasChartOrTable ?? false,
    ),
    skill: seed.skill,
    stem: seed.stem,
    prompt: seed.prompt,
    options: optionsFromEnemSeed(
      seed.options,
      seed.correctOption,
      seed.topDistractor,
    ),
    correctIndex: seed.options.findIndex(
      (optionItem) => optionItem.letter === seed.correctOption,
    ),
    explanation: explanationFromSkill(seed.skill, seed.correctOption),
    expectedSeconds: expectedSecondsForDifficulty(
      difficulty,
      seed.hasChartOrTable ?? false,
    ),
    hasChartOrTable: seed.hasChartOrTable ?? false,
  }
}

export const ratioProportionQuestions: PracticeQuestion[] = [
  enemQuestion({
    id: 'rp-enem-2017-143',
    year: 2017,
    difficultyRank: 11,
    skill:
      'Resolver situacao-problema envolvendo a variacao de grandezas, direta ou inversamente proporcionais.',
    stem: 'ENEM 2017 · Razao e proporcao',
    prompt:
      'As 17 h 15 min comeca uma forte chuva, que cai com intensidade constante. Uma piscina em forma de um paralelepipedo retangulo, que se encontrava inicialmente vazia, comeca a acumular a agua da chuva e, as 18 horas, o nivel da agua em seu interior alcanca 20 cm de altura. Nesse instante, e aberto o registro que libera o escoamento da agua por um ralo localizado no fundo dessa piscina, cuja vazao e constante. As 18 h 40 min a chuva cessa e, nesse exato instante, o nivel da agua na piscina baixou para 15 cm. O instante em que a agua dessa piscina terminar de escoar completamente esta compreendido entre',
    options: [
      { letter: 'A', text: '19 h 30 min e 20 h 10 min.' },
      { letter: 'B', text: '19 h 20 min e 19 h 30 min.' },
      { letter: 'C', text: '19 h 10 min e 19 h 20 min.' },
      { letter: 'D', text: '19 h e 19 h 10 min.' },
      { letter: 'E', text: '18 h 40 min e 19 h.' },
    ],
    correctOption: 'D',
    topDistractor: 'E',
  }),
  enemQuestion({
    id: 'rp-enem-2017-150',
    year: 2017,
    difficultyRank: 35,
    skill:
      'Avaliar proposta de intervencao na realidade utilizando conhecimentos geometricos relacionados a grandezas e medidas.',
    stem: 'ENEM 2017 · Razao e proporcao',
    prompt:
      'Uma empresa especializada em conservacao de piscinas utiliza um produto para tratamento da agua cujas especificacoes tecnicas sugerem que seja adicionado 1,5 mL desse produto para cada 1 000 L de agua da piscina. Essa empresa foi contratada para cuidar de uma piscina de base retangular, de profundidade constante igual a 1,7 m, com largura e comprimento iguais a 3 m e 5 m, respectivamente. O nivel da lamina d agua dessa piscina e mantido a 50 cm da borda da piscina. A quantidade desse produto, em mililitro, que deve ser adicionada a essa piscina de modo a atender as suas especificacoes tecnicas e',
    options: [
      { letter: 'A', text: '11,25.' },
      { letter: 'B', text: '27,00.' },
      { letter: 'C', text: '28,80.' },
      { letter: 'D', text: '32,25.' },
      { letter: 'E', text: '49,50.' },
    ],
    correctOption: 'B',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2017-165',
    year: 2017,
    difficultyRank: 16,
    skill:
      'Utilizar a nocao de escalas na leitura de representacao de situacao do cotidiano.',
    stem: 'ENEM 2017 · Razao e proporcao',
    prompt:
      'Em uma de suas viagens, um turista comprou uma lembranca de um dos monumentos que visitou. Na base do objeto ha informacoes dizendo que se trata de uma peca em escala 1 : 400, e que seu volume e de 25 cm3. O volume do monumento original, em metro cubico, e de',
    options: [
      { letter: 'A', text: '100.' },
      { letter: 'B', text: '400.' },
      { letter: 'C', text: '1 600.' },
      { letter: 'D', text: '6 250.' },
      { letter: 'E', text: '10 000.' },
    ],
    correctOption: 'C',
    topDistractor: 'E',
  }),
  enemQuestion({
    id: 'rp-enem-2017-172',
    year: 2017,
    difficultyRank: 20,
    skill:
      'Avaliar propostas de intervencao na realidade envolvendo variacao de grandezas.',
    stem: 'ENEM 2017 · Razao e proporcao',
    prompt:
      'A energia solar vai abastecer parte da demanda de energia do campus de uma universidade brasileira. O projeto inclui 100 m2 de paineis solares nos estacionamentos e, sobre o hospital pediatrico, 100 m2 de paineis para energia eletrica e 200 m2 para energia termica. Suponha que cada metro quadrado de painel solar para energia eletrica gere uma economia de 1 kWh por dia e cada metro quadrado produzindo energia termica permita economizar 0,7 kWh por dia. Em uma segunda fase do projeto, sera aumentada em 75% a area coberta pelos paineis solares que geram energia eletrica. Nessa fase tambem devera ser ampliada a area de cobertura com paineis para geracao de energia termica. Para que a razao entre economia eletrica e termica seja mantida, a economia total diaria, em kWh, passara a ser',
    options: [
      { letter: 'A', text: '231.' },
      { letter: 'B', text: '431.' },
      { letter: 'C', text: '472.' },
      { letter: 'D', text: '523.' },
      { letter: 'E', text: '672.' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2019-145',
    year: 2019,
    difficultyRank: 15,
    skill:
      'Analisar informacoes envolvendo a variacao de grandezas como recurso para a construcao de argumentacao.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Em um jogo on-line, a forca de defesa de cada jogador e diretamente proporcional ao seu nivel e ao quadrado de sua experiencia, enquanto sua forca de ataque e diretamente proporcional a sua experiencia e ao quadrado do seu nivel. Os jogadores iniciam o jogo no nivel 1 com experiencia 1 e possuem forca de ataque 2 e de defesa 1. Durante um jogo, o jogador J1, de nivel 4 e experiencia 5, ira atacar o jogador J2, de nivel 2 e experiencia 6. O jogador J1 venceu esse confronto porque a diferenca entre sua forca de ataque e a forca de defesa de seu oponente era',
    options: [
      { letter: 'A', text: '112.' },
      { letter: 'B', text: '88.' },
      { letter: 'C', text: '60.' },
      { letter: 'D', text: '28.' },
      { letter: 'E', text: '24.' },
    ],
    correctOption: 'B',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2019-155',
    year: 2019,
    difficultyRank: 36,
    skill:
      'Resolver situacao-problema envolvendo a variacao de grandezas, direta ou inversamente proporcionais.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Tres socios fundaram uma fabrica com investimento inicial de R$ 1 000 000,00 e resolveram considerar que cada um contribuiu com um terco desse valor. Depois, um quarto socio entrou e os quatro investiram mais R$ 800 000,00, cada um com um quarto desse novo valor. Quando venderam a fabrica por R$ 1 800 000,00, decidiram dividir o montante de forma proporcional ao total investido por cada socio. Quais os valores mais proximos, em porcentagens, correspondentes as parcelas financeiras que cada um dos tres socios iniciais e o quarto socio, respectivamente, receberam?',
    options: [
      { letter: 'A', text: '29,60 e 11,11.' },
      { letter: 'B', text: '28,70 e 13,89.' },
      { letter: 'C', text: '25,00 e 25,00.' },
      { letter: 'D', text: '18,52 e 11,11.' },
      { letter: 'E', text: '12,96 e 13,89.' },
    ],
    correctOption: 'A',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2019-156',
    year: 2019,
    difficultyRank: 8,
    skill:
      'Resolver situacao-problema envolvendo a variacao de grandezas, direta ou inversamente proporcionais.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Para contratar tres maquinas que farao o reparo de vias rurais de um municipio, a prefeitura elaborou um edital em que o valor a ser pago a cada empresa sera inversamente proporcional a idade de uso da maquina cadastrada. As tres empresas vencedoras cadastraram maquinas com 2, 3 e 5 anos de idade de uso. Quanto recebera a empresa que cadastrou a maquina com maior idade de uso?',
    options: [
      { letter: 'A', text: 'R$ 3 100,00' },
      { letter: 'B', text: 'R$ 6 000,00' },
      { letter: 'C', text: 'R$ 6 200,00' },
      { letter: 'D', text: 'R$ 15 000,00' },
      { letter: 'E', text: 'R$ 15 500,00' },
    ],
    correctOption: 'B',
    topDistractor: 'C',
  }),
  enemQuestion({
    id: 'rp-enem-2019-162',
    year: 2019,
    difficultyRank: 21,
    skill:
      'Utilizar a nocao de escalas na leitura de representacao de situacao do cotidiano.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Comum em lancamentos de empreendimentos imobiliarios, as maquetes de condominios funcionam como uma otima ferramenta de marketing. Em uma maquete projetada em escala de 1 : 200, existe um reservatorio de agua com capacidade de 45 cm3. Quando todas as familias estiverem residindo no condominio, a estimativa e que sejam consumidos 30 000 litros de agua por dia. Em uma eventual falta de agua, o reservatorio cheio sera suficiente para abastecer o condominio por quantos dias?',
    options: [
      { letter: 'A', text: '30' },
      { letter: 'B', text: '15' },
      { letter: 'C', text: '12' },
      { letter: 'D', text: '6' },
      { letter: 'E', text: '3' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2019-173',
    year: 2019,
    difficultyRank: 1,
    skill:
      'Identificar representacoes algebricas que expressem a relacao entre grandezas.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Uma empresa tem diversos funcionarios. Um deles e o gerente, que recebe R$ 1 000,00 por semana. Os outros funcionarios sao diaristas e cada um trabalha 2 dias por semana, recebendo R$ 80,00 por dia trabalhado. Chamando de X a quantidade total de funcionarios da empresa, a quantia Y, em reais, que essa empresa gasta semanalmente para pagar seus funcionarios e expressa por',
    options: [
      { letter: 'A', text: 'Y = 80X + 920.' },
      { letter: 'B', text: 'Y = 80X + 1 000.' },
      { letter: 'C', text: 'Y = 80X + 1 080.' },
      { letter: 'D', text: 'Y = 160X + 840.' },
      { letter: 'E', text: 'Y = 160X + 1 000.' },
    ],
    correctOption: 'D',
    topDistractor: 'E',
  }),
  enemQuestion({
    id: 'rp-enem-2019-179',
    year: 2019,
    difficultyRank: 25,
    skill:
      'Avaliar propostas de intervencao na realidade envolvendo variacao de grandezas.',
    stem: 'ENEM 2019 · Razao e proporcao',
    prompt:
      'Para construir uma piscina de area total interna igual a 40 m2, uma construtora apresentou o seguinte orcamento: R$ 10 000,00 pelo projeto, R$ 40 000,00 pelos custos fixos e R$ 2 500,00 por metro quadrado para a construcao da area interna. Depois, decidiu reduzir o projeto em 50%, aumentar o valor do metro quadrado em 25% e conceder um desconto nos custos fixos de modo que o novo valor total seja 10% menor que o orcamento inicial. O percentual de desconto nos custos fixos devera ser',
    options: [
      { letter: 'A', text: '23,3%' },
      { letter: 'B', text: '25,0%' },
      { letter: 'C', text: '50,0%' },
      { letter: 'D', text: '87,5%' },
      { letter: 'E', text: '100,0%' },
    ],
    correctOption: 'D',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2020-140',
    year: 2020,
    difficultyRank: 24,
    skill: 'Identificar relacoes entre grandezas e unidades de medida.',
    stem: 'ENEM 2020 · Razao e proporcao',
    prompt:
      'Alguns computadores de bordo mostram o consumo medio de combustivel no formato X litros para cada 100 quilometros percorridos. Outros mostram quantos quilometros o veiculo percorre com 1 litro. Se um computador do tipo A exibe X/100, o valor equivalente no computador do tipo B e obtido pela operacao',
    options: [
      { letter: 'A', text: 'X * 100' },
      { letter: 'B', text: 'X / 100' },
      { letter: 'C', text: '100 / X' },
      { letter: 'D', text: '1 / X' },
      { letter: 'E', text: '1 / (100X)' },
    ],
    correctOption: 'C',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2020-144',
    year: 2020,
    difficultyRank: 15,
    skill:
      'Avaliar propostas de intervencao na realidade envolvendo variacao de grandezas.',
    stem: 'ENEM 2020 · Razao e proporcao',
    prompt:
      'Um motociclista vai percorrer 500 km ate seu destino. Sua moto consome 5 litros de gasolina para cada 100 km rodados, e o tanque tem capacidade de 22 litros. O ultimo posto no trajeto, chamado Estrela, fica a 80 km do destino. Ele pretende partir com o tanque cheio e fazer somente duas paradas para reabastecimento, uma na ida e outra na volta, ambas no posto Estrela. No reabastecimento da ida, deve considerar combustivel suficiente para rodar mais 200 km no destino. A quantidade minima de combustivel, em litro, que ele deve reabastecer no posto Estrela na ida e',
    options: [
      { letter: 'A', text: '13.' },
      { letter: 'B', text: '14.' },
      { letter: 'C', text: '17.' },
      { letter: 'D', text: '18.' },
      { letter: 'E', text: '21.' },
    ],
    correctOption: 'C',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2020-148',
    year: 2020,
    difficultyRank: 11,
    skill:
      'Avaliar propostas de intervencao na realidade envolvendo variacao de grandezas.',
    stem: 'ENEM 2020 · Razao e proporcao',
    prompt:
      'A fabricacao da Bandeira Nacional toma a largura como base, dividindo-a em 14 modulos iguais. O comprimento deve ter 20 modulos e o raio do circulo azul deve ter 3,5 modulos. Um torcedor deseja confeccionar a maior bandeira possivel a partir de um tecido verde de 180 cm por 150 cm. Qual deve ser, em centimetro, o lado do menor quadrado de tecido azul que ele deve comprar para confeccionar o circulo dessa bandeira?',
    options: [
      { letter: 'A', text: '27' },
      { letter: 'B', text: '32' },
      { letter: 'C', text: '53' },
      { letter: 'D', text: '63' },
      { letter: 'E', text: '90' },
    ],
    correctOption: 'D',
    topDistractor: 'B',
    hasChartOrTable: true,
  }),
  enemQuestion({
    id: 'rp-enem-2021-163',
    year: 2021,
    difficultyRank: 31,
    skill:
      'Utilizar a nocao de escalas na leitura de representacao de situacao do cotidiano.',
    stem: 'ENEM 2021 · Razao e proporcao',
    prompt:
      'Um parque tematico brasileiro construiu uma replica em miniatura do castelo de Liechtenstein. O castelo original possui uma ponte de 38,4 m de comprimento. Na replica, as medidas do comprimento e da largura da ponte eram, respectivamente, 160 cm e 7 cm. A escala utilizada para fazer a replica e',
    options: [
      { letter: 'A', text: '1 : 576' },
      { letter: 'B', text: '1 : 240' },
      { letter: 'C', text: '1 : 24' },
      { letter: 'D', text: '1 : 4,2' },
      { letter: 'E', text: '1 : 2,4' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2022-154',
    year: 2022,
    difficultyRank: 22,
    skill:
      'Avaliar propostas de intervencao na realidade envolvendo variacao de grandezas.',
    stem: 'ENEM 2022 · Razao e proporcao',
    prompt:
      'O pacote basico de um jogo para smartphone, vendido a R$ 50,00, contem 2 000 gemas e 100 000 moedas de ouro. A empresa decidiu criar um pacote especial por R$ 100,00. Para estimular as vendas, decidiu inserir nele 6 000 gemas a mais em relacao ao que o cliente teria comprando dois pacotes basicos. A quantidade de moedas de ouro que a empresa devera inserir nesse pacote especial, para manter a mesma proporcao entre gemas e moedas do pacote basico, e',
    options: [
      { letter: 'A', text: '50 000.' },
      { letter: 'B', text: '100 000.' },
      { letter: 'C', text: '200 000.' },
      { letter: 'D', text: '300 000.' },
      { letter: 'E', text: '400 000.' },
    ],
    correctOption: 'E',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2022-156',
    year: 2022,
    difficultyRank: 21,
    skill:
      'Analisar informacoes envolvendo a variacao de grandezas como recurso para a construcao de argumentacao.',
    stem: 'ENEM 2022 · Razao e proporcao',
    prompt:
      'Uma equipe de marketing digital divulgou um anuncio em duas redes sociais. Na rede A, 3 000 pessoas visualizaram o anuncio, 10% clicaram e 3% dos que clicaram compraram o produto. Na rede B, 1 000 pessoas visualizaram, 30% clicaram e 2% dos que clicaram compraram. Depois, foram investidos mais R$ 300,00 em cada rede e obteve-se o aumento proporcional esperado na quantidade de compradores. Considerando o criterio de classificacao dado no enunciado, o aumento na quantidade de compradores foi classificado como',
    options: [
      { letter: 'A', text: 'nao satisfatorio.' },
      { letter: 'B', text: 'regular.' },
      { letter: 'C', text: 'bom.' },
      { letter: 'D', text: 'muito bom.' },
      { letter: 'E', text: 'excelente.' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2022-160',
    year: 2022,
    difficultyRank: 15,
    skill:
      'Utilizar a nocao de escalas na leitura de representacao de situacao do cotidiano.',
    stem: 'ENEM 2022 · Razao e proporcao',
    prompt:
      'Um casal observou a planta da nova cozinha, desenhada na escala de 1 : 50, e notou que o espaco destinado ao refrigerador tinha 3,8 cm de altura e 1,6 cm de largura. Para bom funcionamento e limpeza, o fabricante exige distancia minima de 10 cm das paredes e de outros moveis tanto na parte superior quanto nas laterais. Seguindo essas instrucoes, esse refrigerador tem altura e largura maximas, em metro, respectivamente, iguais a',
    options: [
      { letter: 'A', text: '1,80 e 0,60.' },
      { letter: 'B', text: '1,80 e 0,70.' },
      { letter: 'C', text: '1,90 e 0,80.' },
      { letter: 'D', text: '2,00 e 0,90.' },
      { letter: 'E', text: '2,00 e 1,00.' },
    ],
    correctOption: 'A',
    topDistractor: 'C',
    hasChartOrTable: true,
  }),
  enemQuestion({
    id: 'rp-enem-2022-170',
    year: 2022,
    difficultyRank: 32,
    skill:
      'Analisar informacoes envolvendo a variacao de grandezas como recurso para a construcao de argumentacao.',
    stem: 'ENEM 2022 · Razao e proporcao',
    prompt:
      'Um medico observou que a perda media de massa de um grupo de pessoas, para cada hora de atividade fisica, era de 1,5 kg. Sabendo que a massa de 1 L de agua e de 1 kg, ele recomendou ingerir, nas 3 horas seguintes ao exercicio, uma quantidade total de agua correspondente a 40% a mais do que a massa perdida. Uma dessas pessoas ingeriu 1,7 L de agua. Para que a recomendacao tenha sido respeitada, a atividade fisica nesse dia durou',
    options: [
      { letter: 'A', text: '30 minutos ou menos.' },
      { letter: 'B', text: 'mais de 35 e menos de 45 minutos.' },
      { letter: 'C', text: 'mais de 45 e menos de 55 minutos.' },
      { letter: 'D', text: 'mais de 60 e menos de 70 minutos.' },
      { letter: 'E', text: '70 minutos ou mais.' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2022-172',
    year: 2022,
    difficultyRank: 18,
    skill: 'Identificar a relacao de dependencia entre grandezas.',
    stem: 'ENEM 2022 · Razao e proporcao',
    prompt:
      'A luminosidade L de uma estrela esta relacionada com o raio R e com a temperatura T dessa estrela segundo a Lei de Stefan-Boltzmann: L = c * R^2 * T^4, em que c e uma constante igual para todas as estrelas. Considere duas estrelas E e F, sendo que a estrela E tem metade do raio da estrela F e o dobro da temperatura de F. A relacao entre as luminosidades dessas duas estrelas e dada por',
    options: [
      { letter: 'A', text: 'LE = LF / 16' },
      { letter: 'B', text: 'LE = LF / 4' },
      { letter: 'C', text: 'LE = LF' },
      { letter: 'D', text: 'LE = 4LF' },
      { letter: 'E', text: 'LE = 8LF' },
    ],
    correctOption: 'D',
    topDistractor: 'A',
  }),
  enemQuestion({
    id: 'rp-enem-2023-143',
    year: 2023,
    difficultyRank: 24,
    skill: 'Identificar relacoes entre grandezas e unidades de medida.',
    stem: 'ENEM 2023 · Razao e proporcao',
    prompt:
      'Entre maratonistas, um parametro utilizado e o de economia de corrida (EC). O valor desse parametro e calculado pela razao entre o consumo de oxigenio, em mililitro por minuto, e a massa, em quilograma, do atleta correndo a uma velocidade constante. Com base nesse consumo e na massa do atleta, a unidade de medida da grandeza descrita pelo parametro EC e',
    options: [
      { letter: 'A', text: 'min / (mL * kg)' },
      { letter: 'B', text: 'mL / (kg * min)' },
      { letter: 'C', text: '(min * mL) / kg' },
      { letter: 'D', text: 'kg / (mL * min)' },
      { letter: 'E', text: '(mL * kg) / min' },
    ],
    correctOption: 'B',
    topDistractor: 'C',
  }),
  enemQuestion({
    id: 'rp-enem-2023-161',
    year: 2023,
    difficultyRank: 35,
    skill:
      'Identificar representacoes algebricas que expressem a relacao entre grandezas.',
    stem: 'ENEM 2023 · Razao e proporcao',
    prompt:
      'Dirigir apos ingerir bebidas alcoolicas e uma atitude perigosa. Ao final da primeira hora apos a ingestao, a concentracao de alcool C no sangue corresponde a aproximadamente 90% da quantidade q de alcool ingerida. Nessas condicoes, ao final da primeira hora apos a ingestao da quantidade q de alcool, a concentracao C dessa substancia no sangue e expressa algebricamente por',
    options: [
      { letter: 'A', text: 'C = 0,9q' },
      { letter: 'B', text: 'C = 0,1q' },
      { letter: 'C', text: 'C = 1 - 0,1q' },
      { letter: 'D', text: 'C = 1 - 0,9q' },
      { letter: 'E', text: 'C = q - 10' },
    ],
    correctOption: 'A',
    topDistractor: 'D',
  }),
  enemQuestion({
    id: 'rp-enem-2023-170',
    year: 2023,
    difficultyRank: 15,
    skill:
      'Analisar informacoes envolvendo a variacao de grandezas como recurso para a construcao de argumentacao.',
    stem: 'ENEM 2023 · Razao e proporcao',
    prompt:
      'Uma loja vende seus produtos a vista ou financiados em tres parcelas mensais iguais. Para definir o valor dessas parcelas, a loja aumenta em 20% o valor do produto a vista e divide esse novo valor por 3. A primeira parcela e paga no ato da compra, e as duas ultimas em 30 e 60 dias. Um cliente financiou um produto de R$ 1 500,00. Utilizando 5,29 como aproximacao para 2,3, a taxa mensal de juros compostos praticada nesse financiamento e de',
    options: [
      { letter: 'A', text: '6,7%' },
      { letter: 'B', text: '10%' },
      { letter: 'C', text: '20%' },
      { letter: 'D', text: '21,5%' },
      { letter: 'E', text: '23,3%' },
    ],
    correctOption: 'D',
    topDistractor: 'A',
  }),
  enemQuestion({
    id: 'rp-enem-2023-171',
    year: 2023,
    difficultyRank: 41,
    skill:
      'Identificar representacoes algebricas que expressem a relacao entre grandezas.',
    stem: 'ENEM 2023 · Razao e proporcao',
    prompt:
      'Para concretar a laje de sua residencia, uma pessoa contratou uma construtora. A empresa informa que o preco y do concreto bombeado e composto de duas partes: uma fixa, chamada de taxa de bombeamento, e uma variavel, que depende do volume x de concreto utilizado. Sabe-se que a taxa de bombeamento custa R$ 500,00 e que o metro cubico do concreto bombeado e de R$ 250,00. A expressao que representa o preco y em funcao do volume x, em metro cubico, e',
    options: [
      { letter: 'A', text: 'y = 250x' },
      { letter: 'B', text: 'y = 500x' },
      { letter: 'C', text: 'y = 750x' },
      { letter: 'D', text: 'y = 250x + 500' },
      { letter: 'E', text: 'y = 500x + 250' },
    ],
    correctOption: 'D',
    topDistractor: 'E',
  }),
  enemQuestion({
    id: 'rp-enem-2024-143',
    year: 2024,
    difficultyRank: 15,
    skill: 'Razao e proporcao',
    stem: 'ENEM 2024 · Razao e proporcao',
    prompt:
      'Uma casa de shows tera um evento cujo custo total de producao e de R$ 34 350,00 e comporta 500 pessoas. O ingresso inteiro custa R$ 130,00 e, normalmente, 60% do publico adquire meia-entrada, pagando R$ 65,00. Apos vender todos os 500 ingressos, constatou-se que a quantidade de meias-entradas vendidas superou em 50% o previsto. No dia do evento, a casa mantera 60% de lucro sobre bebidas e petiscos e espera ter lucro total de R$ 17 000,00. Para atingir esse lucro, o gasto medio por pessoa com bebidas e petiscos, em real, devera ser de',
    options: [
      { letter: 'A', text: '19,50.' },
      { letter: 'B', text: '28,80.' },
      { letter: 'C', text: '34,00.' },
      { letter: 'D', text: '52,00.' },
      { letter: 'E', text: '68,70.' },
    ],
    correctOption: 'D',
    topDistractor: 'C',
  }),
  enemQuestion({
    id: 'rp-enem-2024-160',
    year: 2024,
    difficultyRank: 20,
    skill: 'Razao e proporcao',
    stem: 'ENEM 2024 · Razao e proporcao',
    prompt:
      'Uma piscina tem capacidade de 2 500 000 litros. Seu sistema de abastecimento foi regulado para vazao constante de 6 000 litros por minuto. O mesmo sistema foi instalado em uma segunda piscina, com capacidade de 2 750 000 litros, e regulado para enche-la em um tempo 20% maior do que o gasto para encher a primeira. A vazao do sistema de abastecimento da segunda piscina, em litro por minuto, e',
    options: [
      { letter: 'A', text: '8 250.' },
      { letter: 'B', text: '7 920.' },
      { letter: 'C', text: '6 545.' },
      { letter: 'D', text: '5 500.' },
      { letter: 'E', text: '5 280.' },
    ],
    correctOption: 'D',
    topDistractor: 'B',
  }),
  enemQuestion({
    id: 'rp-enem-2024-172',
    year: 2024,
    difficultyRank: 23,
    skill: 'Razao e proporcao',
    stem: 'ENEM 2024 · Razao e proporcao',
    prompt:
      'Um aeroporto disponibiliza transporte gratuito entre seus dois terminais usando dois onibus que partem simultaneamente, de hora em hora, de terminais diferentes. A distancia entre os terminais e de 9 000 metros. O percurso e monitorado por cinco cameras, cujos alcances sao: camera I = 1/5 do percurso; camera II = 3/10; camera III = 1/10; camera IV = 1/10; camera V = 3/10. Em determinado horario, o onibus A parte do terminal 1 com velocidade constante de 250 m/min e o onibus B parte do terminal 2 com velocidade constante de 150 m/min. Qual camera registra o momento em que eles se encontram?',
    options: [
      { letter: 'A', text: 'I' },
      { letter: 'B', text: 'II' },
      { letter: 'C', text: 'III' },
      { letter: 'D', text: 'IV' },
      { letter: 'E', text: 'V' },
    ],
    correctOption: 'D',
    topDistractor: 'C',
  }),
  enemQuestion({
    id: 'rp-enem-2024-179',
    year: 2024,
    difficultyRank: 34,
    skill: 'Razao e proporcao',
    stem: 'ENEM 2024 · Razao e proporcao',
    prompt:
      'Uma empresa de engenharia foi contratada para realizar um servico no valor de R$ 71 250,00. Os socios decidiram que 40% desse valor seria destinado ao pagamento de tres engenheiros que gerenciaram o servico. O pagamento para cada um deles sera feito de forma diretamente proporcional ao total de horas trabalhadas. O numero de dias e o numero de horas diarias trabalhadas foram: engenheiro I, 4 dias com 5,5 horas por dia; engenheiro II, 5 dias com 4 horas por dia; engenheiro III, 6 dias com 2,5 horas por dia. Qual a maior diferenca, em real, entre os valores recebidos por esse servico entre dois desses engenheiros?',
    options: [
      { letter: 'A', text: '1 000' },
      { letter: 'B', text: '1 500' },
      { letter: 'C', text: '3 500' },
      { letter: 'D', text: '3 800' },
      { letter: 'E', text: '5 250' },
    ],
    correctOption: 'C',
    topDistractor: 'B',
  }),
]

export const ratioProportionContentSteps: Record<string, StudyContentStep> = {
  'review-base': {
    id: 'review-base',
    type: 'content',
    contentKind: 'review',
    title: 'Revisao de partes e unidades',
    format: 'Review curto',
    summary:
      'Antes de fazer conta, precisamos garantir que a razao esta sendo lida no sentido certo e com as unidades corretas.',
    bullets: [
      'Leia a ordem da razao exatamente como aparece no enunciado.',
      'Descubra quanto vale uma parte antes de multiplicar ou dividir.',
      'Converta unidades antes de montar qualquer proporcao.',
    ],
    details: [
      'Em razao e proporcao, grande parte dos erros vem de inverter os termos. Se o enunciado fala concentrado para agua em 1:3, isso quer dizer 1 parte de concentrado para 3 partes de agua, e nao o contrario.',
      'Outro erro comum e esquecer que a razao compara grandezas na mesma unidade. Se uma medida esta em metros e outra em centimetros, a comparacao so faz sentido depois da conversao.',
    ],
    exampleTitle: 'Exemplo rapido',
    examplePrompt:
      'Se a razao entre meninos e meninas e 2:3 e ha 15 meninas, quantos meninos ha?',
    exampleResolution:
      'Se 3 partes correspondem a 15 meninas, cada parte vale 5. Como os meninos ocupam 2 partes, temos 2 x 5 = 10 meninos.',
    goal: 'Recuperar a leitura estrutural antes da proxima questao.',
  },
  'review-application': {
    id: 'review-application',
    type: 'content',
    contentKind: 'review',
    title: 'Revisao de aplicacao proporcional',
    format: 'Review de estrategia',
    summary:
      'Os erros recentes sugerem que o problema nao esta na conta isolada, mas em identificar qual relacao proporcional o enunciado pede.',
    bullets: [
      'Taxa compara grandezas com unidades diferentes, como km por litro.',
      'Escala transforma um desenho ou mapa em medida real.',
      'Compare razoes sempre na mesma unidade e no mesmo sentido.',
    ],
    details: [
      'Quando o contexto fala em desempenho por unidade, como quilometros por litro ou reais por quilo, estamos lidando com taxa. O caminho costuma ser descobrir o valor por uma unidade e so depois escalar.',
      'Quando aparece mapa, maquete ou desenho, a pergunta geralmente envolve escala. Nesse caso, a proporcao liga medida representada e medida real.',
    ],
    exampleTitle: 'Exemplo de aplicacao',
    examplePrompt:
      'Um carro faz 180 km com 15 litros. Mantido o mesmo ritmo, quantos quilometros faz com 20 litros?',
    exampleResolution:
      'Primeiro achamos a taxa: 180/15 = 12 km por litro. Depois escalamos para 20 litros: 12 x 20 = 240 km.',
    goal: 'Reduzir erro recorrente antes de manter a progressao.',
  },
  'video-foundation': {
    id: 'video-foundation',
    type: 'content',
    contentKind: 'video',
    title: 'Video curto: razao do zero',
    format: 'Video',
    summary:
      'O motor detectou travamento forte e interrompeu a sequencia para reconstruir a base conceitual antes de seguir.',
    bullets: [
      'O que uma razao realmente compara.',
      'Como transformar razao em frase: para cada..., temos....',
      'Como evitar erros de inversao e de unidade.',
    ],
    details: [
      'Pense na razao como uma frase curta: para cada 2 partes de leite, temos 5 partes de farinha. Quando voce traduz assim, fica mais dificil inverter o sentido.',
      'Neste bloco, o foco nao e velocidade. O foco e recuperar seguranca: identificar as grandezas, manter a ordem e entender o valor de uma parte.',
    ],
    exampleTitle: 'Exemplo para assistir e reproduzir',
    examplePrompt:
      'Se uma mistura tem razao 3:4 entre suco e agua, e ha 12 partes de agua, quantas partes de suco sao necessarias?',
    exampleResolution:
      'As 4 partes de agua valem 12, entao cada parte vale 3. Como o suco ocupa 3 partes, precisamos de 9 partes de suco.',
    resourceUrl: 'https://www.youtube.com/watch?v=p3Qec3Rl_s4',
    resourceLabel: 'Assistir video recomendado no YouTube',
    resourceMeta:
      'Escolhido por ser curto, direto e exatamente sobre razao e proporcao com exemplos praticos.',
    goal: 'Reconstruir a base antes de voltar para questoes.',
  },
  'video-interpretation': {
    id: 'video-interpretation',
    type: 'content',
    contentKind: 'video',
    title: 'Video curto: leitura de tabela, grafico e escala',
    format: 'Video',
    summary:
      'A sessao esta pedindo uma intervencao mais forte em interpretacao aplicada, especialmente em tabela, grafico e escala.',
    bullets: [
      'Como extrair a taxa certa de uma tabela.',
      'Como comparar duas razoes sem se perder no valor absoluto.',
      'Como escalar medidas reais e representadas com seguranca.',
    ],
    details: [
      'Nem sempre o maior numero absoluto representa a melhor relacao. Em muitos problemas, o que importa e a razao, como livros por aluno, vendas por visualizacao ou proteina por grama.',
      'Em escalas, a seguranca vem de montar a proporcao no mesmo sentido: mapa para real, maquete para real ou real para representacao.',
    ],
    exampleTitle: 'Exemplo de leitura aplicada',
    examplePrompt:
      'Uma turma leu 90 livros com 30 alunos e outra leu 100 livros com 40 alunos. Qual teve melhor desempenho por aluno?',
    exampleResolution:
      'Comparamos livros por aluno: 90/30 = 3 e 100/40 = 2,5. Mesmo com menos livros no total, a primeira turma teve melhor razao por aluno.',
    resourceUrl: 'https://www.youtube.com/watch?v=sEDRPZChK5M',
    resourceLabel: 'Ver video curto sobre escala e proporcao',
    resourceMeta:
      'Escolhido por focar em leitura aplicada de escala, um dos pontos mais comuns de erro nesta sessao.',
    goal: 'Destravar problemas aplicados antes de retomar a trilha.',
  },
}

export const levelStartingMastery: Record<LevelKey, number> = {
  aprendiz: 0.2,
  padawan: 0.45,
  mestre: 0.7,
}

export const ratioProportionStudyModule: StudyModule = {
  id: 'razao-proporcao',
  kc: 'razao_proporcao',
  topic: 'Razao e proporcao',
  questions: ratioProportionQuestions,
  contentSteps: ratioProportionContentSteps,
  initialMasteryByLevel: levelStartingMastery,
  targetMastery: 0.85,
}
