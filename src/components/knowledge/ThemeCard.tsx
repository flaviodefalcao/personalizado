import { getDisplayStatusLabel } from '../../domain/knowledge/knowledgeGraph.rules'
import type {
  KnowledgeNode,
  ThemeProgress,
} from '../../domain/knowledge/knowledgeGraph.types'

interface ThemeCardProps {
  theme: KnowledgeNode
  progress: ThemeProgress
  isSelected: boolean
  onOpenTheme: (themeId: string) => void
}

export function ThemeCard({
  theme,
  progress,
  isSelected,
  onOpenTheme,
}: ThemeCardProps) {
  return (
    <article
      className={`theme-card theme-card--${progress.status} ${
        isSelected ? 'theme-card--selected' : ''
      }`}
    >
      <button
        type="button"
        className="theme-card__button"
        onClick={() => onOpenTheme(theme.id)}
      >
        <span className="theme-card__connector" aria-hidden="true" />

        <div className="theme-card__content">
          <span className="theme-card__status">
            {getDisplayStatusLabel(progress.status)}
          </span>
          <h3>{theme.name}</h3>
          <div className="theme-card__meta">
            <span>
              {progress.masteredSubthemes}/{progress.totalSubthemes}
            </span>
            <span>{Math.round(progress.progress * 100)}%</span>
          </div>
          <div className="theme-card__progress">
            <span style={{ width: `${Math.max(progress.progress * 100, 6)}%` }} />
          </div>
          <span className="theme-card__cta">
            {isSelected ? 'Ocultar trilha' : 'Ver trilha'}
          </span>
        </div>
      </button>
    </article>
  )
}
