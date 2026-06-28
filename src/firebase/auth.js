import {
  signInWithEmailAndPassword,
  sendSignInLinkToEmail,
  signOut as fbSignOut,
} from 'firebase/auth'
import { auth, db } from './config'
import {
  doc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'

export async function signInWithEmail(email, password) {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    return credential
  } catch (error) {
    const messages = {
      'auth/user-not-found': 'Email tidak terdaftar',
      'auth/wrong-password': 'Password salah',
      'auth/invalid-credential': 'Email atau password salah',
      'auth/invalid-email': 'Format email tidak valid',
      'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi nanti',
      'auth/user-disabled': 'Akun ini telah dinonaktifkan',
    }
    throw new Error(messages[error.code] || 'Terjadi kesalahan. Silakan coba lagi')
  }
}

export async function sendInviteEmail({ email, name, role, outletId, assignedBy }) {
  const token = crypto.randomUUID()
  const now = new Date()
  const expiredAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const appUrl = import.meta.env.VITE_APP_URL || window.location.origin
  const actionCodeSettings = {
    url: `${appUrl}/accept-invite?token=${token}`,
    handleCodeInApp: true,
  }

  await sendSignInLinkToEmail(auth, email, actionCodeSettings)

  try {
    const inviteRef = doc(db, 'pending_invites', token)

    await setDoc(inviteRef, {
      email,
      name,
      outletId,
      role: role || 'crew',
      assignedBy,
      expiredAt,
      createdAt: serverTimestamp(),
    })
  } catch (firestoreError) {
    console.error('sendInviteEmail Firestore error:', firestoreError)
    throw new Error(
      'Undangan berhasil dikirim namun gagal menyimpan data. ' +
      'Hubungi dukungan teknis.'
    )
  }

  return { success: true, token }
}

export async function signOutUser() {
  await fbSignOut(auth)
}
