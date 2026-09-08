import React, { useState, useEffect } from 'react';

export default function App() {
  // 1. Initialize state from LocalStorage if it exists, otherwise use an empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('VITE_TODO_TASKS');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 2. State to manage the text input field value
  const [taskInput, setTaskInput] = useState('');

  // 3. Side Effect: Sync tasks to localStorage whenever the array changes
  useEffect(() => {
    localStorage.setItem('VITE_TODO_TASKS', JSON.stringify(tasks));
  }, [tasks]);

  // 4. Action: Add a new task profile object
  const handleAddTask = (e) => {
    e.preventDefault(); // Stop standard form page-reload behavior
    if (taskInput.trim() === '') return;

    const newTask = {
      id: Date.now().toString(), // Generates a unique tracking key
      text: taskInput.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]); // Strict immutability using spread operator
    setTaskInput(''); // Clear input layout
  };

  // 5. Action: Toggle completion status
  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 6. Action: Delete a task from the list
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={styles.container}>
      <main style={styles.card}>
        <h1 style={styles.title}>React Task Board</h1>
        
        {/* Form Layer */}
        <form onSubmit={handleAddTask} style={styles.form}>
          <input
            type="text"
            placeholder="Add a new assignment..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.addButton}>Add</button>
        </form>

        {/* Display List Layer */}
        {tasks.length === 0 ? (
          <p style={styles.emptyState}>No pending tasks maintained.</p>
        ) : (
          <ul style={styles.list}>
            {tasks.map((task) => (
              <li 
                key={task.id} 
                style={{
                  ...styles.listItem,
                  backgroundColor: task.completed ? '#f1f5f9' : '#f8fafc',
                  opacity: task.completed ? 0.65 : 1
                }}
              >
                <div 
                  onClick={() => toggleTaskCompletion(task.id)} 
                  style={styles.taskContent}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    readOnly
                    style={styles.checkbox}
                  />
                  <span 
                    style={{
                      ...styles.taskText,
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? '#64748b' : '#0f172a'
                    }}
                  >
                    {task.text}
                  </span>
                </div>
                <button 
                  onClick={() => handleDeleteTask(task.id)} 
                  style={styles.deleteButton}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

// 7. Inline CSS Styling Blueprint Configuration
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a, #1e293b)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '1rem',
    fontFamily: 'system-ui, sans-serif'
  },
  card: {
    background: '#ffffff',
    width: '100%',
    maxWidth: '440px',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)'
  },
  title: {
    margin: '0 0 1.5rem 0',
    color: '#0f172a',
    fontSize: '1.75rem',
    fontWeight: '700'
  },
  form: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1.5rem'
  },
  input: {
    flex: 1,
    padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '6px',
    fontSize: '1rem',
    outline: 'none'
  },
  addButton: {
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '0.75rem 1.25rem',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.75rem 1rem',
    border: '1px solid #e2e8f0',
    borderRadius: '6px'
  },
  taskContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    cursor: 'pointer',
    flex: 1
  },
  checkbox: {
    width: '1.1rem',
    height: '1.1rem',
    cursor: 'pointer'
  },
  taskText: {
    fontSize: '1rem',
    wordBreak: 'break-word'
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    color: '#ef4444',
    cursor: 'pointer',
    fontWeight: '600'
  },
  emptyState: {
    textAlign: 'center',
    color: '#64748b',
    fontStyle: 'italic',
    padding: '1rem 0'
  }
};
