import React, { useState } from 'react'
import api from '../services/api'

export default function TaskForm({ currentUser }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [message, setMessage] = useState(null)

  const submit = async (e)=>{
    e.preventDefault(); setMessage(null);
    try{
      await api.tasks.create({ title, description, priority, dueDate, assignees: [] });
      setMessage('Task created');
      setTitle(''); setDescription(''); setDueDate(''); setPriority('medium');
      window.dispatchEvent(new Event('task-updated'));
    }catch(err){ setMessage('Failed to create'); }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>Create Task</h3>
      {message && <div className="info">{message}</div>}
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <label>Priority
        <select value={priority} onChange={e=>setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <label>Due date
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      </label>
      <button type="submit">Create</button>
    </form>
  )
}
