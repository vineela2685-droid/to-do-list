// App.js - Complete Todo List App (Replace your current App.js with this)

import React, { useState, useEffect } from 'react';
import './App.css'; // Optional: create this file for styling

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>My Todo List</h1>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
            className="todo-input"
          />
          <button type="submit" className="add-btn">
            Add
          </button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-message">No tasks yet! Add one above.</p>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <span
                  onClick={() => toggleComplete(todo.id)}
                  className="todo-text"
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-btn"
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>

        {todos.length > 0 && (
          <div className="footer">
            <p>
              {todos.filter((t) => !t.completed).length} of {todos.length} tasks
              remaining
            </p>
            <button
              onClick={() => setTodos([])}
              className="clear-all-btn"
            >
              Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;