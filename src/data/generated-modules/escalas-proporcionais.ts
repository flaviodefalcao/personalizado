import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-escalas-proporcionais",
  kc: "escalas_proporcionais",
  topic: "Escalas proporcionais",
  questions:   [
    {
      "id": "escalas-proporcionais-enem-2017-158",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "facil",
      "difficultyValue": 0.1,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-158/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-158/statement-02.png",
        "/enem-generated/enem-2017/matematica/question-158/statement-03.png"
      ],
      "stem": "ENEM 2017 · Escalas proporcionais",
      "options": [
        {
          "text": "1.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "3.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "5.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar a localização e a movimentação de pessoas/objetos no espaço tridimensional e sua representação no espaço bidimensional."
    },
    {
      "id": "escalas-proporcionais-enem-2019-158",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "facil",
      "difficultyValue": 0.28,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-158/statement-01.png"
      ],
      "stem": "ENEM 2019 · Escalas proporcionais",
      "options": [
        {
          "text": "Pequeno.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Ligeiro.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Moderado.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Grande.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Extremo.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Resolver situação-problema cuja modelagem envolva conhecimentos algébricos."
    },
    {
      "id": "escalas-proporcionais-enem-2021-169",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O quadro apresenta o número de terremotos de magnitude maior ou igual a 7, na escala Richter, ocorridos\nem nosso planeta nos anos de 2000 a 2011.\n\n% G# 2 I + % I]] +  ( J (J #] +  ]!  ] ¼/ 2 (%+%( I { J ( ~}{~ _ % k(\nUm pesquisador acredita que a mediana representa bem o número anual típico de terremotos em um período.\nSegundo esse pesquisador, o número anual típico de terremotos de magnitude maior ou igual a 7 é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-169/statement-01.png"
      ],
      "stem": "ENEM 2021 · Escalas proporcionais",
      "options": [
        {
          "text": "11.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "15.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "15,5.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "15,7.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "17,5.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos."
    },
    {
      "id": "escalas-proporcionais-enem-2021-163",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "facil",
      "difficultyValue": 0.35,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um parque temático brasileiro construiu uma réplica em\nminiatura do castelo de Liechtenstein. O castelo original,\nrepresentado na imagem, está situado na Alemanha e foi\nreconstruído entre os anos de 1840 e 1842, após duas\ndestruições causadas por guerras.\n\nO castelo possui uma ponte de 38,4 m de comprimento\n\nparque produziu a réplica do castelo, em escala. Nessa\nobra, as medidas do comprimento e da largura da ponte\neram, respectivamente, 160 cm e 7 cm.\nA escala utilizada para fazer a réplica é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-163/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-163/statement-02.png"
      ],
      "stem": "ENEM 2021 · Escalas proporcionais",
      "options": [
        {
          "text": "1 : 576",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 : 240",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "1 : 24",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1 : 4,2",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 : 2,4",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar a noção de escalas na leitura de representação de situação do cotidiano."
    },
    {
      "id": "escalas-proporcionais-enem-2020-154",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "medio",
      "difficultyValue": 0.37,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-154/statement-01.png",
        "/enem-generated/enem-2020/matematica/question-154/statement-02.png",
        "/enem-generated/enem-2020/matematica/question-154/statement-03.png"
      ],
      "stem": "ENEM 2020 · Escalas proporcionais",
      "options": [
        {
          "text": "110 000.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "104 000.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "93 000.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "92 000.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "87 000.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar o resultado de uma medição na construção de um argumento consistente."
    },
    {
      "id": "escalas-proporcionais-enem-2024-150",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "medio",
      "difficultyValue": 0.61,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma região com grande incidência de terremotos, observou-se que dois terremotos ocorridos apresentaram\nmagnitudes M₁ e M₂, medidos segundo a escala Richter, e liberaram energias iguais a E₁ e E₂, respectivamente. Entre\nos estudiosos do assunto, é conhecida uma expressão algébrica relacionando esses valores dada por\n\nEstudos mais abrangentes observaram que o primeiro terremoto apresentou a magnitude M₁ = 6,9 e a energia\nliberada foi um décimo da observada no segundo terremoto.\nO valor aproximado da magnitude M₂ do segundo terremoto, expresso com uma casa decimal, é igual a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-150/statement-01.png"
      ],
      "stem": "ENEM 2024 · Escalas proporcionais",
      "options": [
        {
          "text": "5,4.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "6,2.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7,6.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "8,2.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "8,4. *020125AM21*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 150 — ENEM 2024 — Matemática"
    },
    {
      "id": "escalas-proporcionais-enem-2024-174",
      "kc": "escalas_proporcionais",
      "topic": "Escalas proporcionais",
      "difficulty": "dificil",
      "difficultyValue": 0.66,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O arquiteto Renzo Piano exibiu a maquete da nova\nsede do Museu Whitney de Arte Americana, um prédio\nassimétrico que tem um vão aberto para a galeria principal,\ncuja medida da área é 1 672 m2.\nConsidere que a escala da maquete exibida é 1 : 200.\nÉpoca, n. 682, jun. 2011 (adaptado).\nA medida da área do vão aberto nessa maquete, em\ncentímetro quadrado, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-174/statement-01.png"
      ],
      "stem": "ENEM 2024 · Escalas proporcionais",
      "options": [
        {
          "text": "4,18.",
          "imageUrl": "/enem-generated/enem-2024/math-blue/question-174/option-a-01.png",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "8,36.",
          "imageUrl": "/enem-generated/enem-2024/math-blue/question-174/option-b-01.png",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "41,80.",
          "imageUrl": "/enem-generated/enem-2024/math-blue/question-174/option-c-01.png",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "83,60.",
          "imageUrl": "/enem-generated/enem-2024/math-blue/question-174/option-d-01.png",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "418,00.",
          "imageUrl": "/enem-generated/enem-2024/math-blue/question-174/option-e-01.png",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 174 — ENEM 2024 — Matemática"
    }
  ],
  contentSteps: buildContentSteps("escalas-proporcionais", "Escalas proporcionais", "como converter escala sem perder a unidade e sem esquecer o fator de ampliacao", "Exemplo para praticar Escalas proporcionais", "Em uma escala 1:50, um segmento de 4 cm no desenho representa quanto na realidade?", "Multiplique a medida do desenho por 50. O segmento real mede 200 cm, ou 2 m."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
