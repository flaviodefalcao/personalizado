import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-media-variacao",
  kc: "media_variacao",
  topic: "Media e variacao",
  questions:   [
    {
      "id": "media-variacao-enem-2017-159",
      "kc": "media_variacao",
      "topic": "Media e variacao",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Três alunos, X, Y e Z, estão matriculados em um curso\nde inglês. Para avaliar esses alunos, o professor optou por\nfazer cinco provas. Para que seja aprovado nesse curso,\no aluno deverá ter a média aritmética das notas das cinco\nprovas maior ou igual a 6. Na tabela, estão dispostas as\nnotas que cada aluno tirou em cada prova.\n\nCom base nos dados da tabela e nas informações dadas,\nficará(ão) reprovado(s)",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2017 · Media e variacao",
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
      "id": "media-variacao-enem-2019-158",
      "kc": "media_variacao",
      "topic": "Media e variacao",
      "difficulty": "facil",
      "difficultyValue": 0.28,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-158/statement-01.png"
      ],
      "stem": "ENEM 2019 · Media e variacao",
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
      "id": "media-variacao-enem-2017-148",
      "kc": "media_variacao",
      "topic": "Media e variacao",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A avaliação de rendimento de alunos de um curso\nuniversitário baseia-se na média ponderada das notas\nobtidas nas disciplinas pelos respectivos números de\ncréditos, como mostra o quadro:\nAvaliação\nMédia de notas (M)\nExcelente\n9 < M ≤ 10\nBom\n7 ≤ M ≤ 9\nRegular\n5 ≤ M < 7\nRuim\n3 ≤ M < 5\nPéssimo\nM < 3\nQuanto melhor a avaliação de um aluno em\ndeterminado período letivo, maior sua prioridade na\nescolha de disciplinas para o período seguinte.\nDeterminado aluno sabe que se obtiver avaliação\n“Bom” ou “Excelente” conseguirá matrícula nas disciplinas\nque deseja. Ele já realizou as provas de 4 das 5 disciplinas\nem que está matriculado, mas ainda não realizou a prova\nda disciplina I, conforme o quadro.\n\nPara que atinja seu objetivo, a nota mínima que ele deve\nconseguir na disciplina I é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2017 · Media e variacao",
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
      "id": "media-variacao-enem-2021-161",
      "kc": "media_variacao",
      "topic": "Media e variacao",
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
      "stem": "ENEM 2021 · Media e variacao",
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
      "id": "media-variacao-adapted-leitura-tabelas-enem-2017-141",
      "kc": "media_variacao",
      "topic": "Media e variacao",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Como não são adeptos da prática de esportes, um\ngrupo de amigos resolveu fazer um torneio de futebol\nutilizando videogame. Decidiram que cada jogador joga\numa única vez com cada um dos outros jogadores.\nO campeão será aquele que conseguir o maior número de\npontos. Observaram que o número de partidas jogadas\ndepende do número de jogadores, como mostra o quadro:\n\nSe a quantidade de jogadores for 8, quantas partidas\nserão realizadas?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-141/statement-01.png"
      ],
      "stem": "ENEM 2017 · Media e variacao",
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
      "id": "media-variacao-adapted-leitura-tabelas-enem-2018-156",
      "kc": "media_variacao",
      "topic": "Media e variacao",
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
      "stem": "ENEM 2018 · Media e variacao",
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
      "id": "media-variacao-adapted-leitura-tabelas-enem-2019-153",
      "kc": "media_variacao",
      "topic": "Media e variacao",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-153/statement-01.png"
      ],
      "stem": "ENEM 2019 · Media e variacao",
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
      "id": "media-variacao-adapted-leitura-tabelas-enem-2022-164",
      "kc": "media_variacao",
      "topic": "Media e variacao",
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
      "stem": "ENEM 2022 · Media e variacao",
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
    }
  ],
  contentSteps: buildContentSteps("media-variacao", "Media e variacao", "quando usar media e quando olhar para a variacao entre os valores", "Exemplo para praticar Media e variacao", "As notas 6, 7 e 8 tem media 7. Se a quarta nota for 11, qual sera a nova media?", "Some 6 + 7 + 8 + 11 = 32 e divida por 4. A nova media e 8. Sempre atualize soma e quantidade ao mesmo tempo."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
