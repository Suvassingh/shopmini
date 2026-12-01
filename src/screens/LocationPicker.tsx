import { View, StyleSheet, Alert, Text, ActivityIndicator } from 'react-native'
import { useState } from 'react'
import {
  getCurrentPositionAsync,
  reverseGeocodeAsync,
  useForegroundPermissions,
  PermissionStatus,
  LocationObject,
} from 'expo-location'
import MapView, { Marker, UrlTile } from 'react-native-maps'
import { useRouter } from 'expo-router'
import { useDispatch } from 'react-redux'
import { setDeliveryLocation } from '../../store/locationSlice'
import GeneralButton from '../components/GeneralButton'

export default function LocationPicker() {
  const router = useRouter()
  const dispatch = useDispatch()

  const [locationPermissionInformation, requestPermission] = useForegroundPermissions()
  const [locationPicked, setLocationPicked] = useState<LocationObject | null>(null)
  const [readableAddress, setReadableAddress] = useState<string>('')
  const [isFetching, setIsFetching] = useState(false)

  async function verifyPermission() {
    if (locationPermissionInformation?.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission()
      return permissionResponse.granted
    }
    if (locationPermissionInformation?.status === PermissionStatus.DENIED) {
      if (locationPermissionInformation.canAskAgain) {
        const permissionResponse = await requestPermission()
        return permissionResponse.granted
      }
      Alert.alert(
        'Insufficient Permission',
        'You need to grant location permissions in your device settings to use this feature.',
      )
      return false
    }
    return true
  }

  async function getLocationHandler() {
    const hasLocation = await verifyPermission()
    if (!hasLocation) return

    try {
      setIsFetching(true)
      const location = await getCurrentPositionAsync()
      setLocationPicked(location)

      const geocode = await reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      })

      if (geocode.length > 0) {
        const place = geocode[0]
        const formatted = [place.street || place.name, place.city || place.subregion, place.region]
          .filter(Boolean)
          .join(', ')
        setReadableAddress(formatted || 'Selected Location')
      }
    } catch (error) {
      Alert.alert('Could not fetch location', 'Please try again later.')
    } finally {
      setIsFetching(false)
    }
  }

  function confirmLocationHandler() {
    if (!locationPicked) {
      Alert.alert('No Location', 'Please pick a location first.')
      return
    }

    dispatch(
      setDeliveryLocation({
        latitude: locationPicked.coords.latitude,
        longitude: locationPicked.coords.longitude,
        address: readableAddress || 'Selected Location',
      }),
    )

    router.back()
  }

  let locationPreview = <Text>No location chosen yet.</Text>

  if (isFetching) {
    locationPreview = <ActivityIndicator size="large" color="#000" />
  } else if (locationPicked) {
    const { latitude, longitude } = locationPicked.coords
    locationPreview = (
      <MapView
        style={styles.map}
        mapType="none"
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <UrlTile urlTemplate="https://cartocdn.com{z}/{x}/{y}.png" maximumZ={19} flipY={false} />
        <Marker coordinate={{ latitude, longitude }} title="Selected Location" />
      </MapView>
    )
  }

  return (
    <View>
      <View style={styles.mapPreview}>{locationPreview}</View>
      {readableAddress ? <Text style={styles.addressText}>{readableAddress}</Text> : null}
      <GeneralButton title="Use Current Location" onPress={getLocationHandler} />
      {locationPicked && (
        <View style={{ marginTop: 8 }}>
          <GeneralButton title="Confirm Location" onPress={confirmLocationHandler} />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  mapPreview: {
    width: '100%',
    height: 200,
    marginVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  addressText: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '600',
    color: '#333',
  },
})
