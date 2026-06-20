import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signup } from '../utils/auth'

export default function Signup(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    const res = signup({ name, email, password })
    if (!res.ok) return setError(res.error)
    navigate('/app')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md card p-6">
        <h2 className="text-2xl font-semibold text-primary">Create your JuaBase account</h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Full name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full px-3 py-2 border border-border rounded-md" />
          </div>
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
            <button type="submit" className="px-4 py-2 bg-accent text-white rounded-md hover:bg-hover">Create account</button>
            <button type="button" onClick={()=>navigate('/login')} className="text-sm text-primary">Have an account?</button>
          </div>
        </form>
      </div>
    </div>
  )
}
