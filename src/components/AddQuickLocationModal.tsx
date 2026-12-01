import { useState } from 'react'
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native'
import MapView, { Marker, MapPressEvent, UrlTile } from 'react-native-maps'
import {
  getCurrentPositionAsync,
  reverseGeocodeAsync,
  useForegroundPermissions,
  PermissionStatus,
} from 'expo-location'
import { useDispatch } from 'react-redux'
import { addQuickLocation } from '../../store/locationSlice'
import GeneralButton from './GeneralButton'

type Coords = { latitude: number; longitude: number }

type Props = {
  visible: boolean
  onClose: () => void
}

export default function AddQuickLocationModal({ visible, onClose }: Props) {
  const dispatch = useDispatch()
  const [label, setLabel] = useState('')
  const [coords, setCoords] = useState<Coords | null>(null)
  const [address, setAddress] = useState('')
  const [isFetching, setIsFetching] = useState(false)
  const [permissionInfo, requestPermission] = useForegroundPermissions()

  async function verifyPermission() {
    if (permissionInfo?.status === PermissionStatus.UNDETERMINED) {
      const res = await requestPermission()
      return res.granted
    }
    if (permissionInfo?.status === PermissionStatus.DENIED) {
      if (permissionInfo.canAskAgain) {
        const res = await requestPermission()
        return res.granted
      }
      Alert.alert('Permission needed', 'Enable location in device settings.')
      return false
    }
    return true
  }

  async function resolveAddress(c: Coords) {
    try {
      const geocode = await reverseGeocodeAsync(c)
      if (geocode.length > 0) {
        const place = geocode[0]
        const formatted = [place.street || place.name, place.city || place.subregion, place.region]
          .filter(Boolean)
          .join(', ')
        setAddress(formatted || 'Selected Location')
      } else {
        setAddress('Selected Location')
      }
    } catch {
      setAddress('Selected Location')
    }
  }

  async function useCurrentLocation() {
    const granted = await verifyPermission()
    if (!granted) return
    try {
      setIsFetching(true)
      const loc = await getCurrentPositionAsync()
      const c = { latitude: loc.coords.latitude, longitude: loc.coords.longitude }
      setCoords(c)
      await resolveAddress(c)
    } catch {
      Alert.alert('Error', 'Could not fetch location.')
    } finally {
      setIsFetching(false)
    }
  }

  async function handleMapPress(e: MapPressEvent) {
    const c = e.nativeEvent.coordinate
    setCoords(c)
    await resolveAddress(c)
  }

  function handleSave() {
    if (!label.trim()) {
      Alert.alert('Missing name', 'Please enter a name (e.g. Home, Office).')
      return
    }
    if (!coords) {
      Alert.alert('No location', 'Tap the map or use current location first.')
      return
    }
    dispatch(
      addQuickLocation({
        label: label.trim(),
        latitude: coords.latitude,
        longitude: coords.longitude,
        address: address || 'Selected Location',
      }),
    )
    setLabel('')
    setCoords(null)
    setAddress('')
    onClose()
  }

  function handleClose() {
    setLabel('')
    setCoords(null)
    setAddress('')
    onClose()
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.heading}>Add Quick Location</Text>

          <TextInput
            value={label}
            onChangeText={setLabel}
            placeholder="Name (Home, Office, Ground...)"
            style={styles.input}
          />

          <View style={styles.mapContainer}>
            {isFetching ? (
              <ActivityIndicator size="large" color="#000" />
            ) : (
              <MapView
                style={styles.map}
                mapType="none"
                initialRegion={{
                  latitude: coords?.latitude ?? 26.65,
                  longitude: coords?.longitude ?? 86.2,
                  latitudeDelta: 0.02,
                  longitudeDelta: 0.02,
                }}
                onPress={handleMapPress}
              >
                <UrlTile
                  urlTemplate="https://cartocdn.com{z}/{x}/{y}.png"
                  maximumZ={19}
                  flipY={false}
                />
                {coords && <Marker coordinate={coords} />}
              </MapView>
            )}
          </View>

          <Text style={styles.hint}>Tap the map to pick a location</Text>
          {address ? <Text style={styles.address}>{address}</Text> : null}

          <View style={styles.actions}>
            <TouchableOpacity onPress={handleClose} style={styles.cancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <GeneralButton title="Use Current" onPress={useCurrentLocation} />
            </View>
          </View>

          <View style={{ marginTop: 8 }}>
            <GeneralButton title="Save Location" onPress={handleSave} />
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    paddingBottom: 30,
  },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  mapContainer: {
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: { width: '100%', height: '100%' },
  hint: { fontSize: 12, color: 'gray', textAlign: 'center', marginTop: 6 },
  address: { fontSize: 13, fontWeight: '600', color: '#333', textAlign: 'center', marginTop: 4 },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 8 },
  cancel: { paddingVertical: 12, paddingHorizontal: 16 },
  cancelText: { color: 'gray', fontWeight: '600' },
})
