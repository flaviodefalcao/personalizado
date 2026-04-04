import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-porcentagem",
  kc: "porcentagem",
  topic: "Porcentagem",
  questions:   [
    {
      "id": "porcentagem-enem-2024-167",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "facil",
      "difficultyValue": 0.21,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "João e Felipe participaram, na escola, de uma maratona\nde matemática na qual, durante uma semana, resolveram\n200 questões cada. Nessa maratona, a porcentagem P de\nacertos de cada participante é convertida em um conceito:\n• insatisfatório: se 0 ≤ P < 50;\n• regular: se 50 ≤ P < 60;\n• bom: se 60 ≤ P < 75;\n• muito bom: se 75 ≤ P < 90;\n• excelente: se 90 ≤ P ≤ 100.\nJoão acertou 75% das questões da maratona e Felipe\nacertou 30% a menos que a quantidade de questões que\nJoão acertou.\nOs conceitos de João e Felipe foram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-167/statement-01.png"
      ],
      "stem": "ENEM 2024 · Porcentagem",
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
      "id": "porcentagem-enem-2020-167",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma loja de cosméticos colocou à venda\ncinco diferentes tipos de perfume, tendo em estoque na\nloja as mesmas quantidades de cada um deles. O setor\nde controle de estoque encaminhou ao gerente registros\ngráficos descrevendo os preços unitários de cada\nperfume, em real, e a quantidade vendida de cada um\ndeles, em percentual, ocorrida no mês de novembro.\nPreço do perfume por unidade (R$)\n\nPerfume V\n32%\n\nPerfume IV\n29%\nPerfume III\n16%\nPerfume I\n13%\nPerfume II\n10%\nPorcentagem da quantidade vendida de\ncada perfume\n\nDados a chegada do final de ano e o aumento das\nvendas, a gerência pretende aumentar a quantidade\nestocada do perfume do tipo que gerou a maior\narrecadação em espécie, em real, no mês de novembro.\nNessas condições, qual o tipo de perfume que deverá ter\nmaior reposição no estoque?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-167/statement-01.png"
      ],
      "stem": "ENEM 2020 · Porcentagem",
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
      "id": "porcentagem-enem-2020-164",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No Brasil, o tempo necessário para um estudante\nrealizar sua formação até a diplomação em um\ncurso superior, considerando os 9 anos de ensino\nfundamental, os 3 anos do ensino médio e os 4 anos de\ngraduação (tempo médio), é de 16 anos. No entanto,\na realidade dos brasileiros mostra que o tempo médio\nde estudo de pessoas acima de 14 anos é ainda muito\npequeno, conforme apresentado na tabela.\nTempo médio de estudo de pessoas acima de 14 anos\n\nDisponível em: www.ibge.gov.br. Acesso em: 19 dez. 2012 (adaptado).\nConsidere que o incremento no tempo de estudo,\na cada período, para essas pessoas, se mantenha\nconstante até o ano 2050, e que se pretenda chegar ao\npatamar de 70% do tempo necessário à obtenção do\ncurso superior dado anteriormente.\nO ano em que o tempo médio de estudo de pessoas\nacima de 14 anos atingirá o percentual pretendido será",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-164/statement-01.png"
      ],
      "stem": "ENEM 2020 · Porcentagem",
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
      "id": "porcentagem-enem-2024-176",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "medio",
      "difficultyValue": 0.39,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um instituto de pesquisa constatou que, nos últimos\ndez anos, o crescimento populacional de uma cidade foi\nde 135,25%.\nQual é a representação decimal da taxa percentual desse\ncrescimento populacional?",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-176/statement-01.png"
      ],
      "stem": "ENEM 2024 · Porcentagem",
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
      "id": "porcentagem-enem-2017-146",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Raios de luz solar estão atingindo a superfície de\num lago formando um ângulo x com a sua superfície,\nconforme indica a figura.\n\n, sendo k uma constante, e supondo-se que x está entre\n0° e 90°.\n\nx\nQuando x = 30º, a intensidade luminosa se reduz a qual\npercentual de seu valor máximo?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2017 · Porcentagem",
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
      "id": "porcentagem-enem-2024-137",
      "kc": "porcentagem",
      "topic": "Porcentagem",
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
      "stem": "ENEM 2024 · Porcentagem",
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
      "id": "porcentagem-enem-2024-170",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma casa de shows terá um evento cujo custo total\nde produção é de R$ 34 350,00, sendo que comporta\n500 pessoas. O preço do ingresso será de R$ 130,00 e,\nnormalmente, 60% das pessoas adquirem meia-entrada,\npagando R$ 65,00 pelo ingresso. Além do faturamento\nproveniente da venda de ingressos, a casa de shows\nvende, com 60% de lucro, bebidas e petiscos ao público\nno dia do evento.\nApós ter vendido todos os 500 ingressos, constatou-se\nque a quantidade de meias-entradas vendidas superou\nem 50% o que estava previsto, impactando o faturamento\nestimado com a venda de ingressos.\nNo dia do evento, decidiu-se manter o percentual\nde 60% de lucro sobre as bebidas e petiscos, pois todo\no público que comprou ingresso compareceu ao\nshow. Com isso, espera-se ter lucro de R$ 17 000,00\nnesse evento.\nPara que se alcance o lucro esperado, o gasto médio por\npessoa com bebidas e petiscos, em real, deverá ser de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-170/statement-01.png"
      ],
      "stem": "ENEM 2024 · Porcentagem",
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
      "id": "porcentagem-enem-2018-165",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "medio",
      "difficultyValue": 0.55,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2018 · Porcentagem",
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
      "id": "porcentagem-enem-2019-138",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "dificil",
      "difficultyValue": 0.68,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gráfico a seguir mostra a evolução mensal das\nvendas de certo produto de julho a novembro de 2011.\n\nSabe-se que o mês de julho foi o pior momento da\nempresa em 2011 e que o número de unidades vendidas\ndesse produto em dezembro de 2011 foi igual à média\naritmética do número de unidades vendidas nos meses\nde julho a novembro do mesmo ano.\nO gerente de vendas disse, em uma reunião da\ndiretoria, que, se essa redução no número de unidades\nvendidas de novembro para dezembro de 2011 se\nmantivesse constante nos meses subsequentes, as\nvendas só voltariam a ficar piores que julho de 2011\napenas no final de 2012.\nO diretor financeiro rebateu imediatamente esse\nargumento mostrando que, mantida a tendência,\nisso aconteceria já em",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Porcentagem",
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
      "id": "porcentagem-enem-2017-145",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Para realizar a viagem dos sonhos, uma pessoa\nprecisava fazer um empréstimo no valor de R$ 5 000,00.\nPara pagar as prestações, dispõe de, no máximo,\nR$ 400,00 mensais. Para esse valor de empréstimo,\no valor da prestação (P) é calculado em função do\nnúmero de prestações (n) segundo a fórmula\n\nSe necessário, utilize 0,005 como aproximação para\nlog 1,013; 2,602 como aproximação para log 400; 2,525\ncomo aproximação para log 335.\nDe acordo com a fórmula dada, o menor número de\nparcelas cujos valores não comprometem o limite definido\npela pessoa é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2017 · Porcentagem",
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
      "id": "porcentagem-enem-2019-141",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa, que perdeu um objeto pessoal quando\nvisitou uma cidade, pretende divulgar nos meios de\ncomunicação informações a respeito da perda desse\nobjeto e de seu contato para eventual devolução.\nNo entanto, ela lembra que, de acordo com o Art. 1 234\ndo Código Civil, poderá ter que pagar pelas despesas\ndo transporte desse objeto até sua cidade e poderá ter\nque recompensar a pessoa que lhe restituir o objeto\nem, pelo menos, 5% do valor do objeto.\nEla sabe que o custo com transporte será de\num quinto do valor atual do objeto e, como ela tem\nmuito interesse em reavê-lo, pretende ofertar o maior\npercentual possível de recompensa, desde que o\ngasto total com as despesas não ultrapasse o valor\natual do objeto.\nNessas condições, o percentual sobre o valor do objeto,\ndado como recompensa, que ela deverá ofertar é igual a",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Porcentagem",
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
      "id": "porcentagem-enem-2017-144",
      "kc": "porcentagem",
      "topic": "Porcentagem",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um empréstimo foi feito à taxa mensal de i%, usando\njuros compostos, em oito parcelas fixas e iguais a P.\n\nA expressão que corresponde ao valor total pago pela\nquitação do empréstimo é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-144/statement-01.png"
      ],
      "stem": "ENEM 2017 · Porcentagem",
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
  contentSteps: buildContentSteps("porcentagem", "Porcentagem", "como ler o percentual como parte de 100 e decidir se o caso e aumento, desconto ou comparacao", "Exemplo para praticar Porcentagem", "Um produto custa R$ 200 e recebe desconto de 10%. Qual e o novo preco?", "Calcule 10% de 200, que e 20, e subtraia do valor inicial. O novo preco e R$ 180."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
