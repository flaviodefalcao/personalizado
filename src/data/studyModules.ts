import type { StudyModule } from '../types'
import { defaultStudyInitialMasteryByLevel } from './studyModuleHelpers'
import { ratioProportionStudyModule } from './ratioProportionStudy'

const generatedModulePathsByNodeId: Record<string, string> = {
  'leitura-tabelas': './generated-modules/leitura-tabelas.ts',
  'media-variacao': './generated-modules/media-variacao.ts',
  fracoes: './generated-modules/fracoes.ts',
  'razao-proporcao': './generated-modules/razao-proporcao.ts',
  porcentagem: './generated-modules/porcentagem.ts',
  'regra-de-tres': './generated-modules/regra-de-tres.ts',
  'juros-descontos': './generated-modules/juros-descontos.ts',
  'escalas-proporcionais': './generated-modules/escalas-proporcionais.ts',
  'proporcao-composta': './generated-modules/proporcao-composta.ts',
  'leitura-graficos': './generated-modules/leitura-graficos.ts',
  probabilidade: './generated-modules/probabilidade.ts',
  geometria: './generated-modules/geometria.ts',
  'perimetro-area': './generated-modules/perimetro-area.ts',
  'semelhanca-escala': './generated-modules/semelhanca-escala.ts',
  'area-volume': './generated-modules/area-volume.ts',
}

const generatedModuleLoaders = import.meta.glob<{ default: StudyModule }>(
  './generated-modules/*.ts',
)

const moduleCache = new Map<string, Promise<StudyModule>>()

const knowledgeNodeAliasesByStudyModuleNodeId: Record<string, string[]> = {
  fracoes: [
    'fracoes_decimais_razoes',
    'kc_fracoes_equivalentes',
    'kc_operacoes_fracoes',
    'kc_decimais',
  ],
  'razao-proporcao': ['kc_razao', 'kc_proporcao'],
  'regra-de-tres': ['kc_regra_de_tres_simples', 'kc_regra_de_tres_composta'],
  porcentagem: [
    'porcentagem_e_variacao',
    'kc_porcentagem_basica',
    'kc_aumento_percentual',
    'kc_desconto_percentual',
    'kc_variacao_percentual',
    'kc_percentuais_sucessivos',
  ],
  'juros-descontos': [
    'juros_e_percentuais',
    'kc_capital_taxa_tempo',
    'kc_juros_simples',
    'kc_montante_juros_simples',
    'kc_juros_compostos',
    'kc_montante_juros_compostos',
  ],
  'leitura-tabelas': ['leitura_organizacao_dados', 'kc_tabela_frequencia'],
  'leitura-graficos': [
    'kc_leitura_grafico_barras',
    'kc_leitura_grafico_setores',
    'kc_leitura_histograma',
    'kc_leitura_polinomio_frequencias',
  ],
  'media-variacao': [
    'medidas_tendencia_central',
    'kc_media_aritmetica_simples',
    'kc_media_ponderada',
    'kc_mediana',
    'kc_moda',
  ],
  probabilidade: [
    'probabilidade_basica',
    'probabilidade_composta',
    'probabilidade_aplicada',
    'kc_probabilidade_classica',
    'kc_probabilidade_complementar',
    'kc_probabilidade_uniforme',
    'kc_probabilidade_condicional',
    'kc_probabilidade_em_tabelas',
    'kc_probabilidade_em_graficos',
  ],
  geometria: ['geometria_plana', 'elementos_basicos_geometria', 'poligonos', 'triangulos'],
  'perimetro-area': [
    'perimetro_area',
    'kc_perimetro_figuras_planas',
    'kc_area_retangulo_quadrado',
    'kc_area_paralelogramo',
    'kc_area_triangulo',
    'kc_area_trapezio',
    'kc_area_losango',
    'kc_area_poligonos_compostos',
  ],
  'semelhanca-escala': [
    'transformacoes_planas',
    'kc_escala_semelhanca_figuras',
    'kc_semelhanca_triangulos',
  ],
  'escalas-proporcionais': ['kc_escala_semelhanca_figuras'],
  'proporcao-composta': ['kc_regra_de_tres_composta'],
  'area-volume': [
    'geometria_espacial',
    'geometria_espacial_aplicada',
    'prismas_cubos_paralelepipedos',
    'piramides',
    'corpos_redondos',
  ],
}

export const studyModuleNodeIdByKnowledgeNodeId = Object.fromEntries(
  Object.entries(knowledgeNodeAliasesByStudyModuleNodeId).flatMap(
    ([studyModuleNodeId, knowledgeNodeIds]) =>
      knowledgeNodeIds.map((knowledgeNodeId) => [knowledgeNodeId, studyModuleNodeId]),
  ),
) as Record<string, string>

export const defaultStudyModule = ratioProportionStudyModule
export const studyModuleInitialMasteryByLevel = defaultStudyInitialMasteryByLevel

export const studyModuleIdsByNodeId = Object.fromEntries(
  Object.keys(generatedModulePathsByNodeId).map((nodeId) => [
    nodeId,
    `module-${nodeId}`,
  ]),
) as Record<string, string>

export async function loadStudyModuleByNodeId(
  nodeId: string,
): Promise<StudyModule> {
  const existing = moduleCache.get(nodeId)
  if (existing) {
    return existing
  }

  const modulePath = generatedModulePathsByNodeId[nodeId]
  if (!modulePath) {
    return defaultStudyModule
  }

  const loader = generatedModuleLoaders[modulePath]
  if (!loader) {
    return defaultStudyModule
  }

  const promise = loader()
    .then((module) => module.default)
    .catch(() => defaultStudyModule)

  moduleCache.set(nodeId, promise)
  return promise
}

export function preloadStudyModuleByNodeId(nodeId: string) {
  void loadStudyModuleByNodeId(nodeId)
}

export function resolveStudyModuleNodeIdForKnowledgeNodeId(
  knowledgeNodeId: string | null | undefined,
) {
  if (!knowledgeNodeId) {
    return null
  }

  return studyModuleNodeIdByKnowledgeNodeId[knowledgeNodeId] ?? null
}

export function getKnowledgeNodeIdsForStudyModuleNodeId(studyModuleNodeId: string) {
  return knowledgeNodeAliasesByStudyModuleNodeId[studyModuleNodeId] ?? []
}

export function hasStudyModuleForKnowledgeNodeId(knowledgeNodeId: string) {
  return Boolean(resolveStudyModuleNodeIdForKnowledgeNodeId(knowledgeNodeId))
}
