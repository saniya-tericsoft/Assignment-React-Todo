import React, { useState } from 'react';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    if (text.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="app-container">
      <div className="todo-app">
        <h1>📝 My Todo App</h1>
        <TodoInput onAddTodo={addTodo} />
        <TodoList 
          todos={todos} 
          onDeleteTodo={deleteTodo}
          onToggleTodo={toggleTodo}
        />
        {todos.length === 0 && <p className="empty-message">No todos yet. Add one to get started!</p>}
      </div>
    </div>
  );
}

export default App;
