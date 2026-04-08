import { useMemo } from 'react'
import { useTodos } from '../hooks/useTodos'
import AddTodo from './AddTodo'
import FilterControls from './FilterControls'
import TodoList from './TodoList'

export default function TodoApp() {
  const {
    todos,
    filter,
    lastError,
    addTodo,
    removeTodo,
    toggleTodo,
    editTodo,
    setFilter,
    clearCompleted,
    dismissError,
  } = useTodos()

  const completedCount = useMemo(() => todos.filter(t => t.done).length, [todos])

  return (
    <main className="todo-app">
      <h1 className="todo-app__title">Todo</h1>
      <AddTodo onAdd={addTodo} />
      {lastError && (
        <div className="todo-app__error" role="alert">
          {lastError}
          <button
            className="todo-app__error-dismiss"
            onClick={dismissError}
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}
      <FilterControls
        current={filter}
        completedCount={completedCount}
        onFilter={setFilter}
        onClearCompleted={clearCompleted}
      />
      <TodoList
        todos={todos}
        filter={filter}
        onToggle={toggleTodo}
        onRemove={removeTodo}
        onEdit={editTodo}
      />
    </main>
  )
}
