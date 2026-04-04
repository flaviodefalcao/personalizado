interface MissingPrerequisiteItem {
  id: string
  name: string
  actionable?: boolean
}

interface MissingPrerequisitesHintProps {
  items: MissingPrerequisiteItem[]
  compact?: boolean
  onSelect?: (nodeId: string) => void
}

export function MissingPrerequisitesHint({
  items,
  compact = false,
  onSelect,
}: MissingPrerequisitesHintProps) {
  if (!items.length) {
    return null
  }

  const preview = items.slice(0, 3)
  const remaining = items.length - preview.length

  return (
    <div
      className={
        compact
          ? 'missing-prerequisites missing-prerequisites--compact'
          : 'missing-prerequisites'
      }
    >
      <span className="missing-prerequisites__label">Pre-requisito nao concluido:</span>
      <span className="missing-prerequisites__items">
        {preview.map((item, index) => (
          <span key={item.id} className="missing-prerequisites__item">
            {item.actionable && onSelect ? (
              <button type="button" onClick={() => onSelect(item.id)}>
                {item.name}
              </button>
            ) : (
              <span>{item.name}</span>
            )}
            {index < preview.length - 1 ? ', ' : null}
          </span>
        ))}
        {remaining > 0 ? <span> +{remaining}</span> : null}
      </span>
    </div>
  )
}
