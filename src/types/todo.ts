export type Filter = 'all' | 'active' | 'done'

export type Todo = {
  id: string
  text: string
  done: boolean
  createdAt: number
}

export type AppState = {
  todos: Todo[]
  filter: Filter
  lastError: string | null
}

export type Action =
  | { type: 'LOAD_TODOS'; todos: Todo[] }
  | { type: 'ADD_TODO'; text: string }
  | { type: 'REMOVE_TODO'; id: string }
  | { type: 'TOGGLE_TODO'; id: string }
  | { type: 'EDIT_TODO'; id: string; text: string }
  | { type: 'SET_FILTER'; filter: Filter }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_ERROR'; error: string | null }
