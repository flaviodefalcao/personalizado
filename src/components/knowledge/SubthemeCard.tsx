import {
  computeSubthemeStatus,
  getDisplayStatusLabel,
} from '../../domain/knowledge/knowledgeGraph.rules'
import type {
  KnowledgeGraph,
  KnowledgeNode,
} from '../../domain/knowledge/knowledgeGraph.types'
import { getKCsBySubtheme } from '../../domain/knowledge/knowledgeGraph.selectors'
import { MissingPrerequisitesHint } from './MissingPrerequisitesHint'

interface SubthemeCardProps {
  graph: KnowledgeGraph
  subtheme: KnowledgeNode
  masteryMap: Record<string, number>
  progress: number
  missingPrerequisites: { id: string; name: string; actionable: boolean }[]
  expanded: boolean
  selectedStudyNodeId: string | null
  preferredStudyNodeId: string | null
  onToggle: (subthemeId: string) => void
  onStudy: (nodeId: string) => void
  onStartStudy: (nodeId: string) => void
  isStudyAvailableForNode: (nodeId: string) => boolean
  getNuclearReason: (nodeId: string) => string | undefined
}

export function SubthemeCard({
  graph,
  subtheme,
  masteryMap,
  progress,
  missingPrerequisites,
  expanded,
  selectedStudyNodeId,
  preferredStudyNodeId,
  onToggle,
  onStudy,
  onStartStudy,
  isStudyAvailableForNode,
  getNuclearReason,
}: SubthemeCardProps) {
  const kcs = getKCsBySubtheme(graph, subtheme.id)
  const status = computeSubthemeStatus(graph, subtheme.id, masteryMap)
  const masteredCount = kcs.filter((kc) => (masteryMap[kc.id] ?? 0) >= 0.8).length
  const canStudyPreferredNode =
    status !== 'blocked' &&
    preferredStudyNodeId &&
    isStudyAvailableForNode(preferredStudyNodeId)

  const nuclearCount = kcs.filter((kc) => getNuclearReason(kc.id)).length

  return (
    <article
      className={`subtheme-card subtheme-card--${status} ${
        expanded ? 'subtheme-card--expanded' : ''
      }`}
    >
      <div className="subtheme-card__header">
        <div>
          <div className="subtheme-card__topline">
            <span className={`status-pill status-pill--${status}`}>
              {getDisplayStatusLabel(status)}
            </span>
            <strong>{Math.round(progress * 100)}%</strong>
          </div>

          <div className="subtheme-card__progress">
            <span style={{ width: `${Math.max(progress * 100, 6)}%` }} />
          </div>

          <h4>{subtheme.name}</h4>
          <span className="subtheme-card__preview">
            {masteredCount} de {kcs.length} KCs dominados
          </span>
          <span className="subtheme-card__preview">
            {nuclearCount > 0
              ? `${nuclearCount} KC${nuclearCount > 1 ? 's' : ''} nuclear${
                  nuclearCount > 1 ? 'es' : ''
                }`
              : 'Base pronta para estudo guiado'}
          </span>
          <MissingPrerequisitesHint items={missingPrerequisites} onSelect={onStudy} />
        </div>

        <div className="subtheme-card__actions">
          {canStudyPreferredNode ? (
            <button
              type="button"
              className={
                selectedStudyNodeId === preferredStudyNodeId
                  ? 'secondary-button'
                  : 'ghost-button'
              }
              onClick={() => onStartStudy(preferredStudyNodeId)}
            >
              {selectedStudyNodeId === preferredStudyNodeId
                ? 'Continuar estudo'
                : 'Estudar agora'}
            </button>
          ) : null}
          <button
            type="button"
            className="secondary-button"
            onClick={() => onToggle(subtheme.id)}
          >
            {expanded ? 'Ocultar KCs' : 'Ver KCs'}
          </button>
        </div>
      </div>
    </article>
  )
}
