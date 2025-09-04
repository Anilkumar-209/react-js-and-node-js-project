import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:5000/tasks');
      setTasks(res.data);
    } catch {
      setError('Failed to fetch tasks');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/tasks', { title: newTask });
      setNewTask('');
      fetchTasks();
    } catch {
      setError('Failed to add task');
    }
    setLoading(false);
  };

  const updateTask = async (id, updates) => {
    setLoading(true);
    setError('');
    try {
      await axios.put(`http://localhost:5000/tasks/${id}`, updates);
      fetchTasks();
    } catch {
      setError('Failed to update task');
    }
    setLoading(false);
  };

  const deleteTask = async (id) => {
    setLoading(true);
    setError('');
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch {
      setError('Failed to delete task');
    }
    setLoading(false);
  };

  const filteredTasks = tasks.filter(task =>
    filter === 'all' ? true :
    filter === 'completed' ? task.completed :
    !task.completed
  );

  return (
    <div className="main-container">
      <h1>To-Do List</h1>
      <div className="input-card">
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button className="add-btn" onClick={addTask}>Add</button>
      </div>
      <div className="filter-bar">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'pending' ? 'active' : ''} onClick={() => setFilter('pending')}>Pending</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
      </div>
      {loading && <p className="info">Loading...</p>}
      {error && <p className="error">{error}</p>}
      <ul className="task-list">
        {filteredTasks.map(task => (
          <li key={task.id} className={`task-card ${task.completed ? 'done' : 'todo'}`}>
            <span className="task-title">{task.title}</span>
            <div className="task-actions">
              <button
                className={task.completed ? 'mark-pending' : 'mark-done'}
                onClick={() => updateTask(task.id, { completed: !task.completed })}
              >
                {task.completed ? 'Mark Pending' : 'Mark Done'}
              </button>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {filteredTasks.length === 0 && !loading && <p className="info">No tasks found.</p>}
    </div>
  );
}

export default App;
