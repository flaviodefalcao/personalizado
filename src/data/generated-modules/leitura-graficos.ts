import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-leitura-graficos",
  kc: "leitura_graficos",
  topic: "Leitura de graficos",
  questions:   [
    {
      "id": "leitura-graficos-enem-2017-141",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Como não são adeptos da prática de esportes, um\ngrupo de amigos resolveu fazer um torneio de futebol\nutilizando videogame. Decidiram que cada jogador joga\numa única vez com cada um dos outros jogadores.\nO campeão será aquele que conseguir o maior número de\npontos. Observaram que o número de partidas jogadas\ndepende do número de jogadores, como mostra o quadro:\n\nSe a quantidade de jogadores for 8, quantas partidas\nserão realizadas?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-141/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "64",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "56",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "49",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "36",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "28",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar informações expressas em gráficos ou tabelas para fazer inferências."
    },
    {
      "id": "leitura-graficos-enem-2018-156",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-156/statement-01.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-02.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-03.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-04.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-05.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-06.png",
        "/enem-generated/enem-2018/matematica/question-156/statement-07.png"
      ],
      "stem": "ENEM 2018 · Leitura de graficos",
      "options": [
        {
          "text": "Edu.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Dani.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Caio.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Bia.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Ana.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2018/matematica/question-156/option-e-01.png"
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    },
    {
      "id": "leitura-graficos-enem-2019-153",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-153/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "150.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "450.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "550.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "700.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "800.",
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
      "id": "leitura-graficos-enem-2022-164",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-164/statement-01.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-02.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-03.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-04.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-05.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-06.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-07.png",
        "/enem-generated/enem-2022/matematica/question-164/statement-08.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "74,23.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "74,51.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "75,07.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "75,23.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "78,49.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar informações expressas em gráficos ou tabelas para fazer inferências."
    },
    {
      "id": "leitura-graficos-enem-2017-159",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Três alunos, X, Y e Z, estão matriculados em um curso\nde inglês. Para avaliar esses alunos, o professor optou por\nfazer cinco provas. Para que seja aprovado nesse curso,\no aluno deverá ter a média aritmética das notas das cinco\nprovas maior ou igual a 6. Na tabela, estão dispostas as\nnotas que cada aluno tirou em cada prova.\n\nCom base nos dados da tabela e nas informações dadas,\nficará(ão) reprovado(s)",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "apenas o aluno Y.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "apenas o aluno Z.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "apenas os alunos X e Y.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "apenas os alunos X e Z.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "os alunos X, Y e Z.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar conhecimentos de estatística e probabilidade como recurso para a construção de argumentação."
    },
    {
      "id": "leitura-graficos-enem-2022-168",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma instituição de ensino superior ofereceu vagas\nem um processo seletivo de acesso a seus cursos.\nFinalizadas as inscrições, foi divulgada a relação do\nnúmero de candidatos por vaga em cada um dos cursos\noferecidos. Esses dados são apresentados no quadro.\n\nQual foi o número total de candidatos inscritos nesse\nprocesso seletivo?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-168/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "200",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "400",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 200",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 235",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "7 200",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    },
    {
      "id": "leitura-graficos-enem-2022-146",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.15,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa precisa contratar um operário para\nfazer um serviço em sua casa. Para isso, ela postou um\nanúncio em uma rede social.\nCinco pessoas responderam informando preços por\nhora trabalhada, gasto diário com transporte e tempo\nnecessário para conclusão do serviço, conforme valores\napresentados no quadro.\n\nSe a pessoa pretende gastar o mínimo possível com essa\ncontratação, irá contratar o operário",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "I.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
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
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "V.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "leitura-graficos-enem-2017-136",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.17,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os congestionamentos de trânsito constituem um\nproblema que aflige, todos os dias, milhares de motoristas\nbrasileiros. O gráfico ilustra a situação, representando, ao\nlongo de um intervalo definido de tempo, a variação da\nvelocidade de um veículo durante um congestionamento.\nVelocidade\n\nQuantos minutos o veículo permaneceu imóvel ao longo\ndo intervalo de tempo total analisado?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-136/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "4",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "3",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2019-172",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.17,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os alunos de uma turma escolar foram divididos em\ndois grupos. Um grupo jogaria basquete, enquanto o\noutro jogaria futebol. Sabe-se que o grupo de basquete\né formado pelos alunos mais altos da classe e tem\numa pessoa a mais do que o grupo de futebol. A tabela\nseguinte apresenta informações sobre as alturas dos\nalunos da turma.\n\nOs alunos P, J, F e M medem, respectivamente,\n1,65 m, 1,66 m, 1,67 m e 1,68 m, e as suas alturas não\nsão iguais a de nenhum outro colega da sala.\nSegundo essas informações, argumenta-se que os\nalunos P, J, F e M jogaram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-172/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "basquete, basquete, basquete, basquete.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "futebol, basquete, basquete, basquete.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "futebol, futebol, basquete, basquete.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "futebol, futebol, futebol, basquete.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "futebol, futebol, futebol, futebol.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar conhecimentos de estatística e probabilidade como recurso para a construção de argumentação."
    },
    {
      "id": "leitura-graficos-enem-2017-147",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.19,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A imagem apresentada na figura é uma cópia em preto\ne branco da tela quadrada intitulada O peixe, de Marcos\nPinto, que foi colocada em uma parede para exposição e\nfixada nos pontos A e B.\nPor um problema na fixação de um dos pontos, a tela\nse desprendeu, girando rente à parede. Após o giro, ela\nficou posicionada como ilustrado na figura, formando um\nângulo de 45° com a linha do horizonte.",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2019-147",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.19,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os exercícios físicos são recomendados para o\nbom funcionamento do organismo, pois aceleram o\nmetabolismo e, em consequência, elevam o consumo\nde calorias. No gráfico, estão registrados os valores\ncalóricos, em kcal, gastos em cinco diferentes atividades\nfísicas, em função do tempo dedicado às atividades,\ncontado em minuto.\n\n(kcal)\n\nII\nIII\nIV\nV\n\nQual dessas atividades físicas proporciona o maior\nconsumo de quilocalorias por minuto?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-147/statement-01.png",
        "/enem-generated/enem-2019/matematica/question-147/statement-02.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "I",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "III",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "IV",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "V",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2023-162",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.19,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um investidor iniciante observou o gráfico que\napresenta a evolução dos valores de duas criptomoedas\nA e B em relação ao tempo.\nCriptomoeda B\n(milhar de real)\n\nEm quantos desses instantes a criptomoeda A estava\nmais valorizada do que a criptomoeda B?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-162/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de graficos",
      "options": [
        {
          "text": "3",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "4",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "6",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "9",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2017-174",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Neste modelo de termômetro, os filetes na cor preta\nregistram as temperaturas mínima e máxima do dia anterior\ne os filetes na cor cinza registram a temperatura ambiente\natual, ou seja, no momento da leitura do termômetro.\n\nPor isso ele tem duas colunas. Na da esquerda, os\nnúmeros estão em ordem crescente, de cima para baixo,\nde -30 °C até 50 °C. Na coluna da direita, os números\nestão ordenados de forma crescente, de baixo para cima,\nde -30 °C até 50 °C.\nA leitura é feita da seguinte maneira:\n• a temperatura mínima é indicada pelo nível inferior\ndo filete preto na coluna da esquerda;\n• a temperatura máxima é indicada pelo nível inferior\ndo filete preto na coluna da direita;\n• a temperatura atual é indicada pelo nível superior\ndos filetes cinza nas duas colunas.\nDisponível em: www.if.ufrgs.br. Acesso em: 28 ago. 2014 (adaptado).\nQual é a temperatura máxima mais aproximada registrada\nnesse termômetro?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-174/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-174/statement-02.png",
        "/enem-generated/enem-2017/matematica/question-174/statement-03.png",
        "/enem-generated/enem-2017/matematica/question-174/statement-04.png",
        "/enem-generated/enem-2017/matematica/question-174/statement-05.png",
        "/enem-generated/enem-2017/matematica/question-174/statement-06.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "5 °C",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7 °C",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "13 °C",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "15 °C",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "19 °C",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Reconhecer, no contexto social, diferentes significados e representações dos números e operações - naturais, inteiros, racionais ou reais."
    },
    {
      "id": "leitura-graficos-enem-2020-167",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma loja de cosméticos colocou à venda\ncinco diferentes tipos de perfume, tendo em estoque na\nloja as mesmas quantidades de cada um deles. O setor\nde controle de estoque encaminhou ao gerente registros\ngráficos descrevendo os preços unitários de cada\nperfume, em real, e a quantidade vendida de cada um\ndeles, em percentual, ocorrida no mês de novembro.\nPreço do perfume por unidade (R$)\n\nPerfume V\n32%\n\nPerfume IV\n29%\nPerfume III\n16%\nPerfume I\n13%\nPerfume II\n10%\nPorcentagem da quantidade vendida de\ncada perfume\n\nDados a chegada do final de ano e o aumento das\nvendas, a gerência pretende aumentar a quantidade\nestocada do perfume do tipo que gerou a maior\narrecadação em espécie, em real, no mês de novembro.\nNessas condições, qual o tipo de perfume que deverá ter\nmaior reposição no estoque?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-167/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2021-170",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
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
      "stem": "ENEM 2021 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2023-165",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os 100 funcionários de uma empresa estão\ndistribuídos em dois setores: Produção e Administração.\nOs funcionários de um mesmo setor recebem salários\ncom valores iguais. O quadro apresenta a quantidade de\nfuncionários por setor e seus respectivos salários.\n\nA média dos salários dos 100 funcionários dessa\nempresa, em real, é",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de graficos",
      "options": [
        {
          "text": "2 000,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2 500,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3 250,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "4 500,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "9 000,00.",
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
      "id": "leitura-graficos-enem-2024-168",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Três grandezas (I, II e III) se relacionam entre si.\nOs gráficos a seguir, formados por segmentos de reta,\ndescrevem as relações de dependência existentes entre\nas grandezas I e II, e entre as grandezas II e III.\n\nO valor máximo assumido pela grandeza III, quando a\ngrandeza I varia de 1 a 3, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-168/statement-01.png",
        "/enem-generated/enem-2024/math/question-168/statement-02.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "1,0.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2,5.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,5.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "4,0. *020125AM28*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Questão 168 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2017-155",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A figura ilustra uma partida de Campo Minado, o jogo\npresente em praticamente todo computador pessoal.\nQuatro quadrados em um tabuleiro 16 × 16 foram abertos,\ne os números em suas faces indicam quantos dos seus\n8 vizinhos contêm minas (a serem evitadas). O número\n40 no canto inferior direito é o número total de minas no\ntabuleiro, cujas posições foram escolhidas ao acaso, de\nforma uniforme, antes de se abrir qualquer quadrado.\n\nEm sua próxima jogada, o jogador deve escolher\ndentre os quadrados marcados com as letras P, Q, R, S\ne T um para abrir, sendo que deve escolher aquele com a\nmenor probabilidade de conter uma mina.\nO jogador deverá abrir o quadrado marcado com a letra",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-155/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "P.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Q.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "R.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "S.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "T.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Utilizar conhecimentos de estatística e probabilidade como recurso para a construção de argumentação."
    },
    {
      "id": "leitura-graficos-enem-2020-164",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No Brasil, o tempo necessário para um estudante\nrealizar sua formação até a diplomação em um\ncurso superior, considerando os 9 anos de ensino\nfundamental, os 3 anos do ensino médio e os 4 anos de\ngraduação (tempo médio), é de 16 anos. No entanto,\na realidade dos brasileiros mostra que o tempo médio\nde estudo de pessoas acima de 14 anos é ainda muito\npequeno, conforme apresentado na tabela.\nTempo médio de estudo de pessoas acima de 14 anos\n\nDisponível em: www.ibge.gov.br. Acesso em: 19 dez. 2012 (adaptado).\nConsidere que o incremento no tempo de estudo,\na cada período, para essas pessoas, se mantenha\nconstante até o ano 2050, e que se pretenda chegar ao\npatamar de 70% do tempo necessário à obtenção do\ncurso superior dado anteriormente.\nO ano em que o tempo médio de estudo de pessoas\nacima de 14 anos atingirá o percentual pretendido será",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-164/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2022-139",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma competição de velocidade, diz-se que há uma\nultrapassagem quando um veículo que está atrás de outro\npassa à sua frente, com ambos se deslocando no mesmo\nsentido. Considere uma competição automobilística entre\ncinco carros em uma pista com 100 m de comprimento,\nonde todos largam no mesmo instante e da mesma linha.\nO gráfico mostra a variação da distância percorrida por cada\nveículo, em função do tempo, durante toda a competição.\n\nDistância (m)\n\nQual o número de ultrapassagens, após o início da\ncompetição, efetuadas pelo veículo que chegou em\núltimo lugar?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-139/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "0",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "3",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2024-140",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.32,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Para melhorar o fluxo de ônibus em uma avenida que\ntem dois semáforos, a prefeitura reduzirá o tempo em\nque cada sinal ficará vermelho, que atualmente é de 15\nsegundos a cada 60 segundos. Admita que o instante de\nchegada de um ônibus a cada semáforo é aleatório.\nO engenheiro de tráfego da prefeitura calculou a\nprobabilidade de um ônibus encontrar cada um deles\nvermelho, obtendo 15/60\n. A partir daí, estabeleceu uma\nmesma redução na quantidade do tempo, em segundo,\nem que cada sinal ficará vermelho, de maneira que\na probabilidade de um ônibus encontrar ambos os\n\nconsiderando os eventos independentes.\nPara isso, a redução do tempo em que o sinal ficará\nvermelho, em segundo, estabelecida pelo engenheiro foi de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-140/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "1,35.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3,00.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "9,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "12,60.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "13,80.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Questão 140 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2020-136",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um administrador resolve estudar o lucro de sua empresa e, para isso, traça o gráfico da receita e do custo de\nprodução de seus itens, em real, em função da quantidade de itens produzidos.\n\nReceita\nCusto\n\nQuantidade de\nitens produzidos\nR$\n\nO lucro é determinado pela diferença: Receita – Custo.\nO gráfico que representa o lucro dessa empresa, em função da quantidade de itens produzidos, é",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-136/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de graficos",
      "options": [
        {
          "text": "R$",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-136/option-a-01.png"
        },
        {
          "text": "R$ −5 −10\n−15 −20 −25",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-136/option-b-01.png"
        },
        {
          "text": "R$",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-136/option-c-01.png"
        },
        {
          "text": "R$",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-136/option-d-01.png"
        },
        {
          "text": "R$",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional.",
          "imageUrl": "/enem-generated/enem-2020/matematica/question-136/option-e-01.png"
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2021-169",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O quadro apresenta o número de terremotos de magnitude maior ou igual a 7, na escala Richter, ocorridos\nem nosso planeta nos anos de 2000 a 2011.\n\n% G# 2 I + % I]] +  ( J (J #] +  ]!  ] ¼/ 2 (%+%( I { J ( ~}{~ _ % k(\nUm pesquisador acredita que a mediana representa bem o número anual típico de terremotos em um período.\nSegundo esse pesquisador, o número anual típico de terremotos de magnitude maior ou igual a 7 é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-169/statement-01.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2024-152",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "facil",
      "difficultyValue": 0.35,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "As receitas anuais obtidas por uma indústria no período\nde 2014 a 2021, em milhão de reais, foram registradas, por\npontos, em um gráfico. Nele, também está representada a\nreta que descreve a tendência de evolução das receitas.\nEssa reta pode ser utilizada para estimar as receitas dos\nanos seguintes.\n\nA estimativa da receita, em milhão de reais, dessa\nindústria, para o ano de 2026, obtida a partir dessa reta\nde tendência, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-152/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "7.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "8.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "9.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "10.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "11. *020125AM22*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Questão 152 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2020-154",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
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
      "stem": "ENEM 2020 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2023-142",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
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
      "stem": "ENEM 2023 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2017-153",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.39,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Num dia de tempestade, a alteração na profundidade\nde um rio, num determinado local, foi registrada durante\num período de 4 horas. Os resultados estão indicados no\ngráfico de linhas. Nele, a profundidade h, registrada às\n13 horas, não foi anotada e, a partir de h, cada unidade\nsobre o eixo vertical representa um metro.\n\nHora\n0\nProfundidade (m)\nRegistro de profundidade\n\nFoi informado que entre 15 horas e 16 horas, a\nprofundidade do rio diminuiu em 10%.\nÀs 16 horas, qual é a profundidade do rio, em metro, no\nlocal onde foram feitos os registros?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-153/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "18",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "20",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "24",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "36",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "40",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    },
    {
      "id": "leitura-graficos-enem-2021-167",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.41,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um casal está planejando comprar um apartamento\nde dois quartos num bairro de uma cidade e consultou\na página de uma corretora de imóveis, encontrando\n105 apartamentos de dois quartos à venda no bairro\ndesejado. Eles usaram um aplicativo da corretora para\nJ ! ' % ' \" B#\nselecionados.\nJ ? 2 ! ' P >\npreços de venda dos apartamentos dessa lista (em\n2 k$ 2 P @ % ' %\n }}$ }}$ }}$ &}}$ &}}$ ¹}}$ ¹}}$ ¼}}$ ¼}}$ ³}}$\n³}}$ }}$ }}$ { }}}$ { }}}$ { {}}$ { {}}$ { ~}}\n{ ~}}$ { }}(\nA mesma corretora anuncia que cerca de 50% dos\napartamentos de dois quartos nesse bairro, publicados\nem sua página, têm preço de venda inferior a 550 mil reais.\n$ 2 + K2 P '\n% G# 2 J ? ! (\n\nDistribuição dos preços\n\nNúmero de imóveis\n\n! J ? ! $ % ' $p (em mil reais),\npara o qual pelo menos 50% dos apartamentos apresenta\npreço inferior a p é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-167/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-167/statement-02.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
      "options": [
        {
          "text": "600.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "700.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "800.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "900.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 000. 27",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "leitura-graficos-enem-2022-143",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.41,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No período de 2005 a 2013, o valor de venda dos\nimóveis em uma cidade apresentou alta, o que resultou\nno aumento dos aluguéis. Os gráficos apresentam a\nevolução desses valores, para um mesmo imóvel, no\nmercado imobiliário dessa cidade.\n\nA rentabilidade do aluguel de um imóvel é calculada\npela razão entre o valor mensal de aluguel e o valor de\nmercado desse imóvel.\nCom base nos dados fornecidos, em que ano a\nrentabilidade do aluguel foi maior?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2022-173",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.43,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma das informações que pode auxiliar no\ndimensionamento do número de pediatras que devem\natender em uma Unidade Básica de Saúde (UBS) é\no número que representa a mediana da quantidade\nde crianças por família existente na região sob sua\nresponsabilidade. O quadro mostra a distribuição das\nfrequências do número de crianças por família na região\nde responsabilidade de uma UBS.\n\n5/50\nO número que representa a mediana da quantidade de\ncrianças por família nessa região é",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-173/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "1,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,5.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1,9.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2,1.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2,5.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos."
    },
    {
      "id": "leitura-graficos-enem-2023-144",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma fábrica pretende comparar a evolução das vendas de dois produtos similares (I e II). Para isso,\npassou a verificar o número de unidades vendidas de cada um desses produtos em cada mês. Os resultados dessa\nverificação, para os meses de abril a junho, são apresentados na tabela.\n\nO gerente estava decidido a cessar a produção do produto II no mês seguinte àquele em que as vendas do\nproduto I superassem as do produto II.\nSuponha que a variação na quantidade de unidades vendidas dos produtos I e II se manteve, mês a mês, como\nno período representado na tabela.\nEm qual mês o produto II parou de ser produzido?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-144/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de graficos",
      "options": [
        {
          "text": "Junho.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Julho.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Agosto.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Setembro.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Outubro.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Utilizar informações expressas em gráficos ou tabelas para fazer inferências."
    },
    {
      "id": "leitura-graficos-enem-2024-173",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma sala com piso no formato retangular, com lados\nde medidas 3 m e 6 m, será dividida em dois ambientes.\nPara isso, serão utilizadas colunas em formato cilíndrico,\ndispostas perpendicularmente ao piso e representadas na\nfigura pelos círculos de cor azul. Os centros desses círculos\nestarão sobre uma reta paralela aos lados de menor medida\ndo piso da sala. Os vãos entre duas colunas e entre uma\ncoluna e a parede não poderão ser superiores a 15 cm.\n\nPara efetuar a compra dessas colunas, foram feitos\norçamentos com base em dados fornecidos por cinco lojas.\n\nA compra será realizada na loja cujo orçamento resulte\nno menor valor total possível.\nA compra será realizada na loja",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-173/statement-01.png",
        "/enem-generated/enem-2024/math/question-173/statement-02.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "I.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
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
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "V.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 173 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2023-151",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.46,
      "diagnosticWeight": 1.02,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Em janeiro do ano passado, a direção de uma fábrica abriu uma creche para os filhos de seus funcionários, com\n10 salas, cada uma com capacidade para atender 10 crianças a cada ano. As vagas são sorteadas entre os filhos\ndos funcionários inscritos, enquanto os não contemplados pelo sorteio formam uma lista de espera. No ano passado,\na lista de espera teve 400 nomes e, neste ano, esse número cresceu 10%.\nA direção da fábrica realizou uma pesquisa e constatou que a lista de espera para o próximo ano terá a mesma\nquantidade de nomes da lista de espera deste ano. Decidiu, então, construir, ao longo desse ano, novas salas para\na creche, também com capacidade de atendimento para 10 crianças cada, de modo que o número de nomes na lista\nde espera no próximo ano seja 25% menor que o deste ano.\nO número mínimo de salas que deverão ser construídas é\nA\nA 10.\nB\nB 11.\nC\nC 13.\nD\nD 30.\nE\nE 33.\n\n22\nMT • 2º DIA • CADERNO 5 • AMARELO\nO gráfico que melhor representa a variação dessa altura,\nem função do tempo, contado a partir do instante em que\na cadeira da pessoa P se encontra na posição mais alta\nda roda-gigante, é",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2019-174",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um aplicativo de relacionamentos funciona da\nseguinte forma: o usuário cria um perfil com foto e\ninformações pessoais, indica as características dos\nusuários com quem deseja estabelecer contato e\ndetermina um raio de abrangência a partir da sua\nlocalização. O aplicativo identifica as pessoas que se\nencaixam no perfil desejado e que estão a uma distância\ndo usuário menor ou igual ao raio de abrangência.\nCaso dois usuários tenham perfis compatíveis e estejam\nnuma região de abrangência comum a ambos, o\naplicativo promove o contato entre os usuários, o que é\nchamado de match.\nO usuário P define um raio de abrangência com\nmedida de 3 km e busca ampliar a possibilidade de\nobter um match se deslocando para a região central da\ncidade, que concentra um maior número de usuários.\nO gráfico ilustra alguns bares que o usuário P costuma\nfrequentar para ativar o aplicativo, indicados por\nI, II, III, IV e V. Sabe-se que os usuários Q, R e S,\ncujas posições estão descritas pelo gráfico, são\ncompatíveis com o usuário P, e que estes definiram\nraios de abrangência respectivamente iguais a\n3 km, 2 km e 5 km.\n\nQ\nR\nIV\nI\n\nP\nx (km)\ny (km)\n\nCom base no gráfico e nas afirmações anteriores, em\nqual bar o usuário P teria a possibilidade de um match\ncom os usuários Q, R e S, simultaneamente?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-174/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "I",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "II",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "III",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "IV",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "V",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano."
    },
    {
      "id": "leitura-graficos-enem-2021-164",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-164/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-164/statement-02.png",
        "/enem-generated/enem-2021/matematica/question-164/statement-03.png",
        "/enem-generated/enem-2021/matematica/question-164/statement-04.png",
        "/enem-generated/enem-2021/matematica/question-164/statement-05.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
      "options": [
        {
          "text": "0,17.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "0,49.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,71.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "2,06.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "3,32.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Utilizar informações expressas em gráficos ou tabelas para fazer inferências."
    },
    {
      "id": "leitura-graficos-enem-2024-161",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa tem 400 funcionários, distribuídos em\ntrês setores: administrativo, logística e produção. O gráfico\napresenta a distribuição quantitativa desses funcionários,\npor setor e por faixa etária.\n\nUma viagem de férias será sorteada entre esses\nfuncionários, de forma que todos terão igual probabilidade\nde serem sorteados.\nA maior probabilidade é que o funcionário sorteado esteja\nna faixa etária",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-161/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "entre 25 e 45 anos, pois é a faixa etária com maior quantidade de funcionários.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "entre 25 e 45 anos, pois é a única faixa etária cujas porcentagens são maiores do que as porcentagens mínimas de cada setor.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "até 25 anos, pois é a única faixa etária cujos percentuais associados aos setores aumentam com o aumento da quantidade de funcionários por setor.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "até 25 anos, pois é a faixa etária que apresenta maior quantidade de funcionários no setor de produção, que é o setor que emprega metade dos funcionários dessa empresa.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "a partir de 45 anos, pois a soma das porcentagens associadas a essa faixa etária é 110%, que é maior do que as respectivas somas associadas às outras faixas etárias, que são 105% e 85%.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 161 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2017-148",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A avaliação de rendimento de alunos de um curso\nuniversitário baseia-se na média ponderada das notas\nobtidas nas disciplinas pelos respectivos números de\ncréditos, como mostra o quadro:\nAvaliação\nMédia de notas (M)\nExcelente\n9 < M ≤ 10\nBom\n7 ≤ M ≤ 9\nRegular\n5 ≤ M < 7\nRuim\n3 ≤ M < 5\nPéssimo\nM < 3\nQuanto melhor a avaliação de um aluno em\ndeterminado período letivo, maior sua prioridade na\nescolha de disciplinas para o período seguinte.\nDeterminado aluno sabe que se obtiver avaliação\n“Bom” ou “Excelente” conseguirá matrícula nas disciplinas\nque deseja. Ele já realizou as provas de 4 das 5 disciplinas\nem que está matriculado, mas ainda não realizou a prova\nda disciplina I, conforme o quadro.\n\nPara que atinja seu objetivo, a nota mínima que ele deve\nconseguir na disciplina I é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "7,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7,38.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7,50.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "8,25.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "9,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos de estatística e probabilidade."
    },
    {
      "id": "leitura-graficos-enem-2024-170",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma casa de shows terá um evento cujo custo total\nde produção é de R$ 34 350,00, sendo que comporta\n500 pessoas. O preço do ingresso será de R$ 130,00 e,\nnormalmente, 60% das pessoas adquirem meia-entrada,\npagando R$ 65,00 pelo ingresso. Além do faturamento\nproveniente da venda de ingressos, a casa de shows\nvende, com 60% de lucro, bebidas e petiscos ao público\nno dia do evento.\nApós ter vendido todos os 500 ingressos, constatou-se\nque a quantidade de meias-entradas vendidas superou\nem 50% o que estava previsto, impactando o faturamento\nestimado com a venda de ingressos.\nNo dia do evento, decidiu-se manter o percentual\nde 60% de lucro sobre as bebidas e petiscos, pois todo\no público que comprou ingresso compareceu ao\nshow. Com isso, espera-se ter lucro de R$ 17 000,00\nnesse evento.\nPara que se alcance o lucro esperado, o gasto médio por\npessoa com bebidas e petiscos, em real, deverá ser de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-170/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2017-170",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-170/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-170/statement-02.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "8,1%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "8,0%",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "7,9%",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "7,7%",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7,6%",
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
      "id": "leitura-graficos-enem-2019-166",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma fábrica de refrigerantes, é necessário\nque se faça periodicamente o controle no processo\nde engarrafamento para evitar que sejam envasadas\ngarrafas fora da especificação do volume escrito no rótulo.\nDiariamente, durante 60 dias, foram anotadas as\nquantidades de garrafas fora dessas especificações.\nO resultado está apresentado no quadro.\nQuantidade de garrafas fora das\nespecificações por dia\nQuantidade\n\nA média diária de garrafas fora das especificações no\nperíodo considerado é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-166/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2021-161",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "2 Z 2 % ' P J ( J * % J ? % 'P (em cm)\nda massa mP ' %t (em segundo) em um sistema de coordenadas cartesianas. Esse movimento periódico\nZ % @% %P(t) = A cos (t) ou P(t) = A sen (t), em que A > 0 é a amplitude de deslocamento\n\nConsidere a ausência de quaisquer forças dissipativas.\n\nP\n\nGráfico\n\nPosição\nde equilíbrio\nm\n\nm\nMola distendida\n\n@% 2JZ! % % 'P(t) da massa m$ 2 J % $ J ? $ Z",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-161/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-02.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-03.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-04.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-05.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-06.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-07.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-08.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-09.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-10.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-11.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-12.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-13.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-14.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-15.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-16.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-17.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-18.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-19.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-20.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-21.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-22.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-23.png",
        "/enem-generated/enem-2021/matematica/question-161/statement-24.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
      "options": [
        {
          "text": "3 cos (2t)",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "3 sen (2t)",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3 cos (2t)",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "6 cos (2t)",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "6 sen (2t)",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Interpretar gráfico cartesiano que represente relações entre grandezas."
    },
    {
      "id": "leitura-graficos-enem-2021-171",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.65,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa realizou uma pesquisa com alguns\nalunos de uma escola, coletando suas idades, e organizou\nJ ? (\nFrequência de ocorrência\nIdade (ano)",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-171/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-171/statement-02.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
      "options": [
        {
          "text": "9",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "12",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "18",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "19",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "27",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos."
    },
    {
      "id": "leitura-graficos-enem-2019-138",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.68,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gráfico a seguir mostra a evolução mensal das\nvendas de certo produto de julho a novembro de 2011.\n\nSabe-se que o mês de julho foi o pior momento da\nempresa em 2011 e que o número de unidades vendidas\ndesse produto em dezembro de 2011 foi igual à média\naritmética do número de unidades vendidas nos meses\nde julho a novembro do mesmo ano.\nO gerente de vendas disse, em uma reunião da\ndiretoria, que, se essa redução no número de unidades\nvendidas de novembro para dezembro de 2011 se\nmantivesse constante nos meses subsequentes, as\nvendas só voltariam a ficar piores que julho de 2011\napenas no final de 2012.\nO diretor financeiro rebateu imediatamente esse\nargumento mostrando que, mantida a tendência,\nisso aconteceria já em",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2018-173",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O salto ornamental é um esporte em que cada\ncompetidor realiza seis saltos. A nota em cada salto é\ncalculada pela soma das notas dos juízes, multiplicada\nSHOD QRWD GH SDUWLGD R JUDX GH GL¿FXOGDGH GH FDGD VDOWR\n)LFD HP SULPHLUR OXJDU R DWOHWD TXH REWLYHU D PDLRU VRPD\ndas seis notas recebidas.\n2 DWOHWD LUi UHDOL]DU R ~OWLPR VDOWR GD ¿QDO\nEle observa no Quadro 1, antes de executar o salto,\no recorte do quadro parcial de notas com a sua\nFODVVL¿FDomR H D GRV WUrV SULPHLURV OXJDUHV DWp DTXHOH\nmomento.\nQuadro 1\n&ODVVL¿FDomR\nAtleta\n6o Salto\nTotal\n\no\n\nEle precisa decidir com seu treinador qual salto\ndeverá realizar. Os dados dos possíveis tipos de salto\nHVWmR QR 4XDGUR\nQuadro 2\n\nO atleta optará pelo salto com a maior probabilidade\nde obter a nota estimada, de maneira que lhe permita\nalcançar o primeiro lugar.\nConsiderando essas condições, o salto que o atleta\ndeverá escolher é o de tipo",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-173/statement-01.png",
        "/enem-generated/enem-2018/matematica/question-173/statement-02.png",
        "/enem-generated/enem-2018/matematica/question-173/statement-03.png"
      ],
      "stem": "ENEM 2018 · Leitura de graficos",
      "options": [
        {
          "text": "T1.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "7",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "T3.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "7",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "T5.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "leitura-graficos-enem-2023-157",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Ao realizar o cadastro em um aplicativo de investimentos,\nfoi solicitado ao usuário que criasse uma senha, sendo\npermitido o uso somente dos seguintes caracteres:\n• algarismos de 0 a 9;\n• 26 letras minúsculas do alfabeto;\n• 26 letras maiúsculas do alfabeto;\n• 6 caracteres especiais !, @, #, $, , &.\nTrês tipos de estruturas para senha foram apresentadas\nao usuário:\n• tipo I: formada por quaisquer quatro caracteres\ndistintos, escolhidos dentre os permitidos;\n• tipo II: formada por cinco caracteres distintos,\niniciando por três letras, seguidas por um algarismo\ne, ao final, um caractere especial;\n• tipo III: formada por seis caracteres distintos, iniciando\npor duas letras, seguidas por dois algarismos e, ao\nfinal, dois caracteres especiais.\nConsidere p₁, p₂ e p₃ as probabilidades de se\ndescobrirem ao acaso, na primeira tentativa, as senhas\ndos tipos I, II e III, respectivamente.\nNessas condições, o tipo de senha que apresenta a\nmenor probabilidade de ser descoberta ao acaso, na\nprimeira tentativa, é o",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Leitura de graficos",
      "options": [
        {
          "text": "tipo I, pois p₁ < p₂ < p₃.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "tipo I, pois tem menor quantidade de caracteres.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "tipo II, pois tem maior quantidade de letras.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "tipo III, pois p₃ < p₂ < p₁.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "tipo III, pois tem maior quantidade de caracteres. 24\nMT • 2º DIA • CADERNO 5 • AMARELO",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Utilizar conhecimentos de estatística e probabilidade como recurso para a construção de argumentação."
    },
    {
      "id": "leitura-graficos-enem-2019-177",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A taxa de urbanização de um município é dada pela razão entre a população urbana e a população total do\nmunicípio (isto é, a soma das populações rural e urbana). Os gráficos apresentam, respectivamente, a população\nurbana e a população rural de cinco municípios (I, II, III, IV, V) de uma mesma região estadual. Em reunião\nentre o governo do estado e os prefeitos desses municípios, ficou acordado que o município com maior taxa de\nurbanização receberá um investimento extra em infraestrutura.\n\n4 000/5 000\n\nSegundo o acordo, qual município receberá o investimento extra?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2022-145",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O governo de um estado pretende realizar uma\nobra de infraestrutura para auxiliar na integração e\nno processo de escoamento da produção agrícola\nde duas cidades. O projeto consiste na interligação\ndireta das cidades A e B com a Rodovia 003, pela\nconstrução das Rodovias 001 e 002. As duas rodovias\nserão construídas em linha reta e deverão se conectar\nà Rodovia 003 em um mesmo ponto, conforme\nesboço apresentado na figura, na qual estão também\nindicadas as posições das cidades A e B, considerando\no eixo x posicionado sobre a Rodovia 003, e cinco\nlocalizações sugeridas para o ponto de conexão entre\nas três rodovias.\n\nCidade B\n\nRodovia 003\nRodovia 001\nRodovia 002\n\nPretende-se que a distância percorrida entre as duas\ncidades, pelas Rodovias 001 e 002, passando pelo ponto\nde conexão, seja a menor possível.\nDadas as exigências do projeto, qual das localizações\nsugeridas deve ser a escolhida para o ponto de conexão?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-145/statement-01.png",
        "/enem-generated/enem-2022/matematica/question-145/statement-02.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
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
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "IV",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "V",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano."
    },
    {
      "id": "leitura-graficos-enem-2023-145",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa de transporte faz regularmente um levantamento do número de viagens realizadas durante o dia\npor todos os 160 motoristas cadastrados em seu aplicativo. Em um certo dia, foi gerado um relatório, por meio de um\ngráfico de barras, no qual se relacionaram a quantidade de motoristas com a quantidade de viagens realizadas até\naquele instante do dia.\n\nComparando os valores da média, da mediana e da moda da distribuição das quantidades de viagens realizadas\npelos motoristas cadastrados nessa empresa, obtém-se",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de graficos",
      "options": [
        {
          "text": "mediana = média < moda. Q₂",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "mediana = moda < média. Q4\nQ5 Q6 α Qual é o jogador que receberá a bola? Q₃",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2023/matematica/question-145/option-b-01.png"
        },
        {
          "text": "mediana < média < moda. Q₄",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "moda < média < mediana. Q₅",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "moda < mediana < média. 20\nMT • 2º DIA • CADERNO 5 • AMARELO Q₆",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos."
    },
    {
      "id": "leitura-graficos-enem-2019-178",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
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
      "stem": "ENEM 2019 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2022-151",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma máquina em operação tem sua temperatura\nTmonitorada por meio de um registro gráfico, ao longo do\ntempo t. Essa máquina possui um pistão cuja velocidade\nVvaria com a temperatura T da máquina, de acordo\ncom a expressão V = T₂ − 4. Após a máquina funcionar\ndurante o intervalo de tempo de 10 horas, o seu operador\nanalisa o registro gráfico, apresentado na figura, para\navaliar a necessidade de eventuais ajustes, sabendo que\na máquina apresenta falhas de funcionamento quando a\nvelocidade do pistão se anula.\nT (ºC)\n\nQuantas vezes a velocidade do pistão se anulou durante\nas 10 horas de funcionamento?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-151/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de graficos",
      "options": [
        {
          "text": "1",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "2",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "5",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    },
    {
      "id": "leitura-graficos-enem-2024-175",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gráfico apresenta o valor total de exportações e o\nvalor total de importações, ao longo de um período, em\nbilhão de dólares. O saldo da balança comercial brasileira\né dado pelo valor total de exportações menos o valor total\nde importações num mesmo período.\nValor total de exportações e importações\n\nDisponível em: http://blogs.estadao.com.br.\nAcesso em: 20 fev. 2013 (adaptado).\nConsidere que os saldos da balança comercial\nbrasileira, nos três meses destacados no gráfico, sejam\nrepresentados por:\n• S₁: saldo em junho de 2009;\n• S₂: saldo em janeiro de 2010;\n• S₃: saldo em junho de 2010.\nA ordenação dos saldos S₁, S₂ e S₃, do maior para o menor, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-175/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de graficos",
      "options": [
        {
          "text": "S₁, S₃ e S₂.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "S₂, S₁ e S₃.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "S₂, S₃ e S₁.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "S₃, S₁ e S₂.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "S₃, S₂ e S₁.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 175 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-graficos-enem-2019-150",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.79,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O serviço de meteorologia de uma cidade emite\nrelatórios diários com a previsão do tempo. De posse\ndessas informações, a prefeitura emite três tipos de\nalertas para a população:\n• Alerta cinza: deverá ser emitido sempre que a\nprevisão do tempo estimar que a temperatura\nserá inferior a 10 °C, e a umidade relativa do ar\nfor inferior a 40%;\n• Alerta laranja: deverá ser emitido sempre que a\nprevisão do tempo estimar que a temperatura deve\nvariar entre 35 °C e 40 °C, e a umidade relativa do\nar deve ficar abaixo de 30%;\n• Alerta vermelho: deverá ser emitido sempre que\na previsão do tempo estimar que a temperatura\nserá superior a 40 °C, e a umidade relativa do ar\nfor inferior a 25%.\nUm resumo da previsão do tempo nessa cidade,\npara um período de 15 dias, foi apresentado no gráfico.\n\nDecorridos os 15 dias de validade desse relatório,\num funcionário percebeu que, no período a que se refere\no gráfico, foram emitidos os seguintes alertas:\n• Dia 1: alerta cinza;\n• Dia 12: alerta laranja;\n• Dia 13: alerta vermelho.\nEm qual(is) desses dias o(s) aviso(s) foi(ram) emitido(s)\ncorretamente?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-150/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "1",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "12",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1 e 12",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "1 e 13",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1, 12 e 13 3/3\n2/3\n0 2/2\n2/2\n2 0/4\n2/4\n0 1/1\n3/1\n4 2/2\n2/0\n4",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos."
    },
    {
      "id": "leitura-graficos-enem-2017-160",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "O fisiologista inglês Archibald Vivian Hill propôs,\nem seus estudos, que a velocidade v de contração de\num músculo ao ser submetido a um peso p é dada pela\nequação (p + a) (v + b) = K, com a, b e K constantes.\nUm fisioterapeuta, com o intuito de maximizar o efeito\nbenéfico dos exercícios que recomendaria a um de seus\npacientes, quis estudar essa equação e a classificou\ndesta forma:\nTipo de curva\nSemirreta oblíqua\nSemirreta horizontal\nRamo de parábola\nArco de circunferência\nRamo de hipérbole\nO fisioterapeuta analisou a dependência entre v e p\nna equação de Hill e a classificou de acordo com sua\nrepresentação geométrica no plano cartesiano, utilizando\no par de coordenadas (p ; v). Admita que K > 0.\nDisponível em: http://rspb.royalsocietypublishing.org. Acesso em: 14 jul. 2015 (adaptado).\nO gráfico da equação que o fisioterapeuta utilizou para\nmaximizar o efeito dos exercícios é do tipo",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Leitura de graficos",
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
      "id": "leitura-graficos-enem-2019-164",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "do órgão competente, decidiu instalar novas placas com\nanúncios de seu restaurante ao longo dessa rodovia, de\nmaneira que a probabilidade de um motorista perceber\npelo menos uma das placas instaladas fosse superior\n\n.\nA quantidade mínima de novas placas de propaganda a\nserem instaladas é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-164/statement-01.png",
        "/enem-generated/enem-2019/matematica/question-164/statement-02.png"
      ],
      "stem": "ENEM 2019 · Leitura de graficos",
      "options": [
        {
          "text": "99.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "51.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "50.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "6.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "1.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos de estatística e probabilidade."
    },
    {
      "id": "leitura-graficos-enem-2021-177",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.83,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "J  % ' 2 '\ndardos pretende tornar o campeonato mais competitivo.\n2 J % ' $ $\njogador lança 3 dardos e pontua caso acerte pelo menos\num deles no alvo. O organizador considera que, em\nmédia, os jogadores têm, em cada lançamento, 1/2 de\nprobabilidade de acertar um dardo no alvo.\n\" J # $ %2 \"\nas regras de modo que a probabilidade de um jogador\n\nCom base nos valores considerados pelo organizador da\n% ' $ G #\nser disponibilizados em uma rodada para tornar o jogo\nmais atrativo é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2021 · Leitura de graficos",
      "options": [
        {
          "text": "2.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "6.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "9.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "10. 30",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 1,
      "explanation": "A alternativa B e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade utilizando conhecimentos de estatística e probabilidade."
    },
    {
      "id": "leitura-graficos-enem-2017-173",
      "kc": "leitura_graficos",
      "topic": "Leitura de graficos",
      "difficulty": "dificil",
      "difficultyValue": 0.85,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Dois reservatórios A e B são alimentados por bombas distintas por um período de 20 horas. A quantidade de água\ncontida em cada reservatório nesse período pode ser visualizada na figura.\n\nReservatório B\n\nTempo (h)\nReservatório B\nReservatório A\n\nO número de horas em que os dois reservatórios contêm a mesma quantidade de água é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-173/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de graficos",
      "options": [
        {
          "text": "1.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "5.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "6.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Resolver problema com dados apresentados em tabelas ou gráficos."
    }
  ],
  contentSteps: buildContentSteps("leitura-graficos", "Leitura de graficos", "como ler legenda, eixo e unidade antes de concluir pelo grafico", "Exemplo para praticar Leitura de graficos", "Se uma barra marca 40 e outra marca 55, qual e a diferenca entre os valores?", "Leia os valores no mesmo eixo e compare: 55 - 40 = 15. O erro mais comum aqui e ignorar a escala do eixo."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
