import {
  computeSubthemeProgress,
  computeThemeProgress,
  getMissingSubthemeBases,
} from '../../domain/knowledge/knowledgeGraph.rules'
import { getSubthemesByTheme } from '../../domain/knowledge/knowledgeGraph.selectors'
import type { KnowledgeGraph } from '../../domain/knowledge/knowledgeGraph.types'
import { KCList } from './KCList'
import { SubthemeCard } from './SubthemeCard'

interface ThemeTrailViewProps {
  graph: KnowledgeGraph
  themeId: string | null
  masteryMap: Record<string, number>
  expandedSubthemeId: string | null
  selectedStudyNodeId: string | null
  resolvePreferredStudyNodeId: (subthemeId: string) => string | null
  isStudyAvailableForNode: (nodeId: string) => boolean
  getNuclearReason: (nodeId: string) => string | undefined
  onToggleSubtheme: (subthemeId: string) => void
  onStudy: (nodeId: string) => void
  onStartStudy: (nodeId: string) => void
}

export function ThemeTrailView({
  graph,
  themeId,
  masteryMap,
  expandedSubthemeId,
  selectedStudyNodeId,
  resolvePreferredStudyNodeId,
  isStudyAvailableForNode,
  getNuclearReason,
  onToggleSubtheme,
  onStudy,
  onStartStudy,
}: ThemeTrailViewProps) {
  if (!themeId) {
    return (
      <section className="theme-trail-view">
        <div className="theme-trail-view__empty theme-trail-view__empty--panel">
          <strong>Escolha um tema</strong>
          <p>Ao abrir um tema, os subtemas aparecem aqui. Se clicar de novo, ele recolhe.</p>
        </div>
      </section>
    )
  }

  const theme = graph.nodesById[themeId]
  if (!theme) {
    return null
  }

  const subthemes = getSubthemesByTheme(graph, themeId)
  const progress = computeThemeProgress(graph, themeId, masteryMap)
  const activeSubtheme = expandedSubthemeId
    ? subthemes.find((subtheme) => subtheme.id === expandedSubthemeId) ?? null
    : null

  return (
    <section className="theme-trail-view">
      <div className="theme-trail-view__header">
        <div>
          <span className="eyebrow">Tema ativo</span>
          <h3>{theme.name}</h3>
          <p>{theme.description || 'Escolha um subtema para ver os KCs e estudar.'}</p>
        </div>

        <div className="theme-trail-view__summary">
          <strong>{Math.round(progress.progress * 100)}%</strong>
          <span>{progress.masteredSubthemes} subtemas dominados</span>
        </div>
      </div>

      <div className="theme-trail-view__body">
        <div className="theme-trail-view__list">
          {subthemes.map((subtheme) => (
            <SubthemeCard
              key={subtheme.id}
              graph={graph}
              subtheme={subtheme}
              masteryMap={masteryMap}
              progress={computeSubthemeProgress(graph, subtheme.id, masteryMap)}
              missingPrerequisites={getMissingSubthemeBases(
                graph,
                subtheme.id,
                masteryMap,
              ).map((node) => ({
                id: node.id,
                name: node.name,
                actionable: isStudyAvailableForNode(node.id),
              }))}
              expanded={activeSubtheme?.id === subtheme.id}
              selectedStudyNodeId={selectedStudyNodeId}
              preferredStudyNodeId={resolvePreferredStudyNodeId(subtheme.id)}
              onToggle={onToggleSubtheme}
              onStudy={onStudy}
              onStartStudy={onStartStudy}
              isStudyAvailableForNode={isStudyAvailableForNode}
              getNuclearReason={getNuclearReason}
            />
          ))}
        </div>

        <aside className="theme-trail-view__detail">
          {activeSubtheme ? (
            <>
              <div className="theme-trail-view__detail-header">
                <span className="eyebrow">Subtema aberto</span>
                <h4>{activeSubtheme.name}</h4>
                <p>
                  {activeSubtheme.description ||
                    'KCs organizados para estudo, revisao e desbloqueio progressivo.'}
                </p>
              </div>

              <KCList
                graph={graph}
                subthemeId={activeSubtheme.id}
                masteryMap={masteryMap}
                selectedStudyNodeId={selectedStudyNodeId}
                isStudyAvailableForNode={isStudyAvailableForNode}
                getNuclearReason={getNuclearReason}
                onStudy={onStudy}
                onStartStudy={onStartStudy}
              />
            </>
          ) : (
            <div className="theme-trail-view__empty">
              <strong>Escolha um subtema</strong>
              <p>Os KCs aparecem aqui do lado, sem empurrar a trilha para baixo.</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
