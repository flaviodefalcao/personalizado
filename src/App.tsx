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
import { JourneyMap } from './components/JourneyMap'
import { QuestionProgress } from './components/QuestionProgress'
import {
  diagnosticMessages,
  levelOptions,
  rankingByLevel,
  suggestedContent,
  suggestedContentByNodeId,
  journeyNodes,
} from './data/studyData'
import {
  levelStartingMastery,
  ratioProportionContentSteps,
  ratioProportionQuestions,
} from './data/ratioProportionStudy'
import { buildMockQuestions } from './lib/mockExam'
import {
  AUTO_PRACTICE_MIN_QUESTIONS,
  AUTO_PRACTICE_MAX_INTERACTIONS,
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
  PracticeAttempt,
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

const rankingVisualByLevel: Record<
  LevelKey,
  {
    trend: number[]
    fills: [number, number, number]
    metricTitle: string
    metricNote: string
  }
> = {
  aprendiz: {
    trend: [28, 34, 32, 42, 49, 57, 66],
    fills: [0.32, 0.62, 0.72],
    metricTitle: 'XP por dia',
    metricNote: 'Leitura de seg a dom para mostrar ritmo de estudo.',
  },
  padawan: {
    trend: [62, 70, 76, 84, 92, 101, 112],
    fills: [0.67, 0.84, 0.88],
    metricTitle: 'XP por dia',
    metricNote: 'Leitura de seg a dom para mostrar ritmo de estudo.',
  },
  mestre: {
    trend: [102, 111, 124, 136, 149, 163, 178],
    fills: [0.91, 0.97, 0.94],
    metricTitle: 'XP por dia',
    metricNote: 'Leitura de seg a dom para mostrar ritmo de estudo.',
  },
}

const WEEKDAY_LABELS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'] as const

function getPracticeTimeEstimate(questionCount: number) {
  const min = Math.round(questionCount * 2.5)
  const max = Math.round(questionCount * 3.5)
  return `${min} a ${max} min`
}

function buildSparklineModel(values: number[]) {
  const width = 190
  const height = 64
  const paddingX = 8
  const paddingY = 6
  const maxValue = Math.ceil(Math.max(...values) / 20) * 20
  const minValue = 0
  const midValue = Math.round((maxValue / 2) / 10) * 10
  const range = maxValue - minValue || 1

  const points = values
    .map((value, index) => {
      const progress = values.length === 1 ? 0 : index / (values.length - 1)
      const x = paddingX + progress * (width - paddingX * 2)
      const y =
        height -
        paddingY -
        ((value - minValue) / range) * (height - paddingY * 2)

      return { x, y, value }
    })

  return {
    width,
    height,
    points,
    polyline: points.map((point) => `${point.x},${point.y}`).join(' '),
    guides: [
      { label: maxValue, y: paddingY },
      { label: midValue, y: height / 2 },
      { label: minValue, y: height - paddingY },
    ],
  }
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
): PracticeSessionState {
  const baseFromLevel = levelStartingMastery[level]
  const baseFromDiagnostic = examResult
    ? Math.max(baseFromLevel, Math.min(0.92, examResult.accuracy / 100))
    : baseFromLevel
  const mastery = Number(baseFromDiagnostic.toFixed(2))
  const targetMastery = AUTO_PRACTICE_TARGET_MASTERY
  const adaptiveState = createAdaptiveKCState(mastery)
  const openingAction = chooseNextAction(adaptiveState)
  const firstQuestion = selectNextQuestion({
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
    topic: 'Razao e proporcao',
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
  const [diagnosticFinished, setDiagnosticFinished] = useState(false)
  const [diagnosticState, setDiagnosticState] = useState<QuestionSessionState>(() =>
    createQuestionSessionState(20),
  )
  const [practiceState, setPracticeState] = useState<PracticeSessionState>(() =>
    createPracticeSessionState('padawan', null, 'auto', 10),
  )
  const [practiceStepStartedAt, setPracticeStepStartedAt] = useState(() => Date.now())
  const [pendingPracticeAdvance, setPendingPracticeAdvance] = useState(false)
  const [selectedPracticeQuestionCount, setSelectedPracticeQuestionCount] =
    useState<number>(10)
  const [examResult, setExamResult] = useState<ExamResult | null>(null)

  const levelLocked =
    levelLockUntil !== null && Number.isFinite(levelLockUntil) && levelLockUntil > Date.now()
  const levelLockLabel = levelLockUntil
    ? new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(levelLockUntil)
    : null

  const effectiveJourneyNodeId =
    journeyNodes.find(
      (node) =>
        node.id === selectedJourneyNodeId &&
        node.statusByLevel[selectedLevel] !== 'locked',
    )?.id ??
    journeyNodes.find((node) => node.statusByLevel[selectedLevel] === 'active')?.id ??
    journeyNodes.find((node) => node.statusByLevel[selectedLevel] === 'mastered')?.id ??
    selectedJourneyNodeId

  const sliderCopy = diagnosticMessages[questionCount]
  const currentSuggestedContent =
    suggestedContentByNodeId[effectiveJourneyNodeId] ?? suggestedContent
  const rankingVisual = rankingVisualByLevel[selectedLevel]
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
    (node) => node.statusByLevel[selectedLevel] !== 'locked',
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
  const rankingTrendModel = buildSparklineModel(rankingVisual.trend)
  const diagnosticQuestion =
    diagnosticState.questions[diagnosticState.currentIndex] ??
    diagnosticState.questions[0]
  const currentPracticeStep = practiceState.steps[practiceState.currentIndex]
  const practiceQuestion =
    currentPracticeStep?.type === 'question'
      ? ratioProportionQuestions.find(
          (question) => question.id === currentPracticeStep.questionId,
        ) ?? ratioProportionQuestions[0]
      : null
  const practiceContentStep =
    currentPracticeStep?.type === 'content'
      ? ratioProportionContentSteps[
          Object.keys(ratioProportionContentSteps).find((key) =>
            currentPracticeStep.id.startsWith(key),
          ) ?? currentPracticeStep.id
        ] ?? currentPracticeStep
      : null
  const diagnosticCorrectById = Object.fromEntries(
    diagnosticState.questions.map((question) => [question.id, question.correctIndex]),
  )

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
    if (!pendingPracticeAdvance) {
      return
    }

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
    setPracticeStepStartedAt(Date.now())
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

    const nextLockUntil = Date.now() + LEVEL_LOCK_DAYS * 24 * 60 * 60 * 1000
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

  function startPracticeSession(
    mode: 'fixed' | 'auto',
    topic = currentSuggestedContent.topic,
    count = selectedPracticeQuestionCount,
  ) {
    void topic
    setPracticeState(
      createPracticeSessionState(
        selectedLevel,
        examResult,
        mode,
        mode === 'fixed' ? count : null,
      ),
    )
    setPracticeStepStartedAt(Date.now())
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
        Math.round((Date.now() - practiceStepStartedAt) / 1000),
      )

      setPracticeState((current) => {
        const currentStep = current.steps.find((step) => step.id === answerKey)

        if (!currentStep || currentStep.type !== 'question') {
          return current
        }

        const currentQuestion = ratioProportionQuestions.find(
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
      setPracticeStepStartedAt(Date.now())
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
    const currentQuestionStepIndex = Math.max(
      0,
      questionSteps.findIndex((step) => step.id === currentPracticeStep?.id),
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
                  <p>{practiceQuestion.prompt}</p>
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
                        {option.text}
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
                currentIndex={currentQuestionStepIndex}
                answers={practiceState.answers}
                correctById={Object.fromEntries(
                  questionSteps.map((step) => {
                    const question = ratioProportionQuestions.find(
                      (item) => item.id === step.questionId,
                    )
                    return [step.id, question?.correctIndex ?? 0]
                  }),
                )}
                questionIds={questionSteps.map((step) => step.id)}
                revealResults
                title="Mapa da sessao"
                pendingLegend="Cada resposta confirmada ja aparece no mapa: verde para acerto e vermelho para erro."
                resultsLegend="Cada resposta confirmada ja aparece no mapa: verde para acerto e vermelho para erro."
                onSelect={(index) => {
                  const targetQuestionStep = questionSteps[index]
                  const absoluteIndex = practiceState.steps.findIndex(
                    (step) => step.id === targetQuestionStep?.id,
                  )
                  if (absoluteIndex >= 0) {
                    changeQuestion('practice', absoluteIndex)
                  }
                }}
              />

              <div className="practice-rail__header">
                <strong>Sessao atual</strong>
                <span>{Math.round(practiceState.mastery * 100)} / 100</span>
              </div>

              <div className="mastery-meter">
                <div
                  className="mastery-meter__fill"
                  style={{ width: `${Math.round(practiceState.mastery * 100)}%` }}
                />
              </div>

              <div className="practice-rail__stats">
                <div>
                  <span>Dominio atual</span>
                  <strong>{Math.round(practiceState.mastery * 100)}%</strong>
                </div>
                <div>
                  <span>Dificuldade</span>
                  <strong>
                    {practiceQuestion?.difficulty ??
                      (practiceState.adaptiveState.currentLevel < 0.3
                        ? 'facil'
                        : practiceState.adaptiveState.currentLevel < 0.75
                          ? 'medio'
                          : 'dificil')}
                  </strong>
                </div>
                <div>
                  <span>Questoes na sessao</span>
                  <strong>{questionsAnswered}</strong>
                </div>
                <div>
                  <span>Confianca</span>
                  <strong>{Math.round(practiceState.adaptiveState.confidence * 100)}%</strong>
                </div>
                <div>
                  <span>Sequencia recente</span>
                  <strong>
                    {practiceState.adaptiveState.correctStreak} acertos ·{' '}
                    {practiceState.adaptiveState.wrongStreak} erros
                  </strong>
                </div>
                <div>
                  <span>Encerramento</span>
                  <strong>
                    {practiceState.mode === 'fixed'
                      ? `minimo de ${manualStopThreshold} questoes; depois voce decide ou vai ate ${Math.round(practiceState.targetMastery * 100)}%`
                      : `${Math.round(practiceState.mastery * 100)}% de ${Math.round(practiceState.targetMastery * 100)}% entre ${AUTO_PRACTICE_MIN_QUESTIONS} e ${AUTO_PRACTICE_MAX_INTERACTIONS} interacoes`}
                    </strong>
                </div>
              </div>

              {lastAttempt && (
                <div className="bkt-box">
                  <strong>Motor BKT simplificado</strong>
                  <div className="bkt-box__grid">
                    <div>
                      <span>Prior</span>
                      <strong>{Math.round(lastAttempt.masteryBefore * 100)}%</strong>
                    </div>
                    <div>
                      <span>Esperado</span>
                      <strong>{Math.round(lastAttempt.expectedSuccess * 100)}%</strong>
                    </div>
                    <div>
                      <span>Surpresa</span>
                      <strong>{lastAttempt.surprise.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Peso</span>
                      <strong>{lastAttempt.evidenceWeight.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Puxao ao prior</span>
                      <strong>{lastAttempt.priorPull.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Delta</span>
                      <strong>
                        {lastAttempt.delta > 0 ? '+' : ''}
                        {lastAttempt.delta.toFixed(2)}
                      </strong>
                    </div>
                  </div>
                  <p>
                    Level novo = level atual + resultado versus esperado, ponderado pela
                    dificuldade da questao e por um pequeno retorno ao nivel inicial.
                  </p>
                </div>
              )}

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
                <article className="panel panel--hero panel--level-hero">
                  <div className="dashboard-level-hero">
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
                      <p>{currentLevelOption.summary}</p>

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
                            ? `${unlockedNow} blocos visiveis agora. Faltam ${remainingNodesToNextLevel} para atingir o patamar de ${nextLevelOption.title}.`
                            : 'Todos os blocos principais da trilha ja estao liberados para voce.'}
                        </p>
                      </div>
                    </div>

                    <div className="dashboard-level-hero__meta">
                      <span className={`status-pill status-pill--${selectedLevel}`}>
                        {currentLevelOption.subtitle}
                      </span>
                      <strong>{currentLevelOption.descriptor}</strong>
                      <p className="level-lock-note level-lock-note--dashboard">
                        {levelLocked && levelLockLabel
                          ? `Nivel travado ate ${levelLockLabel}.`
                          : 'Nivel liberado para nova definicao no proximo ciclo.'}
                      </p>
                    </div>
                  </div>
                </article>

                <article className="panel panel--journey">
                  <div className="panel__header">
                    <div>
                      <span className="eyebrow">Jornada</span>
                      <h3>Arvore de conteudos de matematica</h3>
                    </div>
                  </div>
                  <JourneyMap
                    level={selectedLevel}
                    selectedNodeId={effectiveJourneyNodeId}
                    onSelectNode={setSelectedJourneyNodeId}
                  />
                </article>

                <article className="panel panel--ranking">
                  <div className="panel__header">
                    <div>
                      <span className="eyebrow">Competicao saudavel</span>
                      <h3>Ranking e XP</h3>
                    </div>
                  </div>

                  <div className="ranking-visual">
                    <div className="ranking-visual__sparkline">
                      <div className="ranking-visual__summary">
                        <div>
                          <span>Tendencia da semana</span>
                          <strong>{rankingVisual.metricTitle}</strong>
                        </div>
                        <p>{rankingVisual.metricNote}</p>
                      </div>
                      <div className="ranking-visual__chart">
                        <div className="ranking-visual__yaxis">
                          {rankingTrendModel.guides.map((guide) => (
                            <span key={`${guide.label}-${guide.y}`}>{guide.label} XP</span>
                          ))}
                        </div>
                        <div className="ranking-visual__plot">
                          <svg
                            viewBox={`0 0 ${rankingTrendModel.width} ${rankingTrendModel.height}`}
                            aria-hidden="true"
                          >
                            {rankingTrendModel.guides.map((guide) => (
                              <line
                                key={`${guide.label}-${guide.y}`}
                                x1="8"
                                y1={guide.y}
                                x2={rankingTrendModel.width - 8}
                                y2={guide.y}
                              />
                            ))}
                            <polyline points={rankingTrendModel.polyline} />
                            {rankingTrendModel.points.map((point, index) => (
                              <circle
                                key={`${point.x}-${point.y}-${index}`}
                                cx={point.x}
                                cy={point.y}
                                r={index === rankingTrendModel.points.length - 1 ? 4 : 2.8}
                              />
                            ))}
                          </svg>
                          <div className="ranking-visual__xaxis">
                            {WEEKDAY_LABELS.map((label) => (
                              <span key={label}>{label}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="stats-list stats-list--visual">
                      {rankingByLevel[selectedLevel].map((item, index) => (
                        <div key={item.label} className="stat-card stat-card--visual">
                          <div className="stat-card__topline">
                            <span>{item.label}</span>
                            <strong>{item.value}</strong>
                          </div>
                          <div className="stat-bar">
                            <div
                              className="stat-bar__fill"
                              style={{ width: `${rankingVisual.fills[index] * 100}%` }}
                            />
                          </div>
                          <p>{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="panel panel--suggested">
                  <div className="panel__header">
                    <div>
                      <span className="eyebrow">Proximo conteudo sugerido</span>
                      <h3>{currentSuggestedContent.topic}</h3>
                    </div>
                  </div>

                  <div className="suggested-meta">
                    <span>
                      <strong>Agora:</strong> {currentSuggestedContent.reason}
                    </span>
                    <span>
                      <strong>Missao:</strong> {currentSuggestedContent.mission}
                    </span>
                    <span>
                      <strong>Recompensa:</strong> {currentSuggestedContent.reward}
                    </span>
                  </div>

                  <div className="practice-choice">
                    <article className="practice-choice__option practice-choice__option--manual">
                      <span className="eyebrow">Voce define a sessao</span>
                      <strong>Escolha o numero de questoes</strong>
                      <p>
                        Controle o tamanho do bloco e a estimativa de tempo de estudo.
                      </p>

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
                          <span>Minimo de 10 e maximo de 30 questoes</span>
                          <strong>{getPracticeTimeEstimate(selectedPracticeQuestionCount)}</strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="primary-button"
                        onClick={() =>
                          startPracticeSession(
                            'fixed',
                            currentSuggestedContent.topic,
                            selectedPracticeQuestionCount,
                          )
                        }
                      >
                        Comecar com bloco de {selectedPracticeQuestionCount} questoes
                      </button>
                    </article>

                    <article className="practice-choice__option practice-choice__option--auto">
                      <span className="eyebrow">Sistema automatico</span>
                      <strong>Deixe o proprio sistema definir</strong>
                      <p>
                        O estudo continua ate o topico atingir consolidacao com mais rigor.
                      </p>
                      <div className="practice-choice__auto">
                        <div>
                          <span>Meta de dominio</span>
                          <strong>90%</strong>
                        </div>
                        <div>
                          <span>Minimo</span>
                          <strong>{AUTO_PRACTICE_MIN_QUESTIONS} questoes</strong>
                        </div>
                        <div>
                          <span>Regra</span>
                          <strong>Vai ate consolidar ou voce encerrar</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => startPracticeSession('auto', currentSuggestedContent.topic)}
                      >
                        Deixar o sistema conduzir
                      </button>
                    </article>
                  </div>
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
