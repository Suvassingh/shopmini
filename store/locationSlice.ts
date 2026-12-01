import { createSlice, PayloadAction } from '@reduxjs/toolkit'
export interface QuickLocation {
  id: string
  label: string
  latitude: number
  longitude: number
  address: string
}
interface LocationState {
  latitude: number | null
  longitude: number | null
  address: string
  quickLocations: QuickLocation[]
}

const initialState: LocationState = {
  latitude: null,
  longitude: null,
  address: 'Lahan, Siraha',
  quickLocations: [],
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
    addQuickLocation: (state, action: PayloadAction<Omit<QuickLocation, 'id'>>) => {
      state.quickLocations.push({
        ...action.payload,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      })
    },
    removeQuickLocation: (state, action: PayloadAction<string>) => {
      state.quickLocations = state.quickLocations.filter(l => l.id !== action.payload)
    },
    useQuickLocation: (state, action: PayloadAction<string>) => {
      const quick = state.quickLocations.find(l => l.id === action.payload)
      if (quick) {
        state.latitude = quick.latitude
        state.longitude = quick.longitude
        state.address = quick.address
      }
    },
    clearDeliveryLocation: state => {
      state.latitude = null
      state.longitude = null
      state.address = 'Lahan, Siraha'
    },
  },
})

export const {
  setDeliveryLocation,
  addQuickLocation,
  removeQuickLocation,
  useQuickLocation,
  clearDeliveryLocation,
} = locationSlice.actions
export default locationSlice.reducer
