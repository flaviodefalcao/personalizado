import fs from 'node:fs'
import path from 'node:path'

const ROOT = '/Users/flaviodefalcao/Desktop/enem-adapt-v2'
const PROJECT_ENEM_ROOT = '/Users/flaviodefalcao/Desktop/project_enem'
const MODULES_DIR = path.join(ROOT, 'src/data/generated-modules')
const GENERATED_CONTENT_DIR = path.join(PROJECT_ENEM_ROOT, 'src/data/generated')
const GENERATED_PUBLIC_DIR = path.join(PROJECT_ENEM_ROOT, 'public/generated')

const contentCache = new Map()

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function loadYearContent(year) {
  const cacheKey = String(year)
  if (!contentCache.has(cacheKey)) {
    const filePath = path.join(
      GENERATED_CONTENT_DIR,
      `enem-${year}-matematica-content.json`,
    )
    contentCache.set(cacheKey, fs.existsSync(filePath) ? readJson(filePath) : null)
  }

  return contentCache.get(cacheKey)
}

function extractQuestionsBlock(source) {
  const match = source.match(/questions:\s*(\[[\s\S]*?\n  \]),\n  contentSteps:/)
  if (!match) {
    throw new Error('Nao foi possivel localizar o bloco de questoes.')
  }

  return {
    fullMatch: match[0],
    questionsJson: match[1],
  }
}

function mapGeneratedUrl(assetPath) {
  if (!assetPath || assetPath === '/placeholder.png') {
    return null
  }

  return assetPath.replace(/^\/generated\//, '/enem-generated/')
}

function listAssetFiles(dirPath, prefix) {
  if (!fs.existsSync(dirPath)) {
    return []
  }

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.startsWith(prefix) && file.endsWith('.png'))
    .sort((left, right) => left.localeCompare(right))
    .map((file) =>
      `/enem-generated/${path.relative(GENERATED_PUBLIC_DIR, path.join(dirPath, file)).replaceAll(path.sep, '/')}`,
    )
}

function getGeneratedAssets(year, examQuestionNumber) {
  const candidates = [
    path.join(GENERATED_PUBLIC_DIR, `enem-${year}`, 'matematica', `question-${examQuestionNumber}`),
    path.join(GENERATED_PUBLIC_DIR, `enem-${year}`, 'math', `question-${examQuestionNumber}`),
    path.join(GENERATED_PUBLIC_DIR, `enem-${year}`, 'math-blue', `question-${examQuestionNumber}`),
  ]

  const existingDir = candidates.find((candidate) => fs.existsSync(candidate))
  if (!existingDir) {
    return {
      statementAssets: [],
      optionAssets: { A: [], B: [], C: [], D: [], E: [] },
    }
  }

  const optionAssets = { A: [], B: [], C: [], D: [], E: [] }
  for (const option of ['A', 'B', 'C', 'D', 'E']) {
    optionAssets[option] = listAssetFiles(existingDir, `option-${option.toLowerCase()}-`)
  }

  return {
    statementAssets: listAssetFiles(existingDir, 'statement-'),
    optionAssets,
  }
}

