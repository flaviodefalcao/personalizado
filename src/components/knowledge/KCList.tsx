import { useState } from 'react'
import {
  computeKCStatus,
  getMissingPrerequisites,
  getPrimaryActionLabel,
} from '../../domain/knowledge/knowledgeGraph.rules'
import { getKCsBySubtheme } from '../../domain/knowledge/knowledgeGraph.selectors'
import type { KnowledgeGraph } from '../../domain/knowledge/knowledgeGraph.types'
import { KCItem } from './KCItem'

interface KCListProps {
  graph: KnowledgeGraph
  subthemeId: string
  masteryMap: Record<string, number>
  selectedStudyNodeId: string | null
  isStudyAvailableForNode: (nodeId: string) => boolean
  getNuclearReason: (nodeId: string) => string | undefined
  onStudy: (nodeId: string) => void
  onStartStudy: (nodeId: string) => void
}

export function KCList({
  graph,
  subthemeId,
  masteryMap,
  selectedStudyNodeId,
  isStudyAvailableForNode,
  getNuclearReason,
  onStudy,
  onStartStudy,
}: KCListProps) {
  const [showOnlyNuclear, setShowOnlyNuclear] = useState(false)
  const kcs = getKCsBySubtheme(graph, subthemeId)
  const visibleKCs = showOnlyNuclear
    ? kcs.filter((kc) => graph.nuclearKCIds.has(kc.id))
    : kcs

  return (
    <div className="kc-list">
      <div className="kc-list__toolbar">
        <strong>KCs do subtema</strong>
        <button
          type="button"
          className="ghost-button ghost-button--small"
          onClick={() => setShowOnlyNuclear((current) => !current)}
        >
          {showOnlyNuclear ? 'Mostrar todos' : 'Somente nucleares'}
        </button>
      </div>

      <ul className="kc-list__items">
        {visibleKCs.map((kc) => {
          const status = computeKCStatus(graph, kc.id, masteryMap)
          return (
            <KCItem
              key={kc.id}
              kc={kc}
              mastery={masteryMap[kc.id] ?? 0}
              status={status}
              isNuclear={graph.nuclearKCIds.has(kc.id)}
              nuclearReason={getNuclearReason(kc.id)}
              missingPrerequisites={getMissingPrerequisites(graph, kc.id, masteryMap).map(
                (item) => ({
                  id: item.id,
                  name: item.name,
                  actionable: isStudyAvailableForNode(item.id),
                }),
              )}
              actionLabel={getPrimaryActionLabel(kc, status)}
              isStudyAvailable={isStudyAvailableForNode(kc.id)}
              isSelectedForStudy={selectedStudyNodeId === kc.id}
              onStudy={onStudy}
              onStartStudy={onStartStudy}
            />
          )
        })}
      </ul>
    </div>
  )
}
