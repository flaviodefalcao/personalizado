import { journeyEdges, journeyNodes } from '../data/studyData'
import type { JourneyNode, LevelKey, NodeStatus } from '../types'

interface JourneyMapProps {
  level: LevelKey
  selectedNodeId: string
  statusByNodeId?: Record<string, NodeStatus>
  onSelectNode: (nodeId: string) => void
}

type VisualState =
  | 'locked'
  | 'available'
  | 'in-progress'
  | 'mastered'
  | 'current'

const NODE_WIDTH = 176
const NODE_HEIGHT = 116
const COLUMN_GAP = 56
const ROW_GAP = 40
const PADDING_X = 24
const PADDING_Y = 24

const statusLabel: Record<VisualState, string> = {
  locked: 'Bloqueado',
  available: 'Disponivel',
  'in-progress': 'Em andamento',
  mastered: 'Dominado',
  current: 'Atual',
}

function edgeMarkerId(isUnlockedEdge: boolean) {
  return isUnlockedEdge ? 'journey-arrow-active' : 'journey-arrow-muted'
}

function nodeX(node: JourneyNode) {
  return PADDING_X + node.layer * (NODE_WIDTH + COLUMN_GAP)
}

function nodeY(node: JourneyNode) {
  return PADDING_Y + node.row * (NODE_HEIGHT + ROW_GAP)
}

function edgePath(from: JourneyNode, to: JourneyNode) {
  const startX = nodeX(from) + NODE_WIDTH
  const startY = nodeY(from) + NODE_HEIGHT / 2
  const endX = nodeX(to)
  const endY = nodeY(to) + NODE_HEIGHT / 2
  const midX = startX + (endX - startX) / 2

  return [
    `M ${startX} ${startY}`,
    `C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`,
  ].join(' ')
}

function isUnlocked(status: NodeStatus) {
  return status !== 'locked'
}

export function JourneyMap({
  level,
  selectedNodeId,
  statusByNodeId,
  onSelectNode,
}: JourneyMapProps) {
  const nodesById = Object.fromEntries(journeyNodes.map((node) => [node.id, node]))

  function getNodeStatus(nodeId: string) {
    return statusByNodeId?.[nodeId] ?? nodesById[nodeId]?.statusByLevel[level] ?? 'locked'
  }

  const fallbackCurrentNodeId = (() => {
    const active = journeyNodes.find((node) => getNodeStatus(node.id) === 'active')
    if (active) {
      return active.id
    }

    const mastered = journeyNodes.find((node) => getNodeStatus(node.id) === 'mastered')
    return mastered?.id ?? journeyNodes[0].id
  })()

  const currentNodeId = isUnlocked(getNodeStatus(selectedNodeId))
    ? selectedNodeId
    : fallbackCurrentNodeId

  const nextNodeId =
    journeyEdges.find(
      (edge) => edge.from === currentNodeId && isUnlocked(getNodeStatus(edge.to)),
    )?.to ??
    journeyNodes.find((node) => node.id !== currentNodeId && getNodeStatus(node.id) === 'active')
      ?.id

  const visualStateById = new Map<string, VisualState>()

  journeyNodes.forEach((node) => {
    const rawStatus = getNodeStatus(node.id)

    if (rawStatus === 'locked') {
      visualStateById.set(node.id, 'locked')
      return
    }

    if (node.id === currentNodeId) {
      visualStateById.set(node.id, 'current')
      return
    }

    if (node.id === nextNodeId) {
      visualStateById.set(node.id, 'in-progress')
      return
    }

    if (rawStatus === 'mastered') {
      visualStateById.set(node.id, 'mastered')
      return
    }

    visualStateById.set(node.id, 'available')
  })

  const totalColumns =
    Math.max(...journeyNodes.map((node) => node.layer)) + 1
  const totalRows = Math.max(...journeyNodes.map((node) => node.row)) + 1
  const graphWidth =
    totalColumns * NODE_WIDTH + (totalColumns - 1) * COLUMN_GAP + PADDING_X * 2
  const graphHeight =
    totalRows * NODE_HEIGHT + (totalRows - 1) * ROW_GAP + PADDING_Y * 2

  return (
    <div className="journey-map">
      <div className="journey-map__scroll">
        <div
          className="journey-map__graph"
          style={{
            width: `${graphWidth}px`,
            height: `${graphHeight}px`,
            gridTemplateColumns: `repeat(${totalColumns}, ${NODE_WIDTH}px)`,
            gridTemplateRows: `repeat(${totalRows}, ${NODE_HEIGHT}px)`,
            columnGap: `${COLUMN_GAP}px`,
            rowGap: `${ROW_GAP}px`,
            padding: `${PADDING_Y}px ${PADDING_X}px`,
          }}
        >
          <svg
            className="journey-map__lines"
            viewBox={`0 0 ${graphWidth} ${graphHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="journey-arrow-active"
                markerWidth="12"
                markerHeight="12"
                refX="10"
                refY="6"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 0 0 L 12 6 L 0 12 z" fill="rgba(77, 166, 230, 0.78)" />
              </marker>
              <marker
                id="journey-arrow-muted"
                markerWidth="12"
                markerHeight="12"
                refX="10"
                refY="6"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 0 0 L 12 6 L 0 12 z" fill="rgba(148, 163, 184, 0.4)" />
              </marker>
            </defs>
            {journeyEdges.map((edge) => {
              const from = nodesById[edge.from]
              const to = nodesById[edge.to]
              const isUnlockedEdge =
                isUnlocked(getNodeStatus(from.id)) && isUnlocked(getNodeStatus(to.id))

              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={edgePath(from, to)}
                  className={
                    isUnlockedEdge
                      ? 'journey-map__edge journey-map__edge--active'
                      : 'journey-map__edge journey-map__edge--locked'
                  }
                  markerEnd={`url(#${edgeMarkerId(isUnlockedEdge)})`}
                />
              )
            })}
          </svg>

          {journeyNodes.map((node) => {
            const visualState = visualStateById.get(node.id) ?? 'locked'

            return (
              <button
                key={node.id}
                type="button"
                className={`journey-node journey-node--${visualState}`}
                disabled={visualState === 'locked'}
                style={{
                  gridColumn: `${node.layer + 1}`,
                  gridRow: `${node.row + 1}`,
                }}
                onClick={() => onSelectNode(node.id)}
              >
                <span className="journey-node__status">
                  {statusLabel[visualState]}
                </span>
                <strong>{node.title}</strong>
                <span className="journey-node__short">{node.shortTitle}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
