import React, { useState } from 'react';
import './App.css'; // We'll create this file next

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskDescription, setNewTaskDescription] = useState('');

  const handleAddTask = () => {
    if (newTaskDescription.trim() === '') {
      alert('Please enter a task description!');
      return;
    }
    const newTask = {
      id: Date.now(), // Unique ID for the task
      description: newTaskDescription,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskDescription(''); // Clear the input field
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="tasktrack-container">
      <h1>TaskTrack</h1>

      <div className="task-input-section">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTaskDescription}
          onChange={(e) => setNewTaskDescription(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAddTask();
            }
          }}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div className="task-list-section">
        {tasks.length === 0 ? (
          <p>No tasks yet. Add some above!</p>
        ) : (
          <ul className="task-list">
            {tasks.map(task => (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id)}
                />
                <span className="task-description">{task.description}</span>
                <button onClick={() => handleDeleteTask(task.id)} className="delete-button">Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;