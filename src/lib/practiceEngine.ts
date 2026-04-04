import type {
  AdaptiveKCState,
  PracticeActionType,
  PracticeAttempt,
  PracticeDifficulty,
  PracticeQuestion,
  StudyModule,
  StudyContentStep,
  StudyStep,
} from '../types'

export const AUTO_PRACTICE_MIN_QUESTIONS = 10
export const AUTO_PRACTICE_MAX_INTERACTIONS = 30
export const AUTO_PRACTICE_TARGET_MASTERY = 0.85

type NextAction =
  | { type: 'question'; difficulty: 'easy' | 'medium' | 'hard' }
  | { type: 'review' }
  | { type: 'video' }
  | { type: 'stop' }

function pushLimited<T>(items: T[], nextItem: T, limit = 8) {
  return [...items, nextItem].slice(-limit)
}

export function sigmoid(x: number) {
  return 1 / (1 + Math.exp(-x))
}

export function clampMastery(value: number, min = 0.05, max = 0.95) {
  return Math.max(min, Math.min(max, Number(value.toFixed(3))))
}

export function expectedSuccess(level: number, questionDifficulty: number) {
  return sigmoid(5 * (level - questionDifficulty))
}

function difficultyToAction(difficulty: PracticeDifficulty): Extract<
  PracticeActionType,
  'question/easy' | 'question/medium' | 'question/hard'
> {
  if (difficulty === 'facil') {
    return 'question/easy'
  }

  if (difficulty === 'medio') {
    return 'question/medium'
  }

  return 'question/hard'
}

function actionToDifficulty(
  difficulty: 'easy' | 'medium' | 'hard',
): PracticeDifficulty {
  if (difficulty === 'easy') {
    return 'facil'
  }

  if (difficulty === 'medium') {
    return 'medio'
  }

  return 'dificil'
}

function resolveQuestionDifficulty(state: AdaptiveKCState): PracticeDifficulty {
  if (state.currentLevel < 0.3) {
    return 'facil'
  }

  if (state.currentLevel < 0.55) {
    return state.correctStreak >= 2 ? 'medio' : 'facil'
  }

  if (state.currentLevel < 0.75) {
    return state.correctStreak >= 2 ? 'dificil' : 'medio'
  }

  return 'dificil'
}

function difficultyFallback(target: PracticeDifficulty) {
  if (target === 'facil') {
    return ['facil', 'medio', 'dificil'] as const
  }

  if (target === 'medio') {
    return ['medio', 'facil', 'dificil'] as const
  }

  return ['dificil', 'medio', 'facil'] as const
}

function sortQuestionPool(
  pool: PracticeQuestion[],
  currentLevel: number,
  servedCount: Record<string, number>,
) {
  return [...pool].sort((a, b) => {
    const servedDifference = (servedCount[a.id] ?? 0) - (servedCount[b.id] ?? 0)
    if (servedDifference !== 0) {
      return servedDifference
    }

    const infoA = Math.abs(a.difficultyValue - currentLevel)
    const infoB = Math.abs(b.difficultyValue - currentLevel)
    if (infoA !== infoB) {
      return infoA - infoB
    }

    return a.id.localeCompare(b.id)
  })
}

function nextSupportContent(
  action: Extract<NextAction, { type: 'review' | 'video' }>,
  state: AdaptiveKCState,
  contentSteps: StudyModule['contentSteps'],
): StudyContentStep {
  if (action.type === 'review') {
    return state.currentLevel < 0.45
      ? contentSteps['review-base']
      : contentSteps['review-application']
  }

  return state.currentLevel < 0.38
    ? contentSteps['video-foundation']
    : contentSteps['video-interpretation']
}

function addHistoryEntry(
  state: AdaptiveKCState,
  entry: AdaptiveKCState['history'][number],
) {
  return {
    ...state,
    history: [...state.history, entry].slice(-18),
  }
}

function registerServedQuestion(
  state: AdaptiveKCState,
  question: PracticeQuestion,
) {
  const nextStep = state.steps + 1
  const action = difficultyToAction(question.difficulty)

  return addHistoryEntry(
    {
      ...state,
      steps: nextStep,
      recentDifficultyHistory: pushLimited(
        state.recentDifficultyHistory,
        question.difficulty,
      ),
      recentActionsHistory: pushLimited(state.recentActionsHistory, action),
      questionsUsed: state.questionsUsed.includes(question.id)
        ? state.questionsUsed
        : [...state.questionsUsed, question.id],
    },
    {
      step: nextStep,
      action,
      levelBefore: state.currentLevel,
      levelAfter: state.currentLevel,
      difficulty: question.difficulty,
      note: `Questao ${question.difficulty} preparada para ${question.skill}.`,
      questionId: question.id,
    },
  )
}

