import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-fracoes",
  kc: "fracoes",
  topic: "Fracoes",
  questions:   [
    {
      "id": "fracoes-enem-2021-167",
      "kc": "fracoes",
      "topic": "Fracoes",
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
      "stem": "ENEM 2021 · Fracoes",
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
      "id": "fracoes-enem-2022-172",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A luminosidade Lde uma estrela está relacionada com\no raio Re com a temperatura Tdessa estrela segundo a\nLei de Stefan-Boltzmann: L = c ⋅ R₂ ⋅ T₄, em que c é uma\nconstante igual para todas as estrelas.\nDisponível em: http://ciencia.hsw.uol.com.br. Acesso em: 22 nov. 2013 (adaptado).\nConsidere duas estrelas E e F, sendo que a estrelaE\ntem metade do raio da estrela F e o dobro da temperatura\nde F.\nIndique por LE e LF suas respectivas luminosidades.\nA relação entre as luminosidades dessas duas estrelas é\ndada por",
      "statementImageUrls": [],
      "stem": "ENEM 2022 · Fracoes",
      "options": [
        {
          "text": "L L",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "L L",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "LE = LF",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "LE = 4LF",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "LE = 8LF",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema.",
          "imageUrl": "/enem-generated/enem-2022/matematica/question-172/option-e-01.png"
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Identificar a relação de dependência entre grandezas."
    },
    {
      "id": "fracoes-enem-2024-142",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "dificil",
      "difficultyValue": 0.68,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Atualmente, há telefones celulares com telas de\ndiversos tamanhos e em formatos retangulares. Alguns\ndeles apresentam telas medindo 3 1/2\npolegadas, com\ndeterminadas especificações técnicas. Além disso, em\nmuitos modelos, com a inclusão de novas funções no\ncelular, suas telas ficaram maiores, sendo muito comum\n\nDisponível em: www.tecmundo.com.br.\nAcesso em: 5 nov. 2014 (adaptado).\nA diferença de tamanho, em valor absoluto, entre as\nmedidas, em polegada, das telas do celular 2 e do celular 1,\nrepresentada apenas com uma casa decimal, é",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-142/statement-01.png"
      ],
      "stem": "ENEM 2024 · Fracoes",
      "options": [
        {
          "text": "0,1.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "0,5.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "1,0.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,3.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "1,8. *020125AM17*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Questão 142 — ENEM 2024 — Matemática"
    },
    {
      "id": "fracoes-enem-2019-141",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Uma pessoa, que perdeu um objeto pessoal quando\nvisitou uma cidade, pretende divulgar nos meios de\ncomunicação informações a respeito da perda desse\nobjeto e de seu contato para eventual devolução.\nNo entanto, ela lembra que, de acordo com o Art. 1 234\ndo Código Civil, poderá ter que pagar pelas despesas\ndo transporte desse objeto até sua cidade e poderá ter\nque recompensar a pessoa que lhe restituir o objeto\nem, pelo menos, 5% do valor do objeto.\nEla sabe que o custo com transporte será de\num quinto do valor atual do objeto e, como ela tem\nmuito interesse em reavê-lo, pretende ofertar o maior\npercentual possível de recompensa, desde que o\ngasto total com as despesas não ultrapasse o valor\natual do objeto.\nNessas condições, o percentual sobre o valor do objeto,\ndado como recompensa, que ela deverá ofertar é igual a",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Fracoes",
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
      "id": "fracoes-enem-2019-161",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "As luminárias para um laboratório de matemática\nserão fabricadas em forma de sólidos geométricos.\nUma delas terá a forma de um tetraedro truncado.\nEsse sólido é gerado a partir de secções paralelas\na cada uma das faces de um tetraedro regular.\nPara essa luminária, as secções serão feitas de\nmaneira que, em cada corte, um terço das arestas\nseccionadas serão removidas. Uma dessas secções\nestá indicada na figura.\n\nEssa luminária terá por faces",
      "statementImageUrls": [],
      "stem": "ENEM 2019 · Fracoes",
      "options": [
        {
          "text": "4 hexágonos regulares e 4 triângulos equiláteros.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "2 hexágonos regulares e 4 triângulos equiláteros.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "4 quadriláteros e 4 triângulos isósceles.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "3 quadriláteros e 4 triângulos isósceles.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "3 hexágonos regulares e 4 triângulos equiláteros.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Identificar características de figuras planas ou espaciais."
    },
    {
      "id": "fracoes-enem-2021-177",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "dificil",
      "difficultyValue": 0.83,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "J  % ' 2 '\ndardos pretende tornar o campeonato mais competitivo.\n2 J % ' $ $\njogador lança 3 dardos e pontua caso acerte pelo menos\num deles no alvo. O organizador considera que, em\nmédia, os jogadores têm, em cada lançamento, 1/2 de\nprobabilidade de acertar um dardo no alvo.\n\" J # $ %2 \"\nas regras de modo que a probabilidade de um jogador\n\nCom base nos valores considerados pelo organizador da\n% ' $ G #\nser disponibilizados em uma rodada para tornar o jogo\nmais atrativo é",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2021 · Fracoes",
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
      "id": "fracoes-adapted-razao-proporcao-enem-2024-167",
      "kc": "fracoes",
      "topic": "Fracoes",
      "difficulty": "facil",
      "difficultyValue": 0.21,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "João e Felipe participaram, na escola, de uma maratona\nde matemática na qual, durante uma semana, resolveram\n200 questões cada. Nessa maratona, a porcentagem P de\nacertos de cada participante é convertida em um conceito:\n• insatisfatório: se 0 ≤ P < 50;\n• regular: se 50 ≤ P < 60;\n• bom: se 60 ≤ P < 75;\n• muito bom: se 75 ≤ P < 90;\n• excelente: se 90 ≤ P ≤ 100.\nJoão acertou 75% das questões da maratona e Felipe\nacertou 30% a menos que a quantidade de questões que\nJoão acertou.\nOs conceitos de João e Felipe foram, respectivamente,",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-167/statement-01.png"
      ],
      "stem": "ENEM 2024 · Fracoes",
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
    }
  ],
  contentSteps: buildContentSteps("fracoes", "Fracoes", "como comparar fracoes, simplificar e transformar a fracao em leitura proporcional", "Exemplo para praticar Fracoes", "Se 2 de 5 partes de uma receita sao de leite, qual fracao representa o leite?", "Basta escrever a parte sobre o total: 2/5. Quando a leitura estiver clara, a fracao vira a linguagem natural do problema."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
