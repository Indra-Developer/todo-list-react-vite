function TodoStats({ todos }) {
  const totalTasks = todos.length;
  const completedTasks = todos.filter((todo) => todo.completed).length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <div className="stats-grid">
      <div className="stat-box">
        <span>{totalTasks}</span>
        <p>Total</p>
      </div>
      <div className="stat-box">
        <span>{activeTasks}</span>
        <p>Active</p>
      </div>
      <div className="stat-box">
        <span>{completedTasks}</span>
        <p>Completed</p>
      </div>
    </div>
  );
}

export default TodoStats;
