import type { DiagnosticStatus } from '../../domain/knowledge/knowledgeGraph.types'

interface DiagnosticEntryBannerProps {
  status: DiagnosticStatus
  diagnosticCount: number
  onStartDiagnostic: () => void
}

const copyByStatus: Record<
  DiagnosticStatus,
  { label: string; description: string; action: string }
> = {
  not_started: {
    label: 'Diagnostico inicial',
    description:
      'Uma leitura curta dos KCs centrais para definir por onde sua trilha deve comecar.',
    action: 'Iniciar diagnostico',
  },
  in_progress: {
    label: 'Diagnostico em andamento',
    description:
      'Ja existem sinais iniciais. Continue para fechar a leitura dos blocos centrais.',
    action: 'Continuar diagnostico',
  },
  completed: {
    label: 'Diagnostico concluido',
    description:
      'A base inicial da arvore ja foi lida. Voce pode refazer a leitura quando quiser.',
    action: 'Refazer diagnostico',
  },
}

export function DiagnosticEntryBanner({
  status,
  diagnosticCount,
  onStartDiagnostic,
}: DiagnosticEntryBannerProps) {
  const copy = copyByStatus[status]

  return (
    <article className={`diagnostic-banner diagnostic-banner--${status}`}>
      <div>
        <span className="eyebrow">{copy.label}</span>
        <strong>{diagnosticCount} KCs centrais na primeira leitura</strong>
        <p>{copy.description}</p>
      </div>

      <button type="button" className="secondary-button" onClick={onStartDiagnostic}>
        {copy.action}
      </button>
    </article>
  )
}
