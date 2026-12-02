import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { loginUser, signUpUser, logoutUser, setAuthUser } from './authSlice'

interface ProfileState {
  name: string
  photoUri: string | null
  pendingPhotoUri: string | null
}

const initialState: ProfileState = {
  name: 'Suvas',
  photoUri: null,
  pendingPhotoUri: null,
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfileName: (state, action: PayloadAction<string>) => {
      state.name = action.payload
    },
    setPendingPhoto: (state, action: PayloadAction<string | null>) => {
      state.pendingPhotoUri = action.payload
    },
    saveProfilePhoto: state => {
      if (state.pendingPhotoUri) {
        state.photoUri = state.pendingPhotoUri
        state.pendingPhotoUri = null
      }
    },
    discardPendingPhoto: state => {
      state.pendingPhotoUri = null
    },
    clearProfilePhoto: state => {
      state.photoUri = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.name = action.payload.name ?? state.name
        state.photoUri = action.payload.photoURL ?? state.photoUri
      })
      .addCase(signUpUser.fulfilled, (state, action) => {
        state.name = action.payload.name ?? state.name
      })
      .addCase(setAuthUser, (state, action) => {
        if (action.payload) {
          state.name = action.payload.name ?? state.name
        } else {
          state.name = 'Guest'
          state.photoUri = null
          state.pendingPhotoUri = null
        }
      })
      .addCase(logoutUser.fulfilled, state => {
        state.photoUri = null
        state.pendingPhotoUri = null
      })
  },
})

export const {
  setProfileName,
  setPendingPhoto,
  saveProfilePhoto,
  discardPendingPhoto,
  clearProfilePhoto,
} = profileSlice.actions

export default profileSlice.reducer
