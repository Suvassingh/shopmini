import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface LocationState {
  latitude: number | null
  longitude: number | null
  address: string
}

const initialState: LocationState = {
  latitude: null,
  longitude: null,
  address: 'Lahan, Siraha',
}

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setDeliveryLocation: (
      state,
      action: PayloadAction<{
        latitude: number
        longitude: number
        address: string
      }>,
    ) => {
      state.latitude = action.payload.latitude
      state.longitude = action.payload.longitude
      state.address = action.payload.address
    },
    clearDeliveryLocation: state => {
      state.latitude = null
      state.longitude = null
      state.address = 'Lahan, Siraha'
    },
  },
})

export const { setDeliveryLocation, clearDeliveryLocation } = locationSlice.actions
export default locationSlice.reducer
