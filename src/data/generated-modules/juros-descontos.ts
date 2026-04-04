import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-juros-descontos",
  kc: "juros_descontos",
  topic: "Juros e descontos",
  questions:   [
    {
      "id": "juros-descontos-enem-2018-165",
      "kc": "juros_descontos",
      "topic": "Juros e descontos",
      "difficulty": "medio",
      "difficultyValue": 0.55,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2018 · Juros e descontos",
      "options": [
        {
          "text": "56a",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "55a",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "a",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "51a",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "a",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar propostas de intervenção na realidade envolvendo variação de grandezas."
    },
    {
      "id": "juros-descontos-enem-2019-138",
      "kc": "juros_descontos",
      "topic": "Juros e descontos",
      "difficulty": "dificil",
      "difficultyValue": 0.68,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gráfico a seguir mostra a evolução mensal das\nvendas de certo produto de julho a novembro de 2011.\n\nSabe-se que o mês de julho foi o pior momento da\nempresa em 2011 e que o número de unidades vendidas\ndesse produto em dezembro de 2011 foi igual à média\naritmética do número de unidades vendidas nos meses\nde julho a novembro do mesmo ano.\nO gerente de vendas disse, em uma reunião da\ndiretoria, que, se essa redução no número de unidades\nvendidas de novembro para dezembro de 2011 se\nmantivesse constante nos meses subsequentes, as\nvendas só voltariam a ficar piores que julho de 2011\napenas no final de 2012.\nO diretor financeiro rebateu imediatamente esse\nargumento mostrando que, mantida a tendência,\nisso aconteceria já em",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Juros e descontos",
      "options": [
        {
          "text": "janeiro.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "fevereiro.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "março.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "abril.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "maio. Unidades\nvendidas",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2019/matematica/question-138/option-e-01.png"
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    },
    {
      "id": "juros-descontos-enem-2017-145",
      "kc": "juros_descontos",
      "topic": "Juros e descontos",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Para realizar a viagem dos sonhos, uma pessoa\nprecisava fazer um empréstimo no valor de R$ 5 000,00.\nPara pagar as prestações, dispõe de, no máximo,\nR$ 400,00 mensais. Para esse valor de empréstimo,\no valor da prestação (P) é calculado em função do\nnúmero de prestações (n) segundo a fórmula\n\nSe necessário, utilize 0,005 como aproximação para\nlog 1,013; 2,602 como aproximação para log 400; 2,525\ncomo aproximação para log 335.\nDe acordo com a fórmula dada, o menor número de\nparcelas cujos valores não comprometem o limite definido\npela pessoa é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2017 · Juros e descontos",
      "options": [
        {
          "text": "12.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "14.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "15.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "16.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "17.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos algébricos."
    },
    {
      "id": "juros-descontos-enem-2017-144",
      "kc": "juros_descontos",
      "topic": "Juros e descontos",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um empréstimo foi feito à taxa mensal de i%, usando\njuros compostos, em oito parcelas fixas e iguais a P.\n\nA expressão que corresponde ao valor total pago pela\nquitação do empréstimo é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-144/statement-01.png"
      ],
      "stem": "ENEM 2017 · Juros e descontos",
      "options": [
        {
          "text": "",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-144/option-a-01.png"
        },
        {
          "text": "",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-144/option-b-01.png"
        },
        {
          "text": "",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-144/option-c-01.png"
        },
        {
          "text": "",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-144/option-d-01.png"
        },
        {
          "text": "",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-144/option-e-01.png"
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Identificar representações algébricas que expressem a relação entre grandezas."
    }
  ],
  contentSteps: buildContentSteps("juros-descontos", "Juros e descontos", "como separar valor inicial, taxa e valor final sem misturar desconto com acrescimo", "Exemplo para praticar Juros e descontos", "Um produto de R$ 300 recebe desconto de 15%. Quanto voce paga?", "Calcule 15% de 300, que e 45. Depois subtraia: 300 - 45 = 255."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
