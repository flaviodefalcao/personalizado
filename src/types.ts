export type LevelKey = 'aprendiz' | 'padawan' | 'mestre'

export type NodeStatus = 'mastered' | 'active' | 'locked'

export interface LevelOption {
  key: LevelKey
  title: string
  subtitle: string
  descriptor: string
  aura: string
  summary: string
  mascot: string
}

export interface Principle {
  title: string
  description: string
  accent: string
}

export interface JourneyNode {
  id: string
  title: string
  shortTitle: string
  layer: number
  row: number
  statusByLevel: Record<LevelKey, NodeStatus>
}

export interface JourneyEdge {
  from: string
  to: string
}

export interface RankingStat {
  label: string
  value: string
  note: string
}

export interface TopicVideoResource {
  id: string
  title: string
  channel: string
  url: string
  durationLabel: string
  teachingStyle: string
  priority: number
}

export interface SuggestedContentData {
  topic: string
  reason: string
  mission: string
  reward: string
}

export interface DiagnosticMessage {
  label: string
  detail: string
}

export interface MockQuestion {
  id: string
  topic: string
  difficulty: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type PracticeDifficulty = 'facil' | 'medio' | 'dificil'
export type PracticeKc = string
export type PracticeActionType =
  | 'question/easy'
  | 'question/medium'
  | 'question/hard'
  | 'review'
  | 'video'
  | 'stop'

export type DistractorQuality = 'targeted' | 'near' | 'random'

export interface PracticeOption {
  text: string
  quality: DistractorQuality
  rationale: string
  imageUrl?: string
}

export interface PracticeQuestion {
  id: string
  kc: PracticeKc
  topic: string
  difficulty: PracticeDifficulty
  difficultyValue: number
  diagnosticWeight: number
  type: 'multiple_choice'
  hasChartOrTable: boolean
  prompt: string
  statementImageUrls?: string[]
  stem: string
  options: PracticeOption[]
  correctIndex: number
  explanation: string
  expectedSeconds: number
  skill: string
}

export interface StudyContentStep {
  id: string
  type: 'content'
  contentKind: 'review' | 'video'
  title: string
  format: string
  summary: string
  bullets: string[]
  details?: string[]
  exampleTitle?: string
  examplePrompt?: string
  exampleResolution?: string
  resourceUrl?: string
  resourceLabel?: string
  resourceMeta?: string
  goal: string
}

export interface StudyQuestionStep {
  id: string
  type: 'question'
  questionId: string
}

export type StudyStep = StudyContentStep | StudyQuestionStep

export interface StudyModule {
  id: string
  kc: PracticeKc
  topic: string
  questions: PracticeQuestion[]
  contentSteps: Record<string, StudyContentStep>
  initialMasteryByLevel: Record<LevelKey, number>
  targetMastery?: number
}

export interface PracticeAttempt {
  questionId: string
  kc: PracticeKc
  skill: string
  selectedIndex: number
  isCorrect: boolean
  elapsedSeconds: number
  masteryBefore: number
  masteryAfter: number
  posteriorBeforeLearn: number
  delta: number
  difficulty: PracticeDifficulty
  signal: string
  guess: number
  slip: number
  learn: number
  expectedSuccess: number
  surprise: number
  evidenceWeight: number
  priorPull: number
  diagnosticWeight: number
  questionDifficultyValue: number
  actionType: Extract<
    PracticeActionType,
    'question/easy' | 'question/medium' | 'question/hard'
  >
}

export interface PracticeHistoryEntry {
  step: number
  action: PracticeActionType
  levelBefore: number
  levelAfter: number
  note: string
  questionId?: string
  difficulty?: PracticeDifficulty
  isCorrect?: boolean
}

export interface AdaptiveKCState {
  kc: PracticeKc
  initialLevel: number
  currentLevel: number
  previousLevel: number
  confidence: number
  correctStreak: number
  wrongStreak: number
  steps: number
  reviewsUsed: number
  videosUsed: number
  recentDifficultyHistory: PracticeDifficulty[]
  recentActionsHistory: PracticeActionType[]
  recentLevelHistory: number[]
  recentDeltaHistory: number[]
  questionsUsed: string[]
  history: PracticeHistoryEntry[]
}
