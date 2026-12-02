import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { useQuickLocation } from '../../store/locationSlice'
import { logoutUser } from '../../store/authSlice'
import { selectAuth } from '../../store/authSlice'
export default function ProfileScreen() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { name, photoUri } = useAppSelector(s => s.profile)
  const quickLocations = useSelector((s: RootState) => s.location.quickLocations)
  const auth = useAppSelector(selectAuth)

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <TouchableOpacity style={styles.logoutBtn} onPress={() => dispatch(logoutUser())}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
      <View style={styles.avatarWrap}>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push({ pathname: '/camera' })}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarLetter}>{name.charAt(0).toUpperCase()}</Text>
            </View>
          )}
          <View style={styles.cameraBadge}>
            <Ionicons name="camera" size={18} color="#fff" />
          </View>
        </TouchableOpacity>

        <Text style={styles.name}>{name}</Text>
        <Text>{auth?.email}</Text>
      </View>
      <Text style={styles.quick}>Your Quick Address</Text>
      {quickLocations.map(q => (
        <Pressable
          key={q.id}
          onPress={() => {
            dispatch(useQuickLocation(q.id))
            router.back()
          }}
          style={styles.quickRow}
        >
          <Text style={styles.quickLabel}>{q.label}</Text>
          <Text style={styles.quickAddress} numberOfLines={1}>
            {q.address}
          </Text>
        </Pressable>
      ))}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20 },
  avatarWrap: { alignItems: 'center', marginTop: 40 },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#e0e0e0',
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#c5fdec',
  },
  avatarLetter: { fontSize: 56, fontWeight: 'bold', color: '#0ac526' },
  cameraBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#0ac526',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 16, color: '#111' },
  subtitle: { fontSize: 13, color: 'gray', marginTop: 4 },
  actions: { marginTop: 40 },
  removeBtn: { alignItems: 'center', paddingVertical: 12 },
  removeText: { color: '#d33', fontWeight: '600' },
  quick: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#0ac526',
  },
  quickRow: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  quickLabel: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A' },
  quickAddress: { fontSize: 12, color: 'gray', marginTop: 2 },
  logout: {
    backgroundColor: 'red',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 10,
  },
  logoutBtn: {
    alignSelf: 'flex-end',
    backgroundColor: 'red',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  logoutText: {
    color: 'rgb(247, 243, 243)',
    fontWeight: '600',
  },
})
