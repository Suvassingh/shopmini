
import {
  signInWithEmailAndPassword as firebaseSignIn,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { auth, db } from './firebase'
import { doc, setDoc } from 'firebase/firestore'

function friendlyMessage(code?: string, fallback = 'Something went wrong'): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'That email address is already in use.'
    case 'auth/invalid-email':
      return 'That email address is invalid.'
    case 'auth/user-not-found':
      return 'No user found with this email address.'
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.'
    case 'auth/weak-password':
      return 'Password is too weak (min 6 characters).'
    case 'auth/network-request-failed':
      return 'Network error. Check your connection.'
    default:
      return fallback
  }
}

export async function signUpWithEmailAndPassword(
  email: string,
  password: string,
  name: string,
): Promise<User> {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    const user = cred.user
    await updateProfile(user, { displayName: name })
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      name,
      email,
      createdAt: new Date(),
    })
    return user
  } catch (e: any) {
    throw new Error(friendlyMessage(e?.code, e?.message))
  }
}

export async function signInWithEmailAndPassword(email: string, password: string): Promise<User> {
  try {
    const cred = await firebaseSignIn(auth, email, password)
    return cred.user
  } catch (e: any) {
    throw new Error(friendlyMessage(e?.code, e?.message))
  }
}

export async function signOut(): Promise<void> {
  try {
    await firebaseSignOut(auth)
  } catch (e: any) {
    throw new Error(friendlyMessage(e?.code, e?.message))
  }
}
