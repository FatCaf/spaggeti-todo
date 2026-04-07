# Todo App — Code Guidelines

## Core principles
- predictable state
- pure functions
- no side-effects in render
- minimal re-renders
- readable naming

---

## State management

### Rules
- never mutate state
- no derived state in `useState`
- avoid duplicate sources of truth
- group related state

### Bad
```js
arr.push(x)
setArr(arr)
```

### Good
```js
setArr(prev => [...prev, x])
```

---

## Component design

### Rules
- split by responsibility
- max ~150 lines per component
- no business logic in JSX
- no inline heavy logic

### Structure
```
components/
  TodoApp.tsx
  TodoList.tsx
  TodoItem.tsx
  TodoInput.tsx
```

---

## Hooks

### Rules
- strict deps
- no conditional hooks
- side-effects only in `useEffect`
- memoize expensive stuff

### Bad
```js
useEffect(() => {}, [a && b])
```

### Good
```js
useEffect(() => {}, [a, b])
```

---

## Side effects

### Rules
- isolate IO (localStorage, API)
- debounce writes if needed
- never mix with render logic

### Example
```js
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos))
}, [todos])
```

---

## Data model

### Todo shape
```ts
type Todo = {
  id: string
  text: string
  done: boolean
  createdAt: number
}
```

### Rules
- stable ids (uuid)
- no random logic in data
- no UI-specific fields in domain

---

## Naming

### Rules
- no single-letter vars
- intent-based naming
- verbs for actions

### Bad
```js
const a = []
function b() {}
```

### Good
```js
const todos = []
function toggleTodo() {}
```

---

## Rendering

### Rules
- no heavy compute in render
- no `Math.random()`
- no loops > O(n)
- memoize derived data

### Bad
```js
todos.map(t => heavyCalc(t))
```

### Good
```js
const computed = useMemo(() => todos.map(calc), [todos])
```

---

## Event handlers

### Rules
- no inline complex logic
- stable references if needed
- separate logic from JSX

### Bad
```jsx
<button onClick={() => doStuff(a, b, c, d)} />
```

### Good
```js
const handleClick = () => doStuff(a, b, c, d)
```

---

## Performance

### Rules
- use `React.memo` for list items
- avoid unnecessary state updates
- batch updates
- avoid force re-render hacks

---

## Error handling

### Rules
- no `alert` / `prompt`
- controlled UI errors
- safe JSON parsing

### Example
```js
try {
  JSON.parse(x)
} catch {
  // fallback
}
```

---

## Storage

### Rules
- single storage key
- schema validation
- versioning if needed

---

## Testing

### Required
- add / remove / toggle
- persistence
- filtering

---

## Linting / formatting

### Required
- eslint (react + hooks)
- no unused vars
- consistent style

---

## Anti-patterns (forbidden)

- state mutation
- random in logic
- force re-render counters
- giant components
- duplicated state
- side-effects in render
- console spam in prod

---

## Minimal architecture

```
/src
  /components
  /hooks
  /utils
  /types
```

---

## Golden rule

If logic is hard to explain → rewrite.