export function NuclearBadge({ reason }: { reason?: string }) {
  return (
    <span className="nuclear-badge" title={reason}>
      Nuclear
    </span>
  )
}
