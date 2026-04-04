import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-perimetro-area",
  kc: "perimetro_area",
  topic: "Perimetro e area",
  questions:   [
    {
      "id": "perimetro-area-enem-2023-159",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "facil",
      "difficultyValue": 0.21,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2023 · Perimetro e area",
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
      "id": "perimetro-area-enem-2017-154",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma rede hoteleira dispõe de cabanas simples na\nilha de Gotland, na Suécia, conforme Figura 1. A estrutura\nde sustentação de cada uma dessas cabanas está\nrepresentada na Figura 2. A ideia é permitir ao hóspede uma\nestada livre de tecnologia, mas conectada com a natureza.\n\nFigura 2\nROMERO, L. Tendências. Superinteressante, n. 315, fev. 2013 (adaptado).\nA forma geométrica da superfície cujas arestas estão\nrepresentadas na Figura 2 é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-154/statement-01.png"
      ],
      "stem": "ENEM 2017 · Perimetro e area",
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
      "id": "perimetro-area-enem-2023-142",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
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
      "stem": "ENEM 2023 · Perimetro e area",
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
      "id": "perimetro-area-enem-2018-179",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "medio",
      "difficultyValue": 0.43,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A figura mostra uma praça circular que contém\num chafariz em seu centro e, em seu entorno, um\npasseio. Os círculos que definem a praça e o chafariz\nVmR FRQFrQWULFRV\n\nPraça\nChafariz\nP\na\ns\ns\ne\ni\no\n\nP\na\ns\ns\ne\ni\no\nP\na\ns\ns\ne\ni\no\nP\na\ns\ns\ne\ni\no\n\nO passeio terá seu piso revestido com ladrilhos. Sem\ncondições de calcular os raios, pois o chafariz está cheio,\nXP HQJHQKHLUR IH] D VHJXLQWH PHGLomR HVWLFRX XPD\ntrena tangente ao chafariz, medindo a distância entre\ndois pontos A e BFRQIRUPH D ¿JXUD &RP LVVR REWHYH D\nmedida do segmento de reta AB: 16 m.\n\nDispondo apenas dessa medida, o engenheiro\ncalculou corretamente a medida da área do passeio, em\nmetro quadrado.\nA medida encontrada pelo engenheiro foi",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-179/statement-01.png"
      ],
      "stem": "ENEM 2018 · Perimetro e area",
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
      "id": "perimetro-area-enem-2017-146",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Raios de luz solar estão atingindo a superfície de\num lago formando um ângulo x com a sua superfície,\nconforme indica a figura.\n\n, sendo k uma constante, e supondo-se que x está entre\n0° e 90°.\n\nx\nQuando x = 30º, a intensidade luminosa se reduz a qual\npercentual de seu valor máximo?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2017 · Perimetro e area",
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
      "id": "perimetro-area-enem-2021-146",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "% +  J 2\nZ % % ! ' $ !\nformato que se assemelha a um triângulo, com uma abertura\ne uma haste, conforme ilustra a Figura 1.\n\nFigura 2\nFigura 1\n\nUma empresa de brindes promocionais contrata uma\nP ' % % '\n% ( P ' % $ 2 $ % '\nformato de um triângulo equilátero de altura h, conforme\nilustra a Figura 2. Após esse processo, cada peça é\naquecida, deformando os cantos, e cortada em um dos\n#Z $ J * (\n% 2 % % ' $\nforma que o comprimento da barra utilizada seja igual ao\nperímetro do triângulo equilátero representado na Figura 2.\nConsidere 1,7 como valor aproximado para .\nNessas condições, o valor que mais se aproxima da\nmedida do comprimento da barra, em centímetro, é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2021 · Perimetro e area",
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
      "id": "perimetro-area-enem-2024-155",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um proprietário pretende instalar um sensor de\npresença para a proteção de seu imóvel. O sensor\ndeverá detectar movimentos de objetos e pessoas numa\ndeterminada região plana. A figura ilustra a vista superior\nda área de cobertura (setor circular em azul) de um sensor\ncolocado no ponto S. Essa área depende da medida do\nângulo α, em grau, e do raio R, em metro.\n\nAo aumentar o ângulo αou o raio R aumenta-se a\nárea de cobertura do sensor. Entretanto, quanto maior\nessa área, maior o preço do sensor.\nPara esse fim, há cinco tipos de sensores disponíveis\nno mercado, cada um com as seguintes características:\n• tipo I: α₌ 15° e R = 20 m;\n• tipo II: α₌ 30° e R = 22 m;\n• tipo III: α₌ 40° e R = 12 m;\n• tipo IV: α₌ 60° e R = 16 m;\n• tipo V: α₌ 90° e R = 10 m.\nEsse proprietário pretende adquirir um desses sensores\nque seja capaz de cobrir, no mínimo, uma área de medida\n70 m2, com o menor preço possível.\nUse 3 como valor aproximado para π.\nO proprietário do imóvel deverá adquirir o sensor do tipo",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-155/statement-01.png"
      ],
      "stem": "ENEM 2024 · Perimetro e area",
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
      "id": "perimetro-area-enem-2024-151",
      "kc": "perimetro_area",
      "topic": "Perimetro e area",
      "difficulty": "dificil",
      "difficultyValue": 0.9,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma indústria faz uma parceria com uma distribuidora\nde sucos para lançar no mercado dois tipos de\nembalagens. Para a fabricação dessas embalagens,\na indústria dispõe de folhas de alumínio retangulares,\nde dimensões 10 cm por 20 cm. Cada uma dessas\nfolhas é utilizada para formar a superfície lateral da\nembalagem, em formato de cilindro circular reto, que\nposteriormente recebe fundo e tampa circulares. A figura\nilustra, dependendo de qual das duas extensões será\nutilizada como altura, as duas opções para formar a\npossível embalagem.\n\nDentre essas duas embalagens, a de maior capacidade\napresentará volume, em centímetro cúbico, igual a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-151/statement-01.png"
      ],
      "stem": "ENEM 2024 · Perimetro e area",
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
  contentSteps: buildContentSteps("perimetro-area", "Perimetro e area", "como diferenciar contorno de superficie e escolher a formula certa", "Exemplo para praticar Perimetro e area", "Um retangulo tem base 8 e altura 5. Qual e sua area?", "Area de retangulo e base x altura. Logo 8 x 5 = 40 unidades quadradas."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
