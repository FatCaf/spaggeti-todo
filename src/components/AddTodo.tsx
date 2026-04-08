import React, { useState, useCallback } from 'react'

type Props = {
  onAdd: (text: string) => boolean
}

export default function AddTodo({ onAdd }: Props) {
  const [text, setText] = useState('')

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const success = onAdd(text)
      if (success) setText('')
    },
    [text, onAdd]
  )

  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <input
        className="add-todo__input"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task..."
        aria-label="New task text"
      />
      <button className="add-todo__button" type="submit">
        Add
      </button>
    </form>
  )
}