function applySupportAction(
  state: AdaptiveKCState,
  action: Extract<NextAction, { type: 'review' | 'video' }>,
  contentStep: StudyContentStep,
) {
  const levelBefore = state.currentLevel
  const boost =
    action.type === 'review'
      ? 0.05 * (1 - state.currentLevel)
      : 0.08 * (1 - state.currentLevel)
  const nextLevel = clampMastery(state.currentLevel + boost)
  const nextStep = state.steps + 1

  return addHistoryEntry(
    {
      ...state,
      previousLevel: state.currentLevel,
      currentLevel: nextLevel,
      confidence: clampMastery(
        state.confidence + (action.type === 'review' ? 0.03 : 0.05),
        0.15,
        0.98,
      ),
      correctStreak: 0,
      wrongStreak: 0,
      steps: nextStep,
      reviewsUsed: state.reviewsUsed + Number(action.type === 'review'),
      videosUsed: state.videosUsed + Number(action.type === 'video'),
      recentActionsHistory: pushLimited(state.recentActionsHistory, action.type),
      recentLevelHistory: pushLimited(state.recentLevelHistory, nextLevel),
      recentDeltaHistory: pushLimited(
        state.recentDeltaHistory,
        Number((nextLevel - levelBefore).toFixed(3)),
      ),
    },
    {
      step: nextStep,
      action: action.type,
      levelBefore,
      levelAfter: nextLevel,
      note: `${contentStep.title} aplicado para destravar a sessao.`,
    },
  )
}

function registerStop(state: AdaptiveKCState) {
  return addHistoryEntry(state, {
    step: state.steps,
    action: 'stop',
    levelBefore: state.currentLevel,
    levelAfter: state.currentLevel,
    note: 'Sessao encerrada por consolidacao ou limite maximo.',
  })
}

export function createAdaptiveKCState(
  initialLevel: number,
  kc: AdaptiveKCState['kc'] = 'razao_proporcao',
): AdaptiveKCState {
  const normalizedInitialLevel = clampMastery(initialLevel)

  return {
    kc,
    initialLevel: normalizedInitialLevel,
    currentLevel: normalizedInitialLevel,
    previousLevel: normalizedInitialLevel,
    confidence: 0.35,
    correctStreak: 0,
    wrongStreak: 0,
    steps: 0,
    reviewsUsed: 0,
    videosUsed: 0,
    recentDifficultyHistory: [],
    recentActionsHistory: [],
    recentLevelHistory: [normalizedInitialLevel],
    recentDeltaHistory: [],
    questionsUsed: [],
    history: [],
  }
}

export function updateLevelAfterQuestion(params: {
  currentLevel: number
  initialLevel: number
  questionDifficulty: number
  diagnosticWeight: number
  isCorrect: boolean
}) {
  const {
    currentLevel,
    initialLevel,
    questionDifficulty,
    diagnosticWeight,
    isCorrect,
  } = params

  const expected = expectedSuccess(currentLevel, questionDifficulty)
  const result = isCorrect ? 1 : 0
  const surprise = result - expected
  const evidenceWeight = sigmoid(7 * (currentLevel - questionDifficulty + 0.15))
  const priorPull = 0.05 * (initialLevel - currentLevel)
  const delta =
    0.18 * diagnosticWeight * evidenceWeight * surprise + priorPull

  return {
    nextLevel: clampMastery(currentLevel + delta),
    expected,
    surprise,
    evidenceWeight,
    priorPull,
    delta: Number(delta.toFixed(3)),
  }
}

