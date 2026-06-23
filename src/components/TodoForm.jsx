import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [task, setTask] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTask = task.trim();

    if (!trimmedTask) {
      setError('Please enter a task first.');
      return;
    }

    onAddTodo(trimmedTask);
    setTask('');
    setError('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          placeholder="Example: Complete React assignment"
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />
        <button type="submit">Add Task</button>
      </div>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default TodoForm;
