import { useMemo } from 'react';
import styled from 'styled-components';
import { useTodoReducer } from './hooks/useTodoReducer';
import { AddTodo } from './components/AddTodo';
import { FilterControls } from './components/FilterControls';
import { TodoList } from './components/TodoList';

const AppContainer = styled.main`
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
`;

const Title = styled.h1`
  text-align: center;
  color: #333;
  margin-bottom: 30px;
`;

const Footer = styled.footer`
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
  text-align: center;
  font-size: 14px;
  color: #888;
`;

export default function App() {
  const { 
    state, 
    addTodo, 
    toggleTodo, 
    deleteTodo, 
    editTodo, 
    setFilter 
  } = useTodoReducer();

  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case 'active':
        return state.todos.filter(t => !t.completed);
      case 'done':
        return state.todos.filter(t => t.completed);
      default:
        return state.todos;
    }
  }, [state.todos, state.filter]);

  return (
    <AppContainer>
      <Title>Professional To-Do Application v2.0</Title>
      
      <AddTodo onAdd={addTodo} />
      
      <FilterControls 
        currentFilter={state.filter} 
        onFilterChange={setFilter} 
      />
      
      <TodoList 
        todos={filteredTodos} 
        onToggle={toggleTodo} 
        onDelete={deleteTodo} 
        onEdit={editTodo} 
      />
      
      <Footer>
        <p>Total Tasks: {state.todos.length} | Completed: {state.todos.filter(t => t.completed).length}</p>
        <p>&copy; 2026 Professional Productivity Inc.</p>
      </Footer>
    </AppContainer>
  );
}