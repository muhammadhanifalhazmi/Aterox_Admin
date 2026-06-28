import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import LoginForm from '../components/LoginForm'

function LoginPage() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-atx-background">
        <svg className="animate-spin h-8 w-8 text-atx-primary" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen bg-atx-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl border border-atx-border shadow-sm p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-atx-primary tracking-tight">
              ATEROX.
            </h1>
            <p className="text-sm text-atx-text-muted mt-2">
              Web Admin — Khusus Owner & Manager
            </p>
          </div>

          <LoginForm />
        </div>

        <p className="text-center text-xs text-atx-text-muted mt-6">
          &copy; {new Date().getFullYear()} Aterox. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default LoginPage
