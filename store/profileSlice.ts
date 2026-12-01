import { createSlice, PayloadAction } from '@reduxjs/toolkit'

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
})

export const {
  setProfileName,
  setPendingPhoto,
  saveProfilePhoto,
  discardPendingPhoto,
  clearProfilePhoto,
} = profileSlice.actions

export default profileSlice.reducer
