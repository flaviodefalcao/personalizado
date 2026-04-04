interface QuestionProgressProps {
  total: number
  currentIndex: number
  answers: Record<string, number>
  correctById: Record<string, number>
  questionIds: string[]
  entries?: ProgressEntry[]
  revealResults: boolean
  title: string
  pendingLegend: string
  resultsLegend: string
  onSelect: (index: number) => void
}

type ProgressEntry = {
  id: string
  kind: 'question' | 'review' | 'video'
  label: string
}

export function QuestionProgress({
  total,
  currentIndex,
  answers,
  correctById,
  questionIds,
  entries,
  revealResults,
  title,
  pendingLegend,
  resultsLegend,
  onSelect,
}: QuestionProgressProps) {
  const progressEntries =
    entries ??
    questionIds.map((questionId, index) => ({
      id: questionId,
      kind: 'question' as const,
      label: String(index + 1),
    }))

  return (
    <div className="progress-panel">
      <div className="progress-panel__header">
        <strong>{title}</strong>
        <span>{Object.keys(answers).length} de {total} respondidas</span>
      </div>

      <div className="progress-panel__grid">
        {progressEntries.map((entry, index) => {
          let status:
            | 'pending'
            | 'answered'
            | 'correct'
            | 'wrong'
            | 'review'
            | 'video'

          if (entry.kind === 'review') {
            status = 'review'
          } else if (entry.kind === 'video') {
            status = 'video'
          } else {
            const answer = answers[entry.id]
            status =
              answer === undefined
                ? 'pending'
                : !revealResults
                  ? 'answered'
                  : answer === correctById[entry.id]
                    ? 'correct'
                    : 'wrong'
          }

          return (
            <button
              key={entry.id}
              type="button"
              className={`progress-dot progress-dot--${status} ${
                currentIndex === index ? 'progress-dot--current' : ''
              }`}
              onClick={() => onSelect(index)}
            >
              {entry.label}
            </button>
          )
        })}
      </div>

      <p className="progress-panel__legend">
        {revealResults ? resultsLegend : pendingLegend}
      </p>
    </div>
  )
}
