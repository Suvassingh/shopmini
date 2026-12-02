import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../src/services/firebase'
import { useAppDispatch } from '../store/hooks'
import { setAuthUser } from '../store/authSlice'

export function useAuthListener() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, user => {
      dispatch(
        setAuthUser(
          user
            ? {
                uid: user.uid,
                email: user.email,
                name: user.displayName,
                photoURL: user.photoURL,
              }
            : null,
        ),
      )
    })
    return unsub
  }, [dispatch])
}
