import { Stack } from 'expo-router'
import { Provider } from 'react-redux'

import { store } from '../../store'
import { useAuthListener } from '../../hook/useAuthListner'
import { useAppSelector } from '../../store/hooks'
import { selectAuthInitialized, selectIsAuthed } from '../../store/authSlice'
import { ActivityIndicator, View } from 'react-native'
function RootNavigator() {
  useAuthListener()
  const isAuthed = useAppSelector(selectIsAuthed)
  const initialized = useAppSelector(selectAuthInitialized)

  if (!initialized) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }
  return (
    <Stack>
      <Stack.Protected guard={!isAuthed}>
        <Stack.Screen name="signin" options={{ headerShown: false }} />
        <Stack.Screen name="signup" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthed}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="details"
          options={{
            title: 'Product Details',
            headerBackTitle: 'Back',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="checkout"
          options={{
            title: 'Product Checkout',
            headerBackTitle: 'Back',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="camera"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen name="location" />
      </Stack.Protected>
    </Stack>
  )
}
export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  )
}
