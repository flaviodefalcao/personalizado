export type KnowledgeNodeType = 'DISCIPLINA' | 'TEMA' | 'SUBTEMA' | 'KC'

export type KnowledgeEdgeType = 'PREREQUISITE' | 'SUPPORT' | 'RELATED' | string

export type KCStatus =
  | 'blocked'
  | 'available'
  | 'in_progress'
  | 'mastered'
  | 'review'

export type SubthemeStatus = KCStatus
export type ThemeStatus = KCStatus

export type DiagnosticStatus = 'not_started' | 'in_progress' | 'completed'

export interface RawKnowledgeNode {
  id: string
  name: string
  type: KnowledgeNodeType
  discipline_id: string | null
  theme_id: string | null
  subtheme_id: string | null
  graph_id: string | null
  parent_id: string | null
  display_order: number | null
  description: string | null
  enem_relevance: number | null
  vestibular_relevance: number | null
  diagnostic_priority: number | null
  is_nuclear: boolean | null
  unlock_threshold: number | null
  estimated_difficulty: number | null
  tags: string[] | null
}

export interface RawKnowledgeEdge {
  from_node_id: string
  to_node_id: string
  edge_type: KnowledgeEdgeType
  weight: number | null
  is_cross_graph: boolean | null
}

export interface RawNodeMetadata {
  node_id: string
  mastery_model: string | null
  min_questions_for_confidence: number | null
  review_interval_days: number | null
  common_error_patterns: string[] | null
  recommended_question_mix:
    | {
        easy?: number
        medium?: number
        hard?: number
      }
    | null
  notes: string | null
}

export interface RawNuclearKC {
  id: string
  reason: string
}

export interface RawDiagnosticStrategy {
  objective?: string | null
  logic?: string | string[] | null
  initial_diagnostic_kcs?: string[] | null
  suggested_question_count?: number | null
  unlock_rule_simple?: string | null
}

export interface RawKnowledgeGraphJson {
  metadata?: Record<string, unknown>
  tables?: Record<string, unknown>
  diagnostic_strategy?: RawDiagnosticStrategy | null
  nuclear_kcs?: RawNuclearKC[] | null
  tables_data?: {
    nodes?: RawKnowledgeNode[] | null
    edges?: RawKnowledgeEdge[] | null
    node_metadata?: RawNodeMetadata[] | null
  } | null
}

export interface KnowledgeNode {
  id: string
  name: string
  type: KnowledgeNodeType
  disciplineId: string | null
  themeId: string | null
  subthemeId: string | null
  graphId: string | null
  parentId: string | null
  displayOrder: number
  description: string
  enemRelevance: number
  vestibularRelevance: number
  diagnosticPriority: number
  isNuclear: boolean
  unlockThreshold: number | null
  estimatedDifficulty: number | null
  tags: string[]
}

export interface KnowledgeEdge {
  fromNodeId: string
  toNodeId: string
  edgeType: KnowledgeEdgeType
  weight: number
  isCrossGraph: boolean
}

export interface NodeMetadata {
  nodeId: string
  masteryModel: string | null
  minQuestionsForConfidence: number | null
  reviewIntervalDays: number | null
  commonErrorPatterns: string[]
  recommendedQuestionMix: {
    easy: number
    medium: number
    hard: number
  } | null
  notes: string
}

export interface NuclearKC {
  id: string
  reason: string
}

export interface DiagnosticPlan {
  objective: string
  logic: string
  initialDiagnosticKCs: string[]
  suggestedQuestionCount: number
  unlockRuleSimple: string
}

export interface ThemeProgress {
  themeId: string
  progress: number
  status: ThemeStatus
  masteredSubthemes: number
  totalSubthemes: number
  availableSubthemes: number
}

export interface KnowledgeGraph {
  discipline: KnowledgeNode | null
  nodes: KnowledgeNode[]
  edges: KnowledgeEdge[]
  nodesById: Record<string, KnowledgeNode>
  metadataByNodeId: Record<string, NodeMetadata>
  prerequisitesByNodeId: Record<string, string[]>
  dependentsByNodeId: Record<string, string[]>
  themes: KnowledgeNode[]
  subthemesByThemeId: Record<string, KnowledgeNode[]>
  kcsBySubthemeId: Record<string, KnowledgeNode[]>
  nuclearKCIds: ReadonlySet<string>
  nuclearKCs: NuclearKC[]
  diagnosticPlan: DiagnosticPlan
}
