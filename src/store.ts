import { createStore, createEvent, createEffect, sample } from "effector";
type Todo = {
  id: number;
  text: string;
  done: boolean;
};

type ApiTodo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

export const $todos = createStore<Todo[]>([]);

export const addTodo = createEvent<string>();
export const toggleTodo = createEvent<number>();
export const deleteTodo = createEvent<number>();

export const loadTodosFx = createEffect(async () => {
  const response = await fetch("https://dummyjson.com/todos?limit=5");
  const data = await response.json();
  return data.todos.map((todo: ApiTodo) => ({
    id: todo.id,
    text: todo.todo,
    done: todo.completed,
  }));
});

$todos
  .on(addTodo, (state, text) => [
    ...state,
    {
      id: Date.now(),
      text,
      done: false,
    },
  ])
  .on(toggleTodo, (state, id) =>
    state.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    ),
  )
  .on(deleteTodo, (state, id) => state.filter((todo) => todo.id !== id))
  .on(loadTodosFx.doneData, (state, apiTodos: Todo[]) => {
    const apiIds = new Set(apiTodos.map((t) => t.id));
    const localTodos = state.filter((t) => !apiIds.has(t.id));
    return [...apiTodos, ...localTodos];
  });

export const $completedTodos = $todos.map((todos) =>
  todos.filter((todo) => todo.done),
);
export const $activeTodos = $todos.map((todos) =>
  todos.filter((todo) => !todo.done),
);
export const $remainingCount = $todos.map(
  (todos) => todos.filter((todo) => !todo.done).length,
);

sample({
  clock: addTodo,
  target: loadTodosFx,
});
