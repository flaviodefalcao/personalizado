interface QuestionProgressProps {
  total: number
  currentIndex: number
  answers: Record<string, number>
  correctById: Record<string, number>
  questionIds: string[]
  revealResults: boolean
  title: string
  pendingLegend: string
  resultsLegend: string
  onSelect: (index: number) => void
}

export function QuestionProgress({
  total,
  currentIndex,
  answers,
  correctById,
  questionIds,
  revealResults,
  title,
  pendingLegend,
  resultsLegend,
  onSelect,
}: QuestionProgressProps) {
  return (
    <div className="progress-panel">
      <div className="progress-panel__header">
        <strong>{title}</strong>
        <span>{Object.keys(answers).length} de {total} respondidas</span>
      </div>

      <div className="progress-panel__grid">
        {questionIds.map((questionId, index) => {
          const answer = answers[questionId]
          const status =
            answer === undefined
              ? 'pending'
              : !revealResults
                ? 'answered'
                : answer === correctById[questionId]
                  ? 'correct'
                  : 'wrong'

          return (
            <button
              key={questionId}
              type="button"
              className={`progress-dot progress-dot--${status} ${
                currentIndex === index ? 'progress-dot--current' : ''
              }`}
              onClick={() => onSelect(index)}
            >
              {index + 1}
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
