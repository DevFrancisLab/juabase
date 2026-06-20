import React from 'react'
import Sidebar from '../components/Sidebar'
import { Link } from 'react-router-dom'
import chatsData from '../data/chats.json'
import { getAuthUser } from '../utils/auth'

export default function Dashboard(){
  const convos = chatsData.conversations || []
  const user = getAuthUser()
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-primary">Conversations</h1>
              <div className="text-sm text-gray-500">Welcome back, <span className="font-medium text-primary">{user?.name || 'User'}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/app/chat" className="btn btn-primary">New chat</Link>
            </div>
          </header>

          <div className="grid gap-4">
            {convos.map(c => (
              <Link to="/app/chat" key={c.id} className="card p-4 hover:shadow-lg transition"> 
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-primary">{c.title}</div>
                    <div className="text-sm text-gray-600 mt-1">{c.messages?.[0]?.text}</div>
                  </div>
                  <div className="text-sm text-gray-400">Demo</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
