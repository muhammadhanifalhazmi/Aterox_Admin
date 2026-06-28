import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../../../firebase/config'
import { useDocument } from '../../../hooks/useFirestore'

export default function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('[useAuth] onAuthStateChanged:', user ? `uid=${user.uid}, email=${user.email}` : 'null')
      setFirebaseUser(user)
      setAuthLoading(false)
    })
    return unsubscribe
  }, [])

  const {
    data: userProfile,
    loading: profileLoading,
    error: profileError,
  } = useDocument('users', firebaseUser?.uid)

  useEffect(() => {
    if (firebaseUser && profileError) {
      console.warn('[useAuth] Gagal fetch user profile:', profileError)
    }
  }, [firebaseUser, profileError])

  useEffect(() => {
    if (!authLoading && !firebaseUser) {
      console.log('[useAuth] Tidak ada session — redirect ke login')
    }
    if (!authLoading && firebaseUser && !profileLoading) {
      console.log('[useAuth] State final — authenticated:', !!userProfile, 'role:', userProfile?.role)
    }
  }, [authLoading, firebaseUser, profileLoading, userProfile])

  return {
    firebaseUser,
    userProfile: userProfile || null,
    loading: authLoading || (!!firebaseUser && profileLoading),
    isAuthenticated: !!firebaseUser && !!userProfile,
  }
}
