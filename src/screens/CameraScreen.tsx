import { CameraView, CameraType, useCameraPermissions } from 'expo-camera'
import { useRef, useState } from 'react'
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import GeneralButton from '../components/GeneralButton'
import { useRouter } from 'expo-router'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { updateProfile } from 'firebase/auth'
import { auth } from '../services/firebase'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setPendingPhoto, saveProfilePhoto, discardPendingPhoto } from '../../store/profileSlice'
export default function CameraScreen() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const pendingPhotoUri = useAppSelector(s => s.profile.pendingPhotoUri)

  const [facing, setFacing] = useState<CameraType>('back')
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [permission, requestPermission] = useCameraPermissions()

  const cameraRef = useRef<CameraView>(null)

  if (!permission) {
    return <View />
  }

  if (!permission.granted) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconCircle}>
          <Ionicons name="camera-outline" size={56} color="#0ac526" />
        </View>
        <Text style={styles.emptyTitle}>Camera Access</Text>
        <Text style={styles.emptySubtitle}>Allow camera access so we can capture your image.</Text>
        <GeneralButton onPress={requestPermission} title="Grant permission" />
      </View>
    )
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'))
  }

  async function takePicture() {
    if (!cameraRef.current) return

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      })
      if (photo?.uri) dispatch(setPendingPhoto(photo.uri))
    } catch (error) {
      console.error('Failed to take picture:', error)
    }
  }
  async function handleSave() {
    if (!pendingPhotoUri) return
    try {
      const user = auth.currentUser
      if (user) {
        const storage = getStorage()
        const res = await fetch(pendingPhotoUri)
        const blob = await res.blob()
        const storageRef = ref(storage, `profiles/${user.uid}.jpg`)
        await uploadBytes(storageRef, blob)
        const url = await getDownloadURL(storageRef)
        await updateProfile(user, { photoURL: url })
      }
      dispatch(saveProfilePhoto())
      router.back()
    } catch (e) {
      Alert.alert('Upload failed', 'Could not save your photo. Try again.')
    }
  }

  function handleCancel() {
    dispatch(discardPendingPhoto())
    router.back()
  }

  function handleRetake() {
    dispatch(setPendingPhoto(null))
  }
  if (pendingPhotoUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: pendingPhotoUri }} style={styles.camera} />

        <View style={styles.previewActions}>
          <GeneralButton title="Cancel" onPress={handleCancel} />
          <GeneralButton title="Retake" onPress={handleRetake} />
          <GeneralButton title="Save" onPress={handleSave} />
        </View>
      </View>
    )
  }
  if (photoUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.camera} />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => setPhotoUri(null)}>
            <Ionicons name="refresh" size={56} color="#0ac526" />
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Ionicons name="camera-reverse" size={56} color="#0ac526" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={takePicture}>
          <Ionicons name="camera" size={56} color="#0ac526" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingBottom: 60,
    gap: 10,
  },
  emptyIconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#e8fdf3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: 'gray',
    textAlign: 'center',
    lineHeight: 20,
  },
  previewActions: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    gap: 8,
  },
})
