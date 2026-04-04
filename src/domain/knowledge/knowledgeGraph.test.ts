import assert from 'assert/strict'
import { loadKnowledgeGraph } from './knowledgeGraph'
import { getNuclearKCs, getInitialDiagnosticKCs } from './knowledgeGraph.selectors'
import {
  computeSubthemeProgress,
  isKCUnlocked,
} from './knowledgeGraph.rules'

const graph = loadKnowledgeGraph()

assert.equal(graph.themes.length, 15, 'deve carregar os 15 temas da disciplina')
assert.ok(graph.nodesById.kc_razao, 'deve carregar o KC de razao')

assert.equal(
  isKCUnlocked(graph, 'kc_razao', {}),
  false,
  'razao nao deveria desbloquear sem operacoes com fracoes',
)

assert.equal(
  isKCUnlocked(graph, 'kc_razao', { kc_operacoes_fracoes: 0.7 }),
  true,
  'razao deveria desbloquear quando o pre-requisito atinge o threshold',
)

const porcentagemProgress = computeSubthemeProgress(graph, 'porcentagem_e_variacao', {
  kc_porcentagem_basica: 0.8,
  kc_aumento_percentual: 0.6,
  kc_desconto_percentual: 0.4,
  kc_variacao_percentual: 0.2,
  kc_percentuais_sucessivos: 0,
})

assert.equal(
  Number(porcentagemProgress.toFixed(2)),
  0.4,
  'o progresso do subtema deve ser a media simples dos KCs',
)

const nuclearIds = new Set(getNuclearKCs(graph).map((entry) => entry.id))
assert.ok(nuclearIds.has('kc_razao'), 'razao deve estar marcado como KC nuclear')

const initialDiagnosticIds = getInitialDiagnosticKCs(graph).map((node) => node.id)
assert.equal(
  initialDiagnosticIds[0],
  'kc_operacoes_fracoes',
  'o diagnostico inicial deve respeitar a ordem do JSON',
)
assert.ok(
  initialDiagnosticIds.includes('kc_media_aritmetica_simples'),
  'o diagnostico inicial deve recuperar todos os KCs esperados',
)

console.log('knowledgeGraph.test.ts: ok')
