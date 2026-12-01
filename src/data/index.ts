import { QUESTIONS_PART_1 } from './questionsPart1'
import { QUESTIONS_PART_2 } from './questionsPart2'
import { QUESTIONS_PART_3 } from './questionsPart3'
import { PACKET_MCQS } from './packetQuestions'
import { ALL_FRQS } from './frqs'
import { MODULES, getModuleById } from './modules'
import { MCQQuestion } from '../types'

export const ALL_MCQS: MCQQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
]

export const ALL_PRACTICE_MCQS: MCQQuestion[] = [
  ...ALL_MCQS,
  ...PACKET_MCQS,
]

export { PACKET_MCQS, ALL_FRQS, MODULES, getModuleById }
