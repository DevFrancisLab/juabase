import React from 'react'
import Sidebar from '../components/Sidebar'
import { getAuthUser } from '../utils/auth'

export default function Settings(){
  const user = getAuthUser()
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-primary">Settings</h1>
              <div className="text-sm text-gray-500">Account and workspace settings — demo view for <span className="font-medium text-primary">{user?.name || 'User'}</span></div>
            </div>
          </header>

          <div className="card p-6">
            <div className="text-gray-600">This is a dummy settings page. In a full app you'd manage workspace settings here.</div>
          </div>
        </div>
      </main>
    </div>
  )
}