function cleanText(text) {
  return String(text ?? '')
    .replace(/\r/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\*DO\d+[^\n]*/g, '')
    .replace(/\*[0-9A-Z]+\*/g, '')
    .replace(/MT\s*-\s*\d+[º°]?\s*dia\s*\|\s*Caderno[^\n]*/gi, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function isLowConfidenceOptionText(text) {
  const normalized = cleanText(text).replace(/\s+/g, ' ').trim()
  if (!normalized) {
    return false
  }

  const digitCount = (normalized.match(/\d/g) ?? []).length
  const letterCount = (normalized.match(/[A-Za-zÀ-ÿ]/g) ?? []).length
  const punctuationCount = (normalized.match(/[!@#$%^&*_=+~`|\\<>]/g) ?? []).length
  const tokens = normalized.split(' ').filter(Boolean)
  const singleCharTokens = tokens.filter((token) => token.length === 1).length

  if (/(?:!\s*){4,}/.test(normalized)) {
    return true
  }

  if (digitCount >= 8 && letterCount === 0) {
    return true
  }

  if (singleCharTokens >= 8 && singleCharTokens >= Math.ceil(tokens.length * 0.7)) {
    return true
  }

  if (punctuationCount >= 6 && letterCount < 4) {
    return true
  }

  return false
}

function isLikelyCorruptedOptionText(text) {
  const normalized = cleanText(text)
  if (!normalized) {
    return false
  }

  if (isLowConfidenceOptionText(normalized)) {
    return true
  }

  if (/Página\s+\d+|Caderno|AMARELO|AZUL|BRANCO/i.test(normalized)) {
    return true
  }

  if (/^P\s*\(R\$\)\s*V\s*\(m³\)/i.test(normalized)) {
    return true
  }

  if (/^,+\d*$/.test(normalized)) {
    return true
  }

  if (/^[Vv]$/.test(normalized)) {
    return true
  }

  return false
}

function shouldSuppressFragmentedStatementText(statement, statementAssets, hasUsableOptions) {
  if (!statementAssets.length || !statement || !hasUsableOptions) {
    return false
  }

  const normalized = statement.trim()
  if (/[.!?:…”"]$/.test(normalized)) {
    return false
  }

  return /\b(a|o|os|as|de|da|do|das|dos|que|como|para|com|em|no|na|por|ao)\s*$/i.test(
    normalized,
  )
}

function looksVisual(question) {
  return (
    question.hasChartOrTable ||
    /figura|gráfico|grafico|tabela|esquema|imagem|mapa|maquete|ilustra/i.test(
      question.prompt,
    )
  )
}

function parseQuestionIdentity(questionId) {
  const match = questionId.match(/enem-(\d{4})-(\d{3})$/)
  if (!match) {
    return null
  }

  return {
    year: Number(match[1]),
    examQuestionNumber: Number(match[2]),
  }
}

function patchQuestion(question) {
  const identity = parseQuestionIdentity(question.id)
  if (!identity) {
    return question
  }

  const dataset = loadYearContent(identity.year)
  const sourceQuestion = dataset?.questions?.find(
    (entry) => entry.examQuestionNumber === identity.examQuestionNumber,
  )

  if (!sourceQuestion) {
    return question
  }

  const generatedAssets = getGeneratedAssets(identity.year, identity.examQuestionNumber)
  const statementImageUrls = [
    ...new Set(
      [
        ...(question.statementImageUrls ?? []),
        ...(sourceQuestion.statementAssets ?? []).map(mapGeneratedUrl),
        ...generatedAssets.statementAssets,
      ].filter(Boolean),
    ),
  ]

  const sourceOptions = sourceQuestion.options ?? []
  const rawOptions = question.options.map((option, index) => {
    const sourceOption = sourceOptions[index]
    const sourceAssets = (sourceOption?.assets ?? []).map(mapGeneratedUrl).filter(Boolean)
    const generatedOptionAssets =
      generatedAssets.optionAssets[String.fromCharCode(65 + index)] ?? []
    const imageUrl =
      option.imageUrl ?? sourceAssets[0] ?? generatedOptionAssets[0] ?? undefined
    const textCandidate = cleanText(sourceOption?.text || option.text || '')

    return {
      ...option,
      textCandidate,
      imageUrl,
      hasImage: Boolean(imageUrl),
    }
  })

  const corruptedOptionCount = rawOptions.filter((option) =>
    isLikelyCorruptedOptionText(option.textCandidate),
  ).length
  const blankOptionCount = rawOptions.filter((option) => !option.textCandidate).length
  const hasFullGeneratedOptionSet = rawOptions.every((option) => option.hasImage)
  const shouldPreferGeneratedOptionAssets =
    hasFullGeneratedOptionSet && (corruptedOptionCount >= 2 || blankOptionCount >= 2)

  const options = rawOptions.map((option) => {
    const preferAssetOnly =
      option.hasImage &&
      (shouldPreferGeneratedOptionAssets ||
        isLikelyCorruptedOptionText(option.textCandidate))

    return {
      text: preferAssetOnly ? '' : option.textCandidate,
      quality: option.quality,
      rationale: option.rationale,
      ...(option.imageUrl ? { imageUrl: option.imageUrl } : {}),
    }
  })

  const hasUsableOptions = options.every(
    (option) => cleanText(option.text).length > 0 || option.imageUrl,
  )

  const promptCandidate = cleanText(sourceQuestion.statement || question.prompt || '')
  const prompt = shouldSuppressFragmentedStatementText(
    promptCandidate,
    statementImageUrls,
    hasUsableOptions,
  )
    ? ''
    : promptCandidate

  const invalidVisualQuestion =
    looksVisual(question) &&
    ((!statementImageUrls.length &&
      rawOptions.some(
        (option) => !option.hasImage && isLikelyCorruptedOptionText(option.textCandidate),
      )) ||
      (corruptedOptionCount >= 2 && !hasFullGeneratedOptionSet))

  const invalidQuestion =
    !hasUsableOptions ||
    (!prompt && !statementImageUrls.length) ||
    invalidVisualQuestion

  if (invalidQuestion) {
    return null
  }

  return {
    ...question,
    prompt,
    statementImageUrls,
    options,
  }
}

function refreshModuleFile(filePath) {
  const source = fs.readFileSync(filePath, 'utf8')
  const { fullMatch, questionsJson } = extractQuestionsBlock(source)
  const questions = JSON.parse(questionsJson)
  const patchedQuestions = questions
    .map(patchQuestion)
    .filter(Boolean)
    .filter((question) => {
      const brokenOptionCount = question.options.filter(
        (option) => !option.imageUrl && isLikelyCorruptedOptionText(option.text),
      ).length

      if (brokenOptionCount >= 2) {
        return false
      }

      if (
        looksVisual(question) &&
        !question.statementImageUrls?.length &&
        question.options.some(
          (option) => !option.imageUrl && isLikelyCorruptedOptionText(option.text),
        )
      ) {
        return false
      }

      return true
    })

  const replacementQuestions = JSON.stringify(patchedQuestions, null, 2)
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n')

  const nextSource = source.replace(
    fullMatch,
    `questions: ${replacementQuestions},\n  contentSteps:`,
  )

  fs.writeFileSync(filePath, nextSource)

  return {
    fileName: path.basename(filePath),
    before: questions.length,
    after: patchedQuestions.length,
  }
}

function main() {
  const files = fs
    .readdirSync(MODULES_DIR)
    .filter((file) => file.endsWith('.ts'))
    .map((file) => path.join(MODULES_DIR, file))

  const summary = files.map(refreshModuleFile)
  console.log(JSON.stringify(summary, null, 2))
}

main()
