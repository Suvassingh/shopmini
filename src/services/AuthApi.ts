import { signInWithEmailAndPassword, signUpWithEmailAndPassword, signOut } from '../services/auth'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../services/firebase'

export interface LoginRequest {
  email: string
  password: string
}
export type SignUpRequest = {
  email: string
  password: string
  name: string
}
export interface LoginResponse {
  uid: string
  email: string | null
  name: string | null
  photoURL: string | null
}
function toLoginResponse(user: {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
}): LoginResponse {
  return {
    uid: user.uid,
    email: user.email,
    name: user.displayName,
    photoURL: user.photoURL,
  }
}

export async function login(body: LoginRequest): Promise<LoginResponse> {
  const user = await signInWithEmailAndPassword(body.email, body.password)
  if (!user) throw new Error('Invalid credentials')
  return toLoginResponse(user)
}

export async function signUp(body: SignUpRequest): Promise<LoginResponse> {
  const user = await signUpWithEmailAndPassword(body.email, body.password, body.name)
  if (!user) throw new Error('Could not create account')
  return toLoginResponse(user)
}

export async function logout(): Promise<void> {
  await signOut()
}

export async function fetchUserProfile(uid: string): Promise<LoginResponse | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  const d = snap.data() as { name?: string; email?: string }
  return {
    uid,
    email: d.email ?? null,
    name: d.name ?? null,
    photoURL: null,
  }
}
