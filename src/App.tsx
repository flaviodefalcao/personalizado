import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  HashRouter,
  NavLink,
  Route,
  Routes,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import { MathKnowledgeDashboard } from './components/knowledge/MathKnowledgeDashboard'
import { QuestionProgress } from './components/QuestionProgress'
import {
  diagnosticMessages,
  levelOptions,
  rankingByLevel,
  suggestedContent,
  suggestedContentByNodeId,
  journeyEdges,
  journeyNodes,
} from './data/studyData'
import {
  defaultStudyModule,
  getKnowledgeNodeIdsForStudyModuleNodeId,
  hasStudyModuleForKnowledgeNodeId,
  loadStudyModuleByNodeId,
  preloadStudyModuleByNodeId,
  resolveStudyModuleNodeIdForKnowledgeNodeId,
  studyModuleInitialMasteryByLevel,
} from './data/studyModules'
import { loadKnowledgeGraph } from './domain/knowledge/knowledgeGraph'
import { computeSubthemeProgress } from './domain/knowledge/knowledgeGraph.rules'
import {
  getInitialDiagnosticKCs,
  getKCsBySubtheme,
  getNodeById,
  getSubthemesByTheme,
  getThemes,
  resolveSubthemeIdForNode,
  resolveThemeIdForNode,
} from './domain/knowledge/knowledgeGraph.selectors'
import type { DiagnosticStatus } from './domain/knowledge/knowledgeGraph.types'
import { buildMockQuestions } from './lib/mockExam'
import {
  AUTO_PRACTICE_MIN_QUESTIONS,
  AUTO_PRACTICE_TARGET_MASTERY,
  buildNextStudySteps,
  chooseNextAction,
  createAdaptiveKCState,
  evaluatePracticeAnswer,
  selectNextQuestion,
} from './lib/practiceEngine'
import type {
  AdaptiveKCState,
  LevelKey,
  MockQuestion,
  NodeStatus,
  PracticeAttempt,
  StudyModule,
  StudyStep,
} from './types'
import './App.css'

const principlesMinimal = [
  {
    key: 'personalizado',
    label: 'Personalizado',
    title: 'Entendemos seu ponto de partida',
    subtitle: 'Cada aluno chega com um perfil diferente.',
    description:
      'No primeiro contato, o sistema identifica em que nivel voce esta agora, quais lacunas precisam de prioridade e como voce aprende melhor. A trilha nasce desse retrato inicial, para que o estudo comece no ponto certo e sem desperdicio.',
    highlights: [
      'Leitura do nivel atual e das lacunas mais urgentes.',
      'Identificacao do ritmo e do modo de aprendizado.',
      'Trilha inicial montada para o momento real do aluno.',
    ],
  },
  {
    key: 'adaptativo',
    label: 'Adaptacao',
    title: 'O sistema evolui conforme voce avanca',
    subtitle: 'Quanto mais sinais voce gera, mais preciso ele fica.',
    description:
      'A cada resposta, tempo de resolucao, erro recorrente ou ganho de consistencia, a plataforma aprende mais sobre voce. Com isso, ela recalibra dificuldade, ordem dos topicos, revisoes e explicacoes para manter desafio na medida certa.',
    highlights: [
      'Ajuste continuo de dificuldade e sequencia de questoes.',
      'Intervencoes de revisao quando ha travamento.',
      'Sessao cada vez mais precisa conforme o uso aumenta.',
    ],
  },
  {
    key: 'gamificacao',
    label: 'Gamificacao',
    title: 'Progresso visivel para sustentar constancia',
    subtitle: 'Estudar fica mais claro, leve e estimulante.',
    description:
      'Tudo que pode ser acompanhado tambem pode ser gamificado. XP, metas, ranking, progresso por conteudo e recompensas tornam a evolucao concreta. O estudo deixa de ser abstrato e ganha ritmo, clareza e mais motivacao para continuar.',
    highlights: [
      'XP e metas deixam o esforco visivel.',
      'Ranking e recompensas reforcam consistencia.',
      'O aluno percebe evolucao e se engaja por mais tempo.',
    ],
  },
] as const

function normalizeQuestionText(text: string) {
  return text
    .replace(/\r/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\*DO\d+[^\n]*/g, '')
    .replace(/MT\s*-\s*2º dia\s*\|\s*Caderno[^\n]*/gi, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function renderRichQuestionText(text: string) {
  const normalized = normalizeQuestionText(text)
  if (!normalized) {
    return null
  }

  const lines = normalized.split('\n')
  const blocks: Array<
    | { type: 'paragraph'; content: string }
    | { type: 'bullets'; content: string[] }
  > = []
  let paragraphBuffer: string[] = []
  let bulletBuffer: string[] = []

  const flushParagraph = () => {
    if (paragraphBuffer.length) {
      blocks.push({ type: 'paragraph', content: paragraphBuffer.join(' ') })
      paragraphBuffer = []
    }
  }

  const flushBullets = () => {
    if (bulletBuffer.length) {
      blocks.push({ type: 'bullets', content: [...bulletBuffer] })
      bulletBuffer = []
    }
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushBullets()
      return
    }

    if (/^(•|-)\s+/.test(line)) {
      flushParagraph()
      bulletBuffer.push(line.replace(/^(•|-)\s+/, ''))
      return
    }

    flushBullets()
    paragraphBuffer.push(line)
  })

  flushParagraph()
  flushBullets()

  return (
    <>
      {blocks.map((block, index) =>
        block.type === 'paragraph' ? (
          <p key={`${block.content}-${index}`}>{block.content}</p>
        ) : (
          <ul key={`bullets-${index}`} className="question-rich-list">
            {block.content.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ),
      )}
    </>
  )
}

function AssetImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return null
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

function LevelIllustration({ levelKey }: { levelKey: LevelKey }) {
  return (
    <svg
      className="level-figure__svg"
      viewBox="0 0 180 140"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`level-glow-${levelKey}`} cx="50%" cy="38%" r="58%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <linearGradient id={`robe-${levelKey}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop
            offset="0%"
            stopColor={
              levelKey === 'aprendiz'
                ? '#ff886c'
                : levelKey === 'padawan'
                  ? '#3f9f9a'
                  : '#4b6ee7'
            }
          />
          <stop
            offset="100%"
            stopColor={
              levelKey === 'aprendiz'
                ? '#c35f48'
                : levelKey === 'padawan'
                  ? '#2b6f73'
                  : '#2a3f95'
            }
          />
        </linearGradient>
      </defs>

      <ellipse
        className="level-figure__glow"
        cx="90"
        cy="56"
        rx="52"
        ry="40"
        fill={`url(#level-glow-${levelKey})`}
      />

      <ellipse className="level-figure__shadow" cx="90" cy="118" rx="44" ry="10" />

      <path
        className="level-figure__cape"
        d={
          levelKey === 'mestre'
            ? 'M46 112 C54 78, 67 58, 90 58 C113 58, 126 78, 134 112 L118 116 C113 91, 104 74, 90 74 C76 74, 67 91, 62 116 Z'
            : levelKey === 'padawan'
              ? 'M50 112 C57 80, 69 60, 90 60 C111 60, 123 80, 130 112 L116 115 C110 92, 102 77, 90 77 C78 77, 70 92, 64 115 Z'
              : 'M54 110 C60 84, 71 66, 90 66 C109 66, 120 84, 126 110 L114 114 C109 96, 101 83, 90 83 C79 83, 71 96, 66 114 Z'
        }
      />

      <path
        className="level-figure__robe"
        fill={`url(#robe-${levelKey})`}
        d={
          levelKey === 'mestre'
            ? 'M64 112 L72 70 Q90 56 108 70 L116 112 Q104 122 90 122 Q76 122 64 112 Z'
            : levelKey === 'padawan'
              ? 'M60 112 L67 72 Q90 54 113 72 L120 112 Q108 124 90 124 Q72 124 60 112 Z'
              : 'M58 112 L65 74 Q90 58 115 74 L122 112 Q109 121 90 121 Q71 121 58 112 Z'
        }
      />

      <path
        className="level-figure__collar"
        d={
          levelKey === 'mestre'
            ? 'M78 72 L90 84 L102 72'
            : levelKey === 'padawan'
              ? 'M76 74 L90 86 L104 74'
              : 'M74 76 L90 88 L106 76'
        }
      />

      <rect className="level-figure__band" x="70" y="82" width="40" height="11" rx="5.5" />
      <rect className="level-figure__belt" x="64" y="96" width="52" height="12" rx="6" />

      <circle className="level-figure__head-fill" cx="90" cy="48" r="17" />
      <path
        className="level-figure__hair"
        d={
          levelKey === 'mestre'
            ? 'M73 47 C75 31, 84 24, 90 24 C99 24, 107 31, 108 45 C102 39, 98 37, 90 37 C82 37, 78 39, 73 47 Z'
            : levelKey === 'padawan'
              ? 'M74 48 C75 34, 84 28, 90 28 C99 28, 106 34, 106 45 C101 40, 97 38, 90 38 C83 38, 79 40, 74 48 Z'
              : 'M75 49 C76 37, 83 32, 90 32 C98 32, 104 38, 105 47 C100 43, 96 41, 90 41 C84 41, 80 43, 75 49 Z'
        }
      />

      {levelKey === 'mestre' ? (
        <path className="level-figure__detail" d="M124 52 L132 112" />
      ) : levelKey === 'padawan' ? (
        <path className="level-figure__detail" d="M120 92 L136 84" />
      ) : (
        <path className="level-figure__detail" d="M44 96 L59 96" />
      )}
    </svg>
  )
}

function getYoutubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url)
    const directIdMatch = parsed.pathname.match(/^\/embed\/([A-Za-z0-9_-]{11})$/)
    if (directIdMatch) {
      return url
    }

    const videoId =
      parsed.hostname.includes('youtu.be')
        ? parsed.pathname.replace('/', '')
        : parsed.searchParams.get('v')

    if (videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)) {
      return `https://www.youtube.com/embed/${videoId}?rel=0`
    }
  } catch {
    return null
  }

  return null
}