export function chooseNextAction(state: AdaptiveKCState): NextAction {
  if (state.steps >= AUTO_PRACTICE_MAX_INTERACTIONS) {
    return { type: 'stop' }
  }

  const recentPositiveGains = state.recentDeltaHistory
    .slice(-3)
    .filter((delta) => delta > 0)
  const averageRecentGain =
    recentPositiveGains.length > 0
      ? recentPositiveGains.reduce((sum, delta) => sum + delta, 0) /
        recentPositiveGains.length
      : 0
  const recentDrop = state.recentDeltaHistory.slice(-2).reduce((sum, delta) => sum + delta, 0)

  if (
    state.steps >= AUTO_PRACTICE_MIN_QUESTIONS &&
    state.currentLevel >= AUTO_PRACTICE_TARGET_MASTERY &&
    averageRecentGain < 0.015
  ) {
    return { type: 'stop' }
  }

  const videoDue =
    state.wrongStreak >= 3 ||
    (state.currentLevel < 0.28 && state.reviewsUsed > 0 && state.wrongStreak >= 2)

  if (videoDue) {
    return { type: 'video' }
  }

  const reviewDue = state.wrongStreak >= 2 || recentDrop <= -0.08

  if (reviewDue) {
    return { type: 'review' }
  }

  const difficulty = resolveQuestionDifficulty(state)
  return {
    type: 'question',
    difficulty:
      difficulty === 'facil'
        ? 'easy'
        : difficulty === 'medio'
          ? 'medium'
          : 'hard',
  }
}

export function selectNextQuestion(params: {
  questions: PracticeQuestion[]
  difficulty: PracticeDifficulty
  usedQuestionIds: string[]
  currentLevel: number
}): PracticeQuestion {
  const {
    questions,
    difficulty,
    usedQuestionIds,
    currentLevel,
  } = params
  const servedCount = usedQuestionIds.reduce<Record<string, number>>((accumulator, id) => {
    accumulator[id] = (accumulator[id] ?? 0) + 1
    return accumulator
  }, {})
  const unseenQuestions = questions.filter(
    (question) => (servedCount[question.id] ?? 0) === 0,
  )

  for (const fallbackDifficulty of difficultyFallback(difficulty)) {
    const pool = unseenQuestions.filter(
      (question) => question.difficulty === fallbackDifficulty,
    )

    if (pool.length > 0) {
      return sortQuestionPool(pool, currentLevel, servedCount)[0]
    }
  }

  for (const fallbackDifficulty of difficultyFallback(difficulty)) {
    const pool = questions.filter(
      (question) => question.difficulty === fallbackDifficulty,
    )

    if (pool.length > 0) {
      return sortQuestionPool(pool, currentLevel, servedCount)[0]
    }
  }

  return questions[0]
}

export function evaluatePracticeAnswer(params: {
  question: PracticeQuestion
  selectedIndex: number
  adaptiveState: AdaptiveKCState
  elapsedSeconds: number
}): { attempt: PracticeAttempt; adaptiveState: AdaptiveKCState } {
  const { question, selectedIndex, adaptiveState, elapsedSeconds } = params
  const isCorrect = selectedIndex === question.correctIndex
  const selectedOption = question.options[selectedIndex]
  const {
    nextLevel,
    expected,
    surprise,
    evidenceWeight,
    priorPull,
    delta,
  } = updateLevelAfterQuestion({
    currentLevel: adaptiveState.currentLevel,
    initialLevel: adaptiveState.initialLevel,
    questionDifficulty: question.difficultyValue,
    diagnosticWeight: question.diagnosticWeight,
    isCorrect,
  })

  const paceRatio = elapsedSeconds / question.expectedSeconds
  const guess = clampMastery(
    0.12 +
      (selectedOption?.quality === 'random'
        ? 0.03
        : selectedOption?.quality === 'near'
          ? 0.015
          : 0.005),
    0.05,
    0.4,
  )
  const slip = clampMastery(
    0.08 + (paceRatio > 1.3 ? 0.025 : 0) + (!isCorrect && paceRatio < 0.55 ? 0.015 : 0),
    0.04,
    0.35,
  )
  const learn = clampMastery(
    0.04 +
      question.diagnosticWeight * 0.03 +
      (isCorrect ? 0.02 : -0.01) +
      (paceRatio <= 1.05 ? 0.01 : 0),
    0.02,
    0.24,
  )

  const infoWeight = 1 - Math.min(1, Math.abs(question.difficultyValue - adaptiveState.currentLevel) / 0.45)
  const nextConfidence = clampMastery(
    adaptiveState.confidence + 0.07 * question.diagnosticWeight * infoWeight + (isCorrect ? 0.01 : -0.015),
    0.15,
    0.98,
  )

  const signalParts = [
    isCorrect ? `acerto em ${question.difficulty}` : `erro em ${question.difficulty}`,
  ]
  if (!isCorrect && selectedOption?.quality === 'targeted') {
    signalParts.push('erro conceitual')
  }
  if (!isCorrect && selectedOption?.quality === 'random') {
    signalParts.push('chute provavel')
  }
  if (paceRatio > 1.3) {
    signalParts.push('tempo alto')
  }

  const attempt: PracticeAttempt = {
    questionId: question.id,
    kc: question.kc,
    skill: question.skill,
    selectedIndex,
    isCorrect,
    elapsedSeconds,
    masteryBefore: adaptiveState.currentLevel,
    masteryAfter: nextLevel,
    posteriorBeforeLearn: clampMastery(
      adaptiveState.currentLevel +
        0.7 * (nextLevel - adaptiveState.currentLevel),
    ),
    delta,
    difficulty: question.difficulty,
    signal: signalParts.join(' · '),
    guess,
    slip,
    learn,
    expectedSuccess: Number(expected.toFixed(3)),
    surprise: Number(surprise.toFixed(3)),
    evidenceWeight: Number(evidenceWeight.toFixed(3)),
    priorPull: Number(priorPull.toFixed(3)),
    diagnosticWeight: question.diagnosticWeight,
    questionDifficultyValue: question.difficultyValue,
    actionType: difficultyToAction(question.difficulty),
  }

  const nextState = addHistoryEntry(
    {
      ...adaptiveState,
      previousLevel: adaptiveState.currentLevel,
      currentLevel: nextLevel,
      confidence: nextConfidence,
      correctStreak: isCorrect ? adaptiveState.correctStreak + 1 : 0,
      wrongStreak: isCorrect ? 0 : adaptiveState.wrongStreak + 1,
      recentLevelHistory: pushLimited(adaptiveState.recentLevelHistory, nextLevel),
      recentDeltaHistory: pushLimited(adaptiveState.recentDeltaHistory, delta),
    },
    {
      step: adaptiveState.steps,
      action: difficultyToAction(question.difficulty),
      levelBefore: adaptiveState.currentLevel,
      levelAfter: nextLevel,
      note: signalParts.join(' · '),
      questionId: question.id,
      difficulty: question.difficulty,
      isCorrect,
    },
  )

  return {
    attempt,
    adaptiveState: nextState,
  }
}

