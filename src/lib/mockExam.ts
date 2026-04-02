import type { MockQuestion } from '../types'

interface QuestionFactory {
  topic: string
  create: (variant: number) => MockQuestion
}

const questionFactories: QuestionFactory[] = [
  {
    topic: 'Porcentagem',
    create: (variant) => {
      const total = 120 + variant * 15
      const percentage = 10 + ((variant % 5) + 1) * 5
      const answer = (total * percentage) / 100
      return {
        id: `pct-${variant}`,
        topic: 'Porcentagem',
        difficulty: variant > 2 ? 'Intermediaria' : 'Base',
        prompt: `Em uma turma com ${total} alunos, ${percentage}% escolheram revisar matematica financeira. Quantos alunos fizeram essa escolha?`,
        options: [
          `${answer - 6}`,
          `${answer}`,
          `${answer + 6}`,
          `${answer + 12}`,
        ],
        correctIndex: 1,
        explanation: `Basta calcular ${percentage}% de ${total}, ou seja, ${total} x ${percentage}/100 = ${answer}.`,
      }
    },
  },
  {
    topic: 'Regra de tres',
    create: (variant) => {
      const notebooks = 2 + variant
      const price = notebooks * (4 + variant)
      const newAmount = notebooks + 3
      const answer = newAmount * (4 + variant)
      return {
        id: `r3-${variant}`,
        topic: 'Regra de tres',
        difficulty: 'Base',
        prompt: `Se ${notebooks} cadernos custam R$ ${price}, mantendo o mesmo preco por unidade, quanto custam ${newAmount} cadernos?`,
        options: [
          `R$ ${answer - (4 + variant)}`,
          `R$ ${answer}`,
          `R$ ${answer + (4 + variant)}`,
          `R$ ${answer + 2 * (4 + variant)}`,
        ],
        correctIndex: 1,
        explanation: `O preco unitario e ${price}/${notebooks} = ${4 + variant}. Multiplicando por ${newAmount}, o total vira R$ ${answer}.`,
      }
    },
  },
  {
    topic: 'Fracoes',
    create: (variant) => {
      const base = 4 + variant
      const numeratorA = base - 1
      const numeratorB = 1
      const denominatorB = base * 2
      const resultNumerator = numeratorA * 2 + numeratorB
      const resultDenominator = denominatorB
      return {
        id: `frac-${variant}`,
        topic: 'Fracoes',
        difficulty: 'Base',
        prompt: `Qual e o resultado de ${numeratorA}/${base} + ${numeratorB}/${denominatorB}?`,
        options: [
          `${resultNumerator - 1}/${resultDenominator}`,
          `${resultNumerator}/${resultDenominator}`,
          `${resultNumerator + 1}/${resultDenominator}`,
          `${resultNumerator}/${resultDenominator / 2}`,
        ],
        correctIndex: 1,
        explanation: `Trazendo para o mesmo denominador (${resultDenominator}), temos ${numeratorA}/${base} = ${numeratorA * 2}/${resultDenominator}. Somando com ${numeratorB}/${resultDenominator}, fica ${resultNumerator}/${resultDenominator}.`,
      }
    },
  },
  {
    topic: 'Razao e proporcao',
    create: (variant) => {
      const people = 3 + variant
      const juice = people * 2
      const newPeople = people + 2
      const answer = newPeople * 2
      return {
        id: `ratio-${variant}`,
        topic: 'Razao e proporcao',
        difficulty: variant > 3 ? 'Intermediaria' : 'Base',
        prompt: `Uma receita usa ${juice} copos de agua para ${people} copos de suco concentrado. Mantendo a mesma proporcao, quantos copos de agua sao necessarios para ${newPeople} copos de concentrado?`,
        options: [`${answer - 2}`, `${answer}`, `${answer + 2}`, `${answer + 4}`],
        correctIndex: 1,
        explanation: `A razao entre agua e concentrado e 2 para 1. Para ${newPeople} copos de concentrado, sao precisos ${answer} copos de agua.`,
      }
    },
  },
  {
    topic: 'Equacoes do 1 grau',
    create: (variant) => {
      const x = 4 + variant
      const constant = 6 + variant
      const result = x * 3 + constant
      return {
        id: `eq-${variant}`,
        topic: 'Equacoes do 1 grau',
        difficulty: 'Intermediaria',
        prompt: `Resolva a equacao: 3x + ${constant} = ${result}.`,
        options: [`x = ${x - 2}`, `x = ${x - 1}`, `x = ${x}`, `x = ${x + 1}`],
        correctIndex: 2,
        explanation: `Subtraindo ${constant} dos dois lados, fica 3x = ${result - constant}. Dividindo por 3, obtemos x = ${x}.`,
      }
    },
  },
  {
    topic: 'Geometria plana',
    create: (variant) => {
      const width = 4 + variant
      const height = 3 + variant
      const area = width * height
      return {
        id: `geo-${variant}`,
        topic: 'Geometria plana',
        difficulty: 'Base',
        prompt: `Um retangulo mede ${width} cm de base e ${height} cm de altura. Qual e a sua area?`,
        options: [
          `${width + height} cm2`,
          `${area - width} cm2`,
          `${area} cm2`,
          `${area + height} cm2`,
        ],
        correctIndex: 2,
        explanation: `Area de retangulo = base x altura. Portanto, ${width} x ${height} = ${area} cm2.`,
      }
    },
  },
  {
    topic: 'Leitura de graficos',
    create: (variant) => {
      const monday = 12 + variant * 2
      const tuesday = monday + 6
      const difference = tuesday - monday
      return {
        id: `graph-${variant}`,
        topic: 'Leitura de graficos',
        difficulty: 'Intermediaria',
        prompt: `Um grafico mostra ${monday} questoes resolvidas na segunda e ${tuesday} na terca. Quantas questoes a mais foram resolvidas na terca?`,
        options: [
          `${difference - 2}`,
          `${difference}`,
          `${difference + 2}`,
          `${difference + 4}`,
        ],
        correctIndex: 1,
        explanation: `Basta comparar os dois valores do grafico: ${tuesday} - ${monday} = ${difference}.`,
      }
    },
  },
  {
    topic: 'Probabilidade',
    create: (variant) => {
      const blue = 2 + variant
      const red = 3 + variant
      const total = blue + red
      return {
        id: `prob-${variant}`,
        topic: 'Probabilidade',
        difficulty: 'Intermediaria',
        prompt: `Uma caixa tem ${blue} bolas azuis e ${red} vermelhas. Qual e a probabilidade de retirar uma bola azul em um unico sorteio?`,
        options: [
          `${blue}/${total + 1}`,
          `${blue}/${total}`,
          `${red}/${total}`,
          `${total}/${blue}`,
        ],
        correctIndex: 1,
        explanation: `Probabilidade = casos favoraveis / total de casos. Aqui, ${blue}/${total}.`,
      }
    },
  },
  {
    topic: 'Media e variacao',
    create: (variant) => {
      const values = [6 + variant, 8 + variant, 10 + variant, 12 + variant]
      const answer = values.reduce((sum, value) => sum + value, 0) / values.length
      return {
        id: `avg-${variant}`,
        topic: 'Media e variacao',
        difficulty: 'Base',
        prompt: `Qual e a media aritmetica dos valores ${values.join(', ')}?`,
        options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`],
        correctIndex: 1,
        explanation: `Somamos os quatro valores e dividimos por 4. O resultado e ${answer}.`,
      }
    },
  },
  {
    topic: 'Funcao linear',
    create: (variant) => {
      const coefficient = variant + 2
      const input = variant + 1
      const constant = 3
      const answer = coefficient * input + constant
      return {
        id: `func-${variant}`,
        topic: 'Funcao linear',
        difficulty: 'Intermediaria',
        prompt: `Considere a funcao f(x) = ${coefficient}x + ${constant}. Qual e o valor de f(${input})?`,
        options: [`${answer - coefficient}`, `${answer}`, `${answer + 1}`, `${answer + coefficient}`],
        correctIndex: 1,
        explanation: `Substituindo x por ${input}, temos f(${input}) = ${coefficient} x ${input} + ${constant} = ${answer}.`,
      }
    },
  },
]

export function buildMockQuestions(
  count: number,
  focusTopic?: string,
): MockQuestion[] {
  const factories = focusTopic
    ? questionFactories.filter((factory) => factory.topic === focusTopic)
    : questionFactories

  const source = factories.length > 0 ? factories : questionFactories

  return Array.from({ length: count }, (_, index) => {
    const variant = Math.floor(index / source.length) + 1
    const factory = source[index % source.length]
    return factory.create(variant)
  })
}
