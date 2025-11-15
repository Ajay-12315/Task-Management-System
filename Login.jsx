import React, { useState } from 'react'
import api from '../services/api'

export default function Login({ onLogin }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const submit = async (e) =>{
    e.preventDefault(); setError(null);
    try{
      const data = await api.auth.login({ email, password });
      onLogin(data);
    }catch(err){ setError(err.response?.data?.msg || 'Login failed'); }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>Login</h3>
      {error && <div className="error">{error}</div>}
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  )
}
