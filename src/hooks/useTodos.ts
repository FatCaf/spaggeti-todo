import { useReducer, useEffect, useCallback } from 'react'
import type { AppState, Action, Filter } from '../types/todo'
import { loadTodos, saveTodos } from '../utils/storage'

const initialState: AppState = {
  todos: [],
  filter: 'all',
  lastError: null,
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD_TODOS':
      return { ...state, todos: action.todos }

    case 'ADD_TODO': {
      const todo = {
        id: crypto.randomUUID(),
        text: action.text.trim(),
        done: false,
        createdAt: Date.now(),
      }
      return { ...state, todos: [...state.todos, todo], lastError: null }
    }

    case 'REMOVE_TODO':
      return { ...state, todos: state.todos.filter(t => t.id !== action.id) }

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, done: !t.done } : t
        ),
      }

    case 'EDIT_TODO': {
      const text = action.text.trim()
      if (!text) return { ...state, lastError: 'Task text cannot be empty.' }
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, text } : t
        ),
        lastError: null,
      }
    }

    case 'SET_FILTER':
      return { ...state, filter: action.filter }

    case 'CLEAR_COMPLETED':
      return { ...state, todos: state.todos.filter(t => !t.done) }

    case 'SET_ERROR':
      return { ...state, lastError: action.error }

    default:
      return state
  }
}

export function useTodos() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'LOAD_TODOS', todos: loadTodos() })
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => saveTodos(state.todos), 300)
    return () => clearTimeout(timer)
  }, [state.todos])

  const addTodo = useCallback((text: string): boolean => {
    if (!text.trim()) {
      dispatch({ type: 'SET_ERROR', error: 'Task text cannot be empty.' })
      return false
    }
    dispatch({ type: 'ADD_TODO', text })
    return true
  }, [])

  const removeTodo = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_TODO', id })
  }, [])

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TODO', id })
  }, [])

  const editTodo = useCallback((id: string, text: string) => {
    dispatch({ type: 'EDIT_TODO', id, text })
  }, [])

  const setFilter = useCallback((filter: Filter) => {
    dispatch({ type: 'SET_FILTER', filter })
  }, [])

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }, [])

  const dismissError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', error: null })
  }, [])

  return {
    todos: state.todos,
    filter: state.filter,
    lastError: state.lastError,
    addTodo,
    removeTodo,
    toggleTodo,
    editTodo,
    setFilter,
    clearCompleted,
    dismissError,
  }
}
