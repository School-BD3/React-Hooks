function TodoItem({ todo, removeTodo }) {
  return (
    <li className="todo-item">
      {todo.text}
      <button
        onClick={() => removeTodo(todo.id)}
        style={{
          marginLeft: "10px",
          background: "#ef5350",
          color: "white",
          border: "none",
          borderRadius: "4px",
          padding: "3px 8px",
          cursor: "pointer"
        }}
      >
        Видалити
      </button>
    </li>
  );
}

export default TodoItem;