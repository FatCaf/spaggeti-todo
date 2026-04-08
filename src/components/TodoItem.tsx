import React, { useState, useCallback } from 'react'
import type { Todo } from '../types/todo'

type Props = {
  todo: Todo
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, text: string) => void
}

function TodoItem({ todo, onToggle, onRemove, onEdit }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleToggle = useCallback(() => onToggle(todo.id), [onToggle, todo.id])
  const handleRemove = useCallback(() => onRemove(todo.id), [onRemove, todo.id])

  const handleEditStart = useCallback(() => {
    setEditText(todo.text)
    setEditing(true)
  }, [todo.text])

  const handleEditSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (editText.trim()) {
        onEdit(todo.id, editText)
        setEditing(false)
      }
    },
    [editText, onEdit, todo.id]
  )

  const handleEditCancel = useCallback(() => {
    setEditText(todo.text)
    setEditing(false)
  }, [todo.text])

  return (
    <li className={`todo-item${todo.done ? ' todo-item--done' : ''}`}>
      <input
        type="checkbox"
        className="todo-item__checkbox"
        checked={todo.done}
        onChange={handleToggle}
        aria-label={`Mark "${todo.text}" as ${todo.done ? 'active' : 'done'}`}
      />
      {editing ? (
        <form className="todo-item__edit-form" onSubmit={handleEditSubmit}>
          <input
            className="todo-item__edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            autoFocus
            aria-label="Edit task text"
          />
          <button type="submit" className="todo-item__save">
            Save
          </button>
          <button type="button" className="todo-item__cancel" onClick={handleEditCancel}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <span className="todo-item__text" onDoubleClick={handleEditStart}>
            {todo.text}
          </span>
          <div className="todo-item__actions">
            <button
              className="todo-item__edit"
              onClick={handleEditStart}
              aria-label={`Edit "${todo.text}"`}
            >
              Edit
            </button>
            <button
              className="todo-item__remove"
              onClick={handleRemove}
              aria-label={`Delete "${todo.text}"`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default React.memo(TodoItem)
