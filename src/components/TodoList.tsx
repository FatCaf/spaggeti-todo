import { useMemo } from 'react'
import type { Todo, Filter } from '../types/todo'
import TodoItem from './TodoItem'

type Props = {
  todos: Todo[]
  filter: Filter
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export default function TodoList({ todos, filter, onToggle, onRemove, onEdit }: Props) {
  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.done)
    if (filter === 'done') return todos.filter(t => t.done)
    return todos
  }, [todos, filter])

  if (todos.length === 0) {
    return <p className="todo-list__empty">No tasks yet. Add one above.</p>
  }

  if (filtered.length === 0) {
    return <p className="todo-list__empty">No {filter} tasks.</p>
  }

  return (
    <ul className="todo-list" role="list">
      {filtered.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
