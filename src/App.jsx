import { useEffect, useMemo, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoStats from './components/TodoStats.jsx';

const STORAGE_KEY = 'react_todo_list_tasks';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  const filteredTodos = useMemo(() => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }

    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }

    return todos;
  }, [todos, filter]);

  return (
    <main className="app-page">
      <section className="todo-card">
        <div className="todo-header">
          <p className="eyebrow">React Project</p>
          <h1>To-Do List</h1>
          <p className="subtitle">
            Add your daily tasks, mark them as completed, and manage your work easily.
          </p>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <TodoStats todos={todos} />

        <TodoFilters activeFilter={filter} onChangeFilter={setFilter} />

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-box">
              <h3>No tasks found</h3>
              <p>Add a new task or change the selected filter.</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>

        {todos.some((todo) => todo.completed) && (
          <button className="clear-btn" onClick={clearCompleted}>
            Clear Completed Tasks
          </button>
        )}
      </section>
    </main>
  );
}

export default App;
