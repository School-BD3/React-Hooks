import { useState } from "react";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Вивчити React" },
    { id: 2, text: "Зробити практичну роботу" },
    { id: 3, text: "Завантажити проект на GitHub" }
  ]);

  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: newTodo }]);
    setNewTodo("");
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      <h1>Список задач</h1>

      <div className="todo-input">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Нова задача..."
        />
        <button onClick={addTodo}>Додати</button>
      </div>

      <TodoList todos={todos} removeTodo={removeTodo} />
    </div>
  );
}

export default App;