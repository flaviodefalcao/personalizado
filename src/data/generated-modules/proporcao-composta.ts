import type { StudyModule } from '../../types'
import { buildContentSteps, defaultStudyInitialMasteryByLevel } from '../studyModuleHelpers'

const module: StudyModule = {
  id: "module-proporcao-composta",
  kc: "proporcao_composta",
  topic: "Proporcao composta",
  questions:   [
    {
      "id": "proporcao-composta-enem-2022-170",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "facil",
      "difficultyValue": 0.34,
      "diagnosticWeight": 0.95,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Um médico faz o acompanhamento clínico de um grupo de pessoas que realizam atividades físicas diariamente.\nEle observou que a perda média de massa dessas pessoas para cada hora de atividade física era de 1,5 kg. Sabendo\nque a massa de 1 L de água é de 1 kg, ele recomendou que ingerissem, ao longo das 3 horas seguintes ao final da\natividade, uma quantidade total de água correspondente a 40% a mais do que a massa perdida na atividade física,\npara evitar desidratação.\nSeguindo a recomendação médica, uma dessas pessoas ingeriu, certo dia, um total de 1,7 L de água após\nterminar seus exercícios físicos.\nPara que a recomendação médica tenha efetivamente sido respeitada, a atividade física dessa pessoa, nesse dia, durou",
      "statementImageUrls": [],
      "stem": "ENEM 2022 · Proporcao composta",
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
      "id": "proporcao-composta-enem-2019-174",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "medio",
      "difficultyValue": 0.48,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um aplicativo de relacionamentos funciona da\nseguinte forma: o usuário cria um perfil com foto e\ninformações pessoais, indica as características dos\nusuários com quem deseja estabelecer contato e\ndetermina um raio de abrangência a partir da sua\nlocalização. O aplicativo identifica as pessoas que se\nencaixam no perfil desejado e que estão a uma distância\ndo usuário menor ou igual ao raio de abrangência.\nCaso dois usuários tenham perfis compatíveis e estejam\nnuma região de abrangência comum a ambos, o\naplicativo promove o contato entre os usuários, o que é\nchamado de match.\nO usuário P define um raio de abrangência com\nmedida de 3 km e busca ampliar a possibilidade de\nobter um match se deslocando para a região central da\ncidade, que concentra um maior número de usuários.\nO gráfico ilustra alguns bares que o usuário P costuma\nfrequentar para ativar o aplicativo, indicados por\nI, II, III, IV e V. Sabe-se que os usuários Q, R e S,\ncujas posições estão descritas pelo gráfico, são\ncompatíveis com o usuário P, e que estes definiram\nraios de abrangência respectivamente iguais a\n3 km, 2 km e 5 km.\n\nQ\nR\nIV\nI\n\nP\nx (km)\ny (km)\n\nCom base no gráfico e nas afirmações anteriores, em\nqual bar o usuário P teria a possibilidade de um match\ncom os usuários Q, R e S, simultaneamente?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-174/statement-01.png"
      ],
      "stem": "ENEM 2019 · Proporcao composta",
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
      "id": "proporcao-composta-enem-2024-148",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "medio",
      "difficultyValue": 0.59,
      "diagnosticWeight": 1.06,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um aeroporto disponibiliza o serviço de transporte gratuito entre seus dois terminais utilizando os ônibus A e B, que\npartem simultaneamente, de hora em hora, de terminais diferentes. A distância entre os terminais é de 9 000 metros,\ne o percurso total dos ônibus, de um terminal ao outro, é monitorado por um sistema de cinco câmeras que cobrem\ndiferentes partes do trecho, conforme o esquema.\n\nO alcance de cada uma das cinco câmeras é:\n• câmera I: 1/5\ndo percurso;\n• câmera II: 3/10 do percurso;\n• câmera III: 1/10\ndo percurso;\n• câmera IV: 1/10 do percurso;\n• câmera V: 3/10\ndo percurso.\nEm determinado horário, o ônibus A parte do terminal 1 e realiza o percurso total com velocidade constante de\n250 m/min; enquanto o ônibus B, que parte do terminal 2, realiza o percurso total com velocidade constante de 150 m/min.\nQual câmera registra o momento em que os ônibus A e B se encontram?",
      "statementImageUrls": [
        "/enem-generated/enem-2024/math/question-148/statement-01.png"
      ],
      "stem": "ENEM 2024 · Proporcao composta",
      "options": [
        {
          "text": "I",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "II",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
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
          "text": "V *020125AM20*",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        }
      ],
      "correctIndex": 2,
      "explanation": "A alternativa C e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 130,
      "skill": "Questão 148 — ENEM 2024 — Matemática"
    },
    {
      "id": "proporcao-composta-enem-2017-143",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "dificil",
      "difficultyValue": 0.72,
      "diagnosticWeight": 1.1,
      "type": "multiple_choice",
      "hasChartOrTable": false,
      "prompt": "Às 17 h 15 min começa uma forte chuva, que cai\ncom intensidade constante. Uma piscina em forma\nde um paralelepípedo retângulo, que se encontrava\ninicialmente vazia, começa a acumular a água da chuva\ne, às 18 horas, o nível da água em seu interior alcança\n20 cm de altura. Nesse instante, é aberto o registro que\nlibera o escoamento da água por um ralo localizado no\nfundo dessa piscina, cuja vazão é constante. Às 18 h 40 min\na chuva cessa e, nesse exato instante, o nível da água na\npiscina baixou para 15 cm.\nO instante em que a água dessa piscina terminar de\nescoar completamente está compreendido entre",
      "statementImageUrls": [],
      "stem": "ENEM 2017 · Proporcao composta",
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
      "id": "proporcao-composta-enem-2017-167",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "dificil",
      "difficultyValue": 0.9,
      "diagnosticWeight": 1.14,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O comitê organizador da Copa do Mundo 2014 criou\na logomarca da Copa, composta de uma figura plana e\no slogan “Juntos num só ritmo”, com mãos que se unem\nformando a taça Fifa. Considere que o comitê organizador\nresolvesse utilizar todas as cores da bandeira nacional\n(verde, amarelo, azul e branco) para colorir a logomarca,\nde forma que regiões vizinhas tenham cores diferentes.\n\nDisponível em: www.pt.fifa.com. Acesso em: 19 nov. 2013 (adaptado).\nDe quantas maneiras diferentes o comitê organizador da\nCopa poderia pintar a logomarca com as cores citadas?",
      "statementImageUrls": [
        "/enem-generated/enem-2017/matematica/question-167/statement-01.png"
      ],
      "stem": "ENEM 2017 · Proporcao composta",
      "options": [
        {
          "text": "15",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "30",
          "quality": "near",
          "rationale": "Parece plausivel, mas erra a conversao, a escala ou o fator proporcional."
        },
        {
          "text": "108",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "360",
          "quality": "random",
          "rationale": "Nao sustenta a leitura correta do problema."
        },
        {
          "text": "972",
          "quality": "targeted",
          "rationale": "Mantem a relacao correta entre as grandezas e a leitura adequada dos dados."
        }
      ],
      "correctIndex": 4,
      "explanation": "A alternativa E e a correta porque respeita a relacao matematica pedida no enunciado e organiza os dados na ordem certa para a conclusao.",
      "expectedSeconds": 160,
      "skill": "Resolver situação-problema envolvendo conhecimentos numéricos."
    },
    {
      "id": "proporcao-composta-adapted-regra-de-tres-enem-2018-137",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "O colesterol total de uma pessoa é obtido pela\nsoma da taxa do seu “colesterol bom” com a taxa do\nseu “colesterol ruim”. Os exames periódicos, realizados\nem um paciente adulto, apresentaram taxa normal\nde “colesterol bom”, porém, taxa do “colesterol ruim”\nWDPEpP FKDPDGR /'/ GH PJ G/\n2 TXDGUR DSUHVHQWD XPD FODVVL¿FDomR GH DFRUGR FRP\nDV WD[DV GH /'/ HP DGXOWRV\nTaxa de LDL (mg/dL)\nÓtima\nMenor do que 100\n\n/LPLWH\nDe 130 a 159\nAlta\nDe 160 a 189\nMuito alta\n190 ou mais\n'LVSRQtYHO HP ZZZ PLQKDYLGD FRP EU $FHVVR HP RXW DGDSWDGR\nO paciente, seguindo as recomendações médicas\nVREUH HVWLOR GH YLGD H DOLPHQWDomR UHDOL]RX R H[DPH\nORJR DSyV R SULPHLUR PrV H D WD[D GH /'/ UHGX]LX\nNo mês seguinte, realizou novo exame e constatou uma\nUHGXomR GH PDLV QD WD[D GH /'/\nDe acordo com o resultado do segundo exame, a\nFODVVL¿FDomR GD WD[D GH /'/ GR SDFLHQWH p",
      "statementImageUrls": [
        "/enem-generated/enem-2018/matematica/question-137/statement-01.png"
      ],
      "stem": "ENEM 2018 · Proporcao composta",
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
      "id": "proporcao-composta-adapted-regra-de-tres-enem-2021-154",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "facil",
      "difficultyValue": 0.26,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "% 2 ' % ' % _R) e seu respectivo imposto devido (I).\nPreço do produto (R)\nImposto devido (I)\nR 5 000\nisento\n5 000 R 10 000/10% de (R 5 000)\n10 000 R 15 000\n500 30% de (R 10 000)",
      "statementImageUrls": [
        "/enem-generated/enem-2021/matematica/question-154/statement-01.png"
      ],
      "stem": "ENEM 2021 · Proporcao composta",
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
      "id": "proporcao-composta-adapted-regra-de-tres-enem-2019-143",
      "kc": "proporcao_composta",
      "topic": "Proporcao composta",
      "difficulty": "facil",
      "difficultyValue": 0.3,
      "diagnosticWeight": 0.99,
      "type": "multiple_choice",
      "hasChartOrTable": true,
      "prompt": "Um casal planejou uma viagem e definiu como teto para o gasto diário um valor de até R$ 1 000,00. Antes de\ndecidir o destino da viagem, fizeram uma pesquisa sobre a taxa de câmbio vigente para as moedas de cinco países\nque desejavam visitar e também sobre as estimativas de gasto diário em cada um, com o objetivo de escolher o\ndestino que apresentasse o menor custo diário em real.\nO quadro mostra os resultados obtidos com a pesquisa realizada.\n\nNessas condições, qual será o destino escolhido para a viagem?",
      "statementImageUrls": [
        "/enem-generated/enem-2019/matematica/question-143/statement-01.png"
      ],
      "stem": "ENEM 2019 · Proporcao composta",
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
    }
  ],
  contentSteps: buildContentSteps("proporcao-composta", "Proporcao composta", "como isolar cada grandeza e entender quais relacoes sao diretas ou inversas", "Exemplo para praticar Proporcao composta", "Se 2 equipes fazem um servico em 6 dias, em quantos dias 3 equipes fariam o mesmo servico no mesmo ritmo?", "Mais equipes reduzem o tempo. A relacao e inversa, entao o tempo vira 6 x 2/3 = 4 dias."),
  initialMasteryByLevel: defaultStudyInitialMasteryByLevel,
  targetMastery: 0.85,
}

export default module
