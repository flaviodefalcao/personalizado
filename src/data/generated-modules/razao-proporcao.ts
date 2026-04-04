import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-razao-proporcao",
  kc: "razao_proporcao",
  topic: "Razao e proporcao",
  questions:   [
    {
      "id": "razao-proporcao-enem-2024-167",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "facil",
      "difficultyValue": 0.21,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "João e Felipe participaram, na escola, de uma maratona\nde matemática na qual, durante uma semana, resolveram\n200 questões cada. Nessa maratona, a porcentagem P de\nacertos de cada participante é convertida em um conceito:\n• insatisfatório: se 0 ≤ P < 50;\n• regular: se 50 ≤ P < 60;\n• bom: se 60 ≤ P < 75;\n• muito bom: se 75 ≤ P < 90;\n• excelente: se 90 ≤ P ≤ 100.\nJoão acertou 75% das questões da maratona e Felipe\nacertou 30% a menos que a quantidade de questões que\nJoão acertou.\nOs conceitos de João e Felipe foram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-167/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "muito bom e bom.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "muito bom e regular.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "muito bom e insatisfatório.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "bom e regular.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "bom e insatisfatório.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Questão 167 — ENEM 2024 — Matemática"
    },
    {
      "id": "razao-proporcao-enem-2020-167",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma loja de cosméticos colocou à venda\ncinco diferentes tipos de perfume, tendo em estoque na\nloja as mesmas quantidades de cada um deles. O setor\nde controle de estoque encaminhou ao gerente registros\ngráficos descrevendo os preços unitários de cada\nperfume, em real, e a quantidade vendida de cada um\ndeles, em percentual, ocorrida no mês de novembro.\nPreço do perfume por unidade (R$)\n\nPerfume V\n32%\n\nPerfume IV\n29%\nPerfume III\n16%\nPerfume I\n13%\nPerfume II\n10%\nPorcentagem da quantidade vendida de\ncada perfume\n\nDados a chegada do final de ano e o aumento das\nvendas, a gerência pretende aumentar a quantidade\nestocada do perfume do tipo que gerou a maior\narrecadação em espécie, em real, no mês de novembro.\nNessas condições, qual o tipo de perfume que deverá ter\nmaior reposição no estoque?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-167/statement-01.png"
      ],
      "stem": "ENEM 2020 · Razao e proporcao",
      "options": [
        {
          "text": "I",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "III",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "IV",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "V",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "razao-proporcao-enem-2019-158",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "facil",
      "difficultyValue": 0.28,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-158/statement-01.png"
      ],
      "stem": "ENEM 2019 · Razao e proporcao",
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
      "id": "razao-proporcao-enem-2020-164",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No Brasil, o tempo necessário para um estudante\nrealizar sua formação até a diplomação em um\ncurso superior, considerando os 9 anos de ensino\nfundamental, os 3 anos do ensino médio e os 4 anos de\ngraduação (tempo médio), é de 16 anos. No entanto,\na realidade dos brasileiros mostra que o tempo médio\nde estudo de pessoas acima de 14 anos é ainda muito\npequeno, conforme apresentado na tabela.\nTempo médio de estudo de pessoas acima de 14 anos\n\nDisponível em: www.ibge.gov.br. Acesso em: 19 dez. 2012 (adaptado).\nConsidere que o incremento no tempo de estudo,\na cada período, para essas pessoas, se mantenha\nconstante até o ano 2050, e que se pretenda chegar ao\npatamar de 70% do tempo necessário à obtenção do\ncurso superior dado anteriormente.\nO ano em que o tempo médio de estudo de pessoas\nacima de 14 anos atingirá o percentual pretendido será",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-164/statement-01.png"
      ],
      "stem": "ENEM 2020 · Razao e proporcao",
      "options": [
        {
          "text": "2018.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2023.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2031.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "2035.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2043.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar informações expressas em gráficos ou tabelas para fazer inferências."
    },
    {
      "id": "razao-proporcao-enem-2021-169",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O quadro apresenta o número de terremotos de magnitude maior ou igual a 7, na escala Richter, ocorridos\nem nosso planeta nos anos de 2000 a 2011.\n\n% G# 2 I + % I]] +  ( J (J #] +  ]!  ] ¼/ 2 (%+%( I { J ( ~}{~ _ % k(\nUm pesquisador acredita que a mediana representa bem o número anual típico de terremotos em um período.\nSegundo esse pesquisador, o número anual típico de terremotos de magnitude maior ou igual a 7 é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-169/statement-01.png"
      ],
      "stem": "ENEM 2021 · Razao e proporcao",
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
      "id": "razao-proporcao-enem-2021-163",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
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
      "stem": "ENEM 2021 · Razao e proporcao",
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
      "id": "razao-proporcao-enem-2020-154",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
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
      "stem": "ENEM 2020 · Razao e proporcao",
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
      "id": "razao-proporcao-enem-2024-176",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.39,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um instituto de pesquisa constatou que, nos últimos\ndez anos, o crescimento populacional de uma cidade foi\nde 135,25%.\nQual é a representação decimal da taxa percentual desse\ncrescimento populacional?",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-176/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "13 525,0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "135,25",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "13,525",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "1,3525",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,13525 *020125AM30*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 176 — ENEM 2024 — Matemática"
    },
    {
      "id": "razao-proporcao-enem-2022-143",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.41,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No período de 2005 a 2013, o valor de venda dos\nimóveis em uma cidade apresentou alta, o que resultou\nno aumento dos aluguéis. Os gráficos apresentam a\nevolução desses valores, para um mesmo imóvel, no\nmercado imobiliário dessa cidade.\n\nA rentabilidade do aluguel de um imóvel é calculada\npela razão entre o valor mensal de aluguel e o valor de\nmercado desse imóvel.\nCom base nos dados fornecidos, em que ano a\nrentabilidade do aluguel foi maior?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2022 · Razao e proporcao",
      "options": [
        {
          "text": "2005",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2007",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2009",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2011",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2013 19",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "razao-proporcao-enem-2024-138",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.41,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa de engenharia foi contratada para\nrealizar um serviço no valor de R$ 71 250,00. Os sócios da\nempresa decidiram que 40% desse valor seria destinado ao\npagamento de três engenheiros que gerenciaram o serviço.\nO pagamento para cada um deles será feito de forma\ndiretamente proporcional ao total de horas trabalhadas.\nO número de dias e o número de horas diárias\ntrabalhadas pelos engenheiros foram, respectivamente:\n• engenheiro I: 4 dias, numa jornada de 5 horas e\nmeia por dia;\n• engenheiro II: 5 dias, numa jornada de 4 horas por dia;\n• engenheiro III: 6 dias, numa jornada de 2 horas e\nmeia por dia.\nQual a maior diferença, em real, entre os valores recebidos\npor esse serviço entre dois desses engenheiros?",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-138/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "1 000",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 500",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "3 500",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3 800",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "5 250",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 138 — ENEM 2024 — Matemática"
    },
    {
      "id": "razao-proporcao-enem-2017-146",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Raios de luz solar estão atingindo a superfície de\num lago formando um ângulo x com a sua superfície,\nconforme indica a figura.\n\n, sendo k uma constante, e supondo-se que x está entre\n0° e 90°.\n\nx\nQuando x = 30º, a intensidade luminosa se reduz a qual\npercentual de seu valor máximo?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2017 · Razao e proporcao",
      "options": [
        {
          "text": "33%",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "50%",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "57%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "70%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "86%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Resolver situação-problema que envolva conhecimentos geométricos de espaço e forma."
    },
    {
      "id": "razao-proporcao-enem-2024-137",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.52,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A umidade relativa do ar é um dos indicadores utilizados\nna meteorologia para fazer previsões sobre o clima.\nO quadro apresenta as médias mensais, em porcentagem,\nda umidade relativa do ar em um período de seis meses\nconsecutivos em uma cidade.\n\nNessa cidade, a mediana desses dados, em porcentagem,\nda umidade relativa do ar no período considerado foi",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-137/statement-01.png",
        "/enem-generated/enem-2024/math/question-137/statement-02.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "56.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "58.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "59.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "60.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "62.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 137 — ENEM 2024 — Matemática"
    },
    {
      "id": "razao-proporcao-enem-2024-170",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma casa de shows terá um evento cujo custo total\nde produção é de R$ 34 350,00, sendo que comporta\n500 pessoas. O preço do ingresso será de R$ 130,00 e,\nnormalmente, 60% das pessoas adquirem meia-entrada,\npagando R$ 65,00 pelo ingresso. Além do faturamento\nproveniente da venda de ingressos, a casa de shows\nvende, com 60% de lucro, bebidas e petiscos ao público\nno dia do evento.\nApós ter vendido todos os 500 ingressos, constatou-se\nque a quantidade de meias-entradas vendidas superou\nem 50% o que estava previsto, impactando o faturamento\nestimado com a venda de ingressos.\nNo dia do evento, decidiu-se manter o percentual\nde 60% de lucro sobre as bebidas e petiscos, pois todo\no público que comprou ingresso compareceu ao\nshow. Com isso, espera-se ter lucro de R$ 17 000,00\nnesse evento.\nPara que se alcance o lucro esperado, o gasto médio por\npessoa com bebidas e petiscos, em real, deverá ser de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-170/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "19,50.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "28,80.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "34,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "52,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "68,70.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 170 — ENEM 2024 — Matemática"
    },
    {
      "id": "razao-proporcao-enem-2024-150",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "medio",
      "difficultyValue": 0.61,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma região com grande incidência de terremotos, observou-se que dois terremotos ocorridos apresentaram\nmagnitudes M₁ e M₂, medidos segundo a escala Richter, e liberaram energias iguais a E₁ e E₂, respectivamente. Entre\nos estudiosos do assunto, é conhecida uma expressão algébrica relacionando esses valores dada por\n\nEstudos mais abrangentes observaram que o primeiro terremoto apresentou a magnitude M₁ = 6,9 e a energia\nliberada foi um décimo da observada no segundo terremoto.\nO valor aproximado da magnitude M₂ do segundo terremoto, expresso com uma casa decimal, é igual a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-150/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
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
      "id": "razao-proporcao-enem-2024-174",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "dificil",
      "difficultyValue": 0.66,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O arquiteto Renzo Piano exibiu a maquete da nova\nsede do Museu Whitney de Arte Americana, um prédio\nassimétrico que tem um vão aberto para a galeria principal,\ncuja medida da área é 1 672 m2.\nConsidere que a escala da maquete exibida é 1 : 200.\nÉpoca, n. 682, jun. 2011 (adaptado).\nA medida da área do vão aberto nessa maquete, em\ncentímetro quadrado, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-174/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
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
    },
    {
      "id": "razao-proporcao-enem-2019-141",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa, que perdeu um objeto pessoal quando\nvisitou uma cidade, pretende divulgar nos meios de\ncomunicação informações a respeito da perda desse\nobjeto e de seu contato para eventual devolução.\nNo entanto, ela lembra que, de acordo com o Art. 1 234\ndo Código Civil, poderá ter que pagar pelas despesas\ndo transporte desse objeto até sua cidade e poderá ter\nque recompensar a pessoa que lhe restituir o objeto\nem, pelo menos, 5% do valor do objeto.\nEla sabe que o custo com transporte será de\num quinto do valor atual do objeto e, como ela tem\nmuito interesse em reavê-lo, pretende ofertar o maior\npercentual possível de recompensa, desde que o\ngasto total com as despesas não ultrapasse o valor\natual do objeto.\nNessas condições, o percentual sobre o valor do objeto,\ndado como recompensa, que ela deverá ofertar é igual a",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Razao e proporcao",
      "options": [
        {
          "text": "20%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "25%",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "40%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "60%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "80%",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2019/matematica/question-141/option-e-01.png"
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos numéricos."
    },
    {
      "id": "razao-proporcao-enem-2019-177",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A taxa de urbanização de um município é dada pela razão entre a população urbana e a população total do\nmunicípio (isto é, a soma das populações rural e urbana). Os gráficos apresentam, respectivamente, a população\nurbana e a população rural de cinco municípios (I, II, III, IV, V) de uma mesma região estadual. Em reunião\nentre o governo do estado e os prefeitos desses municípios, ficou acordado que o município com maior taxa de\nurbanização receberá um investimento extra em infraestrutura.\n\n4 000/5 000\n\nSegundo o acordo, qual município receberá o investimento extra?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2019 · Razao e proporcao",
      "options": [
        {
          "text": "I",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "III",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "IV",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "V 14 000/12 000\n10 000/8 000\n6 000/4 000\n2 000/0",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional.",
          "imageUrl": "/enem-generated/enem-2019/matematica/question-177/option-e-01.png"
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "razao-proporcao-enem-2023-148",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "O triângulo da figura é denominado triângulo mágico.\nNos círculos, escrevem-se os números de 1 a 6, sem\nrepetição, com um número em cada círculo. O objetivo é\ndistribuir os números de forma que as somas dos números\nem cada lado do triângulo sejam iguais.\n\nConsidere que os números colocados nos vértices\ndo triângulo estejam em progressão aritmética de razão\nigual a 2.\nNas condições propostas, quais as possíveis soluções\npara as somas dos números que formam os lados do\ntriângulo?",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Razao e proporcao",
      "options": [
        {
          "text": "Há somente uma solução possível, e as somas em cada lado do triângulo são iguais a 7.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Há somente uma solução possível, e as somas em cada lado do triângulo são iguais a 9.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Há somente duas soluções possíveis, uma em que as somas em cada lado do triângulo são iguais a 7 e outra em que as somas são iguais a 9.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Há somente duas soluções possíveis, uma em que as somas em cada lado do triângulo são iguais a 9 e outra em que as somas são iguais a 12.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Há somente duas soluções possíveis, uma em que as somas em cada lado do triângulo são iguais a 10 e outra em que as somas são iguais a 11.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Avaliar a razoabilidade de um resultado numérico na construção de argumentos sobre afirmações quantitativas."
    },
    {
      "id": "razao-proporcao-enem-2024-136",
      "kc": "razao_proporcao",
      "topic": "Razao e proporcao",
      "difficulty": "dificil",
      "difficultyValue": 0.86,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa produz mochilas escolares sob\nencomenda. Essa empresa tem um custo total de produção,\ncomposto por um custo fixo, que não depende do número\nde mochilas, mais um custo variável, que é proporcional\nao número de mochilas produzidas. O custo total cresce\nde forma linear, e a tabela apresenta esse custo para três\nquantidades de mochilas produzidas.\n\nO custo total, em real, para a produção de 80 mochilas será",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-136/statement-01.png"
      ],
      "stem": "ENEM 2024 · Razao e proporcao",
      "options": [
        {
          "text": "2 400,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2 520,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2 550,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2 700,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "2 800,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 136 — ENEM 2024 — Matemática"
    }
  ],
  contentSteps: buildContentSteps("razao-proporcao", "Razao e proporcao", "como identificar a relacao entre grandezas e preservar o mesmo fator de escala", "Exemplo para praticar Razao e proporcao", "Se uma mistura tem razao 3:4 entre suco e agua, e ha 12 partes de agua, quantas partes de suco sao necessarias?", "As 4 partes de agua valem 12, entao cada parte vale 3. Como o suco ocupa 3 partes, precisamos de 9 partes de suco."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
