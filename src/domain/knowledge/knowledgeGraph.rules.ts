import {
  getBaseKCsBySubtheme,
  getKCsBySubtheme,
  getMissingPrerequisiteNodes,
  getMissingSubthemePrerequisites,
  getSubthemesByTheme,
} from './knowledgeGraph.selectors'
import type {
  KCStatus,
  KnowledgeGraph,
  KnowledgeNode,
  SubthemeStatus,
  ThemeProgress,
  ThemeStatus,
} from './knowledgeGraph.types'

const DEFAULT_UNLOCK_THRESHOLD = 0.7
const DEFAULT_MASTERY_THRESHOLD = 0.8

function average(values: number[]) {
  if (!values.length) {
    return 0
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value))
}

export function getNodeMastery(
  nodeId: string,
  masteryMap: Record<string, number>,
) {
  return clamp(masteryMap[nodeId] ?? 0)
}

export function isKCUnlocked(
  graph: KnowledgeGraph,
  nodeId: string,
  masteryMap: Record<string, number>,
) {
  const node = graph.nodesById[nodeId]
  if (!node || node.type !== 'KC') {
    return false
  }

  const prerequisites = graph.prerequisitesByNodeId[nodeId] ?? []
  if (!prerequisites.length) {
    return true
  }

  const unlockThreshold = node.unlockThreshold ?? DEFAULT_UNLOCK_THRESHOLD

  return prerequisites.every(
    (prerequisiteId) => getNodeMastery(prerequisiteId, masteryMap) >= unlockThreshold,
  )
}

export function computeKCStatus(
  graph: KnowledgeGraph,
  nodeId: string,
  masteryMap: Record<string, number>,
): KCStatus {
  const node = graph.nodesById[nodeId]
  if (!node || node.type !== 'KC') {
    return 'blocked'
  }

  const mastery = getNodeMastery(nodeId, masteryMap)

  if (!isKCUnlocked(graph, nodeId, masteryMap)) {
    return 'blocked'
  }

  if (mastery >= DEFAULT_MASTERY_THRESHOLD) {
    return 'mastered'
  }

  if (mastery > 0) {
    return 'in_progress'
  }

  return 'available'
}

export function isSubthemeUnlocked(
  graph: KnowledgeGraph,
  subthemeId: string,
  masteryMap: Record<string, number>,
) {
  const subtheme = graph.nodesById[subthemeId]
  if (!subtheme || subtheme.type !== 'SUBTEMA') {
    return false
  }

  const baseKCs = getBaseKCsBySubtheme(graph, subthemeId)
  if (!baseKCs.length) {
    return false
  }

  return baseKCs.every((baseKC) => isKCUnlocked(graph, baseKC.id, masteryMap))
}

export function computeSubthemeProgress(
  graph: KnowledgeGraph,
  subthemeId: string,
  masteryMap: Record<string, number>,
) {
  const kcs = getKCsBySubtheme(graph, subthemeId)
  return average(kcs.map((kc) => getNodeMastery(kc.id, masteryMap)))
}

export function computeSubthemeStatus(
  graph: KnowledgeGraph,
  subthemeId: string,
  masteryMap: Record<string, number>,
): SubthemeStatus {
  const kcs = getKCsBySubtheme(graph, subthemeId)
  if (!kcs.length) {
    return 'blocked'
  }

  if (!isSubthemeUnlocked(graph, subthemeId, masteryMap)) {
    return 'blocked'
  }

  const masteredCount = kcs.filter(
    (kc) => getNodeMastery(kc.id, masteryMap) >= DEFAULT_MASTERY_THRESHOLD,
  ).length
  const startedCount = kcs.filter((kc) => getNodeMastery(kc.id, masteryMap) > 0).length

  if (masteredCount === kcs.length) {
    return 'mastered'
  }

  if (startedCount > 0) {
    return 'in_progress'
  }

  return 'available'
}

export function computeThemeStatus(
  graph: KnowledgeGraph,
  themeId: string,
  masteryMap: Record<string, number>,
): ThemeStatus {
  const subthemes = getSubthemesByTheme(graph, themeId)
  if (!subthemes.length) {
    return 'blocked'
  }

  const statuses = subthemes.map((subtheme) =>
    computeSubthemeStatus(graph, subtheme.id, masteryMap),
  )

  if (statuses.every((status) => status === 'mastered')) {
    return 'mastered'
  }

  if (statuses.some((status) => status === 'in_progress' || status === 'mastered')) {
    return 'in_progress'
  }

  if (statuses.some((status) => status === 'available')) {
    return 'available'
  }

  return 'blocked'
}

export function computeThemeProgress(
  graph: KnowledgeGraph,
  themeId: string,
  masteryMap: Record<string, number>,
): ThemeProgress {
  const subthemes = getSubthemesByTheme(graph, themeId)
  const progressBySubtheme = subthemes.map((subtheme) =>
    computeSubthemeProgress(graph, subtheme.id, masteryMap),
  )
  const masteredSubthemes = progressBySubtheme.filter(
    (progress) => progress >= DEFAULT_MASTERY_THRESHOLD,
  ).length
  const availableSubthemes = subthemes.filter((subtheme) =>
    computeSubthemeStatus(graph, subtheme.id, masteryMap) !== 'blocked',
  ).length

  return {
    themeId,
    progress: average(progressBySubtheme),
    status: computeThemeStatus(graph, themeId, masteryMap),
    masteredSubthemes,
    totalSubthemes: subthemes.length,
    availableSubthemes,
  }
}

export function getMissingPrerequisites(
  graph: KnowledgeGraph,
  nodeId: string,
  masteryMap: Record<string, number>,
) {
  return getMissingPrerequisiteNodes(graph, nodeId, masteryMap)
}

export function getMissingSubthemeBases(
  graph: KnowledgeGraph,
  subthemeId: string,
  masteryMap: Record<string, number>,
) {
  return getMissingSubthemePrerequisites(graph, subthemeId, masteryMap)
}

export function getDisplayStatusLabel(status: KCStatus | SubthemeStatus | ThemeStatus) {
  switch (status) {
    case 'available':
      return 'Disponivel'
    case 'in_progress':
      return 'Em progresso'
    case 'mastered':
      return 'Dominado'
    case 'review':
      return 'Revisao'
    case 'blocked':
    default:
      return 'Bloqueado'
  }
}

export function getPrimaryActionLabel(
  node: KnowledgeNode,
  status: KCStatus | SubthemeStatus,
) {
  if (status === 'mastered') {
    return node.type === 'KC' ? 'Revisar' : 'Revisar subtema'
  }

  if (status === 'in_progress') {
    return node.type === 'KC' ? 'Continuar' : 'Continuar trilha'
  }

  if (status === 'available') {
    return node.type === 'KC' ? 'Estudar' : 'Ver KCs'
  }

  return 'Bloqueado'
}
