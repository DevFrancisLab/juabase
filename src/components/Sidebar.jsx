import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { logout, getAuthUser } from '../utils/auth'

export default function Sidebar(){
  const user = getAuthUser()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function handleLogout(){
    logout()
    navigate('/login')
  }

  const itemClass = (isActive)=> `sidebar-item ${isActive? 'sidebar-item-active' : ''}`

  return (
    <>
      {/* Mobile top bar */}
      <div className="w-full bg-white border-b border-border p-3 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">JB</div>
          <div className="font-medium">JuaBase</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-sm text-gray-600">{user?.name || 'Demo user'}</div>
          <button onClick={()=>setOpen(!open)} className="px-3 py-2 rounded-md border border-border">Menu</button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-black/40 z-40" onClick={()=>setOpen(false)}>
          <div className="absolute left-0 top-0 w-64 h-full bg-primary text-white p-6" onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center font-bold">JB</div>
              <div>
                <div className="font-semibold">JuaBase</div>
                <div className="text-sm text-white/80">{user?.name || 'Demo user'}</div>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <NavLink to="/app/chat" onClick={()=>setOpen(false)} className={({isActive})=>itemClass(isActive)}>Chat</NavLink>
              <NavLink to="/app/documents" onClick={()=>setOpen(false)} className={({isActive})=>itemClass(isActive)}>Documents</NavLink>
              <NavLink to="/app/settings" onClick={()=>setOpen(false)} className={({isActive})=>itemClass(isActive)}>Settings</NavLink>
            </nav>
            <div className="mt-auto">
              <button onClick={handleLogout} className="mt-6 w-full btn btn-ghost">Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="w-64 bg-primary text-white min-h-screen p-6 hidden md:flex md:flex-col">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center font-bold">JB</div>
          <div>
            <div className="font-semibold">JuaBase</div>
            <div className="text-sm text-white/80">{user?.name || 'Demo user'}</div>
          </div>
        </div>

        <nav className="mt-8 flex flex-col gap-2">
          <NavLink to="/app/chat" className={({isActive})=>itemClass(isActive)}>Chat</NavLink>
          <NavLink to="/app/documents" className={({isActive})=>itemClass(isActive)}>Documents</NavLink>
          <NavLink to="/app/settings" className={({isActive})=>itemClass(isActive)}>Settings</NavLink>
        </nav>

        <div className="mt-auto">
          <button onClick={handleLogout} className="mt-6 w-full btn btn-ghost">Logout</button>
        </div>
      </aside>
    </>
  )
}
