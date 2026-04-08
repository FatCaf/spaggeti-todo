import { useReducer, useCallback, useEffect } from 'react';
import type {AppState, AppAction, TodoItem} from '../types/todo';
import { storage } from '../utils/storage';

const initialState: AppState = {
  todos: [],
  filter: 'all',
  lastError: null,
};

function todoReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TODO':
      { const newTodo: TodoItem = {
        id: crypto.randomUUID(),
        text: action.payload,
        completed: false,
        createdAt: Date.now(),
      };
      return {
        ...state,
        todos: [newTodo, ...state.todos],
      }; }
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t => 
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload),
      };
    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map(t => 
          t.id === action.payload.id ? { ...t, text: action.payload.text } : t
        ),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_TODOS':
      return { ...state, todos: action.payload };
    case 'SET_ERROR':
      return { ...state, lastError: action.payload };
    default:
      return state;
  }
}

export function useTodoReducer() {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    const loadedTodos = storage.load();
    dispatch({ type: 'SET_TODOS', payload: loadedTodos });
  }, []);

  useEffect(() => {
    if (state.todos.length > 0 || localStorage.getItem('todo_app_data')) {
      storage.save(state.todos);
    }
  }, [state.todos]);

  const addTodo = useCallback((text: string) => dispatch({ type: 'ADD_TODO', payload: text }), []);
  const toggleTodo = useCallback((id: string) => dispatch({ type: 'TOGGLE_TODO', payload: id }), []);
  const deleteTodo = useCallback((id: string) => dispatch({ type: 'DELETE_TODO', payload: id }), []);
  const editTodo = useCallback((id: string, text: string) => dispatch({ type: 'EDIT_TODO', payload: { id, text } }), []);
  const setFilter = useCallback((filter: any) => dispatch({ type: 'SET_FILTER', payload: filter }), []);

  return { state, addTodo, toggleTodo, deleteTodo, editTodo, setFilter };
}
