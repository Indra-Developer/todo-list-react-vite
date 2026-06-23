function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <article className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.title}</span>
      </label>

      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </article>
  );
}

export default TodoItem;