export function buildNextStudySteps(params: {
  adaptiveState: AdaptiveKCState
  module: StudyModule
}): {
  adaptiveState: AdaptiveKCState
  nextSteps: StudyStep[]
  shouldStop: boolean
  chosenAction: PracticeActionType
} {
  const { adaptiveState, module } = params
  const nextAction = chooseNextAction(adaptiveState)

  if (nextAction.type === 'stop') {
    return {
      adaptiveState: registerStop(adaptiveState),
      nextSteps: [],
      shouldStop: true,
      chosenAction: 'stop',
    }
  }

  if (nextAction.type === 'review' || nextAction.type === 'video') {
    const contentStep = nextSupportContent(
      nextAction,
      adaptiveState,
      module.contentSteps,
    )
    const boostedState = applySupportAction(adaptiveState, nextAction, contentStep)
    const followUpDifficulty = resolveQuestionDifficulty(boostedState)
    const followUpQuestion = selectNextQuestion({
      questions: module.questions,
      difficulty: followUpDifficulty,
      usedQuestionIds: boostedState.questionsUsed,
      currentLevel: boostedState.currentLevel,
    })
    const stateWithQuestion = registerServedQuestion(boostedState, followUpQuestion)

    return {
      adaptiveState: stateWithQuestion,
      nextSteps: [
        contentStep,
        {
          id: `question-${followUpQuestion.id}`,
          type: 'question',
          questionId: followUpQuestion.id,
        },
      ],
      shouldStop: false,
      chosenAction: nextAction.type,
    }
  }

  const desiredDifficulty = actionToDifficulty(nextAction.difficulty)
  const nextQuestion = selectNextQuestion({
    questions: module.questions,
    difficulty: desiredDifficulty,
    usedQuestionIds: adaptiveState.questionsUsed,
    currentLevel: adaptiveState.currentLevel,
  })
  const nextState = registerServedQuestion(adaptiveState, nextQuestion)

  return {
    adaptiveState: nextState,
    nextSteps: [
      {
        id: `question-${nextQuestion.id}`,
        type: 'question',
        questionId: nextQuestion.id,
      },
    ],
    shouldStop: false,
    chosenAction: difficultyToAction(desiredDifficulty),
  }
}
