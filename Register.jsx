import React, { useState } from 'react'
import api from '../services/api'

export default function Register({ onRegister }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const submit = async (e) =>{
    e.preventDefault(); setError(null);
    try{
      const data = await api.auth.register({ name, email, password });
      onRegister(data);
    }catch(err){ setError(err.response?.data?.msg || 'Register failed'); }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>Register</h3>
      {error && <div className="error">{error}</div>}
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Create account</button>
    </form>
  )
}