interface QuestionSessionState {
  answers: Record<string, number>
  draftAnswers: Record<string, number>
  currentIndex: number
  focusTopic?: string
  questions: MockQuestion[]
}

interface ExamResult {
  accuracy: number
  correctAnswers: number
  questionCount: number
  recommendedLevel: LevelKey
  strongestTopic: string
  weakestTopic: string
  xp: number
}

interface PracticeSessionState {
  nodeId: string
  moduleId: string
  module: StudyModule
  topic: string
  steps: StudyStep[]
  currentIndex: number
  answers: Record<string, number>
  draftAnswers: Record<string, number>
  attempts: PracticeAttempt[]
  servedQuestionIds: string[]
  adaptiveState: AdaptiveKCState
  mastery: number
  finished: boolean
  startedFrom: 'level' | 'diagnostic'
  mode: 'fixed' | 'auto'
  questionGoal: number | null
  targetMastery: number
}

const LEVEL_LOCK_DAYS = 30
const LEVEL_STORAGE_KEY = 'enem-adapt:selected-level'
const LEVEL_LOCK_STORAGE_KEY = 'enem-adapt:selected-level-lock-until'
const LEVEL_LOCK_SOURCE_KEY = 'enem-adapt:selected-level-lock-source'
const KNOWLEDGE_BY_NODE_STORAGE_KEY = 'enem-adapt:knowledge-by-node'
const LAST_OPEN_SUBTHEME_STORAGE_KEY = 'enem-adapt:last-open-subtheme'

const mathKnowledgeGraph = loadKnowledgeGraph()
const knowledgeThemes = getThemes(mathKnowledgeGraph)
const defaultKnowledgeThemeId = knowledgeThemes[0]?.id ?? 'fundamentos'

const weeklyPerformanceByLevel: Record<LevelKey, number[]> = {
  aprendiz: [28, 34, 32, 42, 49, 57, 66],
  padawan: [62, 70, 76, 84, 92, 101, 112],
  mestre: [102, 111, 124, 136, 149, 163, 178],
}

function buildMiniTrendModel(values: number[]) {
  const width = 240
  const height = 62
  const paddingX = 6
  const paddingY = 6
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const range = Math.max(maxValue - minValue, 1)

  const points = values.map((value, index) => {
    const progress = values.length === 1 ? 0 : index / (values.length - 1)
    const x = paddingX + progress * (width - paddingX * 2)
    const y =
      height -
      paddingY -
      ((value - minValue) / range) * (height - paddingY * 2)

    return { x, y, label: ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'][index] ?? '' }
  })

  return {
    width,
    height,
    points,
    polyline: points.map((point) => `${point.x},${point.y}`).join(' '),
  }
}

function getPracticeTimeEstimate(questionCount: number) {
  const min = Math.round(questionCount * 2.5)
  const max = Math.round(questionCount * 3.5)
  return `${min} a ${max} min`
}

function readStoredLevel(): LevelKey | null {
  if (typeof window === 'undefined') {
    return null
  }

  const value = window.localStorage.getItem(LEVEL_STORAGE_KEY)
  return value === 'aprendiz' || value === 'padawan' || value === 'mestre'
    ? value
    : null
}

function readStoredLockUntil(): number | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(LEVEL_LOCK_STORAGE_KEY)
  const parsed = raw ? Number(raw) : Number.NaN
  return Number.isFinite(parsed) ? parsed : null
}

function readStoredLockSource(): 'manual' | 'diagnostic' | null {
  if (typeof window === 'undefined') {
    return null
  }

  const value = window.localStorage.getItem(LEVEL_LOCK_SOURCE_KEY)
  return value === 'manual' || value === 'diagnostic' ? value : null
}

function readStoredKnowledgeByNode(): Record<string, number> {
  if (typeof window === 'undefined') {
    return {}
  }

  const raw = window.localStorage.getItem(KNOWLEDGE_BY_NODE_STORAGE_KEY)

  if (!raw) {
    return {}
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(parsed).filter(
        (entry): entry is [string, number] =>
          typeof entry[0] === 'string' && typeof entry[1] === 'number',
      ),
    )
  } catch {
    return {}
  }
}

function readStoredLastOpenSubtheme() {
  if (typeof window === 'undefined') {
    return null
  }

  return window.localStorage.getItem(LAST_OPEN_SUBTHEME_STORAGE_KEY)
}

function getTimestamp() {
  return new Date().getTime()
}

function resolvePreferredStudyNodeIdForSubtheme(subthemeId: string) {
  if (hasStudyModuleForKnowledgeNodeId(subthemeId)) {
    return subthemeId
  }

  const mappedKC = getKCsBySubtheme(mathKnowledgeGraph, subthemeId).find((kc) =>
    hasStudyModuleForKnowledgeNodeId(kc.id),
  )

  return mappedKC?.id ?? null
}

function createQuestionSessionState(
  count: number,
  focusTopic?: string,
): QuestionSessionState {
  return {
    answers: {},
    draftAnswers: {},
    currentIndex: 0,
    focusTopic,
    questions: buildMockQuestions(count, focusTopic),
  }
}

function createPracticeSessionState(
  level: LevelKey,
  examResult: ExamResult | null,
  mode: 'fixed' | 'auto',
  questionGoal: number | null,
  nodeId: string,
  module: StudyModule = defaultStudyModule,
  storedKnowledgeLevel?: number,
): PracticeSessionState {
  const baseFromLevel = module.initialMasteryByLevel[level]
  const baseFromDiagnostic = examResult
    ? Math.max(baseFromLevel, Math.min(0.92, examResult.accuracy / 100))
    : baseFromLevel
  const baseFromProgress =
    typeof storedKnowledgeLevel === 'number'
      ? Math.max(baseFromDiagnostic, Math.min(0.92, storedKnowledgeLevel))
      : baseFromDiagnostic
  const mastery = Number(baseFromProgress.toFixed(2))
  const targetMastery = module.targetMastery ?? AUTO_PRACTICE_TARGET_MASTERY
  const adaptiveState = createAdaptiveKCState(mastery, module.kc)
  const openingAction = chooseNextAction(adaptiveState)
  const firstQuestion = selectNextQuestion({
    questions: module.questions,
    difficulty:
      openingAction.type === 'question'
        ? openingAction.difficulty === 'easy'
          ? 'facil'
          : openingAction.difficulty === 'medium'
            ? 'medio'
            : 'dificil'
        : 'facil',
    usedQuestionIds: adaptiveState.questionsUsed,
    currentLevel: adaptiveState.currentLevel,
  })
  const firstStepId = `question-${firstQuestion.id}-1`

  return {
    nodeId,
    moduleId: module.id,
    module,
    topic: module.topic,
    steps: [{ id: firstStepId, type: 'question', questionId: firstQuestion.id }],
    currentIndex: 0,
    answers: {},
    draftAnswers: {},
    attempts: [],
    servedQuestionIds: [firstQuestion.id],
    adaptiveState: {
      ...adaptiveState,
      steps: 1,
      questionsUsed: [firstQuestion.id],
      recentDifficultyHistory: [firstQuestion.difficulty],
      recentActionsHistory: [
        firstQuestion.difficulty === 'facil'
          ? 'question/easy'
          : firstQuestion.difficulty === 'medio'
            ? 'question/medium'
            : 'question/hard',
      ],
      history: [
        {
          step: 1,
          action:
            firstQuestion.difficulty === 'facil'
              ? 'question/easy'
              : firstQuestion.difficulty === 'medio'
                ? 'question/medium'
                : 'question/hard',
          levelBefore: adaptiveState.currentLevel,
          levelAfter: adaptiveState.currentLevel,
          difficulty: firstQuestion.difficulty,
          note: `Sessao iniciada com questao ${firstQuestion.difficulty}.`,
          questionId: firstQuestion.id,
        },
      ],
    },
    mastery,
    finished: false,
    startedFrom: examResult ? 'diagnostic' : 'level',
    mode,
    questionGoal,
    targetMastery,
  }
}

