import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, signup, getUsers } from '../utils/auth'

export default function Auth(){
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function reset(){ setError('') }

  async function handleSubmit(e){
    e.preventDefault()
    reset()
    if(!email.trim()) return setError('Email is required')
    if(!password.trim()) return setError('Password is required')

    if(mode === 'login'){
      const res = login({ email: email.trim(), password })
      if(!res.ok) return setError(res.error)
      navigate('/dashboard')
    } else {
      if(!name.trim()) return setError('Full name is required')
      const res = signup({ name: name.trim(), email: email.trim(), password })
      if(!res.ok) return setError(res.error)
      navigate('/dashboard')
    }
  }

  const seeded = getUsers()

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-primary flex items-center justify-center text-white font-bold">JB</div>
            <div className="font-semibold">JuaBase</div>
          </div>
          <div className="text-sm text-gray-500">Demo</div>
        </div>

        <div className="mb-4">
          <div className="flex bg-gray-50 rounded-md p-1 gap-1">
            <button onClick={()=>setMode('login')} className={`flex-1 py-2 rounded-md ${mode==='login' ? 'bg-primary text-white' : 'text-primary'}`}>Login</button>
            <button onClick={()=>setMode('signup')} className={`flex-1 py-2 rounded-md ${mode==='signup' ? 'bg-primary text-white' : 'text-primary'}`}>Signup</button>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-2">{mode === 'login' ? 'Sign in to your account' : 'Create your account'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm text-gray-700">Full name</label>
              <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full px-3 py-2 border border-border rounded-md" />
            </div>
          )}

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
            <button type="submit" className="btn btn-primary">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
            <div className="text-sm text-gray-500">Or use demo accounts: <span className="font-medium text-primary">{seeded[0]?.email}</span></div>
          </div>
        </form>
      </div>
    </div>
  )
}
