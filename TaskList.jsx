import React, { useState, useEffect } from 'react'
import api from '../services/api'

export default function TaskList(){
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState({})

  const load = async () =>{
    try{
      const data = await api.tasks.list(filter);
      setTasks(data);
    }catch(err){ console.error(err); }
  }

  useEffect(()=>{ load(); }, [filter]);
  useEffect(()=>{ const o = ()=>load(); window.addEventListener('task-updated', o); return ()=>window.removeEventListener('task-updated', o); }, []);

  const toggleStatus = async (task) =>{
    const next = task.status === 'todo' ? 'in_progress' : task.status === 'in_progress' ? 'done' : 'todo';
    await api.tasks.update(task._id, { status: next });
    load();
  }

  return (
    <div className="card">
      <h3>Tasks</h3>
      <div className="filters">
        <select onChange={e=>setFilter({...filter, priority: e.target.value})}>
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <select onChange={e=>setFilter({...filter, status: e.target.value})}>
          <option value="">All status</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={()=>setFilter({})}>Clear</button>
      </div>

      <ul className="task-list">
        {tasks.map(t=> (
          <li key={t._id} className={`task ${t.priority}`}>
            <div className="task-head">
              <strong>{t.title}</strong>
              <div>{t.status}</div>
            </div>
            <div>{t.description}</div>
            <div className="meta">Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'} • Assignees: {t.assignees?.map(a=>a.name).join(', ') || '—'}</div>
            <div className="actions">
              <button onClick={()=>toggleStatus(t)}>Toggle status</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
