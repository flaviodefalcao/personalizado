import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-probabilidade",
  kc: "probabilidade",
  topic: "Probabilidade basica",
  questions:   [
    {
      "id": "probabilidade-enem-2017-159",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Três alunos, X, Y e Z, estão matriculados em um curso\nde inglês. Para avaliar esses alunos, o professor optou por\nfazer cinco provas. Para que seja aprovado nesse curso,\no aluno deverá ter a média aritmética das notas das cinco\nprovas maior ou igual a 6. Na tabela, estão dispostas as\nnotas que cada aluno tirou em cada prova.\n\nCom base nos dados da tabela e nas informações dadas,\nficará(ão) reprovado(s)",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2017 · Probabilidade basica",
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
      "id": "probabilidade-enem-2019-172",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.17,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os alunos de uma turma escolar foram divididos em\ndois grupos. Um grupo jogaria basquete, enquanto o\noutro jogaria futebol. Sabe-se que o grupo de basquete\né formado pelos alunos mais altos da classe e tem\numa pessoa a mais do que o grupo de futebol. A tabela\nseguinte apresenta informações sobre as alturas dos\nalunos da turma.\n\nOs alunos P, J, F e M medem, respectivamente,\n1,65 m, 1,66 m, 1,67 m e 1,68 m, e as suas alturas não\nsão iguais a de nenhum outro colega da sala.\nSegundo essas informações, argumenta-se que os\nalunos P, J, F e M jogaram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-172/statement-01.png"
      ],
      "stem": "ENEM 2019 · Probabilidade basica",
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
      "id": "probabilidade-enem-2023-165",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os 100 funcionários de uma empresa estão\ndistribuídos em dois setores: Produção e Administração.\nOs funcionários de um mesmo setor recebem salários\ncom valores iguais. O quadro apresenta a quantidade de\nfuncionários por setor e seus respectivos salários.\n\nA média dos salários dos 100 funcionários dessa\nempresa, em real, é",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2023 · Probabilidade basica",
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
      "id": "probabilidade-enem-2017-155",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A figura ilustra uma partida de Campo Minado, o jogo\npresente em praticamente todo computador pessoal.\nQuatro quadrados em um tabuleiro 16 × 16 foram abertos,\ne os números em suas faces indicam quantos dos seus\n8 vizinhos contêm minas (a serem evitadas). O número\n40 no canto inferior direito é o número total de minas no\ntabuleiro, cujas posições foram escolhidas ao acaso, de\nforma uniforme, antes de se abrir qualquer quadrado.\n\nEm sua próxima jogada, o jogador deve escolher\ndentre os quadrados marcados com as letras P, Q, R, S\ne T um para abrir, sendo que deve escolher aquele com a\nmenor probabilidade de conter uma mina.\nO jogador deverá abrir o quadrado marcado com a letra",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-155/statement-01.png"
      ],
      "stem": "ENEM 2017 · Probabilidade basica",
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
      "id": "probabilidade-enem-2024-140",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.32,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Para melhorar o fluxo de ônibus em uma avenida que\ntem dois semáforos, a prefeitura reduzirá o tempo em\nque cada sinal ficará vermelho, que atualmente é de 15\nsegundos a cada 60 segundos. Admita que o instante de\nchegada de um ônibus a cada semáforo é aleatório.\nO engenheiro de tráfego da prefeitura calculou a\nprobabilidade de um ônibus encontrar cada um deles\nvermelho, obtendo 15/60\n. A partir daí, estabeleceu uma\nmesma redução na quantidade do tempo, em segundo,\nem que cada sinal ficará vermelho, de maneira que\na probabilidade de um ônibus encontrar ambos os\n\nconsiderando os eventos independentes.\nPara isso, a redução do tempo em que o sinal ficará\nvermelho, em segundo, estabelecida pelo engenheiro foi de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-140/statement-01.png"
      ],
      "stem": "ENEM 2024 · Probabilidade basica",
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
      "id": "probabilidade-enem-2021-169",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O quadro apresenta o número de terremotos de magnitude maior ou igual a 7, na escala Richter, ocorridos\nem nosso planeta nos anos de 2000 a 2011.\n\n% G# 2 I + % I]] +  ( J (J #] +  ]!  ] ¼/ 2 (%+%( I { J ( ~}{~ _ % k(\nUm pesquisador acredita que a mediana representa bem o número anual típico de terremotos em um período.\nSegundo esse pesquisador, o número anual típico de terremotos de magnitude maior ou igual a 7 é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-169/statement-01.png"
      ],
      "stem": "ENEM 2021 · Probabilidade basica",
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
      "id": "probabilidade-enem-2020-154",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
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
      "stem": "ENEM 2020 · Probabilidade basica",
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
      "id": "probabilidade-enem-2022-173",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "medio",
      "difficultyValue": 0.43,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma das informações que pode auxiliar no\ndimensionamento do número de pediatras que devem\natender em uma Unidade Básica de Saúde (UBS) é\no número que representa a mediana da quantidade\nde crianças por família existente na região sob sua\nresponsabilidade. O quadro mostra a distribuição das\nfrequências do número de crianças por família na região\nde responsabilidade de uma UBS.\n\n5/50\nO número que representa a mediana da quantidade de\ncrianças por família nessa região é",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-173/statement-01.png"
      ],
      "stem": "ENEM 2022 · Probabilidade basica",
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
      "id": "probabilidade-enem-2024-161",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa tem 400 funcionários, distribuídos em\ntrês setores: administrativo, logística e produção. O gráfico\napresenta a distribuição quantitativa desses funcionários,\npor setor e por faixa etária.\n\nUma viagem de férias será sorteada entre esses\nfuncionários, de forma que todos terão igual probabilidade\nde serem sorteados.\nA maior probabilidade é que o funcionário sorteado esteja\nna faixa etária",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-161/statement-01.png"
      ],
      "stem": "ENEM 2024 · Probabilidade basica",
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
      "id": "probabilidade-enem-2017-148",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A avaliação de rendimento de alunos de um curso\nuniversitário baseia-se na média ponderada das notas\nobtidas nas disciplinas pelos respectivos números de\ncréditos, como mostra o quadro:\nAvaliação\nMédia de notas (M)\nExcelente\n9 < M ≤ 10\nBom\n7 ≤ M ≤ 9\nRegular\n5 ≤ M < 7\nRuim\n3 ≤ M < 5\nPéssimo\nM < 3\nQuanto melhor a avaliação de um aluno em\ndeterminado período letivo, maior sua prioridade na\nescolha de disciplinas para o período seguinte.\nDeterminado aluno sabe que se obtiver avaliação\n“Bom” ou “Excelente” conseguirá matrícula nas disciplinas\nque deseja. Ele já realizou as provas de 4 das 5 disciplinas\nem que está matriculado, mas ainda não realizou a prova\nda disciplina I, conforme o quadro.\n\nPara que atinja seu objetivo, a nota mínima que ele deve\nconseguir na disciplina I é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2017 · Probabilidade basica",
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
      "id": "probabilidade-enem-2024-170",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma casa de shows terá um evento cujo custo total\nde produção é de R$ 34 350,00, sendo que comporta\n500 pessoas. O preço do ingresso será de R$ 130,00 e,\nnormalmente, 60% das pessoas adquirem meia-entrada,\npagando R$ 65,00 pelo ingresso. Além do faturamento\nproveniente da venda de ingressos, a casa de shows\nvende, com 60% de lucro, bebidas e petiscos ao público\nno dia do evento.\nApós ter vendido todos os 500 ingressos, constatou-se\nque a quantidade de meias-entradas vendidas superou\nem 50% o que estava previsto, impactando o faturamento\nestimado com a venda de ingressos.\nNo dia do evento, decidiu-se manter o percentual\nde 60% de lucro sobre as bebidas e petiscos, pois todo\no público que comprou ingresso compareceu ao\nshow. Com isso, espera-se ter lucro de R$ 17 000,00\nnesse evento.\nPara que se alcance o lucro esperado, o gasto médio por\npessoa com bebidas e petiscos, em real, deverá ser de",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-170/statement-01.png"
      ],
      "stem": "ENEM 2024 · Probabilidade basica",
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
      "id": "probabilidade-enem-2017-170",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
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
      "stem": "ENEM 2017 · Probabilidade basica",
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
      "id": "probabilidade-enem-2019-166",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma fábrica de refrigerantes, é necessário\nque se faça periodicamente o controle no processo\nde engarrafamento para evitar que sejam envasadas\ngarrafas fora da especificação do volume escrito no rótulo.\nDiariamente, durante 60 dias, foram anotadas as\nquantidades de garrafas fora dessas especificações.\nO resultado está apresentado no quadro.\nQuantidade de garrafas fora das\nespecificações por dia\nQuantidade\n\nA média diária de garrafas fora das especificações no\nperíodo considerado é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-166/statement-01.png"
      ],
      "stem": "ENEM 2019 · Probabilidade basica",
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
      "id": "probabilidade-enem-2021-171",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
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
      "stem": "ENEM 2021 · Probabilidade basica",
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
      "id": "probabilidade-enem-2018-173",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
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
      "stem": "ENEM 2018 · Probabilidade basica",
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
      "id": "probabilidade-enem-2023-157",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Ao realizar o cadastro em um aplicativo de investimentos,\nfoi solicitado ao usuário que criasse uma senha, sendo\npermitido o uso somente dos seguintes caracteres:\n• algarismos de 0 a 9;\n• 26 letras minúsculas do alfabeto;\n• 26 letras maiúsculas do alfabeto;\n• 6 caracteres especiais !, @, #, $, , &.\nTrês tipos de estruturas para senha foram apresentadas\nao usuário:\n• tipo I: formada por quaisquer quatro caracteres\ndistintos, escolhidos dentre os permitidos;\n• tipo II: formada por cinco caracteres distintos,\niniciando por três letras, seguidas por um algarismo\ne, ao final, um caractere especial;\n• tipo III: formada por seis caracteres distintos, iniciando\npor duas letras, seguidas por dois algarismos e, ao\nfinal, dois caracteres especiais.\nConsidere p₁, p₂ e p₃ as probabilidades de se\ndescobrirem ao acaso, na primeira tentativa, as senhas\ndos tipos I, II e III, respectivamente.\nNessas condições, o tipo de senha que apresenta a\nmenor probabilidade de ser descoberta ao acaso, na\nprimeira tentativa, é o",
      "statementImageUrls": [],
      "stem": "ENEM 2023 · Probabilidade basica",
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
      "id": "probabilidade-enem-2023-145",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa de transporte faz regularmente um levantamento do número de viagens realizadas durante o dia\npor todos os 160 motoristas cadastrados em seu aplicativo. Em um certo dia, foi gerado um relatório, por meio de um\ngráfico de barras, no qual se relacionaram a quantidade de motoristas com a quantidade de viagens realizadas até\naquele instante do dia.\n\nComparando os valores da média, da mediana e da moda da distribuição das quantidades de viagens realizadas\npelos motoristas cadastrados nessa empresa, obtém-se",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2023 · Probabilidade basica",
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
      "id": "probabilidade-enem-2019-164",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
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
      "stem": "ENEM 2019 · Probabilidade basica",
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
      "id": "probabilidade-enem-2021-177",
      "kc": "probabilidade",
      "topic": "Probabilidade basica",
      "difficulty": "dificil",
      "difficultyValue": 0.83,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "J  % ' 2 '\ndardos pretende tornar o campeonato mais competitivo.\n2 J % ' $ $\njogador lança 3 dardos e pontua caso acerte pelo menos\num deles no alvo. O organizador considera que, em\nmédia, os jogadores têm, em cada lançamento, 1/2 de\nprobabilidade de acertar um dardo no alvo.\n\" J # $ %2 \"\nas regras de modo que a probabilidade de um jogador\n\nCom base nos valores considerados pelo organizador da\n% ' $ G #\nser disponibilizados em uma rodada para tornar o jogo\nmais atrativo é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2021 · Probabilidade basica",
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
    }
  ],
  contentSteps: buildContentSteps("probabilidade", "Probabilidade basica", "como calcular casos favoraveis sobre casos possiveis em situacoes equiprovaveis", "Exemplo para praticar Probabilidade basica", "Ao lancar um dado honesto, qual a probabilidade de sair numero par?", "Ha 3 resultados pares entre 6 possiveis. A probabilidade e 3/6, que simplifica para 1/2."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
