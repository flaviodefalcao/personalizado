import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-area-volume",
  kc: "area_volume",
  topic: "Area e volume",
  questions:   [
    {
      "id": "area-volume-enem-2021-170",
      "kc": "area_volume",
      "topic": "Area e volume",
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
      "stem": "ENEM 2021 · Area e volume",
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
      "id": "area-volume-enem-2023-151",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "medio",
      "difficultyValue": 0.46,
      "diagnosticWeight": 1.02,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Em janeiro do ano passado, a direção de uma fábrica abriu uma creche para os filhos de seus funcionários, com\n10 salas, cada uma com capacidade para atender 10 crianças a cada ano. As vagas são sorteadas entre os filhos\ndos funcionários inscritos, enquanto os não contemplados pelo sorteio formam uma lista de espera. No ano passado,\na lista de espera teve 400 nomes e, neste ano, esse número cresceu 10%.\nA direção da fábrica realizou uma pesquisa e constatou que a lista de espera para o próximo ano terá a mesma\nquantidade de nomes da lista de espera deste ano. Decidiu, então, construir, ao longo desse ano, novas salas para\na creche, também com capacidade de atendimento para 10 crianças cada, de modo que o número de nomes na lista\nde espera no próximo ano seja 25% menor que o deste ano.\nO número mínimo de salas que deverão ser construídas é\nA\nA 10.\nB\nB 11.\nC\nC 13.\nD\nD 30.\nE\nE 33.\n\n22\nMT • 2º DIA • CADERNO 5 • AMARELO\nO gráfico que melhor representa a variação dessa altura,\nem função do tempo, contado a partir do instante em que\na cadeira da pessoa P se encontra na posição mais alta\nda roda-gigante, é",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Area e volume",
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
      "id": "area-volume-enem-2024-159",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "medio",
      "difficultyValue": 0.46,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma loja de defensivos agrícolas, os preços de\nalguns produtos foram divulgados em um cartaz.\n\nSabe-se que 1 litro de defensivo do Tipo A é suficiente\npara aplicação em 0,5 hectare (ha), enquanto que 1 litro de\ndefensivo do Tipo B é suficiente para aplicação em 0,4 ha.\nUm agricultor precisa comprar, nessa loja, uma quantidade\nde litros de defensivo suficiente para aplicar em uma área\nde 20 ha, além de levar uma máscara para aplicação.\nO valor mínimo, em real, a ser gasto pelo agricultor é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-159/statement-01.png"
      ],
      "stem": "ENEM 2024 · Area e volume",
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
      "id": "area-volume-enem-2019-169",
      "kc": "area_volume",
      "topic": "Area e volume",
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
      "stem": "ENEM 2019 · Area e volume",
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
      "id": "area-volume-enem-2019-166",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma fábrica de refrigerantes, é necessário\nque se faça periodicamente o controle no processo\nde engarrafamento para evitar que sejam envasadas\ngarrafas fora da especificação do volume escrito no rótulo.\nDiariamente, durante 60 dias, foram anotadas as\nquantidades de garrafas fora dessas especificações.\nO resultado está apresentado no quadro.\nQuantidade de garrafas fora das\nespecificações por dia\nQuantidade\n\nA média diária de garrafas fora das especificações no\nperíodo considerado é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-166/statement-01.png"
      ],
      "stem": "ENEM 2019 · Area e volume",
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
      "id": "area-volume-enem-2023-146",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A foto mostra a construção de uma cisterna destinada\nao armazenamento de água. Uma cisterna como essa, na\nforma de cilindro circular reto com 3 m² de área da base,\nfoi abastecida por um curso-d’água com vazão constante.\nO seu proprietário registrou a altura do nível da água no\ninterior da cisterna durante o abastecimento em diferentes\nmomentos de um mesmo dia, conforme o quadro.\nHorário (h)\nNível da água (m)\n6:00/0,5\n8:00/1,1\n12:00/2,3\n15:00/3,2\n\nDisponível em: www.paraibamix.com. Acesso em: 3 dez. 2012.\nQual foi a vazão, em metro cúbico por hora, do\ncurso-d’água que abasteceu a cisterna?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2023 · Area e volume",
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
      "id": "area-volume-enem-2022-148",
      "kc": "area_volume",
      "topic": "Area e volume",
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
      "stem": "ENEM 2022 · Area e volume",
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
      "id": "area-volume-enem-2024-163",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O tamanho mínimo que a visão humana é capaz de\nvisualizar sem o uso de equipamento auxiliar é equivalente\na 100 micrômetros (1 micrômetro = 10₋3 milímetros).\nUma estudante pretende visualizar e analisar hemácias\ndo sangue humano, que medem 0,007 mm de diâmetro.\nEla adquiriu um microscópio óptico que tem uma lente\nocular que amplia em 10 vezes a imagem do objeto em\nobservação, e um conjunto de lentes objetivas com estas\ncapacidades de ampliação:\n• lente I: 2 vezes;\n• lente II: 10 vezes;\n• lente III: 15 vezes;\n• lente IV: 1,1 vez;\n• lente V: 1,4 vez.\n\nO funcionamento desse microscópio permite o uso da\nlente ocular sozinha ou a combinação dela com uma\nde suas lentes objetivas, proporcionando, nesse caso,\num aumento de sua capacidade de ampliação final, que é\ndada pelo produto entre as capacidades de ampliação da\nocular e da objetiva.\nEssa estudante pretende selecionar a lente objetiva de\nmenor capacidade de ampliação que permita, na combinação\ncom a ocular, visualizar hemácias do sangue humano.\nA lente objetiva a ser selecionada pela estudante é a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-163/statement-01.png"
      ],
      "stem": "ENEM 2024 · Area e volume",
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
      "id": "area-volume-enem-2017-143",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Às 17 h 15 min começa uma forte chuva, que cai\ncom intensidade constante. Uma piscina em forma\nde um paralelepípedo retângulo, que se encontrava\ninicialmente vazia, começa a acumular a água da chuva\ne, às 18 horas, o nível da água em seu interior alcança\n20 cm de altura. Nesse instante, é aberto o registro que\nlibera o escoamento da água por um ralo localizado no\nfundo dessa piscina, cuja vazão é constante. Às 18 h 40 min\na chuva cessa e, nesse exato instante, o nível da água na\npiscina baixou para 15 cm.\nO instante em que a água dessa piscina terminar de\nescoar completamente está compreendido entre",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Area e volume",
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
      "id": "area-volume-enem-2019-178",
      "kc": "area_volume",
      "topic": "Area e volume",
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
      "stem": "ENEM 2019 · Area e volume",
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
      "id": "area-volume-enem-2020-145",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um processo de aeração, que consiste na introdução\nde ar num líquido, acontece do seguinte modo: uma\nbomba B retira o líquido de um tanque T1 e o faz passar\npelo aerador A1, que aumenta o volume do líquido em\n15%, e em seguida pelo aerador A2, ganhando novo\naumento de volume de 10%. Ao final, ele fica armazenado\nnum tanque T2, de acordo com a figura.",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2020 · Area e volume",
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
      "id": "area-volume-enem-2017-138",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "dificil",
      "difficultyValue": 0.83,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-138/statement-01.png"
      ],
      "stem": "ENEM 2017 · Area e volume",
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
      "id": "area-volume-enem-2024-151",
      "kc": "area_volume",
      "topic": "Area e volume",
      "difficulty": "dificil",
      "difficultyValue": 0.9,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma indústria faz uma parceria com uma distribuidora\nde sucos para lançar no mercado dois tipos de\nembalagens. Para a fabricação dessas embalagens,\na indústria dispõe de folhas de alumínio retangulares,\nde dimensões 10 cm por 20 cm. Cada uma dessas\nfolhas é utilizada para formar a superfície lateral da\nembalagem, em formato de cilindro circular reto, que\nposteriormente recebe fundo e tampa circulares. A figura\nilustra, dependendo de qual das duas extensões será\nutilizada como altura, as duas opções para formar a\npossível embalagem.\n\nDentre essas duas embalagens, a de maior capacidade\napresentará volume, em centímetro cúbico, igual a",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-151/statement-01.png"
      ],
      "stem": "ENEM 2024 · Area e volume",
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
  contentSteps: buildContentSteps("area-volume", "Area e volume", "como relacionar area da base, altura e unidade cubica em volume", "Exemplo para praticar Area e volume", "Um bloco retangular mede 2 x 3 x 4. Qual e o volume?", "Multiplique as tres dimensoes: 2 x 3 x 4 = 24 unidades cubicas. O volume sempre mede o espaco ocupado."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
