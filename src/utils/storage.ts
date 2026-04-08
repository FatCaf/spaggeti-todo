import type { Todo } from '../types/todo'

const PRIMARY_KEY = 'todos'
const BACKUP_KEY = 'todos_backup'
const CHECKSUM_KEY = 'todos_checksum'
const BACKUP_CHECKSUM_KEY = 'todos_backup_checksum'

function djb2(str: string): string {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }
  return String(hash >>> 0)
}

function isValidTodoArray(raw: unknown): raw is Todo[] {
  if (!Array.isArray(raw)) return false
  return raw.every(
    item =>
      item !== null &&
      typeof item === 'object' &&
      typeof (item as Record<string, unknown>).id === 'string' &&
      typeof (item as Record<string, unknown>).text === 'string' &&
      typeof (item as Record<string, unknown>).done === 'boolean' &&
      typeof (item as Record<string, unknown>).createdAt === 'number'
  )
}

function tryLoad(dataKey: string, csKey: string): Todo[] | null {
  try {
    const data = localStorage.getItem(dataKey)
    const cs = localStorage.getItem(csKey)
    if (!data || !cs) return null
    if (djb2(data) !== cs) return null
    const parsed: unknown = JSON.parse(data)
    return isValidTodoArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function loadTodos(): Todo[] {
  return tryLoad(PRIMARY_KEY, CHECKSUM_KEY) ?? tryLoad(BACKUP_KEY, BACKUP_CHECKSUM_KEY) ?? []
}

export function saveTodos(todos: Todo[]): void {
  try {
    const data = JSON.stringify(todos)
    const cs = djb2(data)
    // Atomic: write backup first, then promote to primary
    localStorage.setItem(BACKUP_KEY, data)
    localStorage.setItem(BACKUP_CHECKSUM_KEY, cs)
    localStorage.setItem(PRIMARY_KEY, data)
    localStorage.setItem(CHECKSUM_KEY, cs)
  } catch {
    // Storage unavailable or quota exceeded — silent fail
  }
}
