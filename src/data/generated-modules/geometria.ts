import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-geometria",
  kc: "geometria_plana",
  topic: "Geometria plana",
  questions:   [
    {
      "id": "geometria-enem-2017-147",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "facil",
      "difficultyValue": 0.19,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A imagem apresentada na figura é uma cópia em preto\ne branco da tela quadrada intitulada O peixe, de Marcos\nPinto, que foi colocada em uma parede para exposição e\nfixada nos pontos A e B.\nPor um problema na fixação de um dos pontos, a tela\nse desprendeu, girando rente à parede. Após o giro, ela\nficou posicionada como ilustrado na figura, formando um\nângulo de 45° com a linha do horizonte.",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "90° no sentido horário.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Para recolocar a tela na sua posição original, deve-se\ngirá-la, rente à parede, no menor ângulo possível inferior\na 360°.\nA forma de recolocar a tela na posição original, obedecendo\nao que foi estabelecido, é girando-a em um ângulo de 135° no sentido horário.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2017/matematica/question-147/option-b-01.png"
        },
        {
          "text": "180° no sentido anti-horário.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "270° no sentido anti-horário.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "315° no sentido horário.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano."
    },
    {
      "id": "geometria-enem-2023-159",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "facil",
      "difficultyValue": 0.21,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2023 · Geometria plana",
      "options": [
        {
          "text": "1 9 L₀",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "16 27 L₀",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "32 243 L₀",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "64 729 L₀",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "128 2187 0\nL",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Identificar padrões numéricos ou princípios de contagem."
    },
    {
      "id": "geometria-enem-2021-170",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-170/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-170/statement-02.png"
      ],
      "stem": "ENEM 2021 · Geometria plana",
      "options": [
        {
          "text": "I.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "III.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "IV.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "V.",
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
      "id": "geometria-enem-2017-154",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma rede hoteleira dispõe de cabanas simples na\nilha de Gotland, na Suécia, conforme Figura 1. A estrutura\nde sustentação de cada uma dessas cabanas está\nrepresentada na Figura 2. A ideia é permitir ao hóspede uma\nestada livre de tecnologia, mas conectada com a natureza.\n\nFigura 2\nROMERO, L. Tendências. Superinteressante, n. 315, fev. 2013 (adaptado).\nA forma geométrica da superfície cujas arestas estão\nrepresentadas na Figura 2 é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-154/statement-01.png"
      ],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "tetraedro.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "pirâmide retangular.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "tronco de pirâmide retangular.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "prisma quadrangular reto.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "prisma triangular reto.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Identificar características de figuras planas ou espaciais."
    },
    {
      "id": "geometria-enem-2023-142",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.37,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Sejam a, b e c as medidas dos lados de um triângulo\nretângulo, tendo a como medida da hipotenusa. Esses\nvalores a, b e c são, respectivamente, os diâmetros dos\ncírculos C₁, C₂ e C₃, como apresentados na figura.\n\nc\na\n\nb\n\nObserve que essa construção assegura, pelo teorema\nde Pitágoras, que área (C₁) = área (C₂) + área (C₃).\nUm professor de matemática era conhecedor dessa\nconstrução e, confraternizando com dois amigos em uma\npizzaria onde são vendidas pizzas somente em formato\nde círculo, lançou um desafio: mesmo sem usar um\ninstrumento de medição, poderia afirmar com certeza se\na área do círculo correspondente à pizza que ele pedisse\nera maior, igual ou menor do que a soma das áreas das\npizzas dos dois amigos. Assim, foram pedidas três pizzas.\nO professor as dividiu ao meio e formou um triângulo com\nos diâmetros das pizzas, conforme indicado na figura.\nMeia pizza do amigo 2\nMeia pizza do\namigo 1\nMeia pizza do professor\nde matemática\n\nα\n\nA partir da medida do ângulo a, o professor afirmou\nque a área de sua pizza é maior do que a soma das áreas\ndas outras duas pizzas.\nA área da pizza do professor de matemática é maior do\nque a soma das áreas das outras duas pizzas, pois",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-142/statement-01.png",
        "/enem-generated/enem-2023/matematica/question-142/statement-02.png"
      ],
      "stem": "ENEM 2023 · Geometria plana",
      "options": [
        {
          "text": "0° < a< 90°",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "a₌ 90°",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "90° < a< 180°",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "a₌ 180°",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "180° < a< 360°",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar o resultado de uma medição na construção de um argumento consistente."
    },
    {
      "id": "geometria-enem-2018-179",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.43,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A figura mostra uma praça circular que contém\num chafariz em seu centro e, em seu entorno, um\npasseio. Os círculos que definem a praça e o chafariz\nVmR FRQFrQWULFRV\n\nPraça\nChafariz\nP\na\ns\ns\ne\ni\no\n\nP\na\ns\ns\ne\ni\no\nP\na\ns\ns\ne\ni\no\nP\na\ns\ns\ne\ni\no\n\nO passeio terá seu piso revestido com ladrilhos. Sem\ncondições de calcular os raios, pois o chafariz está cheio,\nXP HQJHQKHLUR IH] D VHJXLQWH PHGLomR HVWLFRX XPD\ntrena tangente ao chafariz, medindo a distância entre\ndois pontos A e BFRQIRUPH D ¿JXUD &RP LVVR REWHYH D\nmedida do segmento de reta AB: 16 m.\n\nDispondo apenas dessa medida, o engenheiro\ncalculou corretamente a medida da área do passeio, em\nmetro quadrado.\nA medida encontrada pelo engenheiro foi",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-179/statement-01.png"
      ],
      "stem": "ENEM 2018 · Geometria plana",
      "options": [
        {
          "text": "S",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "8S",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "S",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "S",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "S",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Resolver situação-problema que envolva conhecimentos geométricos de espaço e forma."
    },
    {
      "id": "geometria-enem-2017-146",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Raios de luz solar estão atingindo a superfície de\num lago formando um ângulo x com a sua superfície,\nconforme indica a figura.\n\n, sendo k uma constante, e supondo-se que x está entre\n0° e 90°.\n\nx\nQuando x = 30º, a intensidade luminosa se reduz a qual\npercentual de seu valor máximo?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2017 · Geometria plana",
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
      "id": "geometria-enem-2020-178",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Azulejo designa peça de cerâmica vitrificada e/ou\nesmaltada usada, sobretudo, no revestimento de paredes. A\norigem das técnicas de fabricação de azulejos é oriental, mas\nsua expansão pela Europa traz consigo uma diversificação\nde estilos, padrões e usos, que podem ser decorativos,\nutilitários e arquitetônicos.\n\nEntre os octógonos e na borda lateral dessa área,\nserá necessária a colocação de 15 azulejos de outros\nformatos para preencher os 15 espaços em branco do\npainel. Uma loja oferece azulejos nos seguintes formatos:\n1 – Triângulo retângulo isósceles;\n2 – Triângulo equilátero;\n3 – Quadrado.\nOs azulejos necessários para o devido preenchimento\ndas áreas em branco desse painel são os de formato",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-178/statement-01.png"
      ],
      "stem": "ENEM 2020 · Geometria plana",
      "options": [
        {
          "text": "1.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 e 2.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 e 3.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2 e 3.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano."
    },
    {
      "id": "geometria-enem-2023-151",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.46,
      "diagnosticWeight": 1.02,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Em janeiro do ano passado, a direção de uma fábrica abriu uma creche para os filhos de seus funcionários, com\n10 salas, cada uma com capacidade para atender 10 crianças a cada ano. As vagas são sorteadas entre os filhos\ndos funcionários inscritos, enquanto os não contemplados pelo sorteio formam uma lista de espera. No ano passado,\na lista de espera teve 400 nomes e, neste ano, esse número cresceu 10%.\nA direção da fábrica realizou uma pesquisa e constatou que a lista de espera para o próximo ano terá a mesma\nquantidade de nomes da lista de espera deste ano. Decidiu, então, construir, ao longo desse ano, novas salas para\na creche, também com capacidade de atendimento para 10 crianças cada, de modo que o número de nomes na lista\nde espera no próximo ano seja 25% menor que o deste ano.\nO número mínimo de salas que deverão ser construídas é\nA\nA 10.\nB\nB 11.\nC\nC 13.\nD\nD 30.\nE\nE 33.\n\n22\nMT • 2º DIA • CADERNO 5 • AMARELO\nO gráfico que melhor representa a variação dessa altura,\nem função do tempo, contado a partir do instante em que\na cadeira da pessoa P se encontra na posição mais alta\nda roda-gigante, é",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Geometria plana",
      "options": [
        {
          "text": "Altura em relação ao solo Tempo\n0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Altura em relação ao solo Tempo\n0",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Altura em relação ao solo Tempo\n0",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Altura em relação ao solo Tempo\n0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Altura em relação ao solo Tempo\n0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 110,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos numéricos."
    },
    {
      "id": "geometria-enem-2024-159",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.46,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma loja de defensivos agrícolas, os preços de\nalguns produtos foram divulgados em um cartaz.\n\nSabe-se que 1 litro de defensivo do Tipo A é suficiente\npara aplicação em 0,5 hectare (ha), enquanto que 1 litro de\ndefensivo do Tipo B é suficiente para aplicação em 0,4 ha.\nUm agricultor precisa comprar, nessa loja, uma quantidade\nde litros de defensivo suficiente para aplicar em uma área\nde 20 ha, além de levar uma máscara para aplicação.\nO valor mínimo, em real, a ser gasto pelo agricultor é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-159/statement-01.png"
      ],
      "stem": "ENEM 2024 · Geometria plana",
      "options": [
        {
          "text": "147,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "150,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "162,50.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "165,75.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "168,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 159 — ENEM 2024 — Matemática"
    },
    {
      "id": "geometria-enem-2019-169",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.5,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um mestre de obras deseja fazer uma laje com\nespessura de 5 cm utilizando concreto usinado,\nconforme as dimensões do projeto dadas na figura.\nO concreto para fazer a laje será fornecido por uma\nusina que utiliza caminhões com capacidades máximas\nde 2 m³, 5 m³ e 10 m³ de concreto.",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-169/statement-01.png",
        "/enem-generated/enem-2019/matematica/question-169/statement-02.png"
      ],
      "stem": "ENEM 2019 · Geometria plana",
      "options": [
        {
          "text": "Dez caminhões com capacidade máxima de 10 m³.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Cinco caminhões com capacidade máxima de 10 m³.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Um caminhão com capacidade máxima de 5 m³.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Dez caminhões com capacidade máxima de 2 m³.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Um caminhão com capacidade máxima de 2 m³.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar o resultado de uma medição na construção de um argumento consistente."
    },
    {
      "id": "geometria-enem-2019-166",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma fábrica de refrigerantes, é necessário\nque se faça periodicamente o controle no processo\nde engarrafamento para evitar que sejam envasadas\ngarrafas fora da especificação do volume escrito no rótulo.\nDiariamente, durante 60 dias, foram anotadas as\nquantidades de garrafas fora dessas especificações.\nO resultado está apresentado no quadro.\nQuantidade de garrafas fora das\nespecificações por dia\nQuantidade\n\nA média diária de garrafas fora das especificações no\nperíodo considerado é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-166/statement-01.png"
      ],
      "stem": "ENEM 2019 · Geometria plana",
      "options": [
        {
          "text": "0,1.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,2.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1,5.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "2,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos."
    },
    {
      "id": "geometria-enem-2020-179",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-179/statement-01.png",
        "/enem-generated/enem-2020/matematica/question-179/statement-02.png"
      ],
      "stem": "ENEM 2020 · Geometria plana",
      "options": [
        {
          "text": "4,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "4,87.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "5,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "5,83.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "6,26.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar proposta de intervenção na realidade utilizando conhecimentos geométricos relacionados a grandezas e medidas."
    },
    {
      "id": "geometria-enem-2021-146",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "% +  J 2\nZ % % ! ' $ !\nformato que se assemelha a um triângulo, com uma abertura\ne uma haste, conforme ilustra a Figura 1.\n\nFigura 2\nFigura 1\n\nUma empresa de brindes promocionais contrata uma\nP ' % % '\n% ( P ' % $ 2 $ % '\nformato de um triângulo equilátero de altura h, conforme\nilustra a Figura 2. Após esse processo, cada peça é\naquecida, deformando os cantos, e cortada em um dos\n#Z $ J * (\n% 2 % % ' $\nforma que o comprimento da barra utilizada seja igual ao\nperímetro do triângulo equilátero representado na Figura 2.\nConsidere 1,7 como valor aproximado para .\nNessas condições, o valor que mais se aproxima da\nmedida do comprimento da barra, em centímetro, é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2021 · Geometria plana",
      "options": [
        {
          "text": "9,07.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "13,60.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "20,40.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "27,18.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "36,24.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Resolver situação-problema que envolva conhecimentos geométricos de espaço e forma."
    },
    {
      "id": "geometria-enem-2023-146",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A foto mostra a construção de uma cisterna destinada\nao armazenamento de água. Uma cisterna como essa, na\nforma de cilindro circular reto com 3 m² de área da base,\nfoi abastecida por um curso-d’água com vazão constante.\nO seu proprietário registrou a altura do nível da água no\ninterior da cisterna durante o abastecimento em diferentes\nmomentos de um mesmo dia, conforme o quadro.\nHorário (h)\nNível da água (m)\n6:00/0,5\n8:00/1,1\n12:00/2,3\n15:00/3,2\n\nDisponível em: www.paraibamix.com. Acesso em: 3 dez. 2012.\nQual foi a vazão, em metro cúbico por hora, do\ncurso-d’água que abasteceu a cisterna?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2023 · Geometria plana",
      "options": [
        {
          "text": "0,3",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "0,5",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,9",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1,8",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2,7",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Resolver situação-problema que envolva medidas de grandezas."
    },
    {
      "id": "geometria-enem-2017-163",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.61,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma desenhista projetista deverá desenhar uma\ntampa de panela em forma circular. Para realizar esse\ndesenho, ela dispõe, no momento, de apenas um\ncompasso, cujo comprimento das hastes é de 10 cm, um\ntransferidor e uma folha de papel com um plano cartesiano.\nPara esboçar o desenho dessa tampa, ela afastou as\nhastes do compasso de forma que o ângulo formado por\nelas fosse de 120°. A ponta seca está representada pelo\nponto C, a ponta do grafite está representada pelo ponto\nB e a cabeça do compasso está representada pelo ponto\nA conforme a figura.\n\ny\n\nx",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-163/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-163/statement-02.png",
        "/enem-generated/enem-2017/matematica/question-163/statement-03.png"
      ],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "Após concluir o desenho, ela o encaminha para o\nsetor de produção. Ao receber o desenho com a indicação\ndo raio da tampa, verificará em qual intervalo este se\nencontra e decidirá o tipo de material a ser utilizado na\nsua fabricação, de acordo com os dados. Tipo de material\nIntervalo de valores do raio (cm) I\n0 < R ≤ 5 II\n5 < R ≤ 10 III\n10 < R ≤ 15 IV\n15 < R ≤ 21 V\n21 < R ≤ 40 Considere 1,7 como aproximação para\n3. O tipo de material a ser utilizado pelo setor de\nprodução será I.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0/3 II.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "III.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "IV.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "V.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano."
    },
    {
      "id": "geometria-enem-2022-148",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "medio",
      "difficultyValue": 0.61,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-148/statement-01.png",
        "/enem-generated/enem-2022/matematica/question-148/statement-02.png"
      ],
      "stem": "ENEM 2022 · Geometria plana",
      "options": [
        {
          "text": "1,52.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,24.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,60.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "6,48.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "7,20.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar proposta de intervenção na realidade utilizando conhecimentos geométricos relacionados a grandezas e medidas."
    },
    {
      "id": "geometria-enem-2018-139",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.65,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "O remo de assento deslizante é um esporte que faz\nuso de um barco e dois remos do mesmo tamanho.\n$ ¿JXUD PRVWUD XPD GDV SRVLo}HV GH XPD WpFQLFD\nchamada afastamento.\n\n'LVSRQtYHO HP ZZZ UHPREUDVLO FRP $FHVVR HP GH] DGDSWDGR\n1HVVD SRVLomR RV GRLV UHPRV VH HQFRQWUDP QR SRQWR\nA H VXDV RXWUDV H[WUHPLGDGHV HVWmR LQGLFDGDV SHORV\npontos B e C. Esses três pontos formam um triângulo\nABC cujo ângulo BÂCWHP PHGLGD GH \nO tipo de triângulo com vértices nos pontos A, B e C, no\nPRPHQWR HP TXH R UHPDGRU HVWi QHVVD SRVLomR p",
      "statementImageUrls": [],
      "stem": "ENEM 2018 · Geometria plana",
      "options": [
        {
          "text": "retângulo escaleno.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "acutângulo escaleno.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "acutângulo isósceles.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "obtusângulo escaleno.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "obtusângulo isósceles.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Identificar características de figuras planas ou espaciais."
    },
    {
      "id": "geometria-enem-2024-163",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O tamanho mínimo que a visão humana é capaz de\nvisualizar sem o uso de equipamento auxiliar é equivalente\na 100 micrômetros (1 micrômetro = 10₋3 milímetros).\nUma estudante pretende visualizar e analisar hemácias\ndo sangue humano, que medem 0,007 mm de diâmetro.\nEla adquiriu um microscópio óptico que tem uma lente\nocular que amplia em 10 vezes a imagem do objeto em\nobservação, e um conjunto de lentes objetivas com estas\ncapacidades de ampliação:\n• lente I: 2 vezes;\n• lente II: 10 vezes;\n• lente III: 15 vezes;\n• lente IV: 1,1 vez;\n• lente V: 1,4 vez.\n\nO funcionamento desse microscópio permite o uso da\nlente ocular sozinha ou a combinação dela com uma\nde suas lentes objetivas, proporcionando, nesse caso,\num aumento de sua capacidade de ampliação final, que é\ndada pelo produto entre as capacidades de ampliação da\nocular e da objetiva.\nEssa estudante pretende selecionar a lente objetiva de\nmenor capacidade de ampliação que permita, na combinação\ncom a ocular, visualizar hemácias do sangue humano.\nA lente objetiva a ser selecionada pela estudante é a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-163/statement-01.png"
      ],
      "stem": "ENEM 2024 · Geometria plana",
      "options": [
        {
          "text": "I.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "III.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "IV.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "V.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 163 — ENEM 2024 — Matemática"
    },
    {
      "id": "geometria-enem-2017-143",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Às 17 h 15 min começa uma forte chuva, que cai\ncom intensidade constante. Uma piscina em forma\nde um paralelepípedo retângulo, que se encontrava\ninicialmente vazia, começa a acumular a água da chuva\ne, às 18 horas, o nível da água em seu interior alcança\n20 cm de altura. Nesse instante, é aberto o registro que\nlibera o escoamento da água por um ralo localizado no\nfundo dessa piscina, cuja vazão é constante. Às 18 h 40 min\na chuva cessa e, nesse exato instante, o nível da água na\npiscina baixou para 15 cm.\nO instante em que a água dessa piscina terminar de\nescoar completamente está compreendido entre",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "19 h 30 min e 20 h 10 min.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "19 h 20 min e 19 h 30 min.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "19 h 10 min e 19 h 20 min.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "19 h e 19 h 10 min.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "18 h 40 min e 19 h.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Resolver situação-problema envolvendo a variação de grandezas, direta ou inversamente proporcionais."
    },
    {
      "id": "geometria-enem-2019-178",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma construtora pretende conectar um reservatório\ncentral (Rc) em formato de um cilindro, com raio interno\nigual a 2 m e altura interna igual a 3,30 m, a quatro\nreservatórios cilíndricos auxiliares (R₁, R₂, R₃ e R₄),\nos quais possuem raios internos e alturas internas\nmedindo 1,5 m.\n\nAs ligações entre o reservatório central e os\nauxiliares são feitas por canos cilíndricos com 0,10 m\nde diâmetro interno e 20 m de comprimento, conectados\npróximos às bases de cada reservatório. Na conexão\nde cada um desses canos com o reservatório central há\nregistros que liberam ou interrompem o fluxo de água.\nNo momento em que o reservatório central está\ncheio e os auxiliares estão vazios, abrem-se os quatro\nregistros e, após algum tempo, as alturas das colunas\nde água nos reservatórios se igualam, assim que cessa\no fluxo de água entre eles, pelo princípio dos vasos\ncomunicantes.\nA medida, em metro, das alturas das colunas de água\nnos reservatórios auxiliares, após cessar o fluxo de\nágua entre eles, é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-178/statement-01.png",
        "/enem-generated/enem-2019/matematica/question-178/statement-02.png"
      ],
      "stem": "ENEM 2019 · Geometria plana",
      "options": [
        {
          "text": "1,44.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,16.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "1,10.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "0,95.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Resolver situação-problema que envolva conhecimentos geométricos de espaço e forma."
    },
    {
      "id": "geometria-enem-2024-155",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um proprietário pretende instalar um sensor de\npresença para a proteção de seu imóvel. O sensor\ndeverá detectar movimentos de objetos e pessoas numa\ndeterminada região plana. A figura ilustra a vista superior\nda área de cobertura (setor circular em azul) de um sensor\ncolocado no ponto S. Essa área depende da medida do\nângulo α, em grau, e do raio R, em metro.\n\nAo aumentar o ângulo αou o raio R aumenta-se a\nárea de cobertura do sensor. Entretanto, quanto maior\nessa área, maior o preço do sensor.\nPara esse fim, há cinco tipos de sensores disponíveis\nno mercado, cada um com as seguintes características:\n• tipo I: α₌ 15° e R = 20 m;\n• tipo II: α₌ 30° e R = 22 m;\n• tipo III: α₌ 40° e R = 12 m;\n• tipo IV: α₌ 60° e R = 16 m;\n• tipo V: α₌ 90° e R = 10 m.\nEsse proprietário pretende adquirir um desses sensores\nque seja capaz de cobrir, no mínimo, uma área de medida\n70 m2, com o menor preço possível.\nUse 3 como valor aproximado para π.\nO proprietário do imóvel deverá adquirir o sensor do tipo",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-155/statement-01.png"
      ],
      "stem": "ENEM 2024 · Geometria plana",
      "options": [
        {
          "text": "I.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "III.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "IV.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "V.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 155 — ENEM 2024 — Matemática"
    },
    {
      "id": "geometria-enem-2018-166",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "8P MRJR SHGDJyJLFR XWLOL]D VH GH XPD LQWHUIDFH\nDOJpEULFR JHRPpWULFD GR VHJXLQWH PRGR RV DOXQRV GHYHP\neliminar os pontos do plano cartesiano dando “tiros”,\nseguindo trajetórias que devem passar pelos pontos\nescolhidos. Para dar os tiros, o aluno deve escrever em\nXPD MDQHOD GR SURJUDPD D HTXDomR FDUWHVLDQD GH XPD\nreta ou de uma circunferência que passa pelos pontos\ne pela origem do sistema de coordenadas. Se o tiro for\nGDGR SRU PHLR GD HTXDomR GD FLUFXQIHUrQFLD FDGD SRQWR\nGLIHUHQWH GD RULJHP TXH IRU DWLQJLGR YDOH SRQWRV 6H\nR WLUR IRU GDGR SRU PHLR GD HTXDomR GH XPD UHWD FDGD\nponto diferente da origem que for atingido vale 1 ponto.\n(P XPD VLWXDomR GH MRJR DLQGD UHVWDP RV VHJXLQWHV\npontos para serem eliminados: A B C\nDHE\n\nPassando pelo ponto ATXDO HTXDomR IRUQHFHULD D PDLRU\nSRQWXDomR\"",
      "statementImageUrls": [],
      "stem": "ENEM 2018 · Geometria plana",
      "options": [
        {
          "text": "x = 0 x",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "y = 0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "x + y = 16",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "x \\ í",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "[ í \\ í = 8",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2018/matematica/question-166/option-e-01.png"
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Utilizar conhecimentos algébricos/geométricos como recurso para a construção de argumentação."
    },
    {
      "id": "geometria-enem-2023-148",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "O triângulo da figura é denominado triângulo mágico.\nNos círculos, escrevem-se os números de 1 a 6, sem\nrepetição, com um número em cada círculo. O objetivo é\ndistribuir os números de forma que as somas dos números\nem cada lado do triângulo sejam iguais.\n\nConsidere que os números colocados nos vértices\ndo triângulo estejam em progressão aritmética de razão\nigual a 2.\nNas condições propostas, quais as possíveis soluções\npara as somas dos números que formam os lados do\ntriângulo?",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Geometria plana",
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
      "id": "geometria-enem-2017-160",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "O fisiologista inglês Archibald Vivian Hill propôs,\nem seus estudos, que a velocidade v de contração de\num músculo ao ser submetido a um peso p é dada pela\nequação (p + a) (v + b) = K, com a, b e K constantes.\nUm fisioterapeuta, com o intuito de maximizar o efeito\nbenéfico dos exercícios que recomendaria a um de seus\npacientes, quis estudar essa equação e a classificou\ndesta forma:\nTipo de curva\nSemirreta oblíqua\nSemirreta horizontal\nRamo de parábola\nArco de circunferência\nRamo de hipérbole\nO fisioterapeuta analisou a dependência entre v e p\nna equação de Hill e a classificou de acordo com sua\nrepresentação geométrica no plano cartesiano, utilizando\no par de coordenadas (p ; v). Admita que K > 0.\nDisponível em: http://rspb.royalsocietypublishing.org. Acesso em: 14 jul. 2015 (adaptado).\nO gráfico da equação que o fisioterapeuta utilizou para\nmaximizar o efeito dos exercícios é do tipo",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "semirreta oblíqua.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "semirreta horizontal.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "ramo de parábola.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "arco de circunferência.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "ramo de hipérbole.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Utilizar conhecimentos algébricos/geométricos como recurso para a construção de argumentação."
    },
    {
      "id": "geometria-enem-2020-145",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um processo de aeração, que consiste na introdução\nde ar num líquido, acontece do seguinte modo: uma\nbomba B retira o líquido de um tanque T1 e o faz passar\npelo aerador A1, que aumenta o volume do líquido em\n15%, e em seguida pelo aerador A2, ganhando novo\naumento de volume de 10%. Ao final, ele fica armazenado\nnum tanque T2, de acordo com a figura.",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2020 · Geometria plana",
      "options": [
        {
          "text": "y = 1,265x",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Os tanques T1 e T2 são prismas retos de bases retangulares, sendo que a base de T1 tem comprimento c e largura L, e a base de T2 tem comprimento c 2 e largura 2L. Disponível em: www.dec.ufcg.edu.br. Acesso em: 21 abr. 2015. A equação que relaciona as medidas das alturas y e x é\ndada por y = 1,250x",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-145/option-b-01.png"
        },
        {
          "text": "y = 1,150x",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "y = 1,125x",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "y = x",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Identificar representações algébricas que expressem a relação entre grandezas."
    },
    {
      "id": "geometria-enem-2017-138",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.83,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-138/statement-01.png"
      ],
      "stem": "ENEM 2017 · Geometria plana",
      "options": [
        {
          "text": "1,20.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,90.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,60.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "0,40.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,30.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos numéricos."
    },
    {
      "id": "geometria-enem-2024-171",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.85,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Para obter um sólido de revolução (rotação de 360°\nem torno de um eixo fixo), uma professora realizou as\nseguintes etapas:\n• recortou o trapézio retângulo PQRS de um\nmaterial rígido;\n• afixou o lado PS do trapézio em uma vareta fixa\nretilínea (eixo de rotação);\n• girou o trapézio 360° em torno da vareta e obteve\num sólido de revolução.\nObserve a figura que apresenta o trapézio afixado na\nvareta e o sentido de giro.\n\nO sólido obtido foi um(a)",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-171/statement-01.png"
      ],
      "stem": "ENEM 2024 · Geometria plana",
      "options": [
        {
          "text": "cone.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "cilindro.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "pirâmide.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "tronco de cone.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "tronco de pirâmide.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 171 — ENEM 2024 — Matemática"
    },
    {
      "id": "geometria-enem-2024-151",
      "kc": "geometria_plana",
      "topic": "Geometria plana",
      "difficulty": "dificil",
      "difficultyValue": 0.9,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma indústria faz uma parceria com uma distribuidora\nde sucos para lançar no mercado dois tipos de\nembalagens. Para a fabricação dessas embalagens,\na indústria dispõe de folhas de alumínio retangulares,\nde dimensões 10 cm por 20 cm. Cada uma dessas\nfolhas é utilizada para formar a superfície lateral da\nembalagem, em formato de cilindro circular reto, que\nposteriormente recebe fundo e tampa circulares. A figura\nilustra, dependendo de qual das duas extensões será\nutilizada como altura, as duas opções para formar a\npossível embalagem.\n\nDentre essas duas embalagens, a de maior capacidade\napresentará volume, em centímetro cúbico, igual a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-151/statement-01.png"
      ],
      "stem": "ENEM 2024 · Geometria plana",
      "options": [
        {
          "text": "4 000 π",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2 000 π",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "4 000 π",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1000 π",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "500 π",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 151 — ENEM 2024 — Matemática"
    }
  ],
  contentSteps: buildContentSteps("geometria", "Geometria plana", "como identificar figura, medida pedida e formula antes de operar", "Exemplo para praticar Geometria plana", "Qual e o perimetro de um retangulo de lados 4 cm e 7 cm?", "Some todos os lados: 2 x (4 + 7) = 22 cm. Antes de calcular, confirme se a pergunta e perimetro ou area."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
