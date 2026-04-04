import './knowledge.css'
import {
  computeSubthemeStatus,
  computeThemeProgress,
} from '../../domain/knowledge/knowledgeGraph.rules'
import {
  getInitialDiagnosticKCs,
  getSubthemesByTheme,
  getThemes,
} from '../../domain/knowledge/knowledgeGraph.selectors'
import type {
  DiagnosticStatus,
  KnowledgeGraph,
} from '../../domain/knowledge/knowledgeGraph.types'
import { DiagnosticEntryBanner } from './DiagnosticEntryBanner'
import { ThemeCard } from './ThemeCard'
import { ThemeTrailView } from './ThemeTrailView'

interface MathKnowledgeDashboardProps {
  graph: KnowledgeGraph
  masteryMap: Record<string, number>
  selectedThemeId: string | null
  expandedSubthemeId: string | null
  selectedStudyNodeId: string | null
  diagnosticStatus: DiagnosticStatus
  onSelectTheme: (themeId: string) => void
  onToggleSubtheme: (subthemeId: string) => void
  onSelectForStudy: (nodeId: string) => void
  onStartStudy: (nodeId: string) => void
  onStartDiagnostic: () => void
  resolvePreferredStudyNodeId: (subthemeId: string) => string | null
  isStudyAvailableForNode: (nodeId: string) => boolean
  getNuclearReason: (nodeId: string) => string | undefined
}

export function MathKnowledgeDashboard({
  graph,
  masteryMap,
  selectedThemeId,
  expandedSubthemeId,
  selectedStudyNodeId,
  diagnosticStatus,
  onSelectTheme,
  onToggleSubtheme,
  onSelectForStudy,
  onStartStudy,
  onStartDiagnostic,
  resolvePreferredStudyNodeId,
  isStudyAvailableForNode,
  getNuclearReason,
}: MathKnowledgeDashboardProps) {
  const themes = getThemes(graph)
  const diagnosticKCs = getInitialDiagnosticKCs(graph)
  const availableSubthemesCount = themes.reduce((count, theme) => {
    const subthemes = getSubthemesByTheme(graph, theme.id)
    return (
      count +
      subthemes.filter(
        (subtheme) => computeSubthemeStatus(graph, subtheme.id, masteryMap) !== 'blocked',
      ).length
    )
  }, 0)
  const totalKCs = graph.nodes.filter((node) => node.type === 'KC').length
  const masteredKCs = graph.nodes.filter(
    (node) => node.type === 'KC' && (masteryMap[node.id] ?? 0) >= 0.8,
  ).length

  return (
    <section className="knowledge-dashboard">
      <div className="knowledge-dashboard__header">
        <div>
          <span className="eyebrow">Matematica</span>
          <h3>Trilha por temas</h3>
        </div>

        <div className="knowledge-dashboard__summary-line">
          <span>{themes.length} temas</span>
          <span>{availableSubthemesCount} subtemas disponiveis</span>
          <span>
            {masteredKCs}/{totalKCs} KCs dominados
          </span>
        </div>
      </div>

      <DiagnosticEntryBanner
        status={diagnosticStatus}
        diagnosticCount={diagnosticKCs.length}
        onStartDiagnostic={onStartDiagnostic}
      />

      <div className="knowledge-dashboard__workspace">
        <div className="knowledge-dashboard__themes">
          {themes.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              progress={computeThemeProgress(graph, theme.id, masteryMap)}
              isSelected={theme.id === selectedThemeId}
              onOpenTheme={onSelectTheme}
            />
          ))}
        </div>

        <ThemeTrailView
          graph={graph}
          themeId={selectedThemeId}
          masteryMap={masteryMap}
          expandedSubthemeId={expandedSubthemeId}
          selectedStudyNodeId={selectedStudyNodeId}
          resolvePreferredStudyNodeId={resolvePreferredStudyNodeId}
          isStudyAvailableForNode={isStudyAvailableForNode}
          getNuclearReason={getNuclearReason}
          onToggleSubtheme={onToggleSubtheme}
          onStudy={onSelectForStudy}
          onStartStudy={onStartStudy}
        />
      </div>
    </section>
  )
}
