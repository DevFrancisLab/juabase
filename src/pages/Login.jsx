import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../utils/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const res = login({ email, password })
    if (!res.ok) return setError(res.error)
    navigate('/app')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md card p-6">
        <h2 className="text-2xl font-semibold text-primary">Sign in to JuaBase</h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 w-full px-3 py-2 border border-border rounded-md" />
          </div>
          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mt-1 w-full px-3 py-2 border border-border rounded-md" />
          </div>
          {error && <div className="text-sm text-error">{error}</div>}
          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-accent text-white rounded-md hover:bg-hover">Sign in</button>
            <Link to="/signup" className="text-sm text-primary">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
