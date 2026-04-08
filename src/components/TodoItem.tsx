import React from 'react';
import styled from 'styled-components';
import type {TodoItem} from '../types/todo';

const Item = styled.li`
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
  gap: 12px;
  background: white;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f9f9f9;
  }
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

const Text = styled.span<{ completed: boolean }>`
  flex: 1;
  font-size: 16px;
  color: ${props => props.completed ? '#888' : '#333'};
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
`;

const ActionButton = styled.button<{ variant?: 'delete' }>`
  padding: 6px 12px;
  font-size: 14px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background-color: ${props => props.variant === 'delete' ? '#ff4d4f' : '#f0f0f0'};
  color: ${props => props.variant === 'delete' ? 'white' : '#333'};
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }
`;

interface TodoItemProps {
  todo: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export const TodoItemComponent: React.FC<TodoItemProps> = React.memo(({ 
  todo, 
  onToggle, 
  onDelete, 
  onEdit 
}) => {
  const handleEdit = () => {
    const newText = prompt('Edit task:', todo.text);
    if (newText !== null && newText.trim() !== '') {
      onEdit(todo.id, newText.trim());
    }
  };

  return (
    <Item role="listitem">
      <Checkbox
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <Text completed={todo.completed}>{todo.text}</Text>
      <ActionButton onClick={handleEdit} aria-label={`Edit task "${todo.text}"`}>
        Edit
      </ActionButton>
      <ActionButton 
        variant="delete" 
        onClick={() => onDelete(todo.id)} 
        aria-label={`Delete task "${todo.text}"`}
      >
        Delete
      </ActionButton>
    </Item>
  );
});
