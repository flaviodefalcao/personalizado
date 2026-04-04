import type { LevelKey, StudyContentStep } from '../types'
import { topicVideosByNodeId } from './studyData'

export const defaultStudyInitialMasteryByLevel: Record<LevelKey, number> = {
  aprendiz: 0.2,
  padawan: 0.45,
  mestre: 0.68,
}

export function buildContentSteps(
  nodeId: string,
  topic: string,
  reviewAngle: string,
  exampleTitle: string,
  examplePrompt: string,
  exampleResolution: string,
): Record<string, StudyContentStep> {
  const videos = topicVideosByNodeId[nodeId] ?? []
  const recommendedVideo = videos[0]
  const alternativeVideo = videos[1] ?? videos[0]

  return {
    'review-base': {
      id: 'review-base',
      type: 'content',
      contentKind: 'review',
      title: `Revisao guiada de ${topic}`,
      format: 'Leitura curta',
      summary:
        'Retomada rapida para reorganizar a base do tema e diminuir erros de leitura.',
      bullets: [
        `O foco aqui e ${reviewAngle}.`,
        'Antes de calcular, identifique quais grandezas estao sendo comparadas e em que ordem.',
        'Reescrever a relacao com calma normalmente reduz erro por pressa.',
      ],
      details: [
        'Quando o tema fica instavel, a melhor estrategia e voltar para a leitura da relacao entre os dados.',
        'So depois disso vale escolher a operacao ou a regra proporcional mais adequada.',
      ],
      exampleTitle,
      examplePrompt,
      exampleResolution,
      goal: `Reorganizar a base de ${topic} antes do proximo desafio.`,
    },
    'review-application': {
      id: 'review-application',
      type: 'content',
      contentKind: 'review',
      title: `Aplicando ${topic} com mais estrategia`,
      format: 'Revisao aplicada',
      summary:
        'Agora o foco e decidir qual leitura e qual operacao fazem sentido em problemas mais contextualizados.',
      bullets: [
        'Marque no enunciado o que cresce, o que diminui e o que precisa permanecer proporcional.',
        'Compare unidades e grandezas antes de multiplicar ou dividir.',
        'Use o resultado para verificar se a resposta final faz sentido no contexto.',
      ],
      details: [
        'Essa etapa e util quando voce ja tem alguma base, mas ainda oscila em questoes do ENEM que exigem interpretacao.',
        'A meta nao e decorar um procedimento unico, e sim reconhecer o padrao da situacao.',
      ],
      exampleTitle: `Exemplo aplicado de ${topic}`,
      examplePrompt,
      exampleResolution,
      goal: `Ganhar consistencia em problemas de ${topic} com contexto.`,
    },
    'video-foundation': {
      id: 'video-foundation',
      type: 'content',
      contentKind: 'video',
      title: `Video base de ${topic}`,
      format: 'Video curto',
      summary: recommendedVideo
        ? 'Video recomendado para retomar o fundamento central do tema com uma explicacao curta e objetiva.'
        : 'Quando o aluno trava na base, vale abrir uma explicacao curta e objetiva antes de continuar.',
      bullets: [
        'Assista pensando em como o exemplo do video se conecta aos dados da questao.',
        'Pause e tente reproduzir o passo central antes de seguir.',
      ],
      resourceUrl: recommendedVideo?.url,
      resourceLabel: recommendedVideo
        ? `Assistir: ${recommendedVideo.title}`
        : undefined,
      resourceMeta: recommendedVideo
        ? `${recommendedVideo.channel} · ${recommendedVideo.durationLabel}`
        : undefined,
      goal: `Retomar o fundamento de ${topic} com apoio visual.`,
    },
    'video-interpretation': {
      id: 'video-interpretation',
      type: 'content',
      contentKind: 'video',
      title: `Outra explicacao de ${topic}`,
      format: 'Video alternativo',
      summary: alternativeVideo
        ? 'Uma segunda explicacao para quando voce quiser outra didatica ou um exemplo diferente.'
        : 'Uma segunda explicacao curta ajuda quando a primeira abordagem nao encaixa.',
      bullets: [
        'Compare este metodo com o que voce tentou fazer sozinho.',
        'Observe onde a explicacao muda sua interpretacao do problema.',
      ],
      resourceUrl: alternativeVideo?.url,
      resourceLabel: alternativeVideo
        ? `Assistir: ${alternativeVideo.title}`
        : undefined,
      resourceMeta: alternativeVideo
        ? `${alternativeVideo.channel} · ${alternativeVideo.durationLabel}`
        : undefined,
      goal: `Destravar a interpretacao de ${topic} com outra abordagem.`,
    },
  }
}
