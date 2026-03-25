import { useState } from "react";
import { useUnit } from "effector-react";
import {
  $activeTodos,
  $completedTodos,
  $remainingCount,
  addTodo,
  toggleTodo,
  deleteTodo,
  loadTodosFx,
} from "./store";

export function App() {
  const activeTodos = useUnit($activeTodos);
  const completedTodos = useUnit($completedTodos);
  const remainingCount = useUnit($remainingCount);

  const loadTodos = useUnit(loadTodosFx);
  const isLoading = useUnit(loadTodosFx.pending);

  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Effector Todo</h1>

          <div className="flex items-center gap-4">
            <span className="text-teal-700 text-2xl font-extrabold">
              {remainingCount} {remainingCount === 1 ? "task" : "tasks"}{" "}
              remaining
            </span>

            <button
              onClick={() => loadTodos()}
              disabled={isLoading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {isLoading ? "Loading..." : "Fetch Todos"}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAdd()}
              placeholder="Add a new todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAdd}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {activeTodos.length > 0 && (
          <div className="bg-white rounded-lg shadow divide-y mb-6">
            {activeTodos.map((todo) => (
              <div key={todo.id} className="p-4 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 text-blue-600 rounded"
                />
                <span className="flex-1 text-gray-900">{todo.text}</span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {completedTodos.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-2">
              Completed
            </h2>
            <div className="bg-white rounded-lg shadow divide-y opacity-60">
              {completedTodos.map((todo) => (
                <div key={todo.id} className="p-4 flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                  <span className="flex-1 line-through text-gray-400">
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
