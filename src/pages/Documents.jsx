import React from 'react'
import Sidebar from '../components/Sidebar'
import { getAuthUser } from '../utils/auth'

export default function Documents(){
  const user = getAuthUser()
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-primary">Documents</h1>
              <div className="text-sm text-gray-500">Manage uploaded documents — demo view for <span className="font-medium text-primary">{user?.name || 'User'}</span></div>
            </div>
          </header>

          <div className="card p-6">
            <div className="text-gray-600">This is a dummy documents page for the JuaBase demo. Upload and indexing are simulated in the chat flow.</div>
          </div>
        </div>
      </main>
    </div>
  )
}
