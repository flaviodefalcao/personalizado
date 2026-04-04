import { getDisplayStatusLabel } from '../../domain/knowledge/knowledgeGraph.rules'
import type {
  KCStatus,
  KnowledgeNode,
} from '../../domain/knowledge/knowledgeGraph.types'
import { MissingPrerequisitesHint } from './MissingPrerequisitesHint'
import { NuclearBadge } from './NuclearBadge'

interface KCItemProps {
  kc: KnowledgeNode
  mastery: number
  status: KCStatus
  isNuclear: boolean
  nuclearReason?: string
  missingPrerequisites: { id: string; name: string; actionable: boolean }[]
  actionLabel: string
  isStudyAvailable: boolean
  isSelectedForStudy: boolean
  onStudy: (nodeId: string) => void
  onStartStudy: (nodeId: string) => void
}

export function KCItem({
  kc,
  mastery,
  status,
  isNuclear,
  nuclearReason,
  missingPrerequisites,
  actionLabel,
  isStudyAvailable,
  isSelectedForStudy,
  onStudy,
  onStartStudy,
}: KCItemProps) {
  const isBlocked = status === 'blocked'
  const showPassiveAvailability = !isBlocked && !isStudyAvailable

  return (
    <li className={`kc-item kc-item--${status}`}>
      <div className="kc-item__main">
        <div className="kc-item__headline">
          <strong>{kc.name}</strong>
          <div className="kc-item__badges">
            {isNuclear ? <NuclearBadge reason={nuclearReason} /> : null}
            <span className={`status-pill status-pill--${status}`}>
              {getDisplayStatusLabel(status)}
            </span>
          </div>
        </div>

        <div className="kc-item__meta">
          <span>{Math.round(mastery * 100)}% de dominio</span>
          <span>{kc.estimatedDifficulty ? `Dificuldade ${kc.estimatedDifficulty}/5` : 'KC da trilha'}</span>
        </div>

        <MissingPrerequisitesHint
          items={missingPrerequisites}
          compact
          onSelect={onStudy}
        />
      </div>

      {showPassiveAvailability ? (
        <span className="kc-item__availability-note">Sessao guiada em breve</span>
      ) : (
        <button
          type="button"
          className={isSelectedForStudy ? 'secondary-button' : 'ghost-button'}
          disabled={isBlocked}
          onClick={() => onStartStudy(kc.id)}
        >
          {isBlocked ? 'Bloqueado' : isSelectedForStudy ? 'Continuar' : actionLabel}
        </button>
      )}
    </li>
  )
}
