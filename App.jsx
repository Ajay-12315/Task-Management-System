import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import api from './services/api'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  useEffect(() => {
    if (token) localStorage.setItem('token', token); else localStorage.removeItem('token');
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user');
  }, [user]);

  const handleLogin = (data) => { setToken(data.token); setUser(data.user); };
  const handleLogout = () => { setToken(null); setUser(null); };

  api.setToken(token);

  return (
    <div className="app">
      <h1>Task Management System</h1>
      {!token ? (
        <div className="auth">
          <Register onRegister={handleLogin} />
          <Login onLogin={handleLogin} />
        </div>
      ) : (
        <div>
          <div className="topbar">
            <div>Welcome, {user?.name}</div>
            <button onClick={handleLogout}>Logout</button>
          </div>
          <TaskForm currentUser={user} />
          <TaskList currentUser={user} />
        </div>
      )}
    </div>
  )
}
