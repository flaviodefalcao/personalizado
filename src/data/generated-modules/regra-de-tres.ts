import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-regra-de-tres",
  kc: "regra_de_tres",
  topic: "Regra de tres",
  questions:   [
    {
      "id": "regra-de-tres-enem-2018-137",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O colesterol total de uma pessoa é obtido pela\nsoma da taxa do seu “colesterol bom” com a taxa do\nseu “colesterol ruim”. Os exames periódicos, realizados\nem um paciente adulto, apresentaram taxa normal\nde “colesterol bom”, porém, taxa do “colesterol ruim”\nWDPEpP FKDPDGR /'/ GH PJ G/\n2 TXDGUR DSUHVHQWD XPD FODVVL¿FDomR GH DFRUGR FRP\nDV WD[DV GH /'/ HP DGXOWRV\nTaxa de LDL (mg/dL)\nÓtima\nMenor do que 100\n\n/LPLWH\nDe 130 a 159\nAlta\nDe 160 a 189\nMuito alta\n190 ou mais\n'LVSRQtYHO HP ZZZ PLQKDYLGD FRP EU $FHVVR HP RXW DGDSWDGR\nO paciente, seguindo as recomendações médicas\nVREUH HVWLOR GH YLGD H DOLPHQWDomR UHDOL]RX R H[DPH\nORJR DSyV R SULPHLUR PrV H D WD[D GH /'/ UHGX]LX\nNo mês seguinte, realizou novo exame e constatou uma\nUHGXomR GH PDLV QD WD[D GH /'/\nDe acordo com o resultado do segundo exame, a\nFODVVL¿FDomR GD WD[D GH /'/ GR SDFLHQWH p",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-137/statement-01.png"
      ],
      "stem": "ENEM 2018 · Regra de tres",
      "options": [
        {
          "text": "ótima.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "próxima de ótima.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "limite.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "alta.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "muito alta.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Avaliar a razoabilidade de um resultado numérico na construção de argumentos sobre afirmações quantitativas."
    },
    {
      "id": "regra-de-tres-enem-2021-154",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "% 2 ' % ' % _R) e seu respectivo imposto devido (I).\nPreço do produto (R)\nImposto devido (I)\nR 5 000\nisento\n5 000 R 10 000/10% de (R 5 000)\n10 000 R 15 000\n500 30% de (R 10 000)",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-154/statement-01.png"
      ],
      "stem": "ENEM 2021 · Regra de tres",
      "options": [
        {
          "text": "R I\n2 000 0/5 000 10 000 15 000",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "R I\n1 000 0/5 000 10 000 15 000",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "R I\n1 000 0/5 000 10 000 15 000 22",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "R I\n2 000 0/5 000 10 000 15 000",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "R I\n1 000 0/5 000 10 000 15 000",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 105,
      "skill": "Identificar a relação de dependência entre grandezas."
    },
    {
      "id": "regra-de-tres-enem-2019-143",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um casal planejou uma viagem e definiu como teto para o gasto diário um valor de até R$ 1 000,00. Antes de\ndecidir o destino da viagem, fizeram uma pesquisa sobre a taxa de câmbio vigente para as moedas de cinco países\nque desejavam visitar e também sobre as estimativas de gasto diário em cada um, com o objetivo de escolher o\ndestino que apresentasse o menor custo diário em real.\nO quadro mostra os resultados obtidos com a pesquisa realizada.\n\nNessas condições, qual será o destino escolhido para a viagem?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2019 · Regra de tres",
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
      "id": "regra-de-tres-enem-2022-170",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.95,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Um médico faz o acompanhamento clínico de um grupo de pessoas que realizam atividades físicas diariamente.\nEle observou que a perda média de massa dessas pessoas para cada hora de atividade física era de 1,5 kg. Sabendo\nque a massa de 1 L de água é de 1 kg, ele recomendou que ingerissem, ao longo das 3 horas seguintes ao final da\natividade, uma quantidade total de água correspondente a 40% a mais do que a massa perdida na atividade física,\npara evitar desidratação.\nSeguindo a recomendação médica, uma dessas pessoas ingeriu, certo dia, um total de 1,7 L de água após\nterminar seus exercícios físicos.\nPara que a recomendação médica tenha efetivamente sido respeitada, a atividade física dessa pessoa, nesse dia, durou",
      "statementImageUrls": [],
      "stem": "ENEM 2022 · Regra de tres",
      "options": [
        {
          "text": "30 minutos ou menos.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "mais de 35 e menos de 45 minutos.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "mais de 45 e menos de 55 minutos.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "mais de 60 e menos de 70 minutos.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "70 minutos ou mais.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 85,
      "skill": "Analisar informações envolvendo a variação de grandezas como recurso para a construção de argumentação."
    },
    {
      "id": "regra-de-tres-enem-2024-176",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.39,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um instituto de pesquisa constatou que, nos últimos\ndez anos, o crescimento populacional de uma cidade foi\nde 135,25%.\nQual é a representação decimal da taxa percentual desse\ncrescimento populacional?",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math-blue/question-176/statement-01.png"
      ],
      "stem": "ENEM 2024 · Regra de tres",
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
      "id": "regra-de-tres-enem-2017-151",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.52,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um instituto de pesquisas eleitorais recebe uma\nencomenda na qual a margem de erro deverá ser de, no\nmáximo, 2 pontos percentuais (0,02).\nO instituto tem 5 pesquisas recentes, P1 a P5, sobre\no tema objeto da encomenda e irá usar a que tiver o erro\nmenor que o pedido.\nOs dados sobre as pesquisas são os seguintes:\n\nem que σ é um parâmetro e N é o número de pessoas\nentrevistadas pela pesquisa.\nQual pesquisa deverá ser utilizada?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-151/statement-01.png",
        "/enem-generated/enem-2017/matematica/question-151/statement-02.png"
      ],
      "stem": "ENEM 2017 · Regra de tres",
      "options": [
        {
          "text": "P1",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "P2",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "P3",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "P4",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "P5",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        }
      ],
      "correctIndex": 3,
      "explanation": "A alternativa D e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Analisar informações envolvendo a variação de grandezas como recurso para a construção de argumentação."
    },
    {
      "id": "regra-de-tres-enem-2017-172",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.55,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A energia solar vai abastecer parte da demanda de energia\ndo campus de uma universidade brasileira. A instalação de\npainéis solares na área dos estacionamentos e na cobertura\ndo hospital pediátrico será aproveitada nas instalações\nuniversitárias e também ligada na rede da companhia elétrica\ndistribuidora de energia.\nO projeto inclui 100 m² de painéis solares que ficarão\ninstalados nos estacionamentos, produzindo energia elétrica\ne proporcionando sombra para os carros. Sobre o hospital\npediátrico serão colocados aproximadamente 300 m² de\npainéis, sendo 100 m² para gerar energia elétrica utilizada no\ncampus, e 200 m² para geração de energia térmica, produzindo\naquecimento de água utilizada nas caldeiras do hospital.\nSuponha que cada metro quadrado de painel solar\npara energia elétrica gere uma economia de 1 kWh por dia\ne cada metro quadrado produzindo energia térmica permita\neconomizar 0,7 kWh por dia para a universidade. Em\numa segunda fase do projeto, será aumentada em 75%\na área coberta pelos painéis solares que geram energia\nelétrica. Nessa fase também deverá ser ampliada a área\nde cobertura com painéis para geração de energia térmica.",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-172/statement-01.png"
      ],
      "stem": "ENEM 2017 · Regra de tres",
      "options": [
        {
          "text": "231.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "431.",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "472.",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "523.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "672.",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar propostas de intervenção na realidade envolvendo variação de grandezas."
    },
    {
      "id": "regra-de-tres-enem-2018-165",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.55,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-165/statement-01.png"
      ],
      "stem": "ENEM 2018 · Regra de tres",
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
      "id": "regra-de-tres-enem-2021-160",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.55,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "2 %  % B% P ' @ ½ {}$}}( 2 Z % % }} J P J $ ¹}} J\n! / + 2 ' ( 2 $ % ' % % P ' I\n\n2 ' % ' $ + # ? &} % ' 2 J ! / $\n% ' 2 ( 2 \" P ' $ ! / + 2 ' (\nPortanto, terá que reduzir a quantidade de frango.",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-160/statement-01.png",
        "/enem-generated/enem-2021/matematica/question-160/statement-02.png"
      ],
      "stem": "ENEM 2021 · Regra de tres",
      "options": [
        {
          "text": "12,5",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "28,0",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "30,0",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "50,0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "70,0",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Avaliar propostas de intervenção na realidade envolvendo variação de grandezas."
    },
    {
      "id": "regra-de-tres-enem-2017-170",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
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
      "stem": "ENEM 2017 · Regra de tres",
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
      "id": "regra-de-tres-enem-2022-172",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A luminosidade Lde uma estrela está relacionada com\no raio Re com a temperatura Tdessa estrela segundo a\nLei de Stefan-Boltzmann: L = c ⋅ R₂ ⋅ T₄, em que c é uma\nconstante igual para todas as estrelas.\nDisponível em: http://ciencia.hsw.uol.com.br. Acesso em: 22 nov. 2013 (adaptado).\nConsidere duas estrelas E e F, sendo que a estrelaE\ntem metade do raio da estrela F e o dobro da temperatura\nde F.\nIndique por LE e LF suas respectivas luminosidades.\nA relação entre as luminosidades dessas duas estrelas é\ndada por",
      "statementImageUrls": [],
      "stem": "ENEM 2022 · Regra de tres",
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
      "id": "regra-de-tres-enem-2023-146",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A foto mostra a construção de uma cisterna destinada\nao armazenamento de água. Uma cisterna como essa, na\nforma de cilindro circular reto com 3 m² de área da base,\nfoi abastecida por um curso-d’água com vazão constante.\nO seu proprietário registrou a altura do nível da água no\ninterior da cisterna durante o abastecimento em diferentes\nmomentos de um mesmo dia, conforme o quadro.\nHorário (h)\nNível da água (m)\n6:00/0,5\n8:00/1,1\n12:00/2,3\n15:00/3,2\n\nDisponível em: www.paraibamix.com. Acesso em: 3 dez. 2012.\nQual foi a vazão, em metro cúbico por hora, do\ncurso-d’água que abasteceu a cisterna?",
      "statementImageUrls": [
        "/enem-generated/enem-2023/matematica/question-146/statement-01.png"
      ],
      "stem": "ENEM 2023 · Regra de tres",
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
      "id": "regra-de-tres-enem-2018-174",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "dificil",
      "difficultyValue": 0.7,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "2V JXLQGDVWHV VmR IXQGDPHQWDLV HP FDQWHLURV GH REUDV QR PDQHMR GH PDWHULDLV SHVDGRV FRPR YLJDV GH DoR\n$ ¿JXUD LOXVWUD XPD VHTXrQFLD GH HVWiJLRV HP TXH XP JXLQGDVWH LoD XPD YLJD GH DoR TXH VH HQFRQWUD LQLFLDOPHQWH\nno solo.\n\nCabo de aço\n\nViga\n\nM\nM\n\nO\nEstágio 1\nO\nEstágio 2\nM\n\nO\nEstágio 3\n1D ¿JXUD R SRQWR 2 UHSUHVHQWD D SURMHomR RUWRJRQDO GR FDER GH DoR VREUH R SODQR GR FKmR H HVWH VH PDQWpP\nna vertical durante todo o movimento de içamento da viga, que se inicia no tempo t HVWiJLR H ¿QDOL]D QR\ntempo tf (estágio 3). Uma das extremidades da viga é içada verticalmente a partir do ponto O, enquanto que a outra\nH[WUHPLGDGH GHVOL]D VREUH R VROR HP GLUHomR DR SRQWR 2 &RQVLGHUH TXH R FDER GH DoR XWLOL]DGR SHOR JXLQGDVWH\nSDUD LoDU D YLJD ¿TXH VHPSUH QD SRVLomR YHUWLFDO 1D ¿JXUD R SRQWR 0 UHSUHVHQWD R SRQWR PpGLR GR VHJPHQWR TXH\nrepresenta a viga.\n2 JUi¿FR TXH GHVFUHYH D GLVWkQFLD GR SRQWR 0 DR SRQWR 2 HP IXQomR GR WHPSR HQWUH W 0 e tf, é",
      "statementImageUrls": [],
      "stem": "ENEM 2018 · Regra de tres",
      "options": [
        {
          "text": "Distância Tempo\ntf\n0",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        },
        {
          "text": "Distância Tempo\n0\ntf",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "Distância Tempo\n0\ntf",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Distância Tempo\n0\ntf",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "Distância Tempo\n0\ntf",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 0,
      "explanation": "A alternativa A e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 140,
      "skill": "Identificar a relação de dependência entre grandezas."
    },
    {
      "id": "regra-de-tres-enem-2017-143",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Às 17 h 15 min começa uma forte chuva, que cai\ncom intensidade constante. Uma piscina em forma\nde um paralelepípedo retângulo, que se encontrava\ninicialmente vazia, começa a acumular a água da chuva\ne, às 18 horas, o nível da água em seu interior alcança\n20 cm de altura. Nesse instante, é aberto o registro que\nlibera o escoamento da água por um ralo localizado no\nfundo dessa piscina, cuja vazão é constante. Às 18 h 40 min\na chuva cessa e, nesse exato instante, o nível da água na\npiscina baixou para 15 cm.\nO instante em que a água dessa piscina terminar de\nescoar completamente está compreendido entre",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Regra de tres",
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
      "id": "regra-de-tres-enem-2020-148",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A fabricação da Bandeira Nacional deve obedecer ao\ndescrito na Lei n. 5.700, de 1º de setembro de 1971, que\ntrata dos Símbolos Nacionais. No artigo que se refere às\ndimensões da Bandeira, observa-se:\n“Para cálculos das dimensões, será tomada por base\na largura, dividindo-a em 14 (quatorze) partes iguais,\nsendo que cada uma das partes será considerada uma\nmedida ou módulo (M). Os demais requisitos dimensionais\nseguem o critério abaixo:\nI.\nComprimento será de vinte módulos (20 M);\nII. A distância dos vértices do losango amarelo ao\nquadro externo será de um módulo e sete décimos\n\nIII. O raio do círculo azul no meio do losango\namarelo será de três módulos e meio (3,5 M).”\nBRASIL. Lei n. 5.700, de 1º de setembro de 1971.Disponível em: www.planalto.gov.br.\nAcesso em: 15 set. 2015.\nA figura indica as cores da bandeira do Brasil e\nlocaliza o quadro externo a que se refere a Lei n. 5.700.\n\nComprimento do quadro externo\nLargura do quadro externo\n\nUm torcedor, preparando-se para a Copa do Mundo\ne dispondo de cortes de tecidos verde (180 cm x 150 cm)\ne amarelo (o quanto baste), deseja confeccionar a maior\nBandeira Nacional possível a partir das medidas do tecido\nverde.\nQual a medida, em centímetro, do lado do menor\nquadrado de tecido azul que deverá ser comprado para\nconfecção do círculo da bandeira desejada?",
      "statementImageUrls": [
        "/enem-generated/enem-2020/matematica/question-148/statement-01.png"
      ],
      "stem": "ENEM 2020 · Regra de tres",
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
      "id": "regra-de-tres-enem-2019-177",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "dificil",
      "difficultyValue": 0.74,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "A taxa de urbanização de um município é dada pela razão entre a população urbana e a população total do\nmunicípio (isto é, a soma das populações rural e urbana). Os gráficos apresentam, respectivamente, a população\nurbana e a população rural de cinco municípios (I, II, III, IV, V) de uma mesma região estadual. Em reunião\nentre o governo do estado e os prefeitos desses municípios, ficou acordado que o município com maior taxa de\nurbanização receberá um investimento extra em infraestrutura.\n\n4 000/5 000\n\nSegundo o acordo, qual município receberá o investimento extra?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-177/statement-01.png"
      ],
      "stem": "ENEM 2019 · Regra de tres",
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
      "id": "regra-de-tres-enem-2017-144",
      "kc": "regra_de_tres",
      "topic": "Regra de tres",
      "difficulty": "dificil",
      "difficultyValue": 0.75,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um empréstimo foi feito à taxa mensal de i%, usando\njuros compostos, em oito parcelas fixas e iguais a P.\n\nA expressão que corresponde ao valor total pago pela\nquitação do empréstimo é",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-144/statement-01.png"
      ],
      "stem": "ENEM 2017 · Regra de tres",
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
  contentSteps: buildContentSteps("regra-de-tres", "Regra de tres", "como decidir se as grandezas crescem juntas ou em sentidos opostos", "Exemplo para praticar Regra de tres", "Se 3 maquinas fazem 90 pecas por hora, quantas pecas 5 maquinas fazem no mesmo tempo?", "A relacao e direta: mais maquinas, mais pecas. Multiplique 90 por 5/3 para chegar a 150 pecas."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
