import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  // Check localStorage directly for `authUser` per requirements
  try {
    const raw = localStorage.getItem('authUser')
    if (raw) return children
  } catch (e) {
    // ignore JSON errors
  }
  return <Navigate to="/login" replace />
}
