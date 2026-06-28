import { useRef, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function ProtectedRoute({ children }) {
  const { loading, isAuthenticated, userProfile } = useAuth()
  const wasAuthenticated = useRef(false)

  useEffect(() => {
    if (isAuthenticated) {
      wasAuthenticated.current = true
    }
  }, [isAuthenticated])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-atx-background">
        <div className="flex flex-col items-center gap-3">
          <svg
            className="animate-spin h-8 w-8 text-atx-primary"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <p className="text-sm text-atx-text-muted">Memeriksa akses...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    if (wasAuthenticated.current) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-atx-background">
          <div className="flex flex-col items-center gap-3">
            <svg
              className="animate-spin h-8 w-8 text-atx-primary"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="text-sm text-atx-text-muted">Memperbarui sesi...</p>
          </div>
        </div>
      )
    }
    return <Navigate to="/login" replace />
  }

  const allowedRoles = ['owner', 'manager']
  if (!allowedRoles.includes(userProfile?.role)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-atx-background">
        <div className="text-center max-w-sm px-6">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-xl font-bold text-atx-text mb-2">
            Akses Ditolak
          </h1>
          <p className="text-sm text-atx-text-muted">
            Halaman ini khusus untuk Owner dan Manager. 
            Jika kamu adalah kru dapur, silakan gunakan Mobile App Aterox.
          </p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute
