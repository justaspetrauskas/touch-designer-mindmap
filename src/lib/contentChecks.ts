import { tdLabels } from '@/content/generated/tdLabels'
import type { AnyOperator, AnyParameter, Explainer } from '@/content/types'
import { getLesson, isNodeId, listGoals, listLessons, listOperators, listTopics } from '@/lib/contentIndex'
import { settingInfo } from '@/lib/settings'

const minTextLength = 15

function multiMemberTuplets(operator: AnyOperator): Record<string, string[]> {
  const { tuplets } = tdLabels[operator.tdType]
  return Object.fromEntries(Object.entries(tuplets).filter(([, members]) => members.length > 1))
}

function position(operator: AnyOperator, tdName: string): number {
  const names = Object.keys(tdLabels[operator.tdType].labels)
  const first = multiMemberTuplets(operator)[tdName]?.[0] ?? tdName
  return names.indexOf(first)
}

function explainerTexts(explainer: Explainer): string[] {
  const instead = 'none' in explainer.insteadOf
    ? [explainer.insteadOf.none]
    : [explainer.insteadOf.alternative, explainer.insteadOf.consequence]
  return [explainer.oneLiner, explainer.whenToUse, ...instead]
}

function checkParameter(operator: AnyOperator, parameter: AnyParameter, failures: string[]) {
  const where = `${operator.tdType}.${parameter.tdName}`
  const group = Object.entries(multiMemberTuplets(operator)).find(([, members]) => members.includes(parameter.tdName))
  if (group !== undefined) failures.push(`Group: ${where} is a member of "${group[0]}". Use the group name`)
  if (position(operator, parameter.tdName) < 0) failures.push(`Order: ${where} is not in the TouchDesigner export`)
  const texts = [parameter.visualEffect, ...explainerTexts(parameter)]
  const insteadOfAlternative = 'alternative' in parameter.insteadOf ? parameter.insteadOf.alternative : undefined
  for (const text of texts) {
    const min = text === insteadOfAlternative ? 3 : minTextLength
    if (text.trim().length < min) failures.push(`Filled: ${where} has a missing or too-short field: "${text}"`)
  }
}

function checkOperator(operator: AnyOperator, failures: string[]) {
  const parameters: AnyParameter[] = operator.parameters ?? []
  if (parameters.length === 0) failures.push(`Count: ${operator.tdType} has no parameters`)
  parameters.forEach((parameter) => checkParameter(operator, parameter, failures))
  const positions = parameters.map((parameter) => position(operator, parameter.tdName))
  if (positions.some((value, index) => index > 0 && value < positions[index - 1])) {
    const order = parameters.map((parameter) => parameter.tdName).join(', ')
    failures.push(`Order: ${operator.tdType} parameters are not in TouchDesigner's order (${order})`)
  }
}

function checkLinks(failures: string[]) {
  for (const lesson of listLessons()) {
    for (const build of lesson.builds) {
      for (const step of build.steps) {
        for (const setting of step.settings) {
          if (settingInfo(step.operator, setting.par).nodeId === undefined) {
            failures.push(`Link: ${lesson.id}/${build.id}/${step.id} setting "${setting.par}" (${step.operator}) has no parameter node`)
          }
        }
      }
    }
  }
  for (const goal of listGoals()) {
    for (const step of goal.path) {
      if (!isNodeId(step.node)) failures.push(`Link: goal ${goal.id} step "${step.node}" has no node`)
    }
  }
}

function checkLessons(failures: string[]) {
  const byOperator = new Map<string, string>()
  for (const lesson of listLessons()) {
    const other = byOperator.get(lesson.operator)
    if (other !== undefined) failures.push(`Lesson: "${lesson.id}" and "${other}" share key operator ${lesson.operator}`)
    byOperator.set(lesson.operator, lesson.id)
  }
  for (const topic of listTopics()) {
    if (getLesson(topic.lesson) === undefined) failures.push(`Topic: ${topic.id} points at missing lesson "${topic.lesson}"`)
  }
}

export function contentFailures(): string[] {
  const failures: string[] = []
  listOperators().forEach((operator) => checkOperator(operator, failures))
  checkLinks(failures)
  checkLessons(failures)
  return failures
}

const failures = contentFailures()
if (failures.length > 0) {
  throw new Error(`Content checks failed (${failures.length}):\n${failures.join('\n')}`)
}
