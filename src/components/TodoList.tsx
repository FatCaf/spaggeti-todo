import React from 'react';
import styled from 'styled-components';
import { List } from 'react-window';
import type {TodoItem} from '../types/todo';
import { TodoItemComponent } from './TodoItem';

const ListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  border: 1px solid #eee;
  border-radius: 4px;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #888;
  padding: 20px;
`;

interface TodoListProps {
  todos: TodoItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

interface RowProps {
  todos: TodoItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const TodoRow: React.FC<{
  index: number;
  style: React.CSSProperties;
} & RowProps> = ({ index, style, todos, onToggle, onDelete, onEdit }) => (
  <div style={style}>
    <TodoItemComponent
      todo={todos[index]}
      onToggle={onToggle}
      onDelete={onDelete}
      onEdit={onEdit}
    />
  </div>
);

export const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  onToggle, 
  onDelete, 
  onEdit 
}) => {
  if (todos.length === 0) {
    return <EmptyMessage>No tasks found.</EmptyMessage>;
  }

  // Virtualization for large lists (> 100 items)
  if (todos.length > 100) {
    return (
      <List
        height={500}
        rowCount={todos.length}
        rowHeight={50}
        width="100%"
        rowComponent={TodoRow}
        rowProps={{ todos, onToggle, onDelete, onEdit }}
      />
    );
  }

  return (
    <ListContainer role="list">
      {todos.map(todo => (
        <TodoItemComponent
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ListContainer>
  );
};
