/**
 * Assistants Service Types
 */

import { Assistant } from '@orbit-ai/core'

export interface AssistantsService {
  getAssistants(): Promise<Assistant[] | null>
  createAssistant(assistant: Assistant): Promise<void>
  deleteAssistant(assistant: Assistant): Promise<void>
}
