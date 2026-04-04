import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-leitura-tabelas",
  kc: "leitura_tabelas",
  topic: "Leitura de tabelas",
  questions:   [
    {
      "id": "leitura-tabelas-enem-2017-141",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Como não são adeptos da prática de esportes, um\ngrupo de amigos resolveu fazer um torneio de futebol\nutilizando videogame. Decidiram que cada jogador joga\numa única vez com cada um dos outros jogadores.\nO campeão será aquele que conseguir o maior número de\npontos. Observaram que o número de partidas jogadas\ndepende do número de jogadores, como mostra o quadro:\n\nSe a quantidade de jogadores for 8, quantas partidas\nserão realizadas?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-141/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2018-156",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2018 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-153",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-153/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-164",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2024-154",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.12,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Contratos de vários serviços disponíveis na internet\napresentam uma quantidade excessiva de informações.\nIsso faz com que o tempo necessário para a leitura desses\ncontratos possa ser longo.\nO quadro apresenta uma amostra do tempo considerado\nnecessário para a leitura completa do contrato de alguns\nserviços digitais.\n\nROMERO, L. Não li e concordo. Superinteressante,\nn. 307, ago. 2012 (adaptado).\nO tempo médio, em minuto, necessário para a leitura\ncompleta de um contrato de serviço dentre os listados\nno quadro é, com uma casa decimal, aproximadamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-154/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de tabelas",
      "options": [
        {
          "text": "13,0.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "15,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "19,8.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "20,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "23,3.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Questão 154 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-tabelas-enem-2017-159",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Três alunos, X, Y e Z, estão matriculados em um curso\nde inglês. Para avaliar esses alunos, o professor optou por\nfazer cinco provas. Para que seja aprovado nesse curso,\no aluno deverá ter a média aritmética das notas das cinco\nprovas maior ou igual a 6. Na tabela, estão dispostas as\nnotas que cada aluno tirou em cada prova.\n\nCom base nos dados da tabela e nas informações dadas,\nficará(ão) reprovado(s)",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-159/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-168",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.14,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma instituição de ensino superior ofereceu vagas\nem um processo seletivo de acesso a seus cursos.\nFinalizadas as inscrições, foi divulgada a relação do\nnúmero de candidatos por vaga em cada um dos cursos\noferecidos. Esses dados são apresentados no quadro.\n\nQual foi o número total de candidatos inscritos nesse\nprocesso seletivo?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-168/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-146",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.15,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa precisa contratar um operário para\nfazer um serviço em sua casa. Para isso, ela postou um\nanúncio em uma rede social.\nCinco pessoas responderam informando preços por\nhora trabalhada, gasto diário com transporte e tempo\nnecessário para conclusão do serviço, conforme valores\napresentados no quadro.\n\nSe a pessoa pretende gastar o mínimo possível com essa\ncontratação, irá contratar o operário",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-172",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.17,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os alunos de uma turma escolar foram divididos em\ndois grupos. Um grupo jogaria basquete, enquanto o\noutro jogaria futebol. Sabe-se que o grupo de basquete\né formado pelos alunos mais altos da classe e tem\numa pessoa a mais do que o grupo de futebol. A tabela\nseguinte apresenta informações sobre as alturas dos\nalunos da turma.\n\nOs alunos P, J, F e M medem, respectivamente,\n1,65 m, 1,66 m, 1,67 m e 1,68 m, e as suas alturas não\nsão iguais a de nenhum outro colega da sala.\nSegundo essas informações, argumenta-se que os\nalunos P, J, F e M jogaram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-172/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2020-167",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma loja de cosméticos colocou à venda\ncinco diferentes tipos de perfume, tendo em estoque na\nloja as mesmas quantidades de cada um deles. O setor\nde controle de estoque encaminhou ao gerente registros\ngráficos descrevendo os preços unitários de cada\nperfume, em real, e a quantidade vendida de cada um\ndeles, em percentual, ocorrida no mês de novembro.\nPreço do perfume por unidade (R$)\n\nPerfume V\n32%\n\nPerfume IV\n29%\nPerfume III\n16%\nPerfume I\n13%\nPerfume II\n10%\nPorcentagem da quantidade vendida de\ncada perfume\n\nDados a chegada do final de ano e o aumento das\nvendas, a gerência pretende aumentar a quantidade\nestocada do perfume do tipo que gerou a maior\narrecadação em espécie, em real, no mês de novembro.\nNessas condições, qual o tipo de perfume que deverá ter\nmaior reposição no estoque?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-167/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2021-170",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2023-165",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.25,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Os 100 funcionários de uma empresa estão\ndistribuídos em dois setores: Produção e Administração.\nOs funcionários de um mesmo setor recebem salários\ncom valores iguais. O quadro apresenta a quantidade de\nfuncionários por setor e seus respectivos salários.\n\nA média dos salários dos 100 funcionários dessa\nempresa, em real, é",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-158",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.28,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-158/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-143",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um casal planejou uma viagem e definiu como teto para o gasto diário um valor de até R$ 1 000,00. Antes de\ndecidir o destino da viagem, fizeram uma pesquisa sobre a taxa de câmbio vigente para as moedas de cinco países\nque desejavam visitar e também sobre as estimativas de gasto diário em cada um, com o objetivo de escolher o\ndestino que apresentasse o menor custo diário em real.\nO quadro mostra os resultados obtidos com a pesquisa realizada.\n\nNessas condições, qual será o destino escolhido para a viagem?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
      "options": [
        {
          "text": "Austrália.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Canadá.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "EUA.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "França.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Reino Unido",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Avaliar a razoabilidade de um resultado numérico na construção de argumentos sobre afirmações quantitativas."
    },
    {
      "id": "leitura-tabelas-enem-2020-164",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No Brasil, o tempo necessário para um estudante\nrealizar sua formação até a diplomação em um\ncurso superior, considerando os 9 anos de ensino\nfundamental, os 3 anos do ensino médio e os 4 anos de\ngraduação (tempo médio), é de 16 anos. No entanto,\na realidade dos brasileiros mostra que o tempo médio\nde estudo de pessoas acima de 14 anos é ainda muito\npequeno, conforme apresentado na tabela.\nTempo médio de estudo de pessoas acima de 14 anos\n\nDisponível em: www.ibge.gov.br. Acesso em: 19 dez. 2012 (adaptado).\nConsidere que o incremento no tempo de estudo,\na cada período, para essas pessoas, se mantenha\nconstante até o ano 2050, e que se pretenda chegar ao\npatamar de 70% do tempo necessário à obtenção do\ncurso superior dado anteriormente.\nO ano em que o tempo médio de estudo de pessoas\nacima de 14 anos atingirá o percentual pretendido será",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-164/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2021-169",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O quadro apresenta o número de terremotos de magnitude maior ou igual a 7, na escala Richter, ocorridos\nem nosso planeta nos anos de 2000 a 2011.\n\n% G# 2 I + % I]] +  ( J (J #] +  ]!  ] ¼/ 2 (%+%( I { J ( ~}{~ _ % k(\nUm pesquisador acredita que a mediana representa bem o número anual típico de terremotos em um período.\nSegundo esse pesquisador, o número anual típico de terremotos de magnitude maior ou igual a 7 é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-169/statement-01.png"
      ],
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2017-153",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.39,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Num dia de tempestade, a alteração na profundidade\nde um rio, num determinado local, foi registrada durante\num período de 4 horas. Os resultados estão indicados no\ngráfico de linhas. Nele, a profundidade h, registrada às\n13 horas, não foi anotada e, a partir de h, cada unidade\nsobre o eixo vertical representa um metro.\n\nHora\n0\nProfundidade (m)\nRegistro de profundidade\n\nFoi informado que entre 15 horas e 16 horas, a\nprofundidade do rio diminuiu em 10%.\nÀs 16 horas, qual é a profundidade do rio, em metro, no\nlocal onde foram feitos os registros?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-153/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2021-167",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-143",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.41,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "No período de 2005 a 2013, o valor de venda dos\nimóveis em uma cidade apresentou alta, o que resultou\nno aumento dos aluguéis. Os gráficos apresentam a\nevolução desses valores, para um mesmo imóvel, no\nmercado imobiliário dessa cidade.\n\nA rentabilidade do aluguel de um imóvel é calculada\npela razão entre o valor mensal de aluguel e o valor de\nmercado desse imóvel.\nCom base nos dados fornecidos, em que ano a\nrentabilidade do aluguel foi maior?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-173",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.43,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma das informações que pode auxiliar no\ndimensionamento do número de pediatras que devem\natender em uma Unidade Básica de Saúde (UBS) é\no número que representa a mediana da quantidade\nde crianças por família existente na região sob sua\nresponsabilidade. O quadro mostra a distribuição das\nfrequências do número de crianças por família na região\nde responsabilidade de uma UBS.\n\n5/50\nO número que representa a mediana da quantidade de\ncrianças por família nessa região é",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-173/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2023-144",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.45,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gerente de uma fábrica pretende comparar a evolução das vendas de dois produtos similares (I e II). Para isso,\npassou a verificar o número de unidades vendidas de cada um desses produtos em cada mês. Os resultados dessa\nverificação, para os meses de abril a junho, são apresentados na tabela.\n\nO gerente estava decidido a cessar a produção do produto II no mês seguinte àquele em que as vendas do\nproduto I superassem as do produto II.\nSuponha que a variação na quantidade de unidades vendidas dos produtos I e II se manteve, mês a mês, como\nno período representado na tabela.\nEm qual mês o produto II parou de ser produzido?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-144/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2017-166",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma bicicleta do tipo mountain bike tem uma coroa\ncom 3 engrenagens e uma catraca com 6 engrenagens,\nque, combinadas entre si, determinam 18 marchas\n(número de engrenagens da coroa vezes o número de\nengrenagens da catraca).\n\nOs números de dentes das engrenagens das coroas\ne das catracas dessa bicicleta estão listados no quadro.\n\nSabe-se que o número de voltas efetuadas pela\nroda traseira a cada pedalada é calculado dividindo-se a\nquantidade de dentes da coroa pela quantidade de dentes\nda catraca.\nDurante um passeio em uma bicicleta desse tipo,\ndeseja-se fazer um percurso o mais devagar possível,\nescolhendo, para isso, uma das seguintes combinações\nde engrenagens (coroa x catraca):\n\nA combinação escolhida para realizar esse passeio da\nforma desejada é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-166/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-166/statement-02.png",
        "/enem-generated/enem-2017/matematica/question-166/statement-03.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "expectedSeconds": 130,
      "skill": "Avaliar a razoabilidade de um resultado numérico na construção de argumentos sobre afirmações quantitativas."
    },
    {
      "id": "leitura-tabelas-enem-2021-164",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2024-137",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2024 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2017-148",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.54,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A avaliação de rendimento de alunos de um curso\nuniversitário baseia-se na média ponderada das notas\nobtidas nas disciplinas pelos respectivos números de\ncréditos, como mostra o quadro:\nAvaliação\nMédia de notas (M)\nExcelente\n9 < M ≤ 10\nBom\n7 ≤ M ≤ 9\nRegular\n5 ≤ M < 7\nRuim\n3 ≤ M < 5\nPéssimo\nM < 3\nQuanto melhor a avaliação de um aluno em\ndeterminado período letivo, maior sua prioridade na\nescolha de disciplinas para o período seguinte.\nDeterminado aluno sabe que se obtiver avaliação\n“Bom” ou “Excelente” conseguirá matrícula nas disciplinas\nque deseja. Ele já realizou as provas de 4 das 5 disciplinas\nem que está matriculado, mas ainda não realizou a prova\nda disciplina I, conforme o quadro.\n\nPara que atinja seu objetivo, a nota mínima que ele deve\nconseguir na disciplina I é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2017-170",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2017 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-166",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.57,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Em uma fábrica de refrigerantes, é necessário\nque se faça periodicamente o controle no processo\nde engarrafamento para evitar que sejam envasadas\ngarrafas fora da especificação do volume escrito no rótulo.\nDiariamente, durante 60 dias, foram anotadas as\nquantidades de garrafas fora dessas especificações.\nO resultado está apresentado no quadro.\nQuantidade de garrafas fora das\nespecificações por dia\nQuantidade\n\nA média diária de garrafas fora das especificações no\nperíodo considerado é",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-166/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2021-161",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2023-146",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A foto mostra a construção de uma cisterna destinada\nao armazenamento de água. Uma cisterna como essa, na\nforma de cilindro circular reto com 3 m² de área da base,\nfoi abastecida por um curso-d’água com vazão constante.\nO seu proprietário registrou a altura do nível da água no\ninterior da cisterna durante o abastecimento em diferentes\nmomentos de um mesmo dia, conforme o quadro.\nHorário (h)\nNível da água (m)\n6:00/0,5\n8:00/1,1\n12:00/2,3\n15:00/3,2\n\nDisponível em: www.paraibamix.com. Acesso em: 3 dez. 2012.\nQual foi a vazão, em metro cúbico por hora, do\ncurso-d’água que abasteceu a cisterna?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2021-171",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2021 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-138",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.68,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O gráfico a seguir mostra a evolução mensal das\nvendas de certo produto de julho a novembro de 2011.\n\nSabe-se que o mês de julho foi o pior momento da\nempresa em 2011 e que o número de unidades vendidas\ndesse produto em dezembro de 2011 foi igual à média\naritmética do número de unidades vendidas nos meses\nde julho a novembro do mesmo ano.\nO gerente de vendas disse, em uma reunião da\ndiretoria, que, se essa redução no número de unidades\nvendidas de novembro para dezembro de 2011 se\nmantivesse constante nos meses subsequentes, as\nvendas só voltariam a ficar piores que julho de 2011\napenas no final de 2012.\nO diretor financeiro rebateu imediatamente esse\nargumento mostrando que, mantida a tendência,\nisso aconteceria já em",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2018-173",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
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
      "stem": "ENEM 2018 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2020-148",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A fabricação da Bandeira Nacional deve obedecer ao\ndescrito na Lei n. 5.700, de 1º de setembro de 1971, que\ntrata dos Símbolos Nacionais. No artigo que se refere às\ndimensões da Bandeira, observa-se:\n“Para cálculos das dimensões, será tomada por base\na largura, dividindo-a em 14 (quatorze) partes iguais,\nsendo que cada uma das partes será considerada uma\nmedida ou módulo (M). Os demais requisitos dimensionais\nseguem o critério abaixo:\nI.\nComprimento será de vinte módulos (20 M);\nII. A distância dos vértices do losango amarelo ao\nquadro externo será de um módulo e sete décimos\n\nIII. O raio do círculo azul no meio do losango\namarelo será de três módulos e meio (3,5 M).”\nBRASIL. Lei n. 5.700, de 1º de setembro de 1971.Disponível em: www.planalto.gov.br.\nAcesso em: 15 set. 2015.\nA figura indica as cores da bandeira do Brasil e\nlocaliza o quadro externo a que se refere a Lei n. 5.700.\n\nComprimento do quadro externo\nLargura do quadro externo\n\nUm torcedor, preparando-se para a Copa do Mundo\ne dispondo de cortes de tecidos verde (180 cm x 150 cm)\ne amarelo (o quanto baste), deseja confeccionar a maior\nBandeira Nacional possível a partir das medidas do tecido\nverde.\nQual a medida, em centímetro, do lado do menor\nquadrado de tecido azul que deverá ser comprado para\nconfecção do círculo da bandeira desejada?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2020 · Leitura de tabelas",
      "options": [
        {
          "text": "27",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "32",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "53",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "63",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "90",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Avaliar propostas de intervenção na realidade envolvendo variação de grandezas."
    },
    {
      "id": "leitura-tabelas-enem-2019-177",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A taxa de urbanização de um município é dada pela razão entre a população urbana e a população total do\nmunicípio (isto é, a soma das populações rural e urbana). Os gráficos apresentam, respectivamente, a população\nurbana e a população rural de cinco municípios (I, II, III, IV, V) de uma mesma região estadual. Em reunião\nentre o governo do estado e os prefeitos desses municípios, ficou acordado que o município com maior taxa de\nurbanização receberá um investimento extra em infraestrutura.\n\n4 000/5 000\n\nSegundo o acordo, qual município receberá o investimento extra?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2023-145",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa de transporte faz regularmente um levantamento do número de viagens realizadas durante o dia\npor todos os 160 motoristas cadastrados em seu aplicativo. Em um certo dia, foi gerado um relatório, por meio de um\ngráfico de barras, no qual se relacionaram a quantidade de motoristas com a quantidade de viagens realizadas até\naquele instante do dia.\n\nComparando os valores da média, da mediana e da moda da distribuição das quantidades de viagens realizadas\npelos motoristas cadastrados nessa empresa, obtém-se",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-145/statement-01.png"
      ],
      "stem": "ENEM 2023 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2022-151",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.77,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma máquina em operação tem sua temperatura\nTmonitorada por meio de um registro gráfico, ao longo do\ntempo t. Essa máquina possui um pistão cuja velocidade\nVvaria com a temperatura T da máquina, de acordo\ncom a expressão V = T₂ − 4. Após a máquina funcionar\ndurante o intervalo de tempo de 10 horas, o seu operador\nanalisa o registro gráfico, apresentado na figura, para\navaliar a necessidade de eventuais ajustes, sabendo que\na máquina apresenta falhas de funcionamento quando a\nvelocidade do pistão se anula.\nT (ºC)\n\nQuantas vezes a velocidade do pistão se anulou durante\nas 10 horas de funcionamento?",
      "statementImageUrls": [
        "/enem-generated/enem-2022/matematica/question-151/statement-01.png"
      ],
      "stem": "ENEM 2022 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2019-150",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.79,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O serviço de meteorologia de uma cidade emite\nrelatórios diários com a previsão do tempo. De posse\ndessas informações, a prefeitura emite três tipos de\nalertas para a população:\n• Alerta cinza: deverá ser emitido sempre que a\nprevisão do tempo estimar que a temperatura\nserá inferior a 10 °C, e a umidade relativa do ar\nfor inferior a 40%;\n• Alerta laranja: deverá ser emitido sempre que a\nprevisão do tempo estimar que a temperatura deve\nvariar entre 35 °C e 40 °C, e a umidade relativa do\nar deve ficar abaixo de 30%;\n• Alerta vermelho: deverá ser emitido sempre que\na previsão do tempo estimar que a temperatura\nserá superior a 40 °C, e a umidade relativa do ar\nfor inferior a 25%.\nUm resumo da previsão do tempo nessa cidade,\npara um período de 15 dias, foi apresentado no gráfico.\n\nDecorridos os 15 dias de validade desse relatório,\num funcionário percebeu que, no período a que se refere\no gráfico, foram emitidos os seguintes alertas:\n• Dia 1: alerta cinza;\n• Dia 12: alerta laranja;\n• Dia 13: alerta vermelho.\nEm qual(is) desses dias o(s) aviso(s) foi(ram) emitido(s)\ncorretamente?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-150/statement-01.png"
      ],
      "stem": "ENEM 2019 · Leitura de tabelas",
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
      "id": "leitura-tabelas-enem-2024-166",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.81,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um artesão utiliza dois tipos de componentes, X e\nY, nos enfeites que produz. Ele sempre compra todos os\ncomponentes em uma mesma loja. O quadro apresenta\nos preços dos dois tipos de componentes nas lojas I e II.\n\nEle confeccionará enfeites formados por duas unidades\ndo componente X e uma unidade do componente Y e\nefetuará a compra na loja que oferecer o menor valor total\npara a confecção de um enfeite.\nO artesão efetuará a compra na loja",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-166/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de tabelas",
      "options": [
        {
          "text": "I, pois o valor é R$ 7,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "I, pois o valor é R$ 4,00.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II, pois o valor é R$ 6,00.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "I, pois anuncia o componente com o menor preço.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II, pois o componente X, que é o mais utilizado, tem menor preço.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 166 — ENEM 2024 — Matemática"
    },
    {
      "id": "leitura-tabelas-enem-2017-173",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.85,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Dois reservatórios A e B são alimentados por bombas distintas por um período de 20 horas. A quantidade de água\ncontida em cada reservatório nesse período pode ser visualizada na figura.\n\nReservatório B\n\nTempo (h)\nReservatório B\nReservatório A\n\nO número de horas em que os dois reservatórios contêm a mesma quantidade de água é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-173/statement-01.png"
      ],
      "stem": "ENEM 2017 · Leitura de tabelas",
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
    },
    {
      "id": "leitura-tabelas-enem-2024-136",
      "kc": "leitura_tabelas",
      "topic": "Leitura de tabelas",
      "difficulty": "dificil",
      "difficultyValue": 0.86,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma empresa produz mochilas escolares sob\nencomenda. Essa empresa tem um custo total de produção,\ncomposto por um custo fixo, que não depende do número\nde mochilas, mais um custo variável, que é proporcional\nao número de mochilas produzidas. O custo total cresce\nde forma linear, e a tabela apresenta esse custo para três\nquantidades de mochilas produzidas.\n\nO custo total, em real, para a produção de 80 mochilas será",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-136/statement-01.png"
      ],
      "stem": "ENEM 2024 · Leitura de tabelas",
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
  contentSteps: buildContentSteps("leitura-tabelas", "Leitura de tabelas", "como localizar a coluna certa, comparar linhas e evitar troca de unidade", "Exemplo para praticar Leitura de tabelas", "Uma tabela mostra 12 unidades vendidas na loja A e 18 na loja B. Quantas unidades a loja B vendeu a mais?", "Compare os dois valores diretamente. A diferenca e 18 - 12 = 6. Em leitura de tabela, o primeiro passo e identificar a grandeza certa antes de calcular."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
