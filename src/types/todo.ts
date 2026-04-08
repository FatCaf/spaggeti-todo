import { z } from 'zod';

export const TodoSchema = z.object({
  id: z.string().uuid(),
  text: z.string().min(1, "Task description cannot be empty").max(200),
  completed: z.boolean(),
  createdAt: z.number(),
});

export type TodoItem = z.infer<typeof TodoSchema>;

export type VisibilityFilter = 'all' | 'active' | 'done';

export interface AppState {
  todos: TodoItem[];
  filter: VisibilityFilter;
  lastError: string | null;
}

export type AppAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'EDIT_TODO'; payload: { id: string; text: string } }
  | { type: 'SET_FILTER'; payload: VisibilityFilter }
  | { type: 'SET_TODOS'; payload: TodoItem[] }
  | { type: 'SET_ERROR'; payload: string | null };
