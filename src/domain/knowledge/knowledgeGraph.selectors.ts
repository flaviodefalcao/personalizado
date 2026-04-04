import type { KnowledgeGraph, KnowledgeNode } from './knowledgeGraph.types'

export function getThemes(graph: KnowledgeGraph) {
  return graph.themes
}

export function getSubthemesByTheme(graph: KnowledgeGraph, themeId: string) {
  return graph.subthemesByThemeId[themeId] ?? []
}

export function getKCsBySubtheme(graph: KnowledgeGraph, subthemeId: string) {
  return graph.kcsBySubthemeId[subthemeId] ?? []
}

export function getNodeById(
  graph: KnowledgeGraph,
  nodeId: string | null | undefined,
) {
  if (!nodeId) {
    return null
  }

  return graph.nodesById[nodeId] ?? null
}

export function getPrerequisites(
  graph: KnowledgeGraph,
  nodeId: string | null | undefined,
) {
  if (!nodeId) {
    return []
  }

  return (graph.prerequisitesByNodeId[nodeId] ?? [])
    .map((prerequisiteId) => graph.nodesById[prerequisiteId])
    .filter(Boolean)
}

export function getDependents(
  graph: KnowledgeGraph,
  nodeId: string | null | undefined,
) {
  if (!nodeId) {
    return []
  }

  return (graph.dependentsByNodeId[nodeId] ?? [])
    .map((dependentId) => graph.nodesById[dependentId])
    .filter(Boolean)
}

export function getBaseKCsBySubtheme(graph: KnowledgeGraph, subthemeId: string) {
  const kcs = getKCsBySubtheme(graph, subthemeId)
  if (!kcs.length) {
    return []
  }

  const internalBaseKCs = kcs.filter((kc) =>
    getPrerequisites(graph, kc.id).every((prerequisite) => prerequisite.subthemeId !== subthemeId),
  )

  return internalBaseKCs.length
    ? internalBaseKCs
    : [kcs.slice().sort((a, b) => a.displayOrder - b.displayOrder)[0]]
}

export function getMissingPrerequisiteNodes(
  graph: KnowledgeGraph,
  nodeId: string,
  masteryMap: Record<string, number>,
) {
  const node = getNodeById(graph, nodeId)
  if (!node) {
    return []
  }

  const unlockThreshold = node.unlockThreshold ?? 0.7

  return getPrerequisites(graph, nodeId).filter((prerequisite) => {
    const prerequisiteMastery = masteryMap[prerequisite.id] ?? 0
    return prerequisiteMastery < unlockThreshold
  })
}

export function getMissingSubthemePrerequisites(
  graph: KnowledgeGraph,
  subthemeId: string,
  masteryMap: Record<string, number>,
) {
  const uniqueNodes = new Map<string, KnowledgeNode>()

  getBaseKCsBySubtheme(graph, subthemeId).forEach((baseKC) => {
    getMissingPrerequisiteNodes(graph, baseKC.id, masteryMap).forEach((missingNode) => {
      uniqueNodes.set(missingNode.id, missingNode)
    })
  })

  return [...uniqueNodes.values()]
}

export function getNuclearKCs(graph: KnowledgeGraph) {
  return graph.nuclearKCs
    .map((entry) => ({
      ...entry,
      node: graph.nodesById[entry.id] ?? null,
    }))
    .filter((entry) => entry.node)
}

export function getInitialDiagnosticKCs(graph: KnowledgeGraph) {
  return graph.diagnosticPlan.initialDiagnosticKCs
    .map((kcId) => graph.nodesById[kcId] ?? null)
    .filter((node): node is KnowledgeNode => Boolean(node))
}

export function resolveThemeIdForNode(node: KnowledgeNode | null) {
  if (!node) {
    return null
  }

  if (node.type === 'TEMA') {
    return node.id
  }

  return node.themeId
}

export function resolveSubthemeIdForNode(node: KnowledgeNode | null) {
  if (!node) {
    return null
  }

  if (node.type === 'SUBTEMA') {
    return node.id
  }

  return node.subthemeId
}
