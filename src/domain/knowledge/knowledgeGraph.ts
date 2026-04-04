import rawKnowledgeGraph from '../../data/matematica_knowledge_graph_complete.json'
import type {
  DiagnosticPlan,
  KnowledgeEdge,
  KnowledgeGraph,
  KnowledgeNode,
  NodeMetadata,
  RawKnowledgeGraphJson,
  RawKnowledgeNode,
} from './knowledgeGraph.types'

const DEFAULT_RECOMMENDED_QUESTION_MIX = {
  easy: 0.4,
  medium: 0.4,
  hard: 0.2,
}

function normalizeNode(rawNode: RawKnowledgeNode): KnowledgeNode {
  return {
    id: rawNode.id,
    name: rawNode.name,
    type: rawNode.type,
    disciplineId: rawNode.discipline_id,
    themeId: rawNode.theme_id,
    subthemeId: rawNode.subtheme_id,
    graphId: rawNode.graph_id,
    parentId: rawNode.parent_id,
    displayOrder: rawNode.display_order ?? 0,
    description: rawNode.description ?? '',
    enemRelevance: rawNode.enem_relevance ?? 0,
    vestibularRelevance: rawNode.vestibular_relevance ?? 0,
    diagnosticPriority: rawNode.diagnostic_priority ?? 0,
    isNuclear: Boolean(rawNode.is_nuclear),
    unlockThreshold: rawNode.unlock_threshold,
    estimatedDifficulty: rawNode.estimated_difficulty,
    tags: rawNode.tags ?? [],
  }
}

function normalizeDiagnosticPlan(
  raw: RawKnowledgeGraphJson['diagnostic_strategy'],
): DiagnosticPlan {
  return {
    objective: raw?.objective ?? '',
    logic: Array.isArray(raw?.logic) ? raw.logic.join(' ') : raw?.logic ?? '',
    initialDiagnosticKCs: raw?.initial_diagnostic_kcs ?? [],
    suggestedQuestionCount: raw?.suggested_question_count ?? 12,
    unlockRuleSimple: raw?.unlock_rule_simple ?? '',
  }
}

function sortNodes(a: KnowledgeNode, b: KnowledgeNode) {
  if (a.displayOrder !== b.displayOrder) {
    return a.displayOrder - b.displayOrder
  }

  return a.name.localeCompare(b.name, 'pt-BR')
}

export function createKnowledgeGraph(raw: RawKnowledgeGraphJson): KnowledgeGraph {
  const rawNodes = raw.tables_data?.nodes ?? []
  const rawEdges = raw.tables_data?.edges ?? []
  const rawMetadata = raw.tables_data?.node_metadata ?? []
  const rawNuclearKCs = raw.nuclear_kcs ?? []

  const nodes = rawNodes.map(normalizeNode)
  const nodesById = Object.fromEntries(nodes.map((node) => [node.id, node]))

  const edges: KnowledgeEdge[] = rawEdges.map((edge) => ({
    fromNodeId: edge.from_node_id,
    toNodeId: edge.to_node_id,
    edgeType: edge.edge_type,
    weight: edge.weight ?? 1,
    isCrossGraph: Boolean(edge.is_cross_graph),
  }))

  const prerequisitesByNodeId: Record<string, string[]> = {}
  const dependentsByNodeId: Record<string, string[]> = {}

  nodes.forEach((node) => {
    prerequisitesByNodeId[node.id] = []
    dependentsByNodeId[node.id] = []
  })

  edges.forEach((edge) => {
    if (edge.edgeType !== 'PREREQUISITE') {
      return
    }

    prerequisitesByNodeId[edge.toNodeId] = [
      ...(prerequisitesByNodeId[edge.toNodeId] ?? []),
      edge.fromNodeId,
    ]
    dependentsByNodeId[edge.fromNodeId] = [
      ...(dependentsByNodeId[edge.fromNodeId] ?? []),
      edge.toNodeId,
    ]
  })

  const metadataByNodeId: Record<string, NodeMetadata> = Object.fromEntries(
    rawMetadata.map((item) => [
      item.node_id,
      {
        nodeId: item.node_id,
        masteryModel: item.mastery_model,
        minQuestionsForConfidence: item.min_questions_for_confidence,
        reviewIntervalDays: item.review_interval_days,
        commonErrorPatterns: item.common_error_patterns ?? [],
        recommendedQuestionMix: item.recommended_question_mix
          ? {
              easy:
                item.recommended_question_mix.easy ??
                DEFAULT_RECOMMENDED_QUESTION_MIX.easy,
              medium:
                item.recommended_question_mix.medium ??
                DEFAULT_RECOMMENDED_QUESTION_MIX.medium,
              hard:
                item.recommended_question_mix.hard ??
                DEFAULT_RECOMMENDED_QUESTION_MIX.hard,
            }
          : null,
        notes: item.notes ?? '',
      },
    ]),
  )

  const themes = nodes.filter((node) => node.type === 'TEMA').sort(sortNodes)
  const subthemesByThemeId = Object.fromEntries(
    themes.map((theme) => [
      theme.id,
      nodes
        .filter((node) => node.type === 'SUBTEMA' && node.themeId === theme.id)
        .sort(sortNodes),
    ]),
  ) as Record<string, KnowledgeNode[]>

  const kcsBySubthemeId = Object.fromEntries(
    nodes
      .filter((node) => node.type === 'SUBTEMA')
      .map((subtheme) => [
        subtheme.id,
        nodes
          .filter((node) => node.type === 'KC' && node.subthemeId === subtheme.id)
          .sort(sortNodes),
      ]),
  ) as Record<string, KnowledgeNode[]>

  const discipline =
    nodes.find((node) => node.type === 'DISCIPLINA') ?? null

  return {
    discipline,
    nodes,
    edges,
    nodesById,
    metadataByNodeId,
    prerequisitesByNodeId,
    dependentsByNodeId,
    themes,
    subthemesByThemeId,
    kcsBySubthemeId,
    nuclearKCIds: new Set(rawNuclearKCs.map((item) => item.id)),
    nuclearKCs: rawNuclearKCs.map((item) => ({ id: item.id, reason: item.reason })),
    diagnosticPlan: normalizeDiagnosticPlan(raw.diagnostic_strategy),
  }
}

let cachedKnowledgeGraph: KnowledgeGraph | null = null

export function loadKnowledgeGraph(): KnowledgeGraph {
  if (!cachedKnowledgeGraph) {
    cachedKnowledgeGraph = createKnowledgeGraph(
      rawKnowledgeGraph as unknown as RawKnowledgeGraphJson,
    )
  }

  return cachedKnowledgeGraph
}