function AdaptiveStudyPlatform() {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isPrinciples = location.pathname === '/principios'
  const isDashboard = location.pathname === '/dashboard'
  const [selectedLevel, setSelectedLevel] = useState<LevelKey>(
    () => readStoredLevel() ?? 'padawan',
  )
  const [levelLockUntil, setLevelLockUntil] = useState<number | null>(() =>
    readStoredLockUntil(),
  )
  const [levelLockSource, setLevelLockSource] = useState<'manual' | 'diagnostic' | null>(
    () => readStoredLockSource(),
  )
  const [questionCount, setQuestionCount] = useState(20)
  const [selectedJourneyNodeId, setSelectedJourneyNodeId] =
    useState('razao-proporcao')
  const [selectedKnowledgeThemeId, setSelectedKnowledgeThemeId] = useState<string | null>(
    defaultKnowledgeThemeId,
  )
  const [expandedKnowledgeSubthemeId, setExpandedKnowledgeSubthemeId] =
    useState<string | null>(() => readStoredLastOpenSubtheme())
  const [selectedKnowledgeFocusNodeId, setSelectedKnowledgeFocusNodeId] =
    useState<string | null>(null)
  const [knowledgeByNodeId, setKnowledgeByNodeId] = useState<Record<string, number>>(
    () => readStoredKnowledgeByNode(),
  )
  const [currentStudyModule, setCurrentStudyModule] =
    useState<StudyModule>(defaultStudyModule)
  const [isStudyModuleLoading, setIsStudyModuleLoading] = useState(false)
  const [diagnosticFinished, setDiagnosticFinished] = useState(false)
  const [diagnosticState, setDiagnosticState] = useState<QuestionSessionState>(() =>
    createQuestionSessionState(20),
  )
  const [practiceState, setPracticeState] = useState<PracticeSessionState>(() =>
    createPracticeSessionState('padawan', null, 'auto', 10, 'razao-proporcao'),
  )
  const [practiceStepStartedAt, setPracticeStepStartedAt] = useState(() =>
    getTimestamp(),
  )
  const [pendingPracticeAdvance, setPendingPracticeAdvance] = useState(false)
  const [selectedPracticeQuestionCount, setSelectedPracticeQuestionCount] =
    useState<number>(10)
  const [examResult, setExamResult] = useState<ExamResult | null>(null)

  const levelLocked =
    levelLockUntil !== null &&
    Number.isFinite(levelLockUntil) &&
    levelLockUntil > getTimestamp()
  const levelLockLabel = levelLockUntil
    ? new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(levelLockUntil)
    : null

  const prerequisiteNodeIdsByNodeId = journeyEdges.reduce<Record<string, string[]>>(
    (accumulator, edge) => {
      accumulator[edge.to] = [...(accumulator[edge.to] ?? []), edge.from]
      return accumulator
    },
    {},
  )

  const dynamicStatusByNodeId = Object.fromEntries(
    journeyNodes.map((node) => {
      const baseStatus = node.statusByLevel[selectedLevel]
      const nodeMastery =
        knowledgeByNodeId[node.id] ??
        (baseStatus === 'mastered'
          ? 0.9
          : baseStatus === 'active'
            ? studyModuleInitialMasteryByLevel[selectedLevel]
            : 0)
      const prerequisites = prerequisiteNodeIdsByNodeId[node.id] ?? []
      const prerequisitesReady = prerequisites.every((prerequisiteId) => {
        const prerequisiteBaseStatus =
          journeyNodes.find((entry) => entry.id === prerequisiteId)?.statusByLevel[
            selectedLevel
          ] ?? 'locked'
        const prerequisiteMastery =
          knowledgeByNodeId[prerequisiteId] ??
          (prerequisiteBaseStatus === 'mastered'
            ? 0.9
            : prerequisiteBaseStatus === 'active'
              ? studyModuleInitialMasteryByLevel[selectedLevel]
              : 0)

        return prerequisiteBaseStatus !== 'locked' && prerequisiteMastery >= 0.55
      })

      let nextStatus: NodeStatus = 'locked'

      if (baseStatus !== 'locked' && prerequisitesReady) {
        nextStatus = nodeMastery >= 0.85 ? 'mastered' : 'active'
      }

      return [node.id, nextStatus]
    }),
  ) as Record<string, NodeStatus>

  const activeNodeIds = journeyNodes
    .filter((node) => dynamicStatusByNodeId[node.id] === 'active')
    .sort((a, b) => {
      const masteryA = knowledgeByNodeId[a.id] ?? studyModuleInitialMasteryByLevel[selectedLevel]
      const masteryB = knowledgeByNodeId[b.id] ?? studyModuleInitialMasteryByLevel[selectedLevel]
      if (masteryA !== masteryB) {
        return masteryA - masteryB
      }
      if (a.layer !== b.layer) {
        return a.layer - b.layer
      }
      return a.row - b.row
    })
    .map((node) => node.id)

  const recommendedJourneyNodeId =
    activeNodeIds.find((nodeId) => nodeId === selectedJourneyNodeId) ??
    activeNodeIds[0] ??
    journeyNodes.find((node) => dynamicStatusByNodeId[node.id] === 'mastered')?.id ??
    selectedJourneyNodeId

  const effectiveJourneyNodeId =
    dynamicStatusByNodeId[selectedJourneyNodeId] !== 'locked'
      ? selectedJourneyNodeId
      : recommendedJourneyNodeId

  const selectedKnowledgeTheme = selectedKnowledgeThemeId
    ? mathKnowledgeGraph.nodesById[selectedKnowledgeThemeId] ?? null
    : null
  const selectedKnowledgeFocusNode = getNodeById(
    mathKnowledgeGraph,
    selectedKnowledgeFocusNodeId,
  )
  const focusSubthemeId =
    resolveSubthemeIdForNode(selectedKnowledgeFocusNode) ?? expandedKnowledgeSubthemeId
  const focusSubthemeNode = getNodeById(mathKnowledgeGraph, focusSubthemeId)
  const focusThemeId =
    resolveThemeIdForNode(selectedKnowledgeFocusNode) ??
    resolveThemeIdForNode(focusSubthemeNode) ??
    selectedKnowledgeTheme?.id ??
    defaultKnowledgeThemeId
  const effectiveKnowledgeThemeId = selectedKnowledgeTheme?.id ?? focusThemeId

  const knowledgeStudyCandidates = [
    selectedKnowledgeFocusNodeId,
    focusSubthemeId,
    effectiveKnowledgeThemeId,
  ]
    .filter(Boolean)
    .map((candidateId) => resolveStudyModuleNodeIdForKnowledgeNodeId(candidateId))
    .filter(Boolean)
  const effectiveStudyNodeId =
    knowledgeStudyCandidates[0] ?? effectiveJourneyNodeId
  const nuclearReasonByNodeId = Object.fromEntries(
    mathKnowledgeGraph.nuclearKCs.map((entry) => [entry.id, entry.reason]),
  ) as Record<string, string>

  const sliderCopy = diagnosticMessages[questionCount]
  const currentSuggestedContent =
    suggestedContentByNodeId[effectiveStudyNodeId] ?? suggestedContent
  const currentStudyLabel =
    selectedKnowledgeFocusNode?.name ??
    focusSubthemeNode?.name ??
    currentSuggestedContent.topic
  const currentNodeMastery =
    selectedKnowledgeFocusNode?.type === 'KC'
      ? knowledgeByNodeId[selectedKnowledgeFocusNode.id] ?? 0
      : focusSubthemeNode
        ? computeSubthemeProgress(
            mathKnowledgeGraph,
            focusSubthemeNode.id,
            knowledgeByNodeId,
          )
        : knowledgeByNodeId[effectiveStudyNodeId] ??
    currentStudyModule.initialMasteryByLevel[selectedLevel] ??
    studyModuleInitialMasteryByLevel[selectedLevel]
  const diagnosticKCs = getInitialDiagnosticKCs(mathKnowledgeGraph)
  const touchedDiagnosticKCs = diagnosticKCs.filter(
    (node) => (knowledgeByNodeId[node.id] ?? 0) > 0,
  ).length
  const knowledgeDiagnosticStatus: DiagnosticStatus = examResult
    ? 'completed'
    : touchedDiagnosticKCs > 0
      ? 'in_progress'
      : 'not_started'
  const currentXpStat =
    rankingByLevel[selectedLevel].find((item) => item.label === 'XP de hoje') ??
    rankingByLevel[selectedLevel][rankingByLevel[selectedLevel].length - 1]
  const weeklyPerformanceTrend = buildMiniTrendModel(
    weeklyPerformanceByLevel[selectedLevel],
  )
  const currentLevelOption =
    levelOptions.find((level) => level.key === selectedLevel) ?? levelOptions[0]
  const nextLevelKey =
    selectedLevel === 'aprendiz'
      ? 'padawan'
      : selectedLevel === 'padawan'
        ? 'mestre'
        : null
  const nextLevelOption = nextLevelKey
    ? levelOptions.find((level) => level.key === nextLevelKey) ?? null
    : null
  const unlockedNow = journeyNodes.filter(
    (node) => dynamicStatusByNodeId[node.id] !== 'locked',
  ).length
  const unlockedNext = nextLevelKey
    ? journeyNodes.filter((node) => node.statusByLevel[nextLevelKey] !== 'locked').length
    : unlockedNow
  const progressToNextLevel = nextLevelKey
    ? Math.max(18, Math.round((unlockedNow / Math.max(unlockedNext, 1)) * 100))
    : 100
  const remainingNodesToNextLevel = nextLevelKey
    ? Math.max(0, unlockedNext - unlockedNow)
    : 0
  const diagnosticQuestion =
    diagnosticState.questions[diagnosticState.currentIndex] ??
    diagnosticState.questions[0]
  const currentPracticeStep = practiceState.steps[practiceState.currentIndex]
  const currentPracticeModule = practiceState.module
  const practiceQuestion =
    currentPracticeStep?.type === 'question'
      ? currentPracticeModule.questions.find(
          (question) => question.id === currentPracticeStep.questionId,
        ) ?? currentPracticeModule.questions[0]
      : null
  const practiceContentStep =
    currentPracticeStep?.type === 'content'
      ? currentPracticeModule.contentSteps[
          Object.keys(currentPracticeModule.contentSteps).find((key) =>
            currentPracticeStep.id.startsWith(key),
          ) ?? currentPracticeStep.id
        ] ?? currentPracticeStep
      : null
  const diagnosticCorrectById = Object.fromEntries(
    diagnosticState.questions.map((question) => [question.id, question.correctIndex]),
  )

  function isStudyAvailableForKnowledgeNode(nodeId: string) {
    return hasStudyModuleForKnowledgeNodeId(nodeId)
  }

  function getNuclearReason(nodeId: string) {
    return nuclearReasonByNodeId[nodeId]
  }

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(LEVEL_STORAGE_KEY, selectedLevel)
  }, [selectedLevel])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    if (levelLockUntil === null) {
      window.localStorage.removeItem(LEVEL_LOCK_STORAGE_KEY)
      window.localStorage.removeItem(LEVEL_LOCK_SOURCE_KEY)
      return
    }

    window.localStorage.setItem(LEVEL_LOCK_STORAGE_KEY, String(levelLockUntil))
    if (levelLockSource) {
      window.localStorage.setItem(LEVEL_LOCK_SOURCE_KEY, levelLockSource)
    }
  }, [levelLockSource, levelLockUntil])

  useEffect(() => {
    let cancelled = false
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsStudyModuleLoading(true)

    loadStudyModuleByNodeId(effectiveStudyNodeId)
      .then((module) => {
        if (cancelled) {
          return
        }

        setCurrentStudyModule(module)
      })
      .finally(() => {
        if (!cancelled) {
          setIsStudyModuleLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [effectiveStudyNodeId])

  useEffect(() => {
    const neighborIds = journeyEdges
      .filter(
        (edge) => edge.from === effectiveStudyNodeId || edge.to === effectiveStudyNodeId,
      )
      .flatMap((edge) => [edge.from, edge.to])
      .filter((nodeId, index, items) => items.indexOf(nodeId) === index)

    neighborIds.forEach((nodeId) => {
      if (dynamicStatusByNodeId[nodeId] !== 'locked') {
        preloadStudyModuleByNodeId(nodeId)
      }
    })
  }, [dynamicStatusByNodeId, effectiveStudyNodeId])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(
      KNOWLEDGE_BY_NODE_STORAGE_KEY,
      JSON.stringify(knowledgeByNodeId),
    )
  }, [knowledgeByNodeId])

  useEffect(() => {
    const themeIds = getThemes(mathKnowledgeGraph).map((theme) => theme.id)
    if (selectedKnowledgeThemeId === null) {
      return
    }

    if (!themeIds.includes(selectedKnowledgeThemeId)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedKnowledgeThemeId(defaultKnowledgeThemeId)
      return
    }

    const subthemes = getSubthemesByTheme(mathKnowledgeGraph, selectedKnowledgeThemeId)
    if (
      expandedKnowledgeSubthemeId &&
      !subthemes.some((subtheme) => subtheme.id === expandedKnowledgeSubthemeId)
    ) {
      setExpandedKnowledgeSubthemeId(null)
    }
  }, [expandedKnowledgeSubthemeId, selectedKnowledgeThemeId])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    if (expandedKnowledgeSubthemeId) {
      window.localStorage.setItem(
        LAST_OPEN_SUBTHEME_STORAGE_KEY,
        expandedKnowledgeSubthemeId,
      )
      return
    }

    window.localStorage.removeItem(LAST_OPEN_SUBTHEME_STORAGE_KEY)
  }, [expandedKnowledgeSubthemeId])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setKnowledgeByNodeId((current) => {
      const nextValue = Number(practiceState.adaptiveState.currentLevel.toFixed(3))
      const targetKnowledgeNodeIds = getKnowledgeNodeIdsForStudyModuleNodeId(
        practiceState.nodeId,
      )
      const changedTargets = targetKnowledgeNodeIds.some(
        (nodeId) => current[nodeId] !== nextValue,
      )

      if (current[practiceState.nodeId] === nextValue && !changedTargets) {
        return current
      }

      const nextState = {
        ...current,
        [practiceState.nodeId]: nextValue,
      }

      targetKnowledgeNodeIds.forEach((nodeId) => {
        nextState[nodeId] = nextValue
      })

      return nextState
    })
  }, [practiceState.adaptiveState.currentLevel, practiceState.nodeId])

  useEffect(() => {
    if (!pendingPracticeAdvance) {
      return
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPendingPracticeAdvance(false)
    setPracticeState((current) => {
      if (current.finished || current.currentIndex >= current.steps.length - 1) {
        return current
      }

      return {
        ...current,
        currentIndex: current.currentIndex + 1,
      }
    })
    setPracticeStepStartedAt(getTimestamp())
  }, [pendingPracticeAdvance])

  function applyLevelSelection(
    nextLevel: LevelKey,
    source: 'manual' | 'diagnostic',
  ) {
    if (nextLevel === selectedLevel) {
      return true
    }

    if (levelLocked) {
      if (source === 'manual') {
        window.alert(
          `Seu nivel esta bloqueado ate ${levelLockLabel}. Voce podera trocar novamente quando esse prazo terminar.`,
        )
      }
      return false
    }

    if (source === 'manual') {
      const confirmed = window.confirm(
        `Voce tem certeza que deseja seguir como ${nextLevel}? Depois dessa escolha, o nivel ficara travado por ${LEVEL_LOCK_DAYS} dias.`,
      )

      if (!confirmed) {
        return false
      }
    }

    const nextLockUntil = getTimestamp() + LEVEL_LOCK_DAYS * 24 * 60 * 60 * 1000
    setSelectedLevel(nextLevel)
    setLevelLockUntil(nextLockUntil)
    setLevelLockSource(source)
    return true
  }

  function startDiagnosticExam(count = questionCount) {
    setQuestionCount(count)
    setExamResult(null)
    setDiagnosticFinished(false)
    setDiagnosticState(createQuestionSessionState(count))
    navigate('/simulado')
  }

  function handleSelectKnowledgeTheme(themeId: string) {
    setSelectedKnowledgeThemeId((current) => (current === themeId ? null : themeId))
    setExpandedKnowledgeSubthemeId(null)
    setSelectedKnowledgeFocusNodeId(null)
  }

  function handleToggleKnowledgeSubtheme(subthemeId: string) {
    setExpandedKnowledgeSubthemeId((current) => {
      const nextValue = current === subthemeId ? null : subthemeId
      if (current === subthemeId) {
        setSelectedKnowledgeFocusNodeId(null)
      }
      return nextValue
    })
  }

  function handleSelectKnowledgeStudy(nodeId: string) {
    const knowledgeNode = getNodeById(mathKnowledgeGraph, nodeId)
    if (!knowledgeNode) {
      return
    }

    const themeId = resolveThemeIdForNode(knowledgeNode)
    const subthemeId = resolveSubthemeIdForNode(knowledgeNode)

    if (themeId) {
      setSelectedKnowledgeThemeId(themeId)
    }

    if (subthemeId) {
      setExpandedKnowledgeSubthemeId(subthemeId)
    }

    setSelectedKnowledgeFocusNodeId(nodeId)

    const mappedStudyNodeId =
      resolveStudyModuleNodeIdForKnowledgeNodeId(nodeId) ??
      (subthemeId
        ? resolveStudyModuleNodeIdForKnowledgeNodeId(subthemeId)
        : null)

    if (mappedStudyNodeId) {
      setSelectedJourneyNodeId(mappedStudyNodeId)
    }
  }

  async function startPracticeSessionForKnowledgeNode(
    nodeId: string,
    mode: 'fixed' | 'auto' = 'auto',
  ) {
    const mappedStudyNodeId =
      resolveStudyModuleNodeIdForKnowledgeNodeId(nodeId) ??
      resolveStudyModuleNodeIdForKnowledgeNodeId(
        resolveSubthemeIdForNode(getNodeById(mathKnowledgeGraph, nodeId)),
      )

    if (!mappedStudyNodeId) {
      return
    }

    handleSelectKnowledgeStudy(nodeId)

    const module = await loadStudyModuleByNodeId(mappedStudyNodeId)
    setCurrentStudyModule(module)
    setPracticeState(
      createPracticeSessionState(
        selectedLevel,
        examResult,
        mode,
        mode === 'fixed' ? selectedPracticeQuestionCount : null,
        mappedStudyNodeId,
        module,
        knowledgeByNodeId[mappedStudyNodeId],
      ),
    )
    setPracticeStepStartedAt(getTimestamp())
    navigate('/questoes')
  }

  async function startPracticeSession(
    mode: 'fixed' | 'auto',
    topic = currentStudyLabel,
    count = selectedPracticeQuestionCount,
  ) {
    void topic
    const module = await loadStudyModuleByNodeId(effectiveStudyNodeId)
    setCurrentStudyModule(module)
    setPracticeState(
      createPracticeSessionState(
        selectedLevel,
        examResult,
        mode,
        mode === 'fixed' ? count : null,
        effectiveStudyNodeId,
        module,
        knowledgeByNodeId[effectiveStudyNodeId],
      ),
    )
    setPracticeStepStartedAt(getTimestamp())
    navigate('/questoes')
  }

  function finalizeDiagnosticExam() {
    const total = diagnosticState.questions.length
    const correctAnswers = diagnosticState.questions.reduce((sum, question) => {
      return sum + Number(diagnosticState.answers[question.id] === question.correctIndex)
    }, 0)
    const accuracy = Math.round((correctAnswers / total) * 100)

    const topicStats = diagnosticState.questions.reduce<
      Record<string, { correct: number; total: number }>
    >((accumulator, question) => {
      const current = accumulator[question.topic] ?? { correct: 0, total: 0 }
      current.total += 1
      if (diagnosticState.answers[question.id] === question.correctIndex) {
        current.correct += 1
      }
      accumulator[question.topic] = current
      return accumulator
    }, {})

    const topicEntries = Object.entries(topicStats)
    const sortedByPerformance = [...topicEntries].sort((a, b) => {
      const scoreA = a[1].correct / a[1].total
      const scoreB = b[1].correct / b[1].total
      return scoreB - scoreA
    })

    const recommendedLevel: LevelKey =
      accuracy >= 75 ? 'mestre' : accuracy >= 45 ? 'padawan' : 'aprendiz'

    applyLevelSelection(recommendedLevel, 'diagnostic')
    setExamResult({
      accuracy,
      correctAnswers,
      questionCount: total,
      recommendedLevel,
      strongestTopic: sortedByPerformance[0]?.[0] ?? 'Leitura de graficos',
      weakestTopic:
        sortedByPerformance[sortedByPerformance.length - 1]?.[0] ??
        'Razao e proporcao',
      xp: 120 + correctAnswers * 24,
    })
    setDiagnosticFinished(true)
  }

  function finishPracticeSession() {
    setPracticeState((current) => ({
      ...current,
      adaptiveState: {
        ...current.adaptiveState,
        history: [
          ...current.adaptiveState.history,
          {
            step: current.adaptiveState.steps,
            action: 'stop' as const,
            levelBefore: current.adaptiveState.currentLevel,
            levelAfter: current.adaptiveState.currentLevel,
            note: 'Sessao encerrada manualmente pelo aluno.',
          },
        ].slice(-18),
      },
      finished: true,
    }))
  }

  function selectQuestionOption(
    mode: 'diagnostic' | 'practice',
    questionId: string,
    optionIndex: number,
  ) {
    if (mode === 'practice') {
      setPracticeState((current) => ({
        ...current,
        draftAnswers: {
          ...current.draftAnswers,
          [questionId]: optionIndex,
        },
      }))
      return
    }

    setDiagnosticState((current) => ({
      ...current,
      draftAnswers: {
        ...current.draftAnswers,
        [questionId]: optionIndex,
      },
    }))
  }

  function confirmQuestionAnswer(
    mode: 'diagnostic' | 'practice',
    answerKey: string,
  ) {
    if (mode === 'practice') {
      const optionIndex = practiceState.draftAnswers[answerKey]

      if (optionIndex === undefined) {
        return
      }

      const elapsedSeconds = Math.max(
        8,
        Math.round((getTimestamp() - practiceStepStartedAt) / 1000),
      )

      setPracticeState((current) => {
        const currentStep = current.steps.find((step) => step.id === answerKey)

        if (!currentStep || currentStep.type !== 'question') {
          return current
        }

        const currentQuestion = currentPracticeModule.questions.find(
          (question) => question.id === currentStep.questionId,
        )

        if (!currentQuestion) {
          return current
        }

        const evaluation = evaluatePracticeAnswer({
          question: currentQuestion,
          selectedIndex: optionIndex,
          adaptiveState: current.adaptiveState,
          elapsedSeconds,
        })
        const nextAttempts = [...current.attempts, evaluation.attempt]
        const nextPlan = buildNextStudySteps({
          adaptiveState: evaluation.adaptiveState,
          module: currentPracticeModule,
        })
        const uniqueNextSteps = nextPlan.nextSteps.map((step, index) => {
          const stepCounter = current.steps.length + index + 1
          if (step.type === 'question') {
            return {
              ...step,
              id: `question-${step.questionId}-${stepCounter}`,
            }
          }

          return {
            ...step,
            id: `${step.id}-${stepCounter}`,
          }
        })
        const appendedSteps =
          !nextPlan.shouldStop && current.currentIndex === current.steps.length - 1
            ? uniqueNextSteps
            : []
        const nextStepsList = [...current.steps, ...appendedSteps]

        return {
          ...current,
          answers: {
            ...current.answers,
            [answerKey]: optionIndex,
          },
          draftAnswers: {
            ...current.draftAnswers,
            [answerKey]: optionIndex,
          },
          attempts: nextAttempts,
          currentIndex: current.currentIndex,
          adaptiveState: nextPlan.adaptiveState,
          mastery: nextPlan.adaptiveState.currentLevel,
          finished: nextPlan.shouldStop,
          steps: nextStepsList,
          servedQuestionIds: nextPlan.adaptiveState.questionsUsed,
        }
      })
      setPendingPracticeAdvance(true)
      return
    }

    const optionIndex = diagnosticState.draftAnswers[answerKey]

    if (optionIndex === undefined) {
      return
    }

    setDiagnosticState((current) => ({
      ...current,
      answers: {
        ...current.answers,
        [answerKey]: optionIndex,
      },
      draftAnswers: {
        ...current.draftAnswers,
        [answerKey]: optionIndex,
      },
      currentIndex:
        current.currentIndex < current.questions.length - 1
          ? current.currentIndex + 1
          : current.currentIndex,
    }))
  }

  function changeQuestion(mode: 'diagnostic' | 'practice', nextIndex: number) {
    if (mode === 'practice') {
      setPracticeState((current) => ({
        ...current,
        currentIndex: Math.max(0, Math.min(nextIndex, current.steps.length - 1)),
      }))
      setPracticeStepStartedAt(getTimestamp())
      return
    }

    setDiagnosticState((current) => ({
      ...current,
      currentIndex: Math.max(0, Math.min(nextIndex, current.questions.length - 1)),
    }))
  }

  function renderDiagnosticSession(
    sessionState: QuestionSessionState,
    currentQuestion: MockQuestion,
    correctById: Record<string, number>,
    finished: boolean,
  ) {
    const currentDraftAnswer = sessionState.draftAnswers[currentQuestion.id]
    const currentConfirmedAnswer = sessionState.answers[currentQuestion.id]
    const needsConfirmation =
      currentDraftAnswer !== undefined && currentDraftAnswer !== currentConfirmedAnswer

    return (
      <main className="page">
        <section className="exam-layout">
          <article className="panel panel--question">
            <div className="panel__header">
              <div>
                <span className="eyebrow">Simulado diagnostico</span>
                <h2>
                  Questao {sessionState.currentIndex + 1} de {sessionState.questions.length}
                </h2>
              </div>
              <span className="question-topic">{currentQuestion.topic}</span>
            </div>

            <div className="question-card">
              <span className="question-card__difficulty">
                Dificuldade {currentQuestion.difficulty}
              </span>
              <p>{currentQuestion.prompt}</p>
            </div>

            <div className="options-list">
              {currentQuestion.options.map((option, index) => {
                const selected = currentDraftAnswer === index
                const isCorrect = currentQuestion.correctIndex === index
                const showCorrect = finished && isCorrect
                const showWrong = finished && currentConfirmedAnswer === index && !isCorrect
                return (
                  <button
                    key={option}
                    type="button"
                    className={`option-button ${selected ? 'option-button--selected' : ''} ${showCorrect ? 'option-button--correct' : ''} ${showWrong ? 'option-button--wrong' : ''}`}
                    onClick={() => {
                      if (!finished) {
                        selectQuestionOption('diagnostic', currentQuestion.id, index)
                      }
                    }}
                    disabled={finished}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                )
              })}
            </div>

            {!finished && (
              <div className="confirm-row">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => confirmQuestionAnswer('diagnostic', currentQuestion.id)}
                  disabled={currentDraftAnswer === undefined || !needsConfirmation}
                >
                  Confirmar resposta
                </button>
              </div>
            )}

            {finished && currentConfirmedAnswer !== undefined && (
              <div className="feedback-box">
                <strong>
                  {currentConfirmedAnswer === currentQuestion.correctIndex
                    ? 'Boa leitura.'
                    : 'Reveja a logica desta questao.'}
                </strong>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="exam-actions exam-actions--practice">
              <button
                type="button"
                className="secondary-button"
                onClick={() => changeQuestion('diagnostic', sessionState.currentIndex - 1)}
                disabled={sessionState.currentIndex === 0}
              >
                Questao anterior
              </button>

              {sessionState.currentIndex < sessionState.questions.length - 1 ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => changeQuestion('diagnostic', sessionState.currentIndex + 1)}
                  disabled={finished}
                >
                  Proxima questao
                </button>
              ) : !finished ? (
                <button
                  type="button"
                  className="primary-button"
                  disabled={
                    Object.keys(sessionState.answers).length !==
                    sessionState.questions.length
                  }
                  onClick={finalizeDiagnosticExam}
                >
                  Finalizar simulado
                </button>
              ) : (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => navigate('/relatorio')}
                >
                  Ver relatorio
                </button>
              )}
            </div>
          </article>

          <aside className="panel panel--progress">
            <QuestionProgress
              total={sessionState.questions.length}
              currentIndex={sessionState.currentIndex}
              answers={sessionState.answers}
              correctById={correctById}
              questionIds={sessionState.questions.map((question) => question.id)}
              revealResults={finished}
              title="Mapa do simulado"
              pendingLegend="Enquanto o simulado estiver em andamento, o painel mostra apenas questoes respondidas e pendentes."
              resultsLegend="Verde mostra acerto, vermelho mostra erro e o tom claro marca questoes pendentes."
              onSelect={(index) => changeQuestion('diagnostic', index)}
            />
          </aside>
        </section>
      </main>
    )
  }

  function renderPracticeSession() {
    const questionSteps = practiceState.steps.filter(
      (step): step is Extract<StudyStep, { type: 'question' }> => step.type === 'question',
    )
    let practiceQuestionCounter = 0
    const practiceProgressEntries = practiceState.steps.map((step) => {
      if (step.type === 'question') {
        practiceQuestionCounter += 1
        return {
          id: step.id,
          kind: 'question' as const,
          label: String(practiceQuestionCounter),
        }
      }

      return {
        id: step.id,
        kind: step.contentKind === 'review' ? ('review' as const) : ('video' as const),
        label: step.contentKind === 'review' ? 'R' : 'V',
      }
    })
    const currentPracticeEntryIndex = Math.max(
      0,
      practiceState.steps.findIndex((step) => step.id === currentPracticeStep?.id),
    )
    const lastAttempt = practiceState.attempts.at(-1)
    const canAdvancePractice =
      practiceState.currentIndex < practiceState.steps.length - 1 &&
      (currentPracticeStep?.type === 'content' ||
        practiceQuestion === null ||
        (currentPracticeStep?.type === 'question' &&
          practiceState.answers[currentPracticeStep.id] !== undefined))
    const isLastStep = practiceState.currentIndex === practiceState.steps.length - 1
    const questionsAnswered = practiceState.attempts.length
    const manualStopThreshold =
      practiceState.mode === 'fixed'
        ? Math.max(AUTO_PRACTICE_MIN_QUESTIONS, practiceState.questionGoal ?? AUTO_PRACTICE_MIN_QUESTIONS)
        : AUTO_PRACTICE_MIN_QUESTIONS
    const canManuallyFinish = questionsAnswered >= manualStopThreshold
    const currentDraftAnswer =
      currentPracticeStep?.type === 'question'
        ? practiceState.draftAnswers[currentPracticeStep.id]
        : undefined
    const currentConfirmedAnswer =
      currentPracticeStep?.type === 'question'
        ? practiceState.answers[currentPracticeStep.id]
        : undefined
    const needsPracticeConfirmation =
      currentDraftAnswer !== undefined && currentDraftAnswer !== currentConfirmedAnswer
    const masteryPercent = Math.round(practiceState.mastery * 100)
    const confidencePercent = Math.round(practiceState.adaptiveState.confidence * 100)
    const activeDifficulty =
      practiceQuestion?.difficulty ??
      (practiceState.adaptiveState.currentLevel < 0.3
        ? 'facil'
        : practiceState.adaptiveState.currentLevel < 0.75
          ? 'medio'
          : 'dificil')
    const difficultyLabel =
      activeDifficulty === 'facil'
        ? 'Passo mais leve'
        : activeDifficulty === 'medio'
          ? 'Desafio equilibrado'
          : 'Desafio avancado'
    const confidenceLabel =
      confidencePercent < 40
        ? 'Ainda faltam respostas para o sistema ter certeza do seu nivel.'
        : confidencePercent < 70
          ? 'O sistema ja tem bons sinais, mas ainda esta ajustando sua leitura.'
          : 'O sistema ja esta bem seguro sobre onde voce esta neste conteudo.'
    const finishLabel =
      practiceState.mode === 'fixed'
        ? `Depois de ${manualStopThreshold} questoes, voce decide se continua ou encerra.`
        : masteryPercent >= Math.round(practiceState.targetMastery * 100)
          ? 'Voce esta perto da faixa de consolidacao.'
          : `A sessao vai ate voce se aproximar de ${Math.round(practiceState.targetMastery * 100)}% de dominio.`
    const attemptImpactLabel = lastAttempt
      ? lastAttempt.delta >= 0.06
        ? 'Essa resposta puxou seu nivel para cima com forca.'
        : lastAttempt.delta > 0
          ? 'Essa resposta ajudou voce a subir um pouco.'
          : lastAttempt.delta <= -0.06
            ? 'Essa resposta mostrou um ponto que ainda precisa de reforco.'
            : 'Essa resposta ajustou pouco a leitura do sistema.'
      : ''
    const contentEmbedUrl =
      currentPracticeStep?.type === 'content' && practiceContentStep?.resourceUrl
        ? getYoutubeEmbedUrl(practiceContentStep.resourceUrl)
        : null
    const sessionCurveEntries = Array.from(
      practiceState.adaptiveState.history.reduce<
        Map<
          number,
          {
            step: number
            levelAfter: number
            action: AdaptiveKCState['history'][number]['action']
            isCorrect: boolean | undefined
            label: string
          }
        >
      >((entriesByStep, entry) => {
        if (entry.action === 'stop') {
          return entriesByStep
        }

        entriesByStep.set(entry.step, {
          step: entry.step,
          levelAfter: entry.levelAfter,
          action: entry.action,
          isCorrect: entry.isCorrect,
          label:
            entry.action === 'review'
              ? 'Revisao'
              : entry.action === 'video'
                ? 'Video'
                : `Passo ${entry.step}`,
        })

        return entriesByStep
      }, new Map()).values(),
    )
    const chartWidth = 360
    const chartHeight = 180
    const chartPadding = { top: 18, right: 18, bottom: 28, left: 26 }
    const chartInnerWidth = chartWidth - chartPadding.left - chartPadding.right
    const chartInnerHeight = chartHeight - chartPadding.top - chartPadding.bottom
    const maxChartStep = Math.max(
      AUTO_PRACTICE_MIN_QUESTIONS,
      sessionCurveEntries.at(-1)?.step ?? 0,
      1,
    )
    const curvePoints = sessionCurveEntries.map((entry) => {
      const x =
        chartPadding.left + (entry.step / maxChartStep) * chartInnerWidth
      const y =
        chartPadding.top + (1 - entry.levelAfter) * chartInnerHeight
      return { ...entry, x, y }
    })
    const curvePath = curvePoints.length
      ? curvePoints
          .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
          .join(' ')
      : ''
    const currentLevelGuideY =
      chartPadding.top + (1 - practiceState.adaptiveState.currentLevel) * chartInnerHeight
    const confidenceTone =
      confidencePercent < 40
        ? 'Leitura inicial'
        : confidencePercent < 70
          ? 'Leitura media'
          : 'Leitura alta'
    const currentTrend =
      practiceState.adaptiveState.recentDeltaHistory.at(-1) ?? 0
    const trendLabel =
      currentTrend > 0.02
        ? 'Em subida'
        : currentTrend < -0.02
          ? 'Oscilou agora'
          : 'Quase estavel'
    const nextMoveLabel =
      practiceState.finished
        ? 'Sessao concluida'
        : practiceQuestion
          ? difficultyLabel
          : currentPracticeStep?.type === 'content'
            ? 'Revisar e voltar'
            : 'Ajuste em andamento'
    const chartSummary =
      questionsAnswered === 0
        ? 'A curva aparece conforme a sessao comeca.'
        : 'A linha mostra a evolucao do dominio ao longo da sessao.'

    return (
      <main className="page">
        <section className="practice-layout">
          <article className="panel panel--question">
            <div className="panel__header">
              <div>
                <span className="eyebrow">Estudo guiado</span>
                <h2>{practiceState.topic}</h2>
              </div>
              <span className="question-topic">
                Dominio {Math.round(practiceState.mastery * 100)}%
              </span>
            </div>

            {currentPracticeStep?.type === 'content' && practiceContentStep ? (
              <div className="study-step">
                <span className="question-card__difficulty">{practiceContentStep.format}</span>
                <h3>{practiceContentStep.title}</h3>
                <p>{practiceContentStep.summary}</p>
                {practiceContentStep.details?.length ? (
                  <div className="study-step__details">
                    {practiceContentStep.details.map((detail) => (
                      <p key={detail}>{detail}</p>
                    ))}
                  </div>
                ) : null}
                <ul className="study-step__bullets">
                  {practiceContentStep.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {practiceContentStep.exampleTitle &&
                practiceContentStep.examplePrompt &&
                practiceContentStep.exampleResolution ? (
                  <div className="study-step__example">
                    <strong>{practiceContentStep.exampleTitle}</strong>
                    <p>{practiceContentStep.examplePrompt}</p>
                    <p>{practiceContentStep.exampleResolution}</p>
                  </div>
                ) : null}
                {practiceContentStep.contentKind === 'video' &&
                practiceContentStep.resourceUrl ? (
                  <div className="study-step__resource">
                    {contentEmbedUrl ? (
                      <div className="study-step__embed">
                        <iframe
                          src={contentEmbedUrl}
                          title={practiceContentStep.title}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    <div className="study-step__resource-body">
                      <div>
                        <strong>{practiceContentStep.resourceLabel ?? 'Ver video'}</strong>
                        {practiceContentStep.resourceMeta ? (
                          <p>{practiceContentStep.resourceMeta}</p>
                        ) : null}
                      </div>
                      <a
                        className="study-step__resource-link"
                        href={practiceContentStep.resourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Abrir no YouTube
                      </a>
                    </div>
                  </div>
                ) : null}
                <div className="study-step__goal">
                  <strong>Objetivo imediato</strong>
                  <p>{practiceContentStep.goal}</p>
                </div>
              </div>
            ) : practiceQuestion ? (
              <>
                <div className="question-card">
                  <span className="question-card__difficulty">
                    {practiceQuestion.difficulty} · {practiceQuestion.stem}
                  </span>
                  <div className="question-rich-text">
                    {renderRichQuestionText(practiceQuestion.prompt)}
                  </div>
                  {practiceQuestion.statementImageUrls?.length ? (
                    <div className="question-card__media">
                      {practiceQuestion.statementImageUrls.map((imageUrl, index) => (
                        <AssetImage
                          key={`${practiceQuestion.id}-statement-${imageUrl}`}
                          src={imageUrl}
                          alt={`Figura da questao ${practiceQuestion.stem} ${index + 1}`}
                          className="question-card__image"
                        />
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="options-list">
                  {practiceQuestion.options.map((option, index) => {
                    const selected = currentDraftAnswer === index
                    const isCorrect = practiceQuestion.correctIndex === index
                    const showCorrect = practiceState.finished && isCorrect
                    const showWrong =
                      practiceState.finished &&
                      currentConfirmedAnswer === index &&
                      !isCorrect
                    return (
                      <button
                        key={`${practiceQuestion.id}-${option.text}`}
                        type="button"
                        className={`option-button ${selected ? 'option-button--selected' : ''} ${showCorrect ? 'option-button--correct' : ''} ${showWrong ? 'option-button--wrong' : ''}`}
                        onClick={() => {
                          if (!practiceState.finished) {
                            if (currentPracticeStep?.type === 'question') {
                              selectQuestionOption('practice', currentPracticeStep.id, index)
                            }
                          }
                        }}
                        disabled={practiceState.finished}
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        <div className="option-button__content">
                          {option.imageUrl ? (
                            <AssetImage
                              src={option.imageUrl}
                              alt={`Alternativa ${String.fromCharCode(65 + index)}`}
                              className="option-button__image"
                            />
                          ) : null}
                          {option.text ? (
                            <div className="option-button__text">
                              {renderRichQuestionText(option.text)}
                            </div>
                          ) : null}
                        </div>
                      </button>
                    )
                  })}
                </div>

                {!practiceState.finished && (
                  <div className="confirm-row">
                    <button
                      type="button"
                      className="primary-button"
                      onClick={() =>
                        currentPracticeStep?.type === 'question'
                          ? confirmQuestionAnswer('practice', currentPracticeStep.id)
                          : undefined
                      }
                      disabled={
                        currentDraftAnswer === undefined || !needsPracticeConfirmation
                      }
                    >
                      Confirmar resposta
                    </button>
                  </div>
                )}

                {practiceState.finished &&
                  currentConfirmedAnswer !== undefined && (
                    <div className="feedback-box">
                      <strong>
                        {currentConfirmedAnswer === practiceQuestion.correctIndex
                          ? 'Resposta consolidada.'
                          : 'Esse ponto ainda pede revisao.'}
                      </strong>
                      <p>{practiceQuestion.explanation}</p>
                    </div>
                  )}
              </>
            ) : null}

            <div className="exam-actions exam-actions--practice">
              <button
                type="button"
                className="secondary-button"
                onClick={() => changeQuestion('practice', practiceState.currentIndex - 1)}
                disabled={practiceState.currentIndex === 0}
              >
                Passo anterior
              </button>

              {!practiceState.finished && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={finishPracticeSession}
                  disabled={!canManuallyFinish}
                >
                  Encerrar sessao
                </button>
              )}

              {canAdvancePractice ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => changeQuestion('practice', practiceState.currentIndex + 1)}
                >
                  Proximo passo
                </button>
              ) : !practiceState.finished && isLastStep ? (
                <button
                  type="button"
                  className="primary-button"
                  disabled
                >
                  Preparando proximo passo
                </button>
              ) : practiceState.finished ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => navigate('/dashboard')}
                >
                  Voltar ao dashboard
                </button>
              ) : null}
            </div>
          </article>

          <aside className="panel panel--practice-rail">
            <div className="practice-rail">
              <QuestionProgress
                total={questionSteps.length}
                currentIndex={currentPracticeEntryIndex}
                answers={practiceState.answers}
                correctById={Object.fromEntries(
                  questionSteps.map((step) => {
                    const question = currentPracticeModule.questions.find(
                      (item) => item.id === step.questionId,
                    )
                    return [step.id, question?.correctIndex ?? 0]
                  }),
                )}
                questionIds={questionSteps.map((step) => step.id)}
                entries={practiceProgressEntries}
                revealResults
                title="Mapa da sessao"
                pendingLegend="Questoes aparecem numeradas. Revisoes entram como R e videos entram como V entre um passo e outro."
                resultsLegend="Verde marca acerto, vermelho marca erro, amarelo mostra revisao e roxo mostra video."
                onSelect={(index) => {
                  const targetStep = practiceState.steps[index]
                  if (targetStep) {
                    changeQuestion('practice', index)
                  }
                }}
              />

              <div className="session-graph-panel">
                <div className="session-graph-panel__header">
                  <div>
                    <strong>Curva da sessao</strong>
                    <p>{chartSummary}</p>
                  </div>
                  <div className="session-graph-panel__badges">
                    <span className="session-badge session-badge--mastery">
                      Dominio {masteryPercent}%
                    </span>
                    <span className="session-badge session-badge--confidence">
                      {confidenceTone} {confidencePercent}%
                    </span>
                  </div>
                </div>

                <div className="session-graph">
                  <div className="session-graph__chart">
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label="Curva de evolucao da sessao">
                      <line
                        className="session-graph__gridline"
                        x1={chartPadding.left}
                        x2={chartWidth - chartPadding.right}
                        y1={chartPadding.top}
                        y2={chartPadding.top}
                      />
                      <line
                        className="session-graph__gridline"
                        x1={chartPadding.left}
                        x2={chartWidth - chartPadding.right}
                        y1={chartPadding.top + chartInnerHeight / 2}
                        y2={chartPadding.top + chartInnerHeight / 2}
                      />
                      <line
                        className="session-graph__gridline"
                        x1={chartPadding.left}
                        x2={chartWidth - chartPadding.right}
                        y1={chartPadding.top + chartInnerHeight}
                        y2={chartPadding.top + chartInnerHeight}
                      />
                      <line
                        className="session-graph__guide"
                        x1={chartPadding.left}
                        x2={chartWidth - chartPadding.right}
                        y1={currentLevelGuideY}
                        y2={currentLevelGuideY}
                      />
                      {curvePath ? (
                        <path className="session-graph__path" d={curvePath} />
                      ) : null}
                      {curvePoints.map((point) => (
                        <g key={`${point.step}-${point.label}`}>
                          <circle
                            className={`session-graph__point ${
                              point.action === 'review'
                                ? 'session-graph__point--review'
                                : point.action === 'video'
                                  ? 'session-graph__point--video'
                                  : point.action === 'stop'
                                    ? 'session-graph__point--stop'
                                    : point.isCorrect === true
                                      ? 'session-graph__point--correct'
                                    : point.isCorrect === false
                                      ? 'session-graph__point--wrong'
                                      : 'session-graph__point--pending'
                            }`}
                            cx={point.x}
                            cy={point.y}
                            r={4.8}
                          />
                        </g>
                      ))}
                    </svg>
                    <div className="session-graph__axis session-graph__axis--y">
                      <span>100%</span>
                      <span>50%</span>
                      <span>0%</span>
                    </div>
                    <div className="session-graph__axis session-graph__axis--x">
                      <span>Inicio</span>
                      <span>Etapas</span>
                      <span>Agora</span>
                    </div>
                  </div>

                  <div className="session-graph__legend">
                    <span><i className="session-graph__legend-dot session-graph__legend-dot--correct" />Acerto</span>
                    <span><i className="session-graph__legend-dot session-graph__legend-dot--wrong" />Erro</span>
                    <span><i className="session-graph__legend-dot session-graph__legend-dot--review" />Revisao</span>
                    <span><i className="session-graph__legend-dot session-graph__legend-dot--video" />Video</span>
                  </div>

                  <div className="session-graph__meta session-graph__meta--bottom">
                    <div>
                      <span>Ritmo</span>
                      <strong>{trendLabel}</strong>
                    </div>
                    <div>
                      <span>Sessao</span>
                      <strong>{questionsAnswered} respostas</strong>
                    </div>
                    <div>
                      <span>Proximo passo</span>
                      <strong>{nextMoveLabel}</strong>
                    </div>
                  </div>

                  <div className="session-graph__notes">
                    <p>{confidenceLabel}</p>
                    <p>{finishLabel}</p>
                    {lastAttempt ? (
                      <p>
                        Ultimo ajuste: {attemptImpactLabel}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

            </div>
          </aside>
        </section>
      </main>
    )
  }

  return (
    <div className="shell">
      {!isHome && !isPrinciples && (
        <header className="topbar">
          <div className={isDashboard ? 'topbar__brand topbar__brand--dashboard' : 'topbar__brand'}>
            {isDashboard ? (
              <>
                <span className="topbar__section-label">Dashboard</span>
                <strong>{currentLevelOption.title}</strong>
              </>
            ) : (
              <h1>ENEM Adapt</h1>
            )}
          </div>

          <nav className="topbar__nav" aria-label="Navegacao principal">
            <NavLink to="/" end>
              Inicio
            </NavLink>
            <NavLink to="/principios">Principios</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/questoes">Questoes</NavLink>
            <NavLink to="/simulado">Simulado</NavLink>
          </nav>
        </header>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <main className="page home-page">
              <section className="hero-panel">
                <div className="hero-panel__header">
                  <span className="eyebrow">Estudo adaptativo de matematica</span>
                  <h2 className="home-hero-title">
                    <span>Escolha seu nivel ou deixe o diagnostico</span>
                    <span>montar sua trilha.</span>
                  </h2>
                  <p>
                    Entre direto no ponto certo ou deixe o sistema definir o
                    melhor inicio para voce.
                  </p>
                </div>

                <div className="level-grid">
                  {levelOptions.map((level) => (
                    <button
                      key={level.key}
                      type="button"
                      className={`level-card ${
                        selectedLevel === level.key ? 'level-card--active' : ''
                      }`}
                      style={{ '--card-aura': level.aura } as CSSProperties}
                      onClick={() => {
                        if (applyLevelSelection(level.key, 'manual')) {
                          navigate('/dashboard')
                        }
                      }}
                    >
                      <div
                        className={`level-figure level-figure--${level.key}`}
                        aria-hidden="true"
                      >
                        <LevelIllustration levelKey={level.key} />
                      </div>
                      <strong>{level.title}</strong>
                      <span>{level.subtitle}</span>
                      <p>{level.descriptor}</p>
                    </button>
                  ))}
                </div>

                <p className="level-lock-note">
                  {levelLocked && levelLockLabel
                    ? `Nivel atual travado ate ${levelLockLabel}. Novas trocas so ficam disponiveis depois desse prazo.`
                    : `Ao confirmar um nivel, a escolha fica travada por ${LEVEL_LOCK_DAYS} dias.`}
                </p>

                <div className="or-divider">
                  <span>OU</span>
                </div>

                <div className="diagnostic-panel">
                  <div className="diagnostic-panel__copy">
                    <span className="eyebrow">Teste inicial</span>
                    <h3>Faca um simulado e personalize seu estudo</h3>
                    <p>
                      O sistema le nivel, ritmo e proximo passo a partir da sua
                      amostra inicial.
                    </p>
                  </div>

                  <div className="diagnostic-panel__slider">
                    <div className="diagnostic-panel__topline">
                      <label htmlFor="question-slider">Quantidade de questoes</label>
                      <strong>{questionCount}</strong>
                    </div>
                    <input
                      id="question-slider"
                      type="range"
                      min="5"
                      max="45"
                      step="5"
                      value={questionCount}
                      onChange={(event) => setQuestionCount(Number(event.target.value))}
                    />
                    <div className="slider-scale">
                      {Object.keys(diagnosticMessages).map((value) => (
                        <span key={value}>{value}</span>
                      ))}
                    </div>
                    <div className="diagnostic-message">
                      <strong>{sliderCopy.label}</strong>
                      <p>{sliderCopy.detail}</p>
                    </div>
                    <div className="hero-panel__actions">
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => startDiagnosticExam(questionCount)}
                      >
                        Iniciar simulado diagnostico
                      </button>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => navigate('/principios')}
                      >
                        Entender os principios
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </main>
          }
        />

        <Route
          path="/principios"
          element={
            <main className="page principles-page-minimal">
              <section className="principles-minimal">
                <div className="principles-minimal__top">
                  <button
                    type="button"
                    className="secondary-button principles-minimal__back"
                    onClick={() => navigate(-1)}
                  >
                    Voltar
                  </button>
                  <span className="principles-minimal__label">Motor pedagogico</span>
                </div>

                <div className="principles-minimal__hero">
                  <h2>Tres principios para um estudo que faz sentido.</h2>
                  <p>
                    Personalizacao, adaptacao e gamificacao organizadas como
                    um produto serio de aprendizagem.
                  </p>
                </div>

                <div className="principles-minimal__grid">
                  {principlesMinimal.map((principle) => (
                    <article
                      key={principle.key}
                      className="principles-minimal__item"
                    >
                      <span className="principles-minimal__eyebrow">
                        {principle.label}
                      </span>
                      <h3>{principle.title}</h3>
                      <strong className="principles-minimal__subtitle">
                        {principle.subtitle}
                      </strong>
                      <p>{principle.description}</p>
                      <ul className="principles-minimal__highlights">
                        {principle.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            </main>
          }
        />

        <Route
          path="/dashboard"
          element={
            <main className="page">
              <section className="dashboard-grid">
                <section className="dashboard-top">
                  <article className="panel panel--level-hero panel--level-hero-compact">
                    <div className="dashboard-level-hero dashboard-level-hero--compact">
                      <div
                        className={`dashboard-level-hero__badge dashboard-level-hero__badge--${selectedLevel}`}
                      >
                        <div
                          className={`level-figure level-figure--${selectedLevel}`}
                          aria-hidden="true"
                        >
                          <LevelIllustration levelKey={selectedLevel} />
                        </div>
                      </div>

                      <div className="dashboard-level-hero__content">
                        <span className="eyebrow">Nivel atual</span>
                        <h2>{currentLevelOption.title}</h2>
                        <p>{currentLevelOption.descriptor}</p>

                        <div className="dashboard-level-hero__xp">
                          <div className="dashboard-level-hero__xp-topline">
                            <span>XP de hoje</span>
                            <strong>{currentXpStat.value}</strong>
                          </div>
                          <p>{currentXpStat.note}</p>
                        </div>

                        <div className="dashboard-level-hero__progress">
                          <div className="dashboard-level-hero__progress-topline">
                            <strong>
                              {nextLevelOption
                                ? `Rumo a ${nextLevelOption.title}`
                                : 'Nivel maximo atual'}
                            </strong>
                            <span>
                              {nextLevelOption
                                ? `${progressToNextLevel}%`
                                : '100%'}
                            </span>
                          </div>
                          <div className="dashboard-level-hero__progress-bar">
                            <div
                              className="dashboard-level-hero__progress-fill"
                              style={{ width: `${progressToNextLevel}%` }}
                            />
                          </div>
                          <p>
                            {nextLevelOption
                              ? `Faltam ${remainingNodesToNextLevel} blocos para ${nextLevelOption.title}.`
                              : 'Todos os blocos principais ja estao liberados.'}
                          </p>
                        </div>

                        <div className="dashboard-level-hero__weekly">
                          <div className="dashboard-level-hero__weekly-topline">
                            <span>Performance semanal</span>
                            <strong>{currentXpStat.value}</strong>
                          </div>
                          <svg
                            viewBox={`0 0 ${weeklyPerformanceTrend.width} ${weeklyPerformanceTrend.height}`}
                            aria-hidden="true"
                          >
                            <polyline points={weeklyPerformanceTrend.polyline} />
                            {weeklyPerformanceTrend.points.map((point, index) => (
                              <circle
                                key={`${point.label}-${point.x}-${point.y}`}
                                cx={point.x}
                                cy={point.y}
                                r={index === weeklyPerformanceTrend.points.length - 1 ? 3.8 : 3.2}
                              />
                            ))}
                          </svg>
                          <div className="dashboard-level-hero__weekly-axis">
                            {weeklyPerformanceTrend.points.map((point) => (
                              <span key={point.label}>{point.label}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>

                  <article className="panel panel--suggested panel--suggested-top">
                    <div className="panel__header panel__header--compact">
                      <div>
                        <span className="eyebrow">Sugestao de tema</span>
                        <p className="suggested-topic-note">{currentStudyLabel}</p>
                      </div>
                      <p className="level-lock-note level-lock-note--dashboard">
                        {levelLocked && levelLockLabel
                          ? `Nivel travado ate ${levelLockLabel}.`
                          : 'Nivel liberado para nova definicao no proximo ciclo.'}
                      </p>
                    </div>

                    <div className="practice-choice practice-choice--top">
                      <article className="practice-choice__option practice-choice__option--manual">
                        <span className="eyebrow">Voce define</span>
                        <strong>Escolha o tamanho da sessao</strong>

                        <div className="practice-choice__slider">
                          <div className="practice-choice__slider-topline">
                            <label htmlFor="practice-question-slider">
                              Quantidade de questoes
                            </label>
                            <strong>{selectedPracticeQuestionCount}</strong>
                          </div>
                          <input
                            id="practice-question-slider"
                            type="range"
                            min="10"
                            max="30"
                            step="2"
                            value={selectedPracticeQuestionCount}
                            onChange={(event) =>
                              setSelectedPracticeQuestionCount(Number(event.target.value))
                            }
                          />
                        <div className="practice-choice__slider-meta">
                            <span>
                              {currentStudyLabel} · dominio atual{' '}
                              {Math.round(currentNodeMastery * 100)}%
                            </span>
                            <strong>{getPracticeTimeEstimate(selectedPracticeQuestionCount)}</strong>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="primary-button"
                          disabled={isStudyModuleLoading}
                          onClick={() =>
                            startPracticeSession(
                              'fixed',
                              currentStudyLabel,
                              selectedPracticeQuestionCount,
                            )
                          }
                        >
                          {isStudyModuleLoading
                            ? 'Carregando tema...'
                            : `Comecar com bloco de ${selectedPracticeQuestionCount} questoes`}
                        </button>
                      </article>

                      <article className="practice-choice__option practice-choice__option--auto">
                        <span className="eyebrow">Sistema automatico</span>
                        <strong>Deixe o sistema conduzir</strong>
                        <p>
                          {currentStudyLabel} · leitura atual{' '}
                          {Math.round(currentNodeMastery * 100)}%
                        </p>
                        <div className="practice-choice__auto practice-choice__auto--compact">
                          <div>
                            <span>Meta</span>
                            <strong>90%</strong>
                          </div>
                          <div>
                            <span>Minimo</span>
                            <strong>{AUTO_PRACTICE_MIN_QUESTIONS} questoes</strong>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="primary-button"
                          disabled={isStudyModuleLoading}
                          onClick={() =>
                            startPracticeSession('auto', currentStudyLabel)
                          }
                        >
                          {isStudyModuleLoading
                            ? 'Carregando tema...'
                            : 'Deixar o sistema conduzir'}
                        </button>
                      </article>
                    </div>
                  </article>
                </section>

                <article className="panel panel--journey panel--knowledge-graph">
                  <MathKnowledgeDashboard
                    graph={mathKnowledgeGraph}
                    masteryMap={knowledgeByNodeId}
                    selectedThemeId={selectedKnowledgeThemeId}
                    expandedSubthemeId={expandedKnowledgeSubthemeId}
                    selectedStudyNodeId={selectedKnowledgeFocusNodeId}
                    diagnosticStatus={knowledgeDiagnosticStatus}
                    onSelectTheme={handleSelectKnowledgeTheme}
                    onToggleSubtheme={handleToggleKnowledgeSubtheme}
                    onSelectForStudy={handleSelectKnowledgeStudy}
                    onStartStudy={startPracticeSessionForKnowledgeNode}
                    onStartDiagnostic={() => startDiagnosticExam()}
                    resolvePreferredStudyNodeId={resolvePreferredStudyNodeIdForSubtheme}
                    isStudyAvailableForNode={isStudyAvailableForKnowledgeNode}
                    getNuclearReason={getNuclearReason}
                  />
                </article>

              </section>
            </main>
          }
        />

        <Route
          path="/simulado"
          element={renderDiagnosticSession(
            diagnosticState,
            diagnosticQuestion,
            diagnosticCorrectById,
            diagnosticFinished,
          )}
        />

        <Route path="/questoes" element={renderPracticeSession()} />

        <Route
          path="/relatorio"
          element={
            <main className="page">
              <section className="report-page">
                {examResult ? (
                  <>
                    <div className="section-heading">
                      <span className="eyebrow">Leitura adaptativa</span>
                      <h2>Relatorio final do simulado</h2>
                      <p>
                        O MVP fecha o ciclo recomendando um nivel, destacando
                        pontos fortes e apontando onde a trilha deve se ajustar.
                      </p>
                    </div>

                    <div className="report-grid">
                      <article className="report-card report-card--highlight">
                        <span>Precisao geral</span>
                        <strong>{examResult.accuracy}%</strong>
                        <p>
                          {examResult.correctAnswers} acertos em{' '}
                          {examResult.questionCount} questoes.
                        </p>
                      </article>

                      <article className="report-card">
                        <span>Nivel sugerido</span>
                        <strong>{examResult.recommendedLevel}</strong>
                        <p>
                          A plataforma passa a calibrar explicacoes, ritmo e
                          dificuldade para esse patamar.
                        </p>
                      </article>

                      <article className="report-card">
                        <span>Topico mais forte</span>
                        <strong>{examResult.strongestTopic}</strong>
                        <p>Bom candidato para desafios valendo bonus de XP.</p>
                      </article>

                      <article className="report-card">
                        <span>Maior oportunidade</span>
                        <strong>{examResult.weakestTopic}</strong>
                        <p>Ideal para entrar como proximo conteudo sugerido.</p>
                      </article>
                    </div>

                    <article className="panel panel--report-summary">
                      <div className="panel__header">
                        <div>
                          <span className="eyebrow">Proximo passo</span>
                          <h3>Plano adaptativo inicial</h3>
                        </div>
                        <span className="xp-pill">{examResult.xp} XP</span>
                      </div>

                      <div className="suggested-grid">
                        <div>
                          <strong>Trilha sugerida</strong>
                          <p>
                            Reforcar {examResult.weakestTopic.toLowerCase()} com
                            uma sequencia curta de teoria guiada, exemplos
                            comentados e desafio valendo XP.
                          </p>
                        </div>
                        <div>
                          <strong>Gamificacao</strong>
                          <p>
                            Liberar meta de 3 dias seguidos e bonus extra ao
                            subir no ranking semanal.
                          </p>
                        </div>
                        <div>
                          <strong>Personalizacao</strong>
                          <p>
                            Manter o nivel {examResult.recommendedLevel} como
                            base e subir a dificuldade quando o aluno sustentar
                            bons acertos em sequencia.
                          </p>
                        </div>
                      </div>

                      <div className="panel__actions">
                        <button
                          type="button"
                          className="primary-button"
                          onClick={() => navigate('/dashboard')}
                        >
                          Ver dashboard atualizado
                        </button>
                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() => startDiagnosticExam(questionCount)}
                        >
                          Refazer o simulado
                        </button>
                      </div>
                    </article>
                  </>
                ) : (
                  <article className="panel empty-state">
                    <h2>Nenhum relatorio gerado ainda</h2>
                    <p>
                      Complete o simulado para ver a recomendacao adaptativa e o
                      plano inicial de estudos.
                    </p>
                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => navigate('/simulado')}
                    >
                      Ir para o simulado
                    </button>
                  </article>
                )}
              </section>
            </main>
          }
        />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <AdaptiveStudyPlatform />
    </HashRouter>
  )
}

export default App
