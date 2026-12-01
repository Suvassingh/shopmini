import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/index'
import { Modal, FlatList, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import { useQuickLocation } from '../../store/locationSlice'
const DeliveryTo = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { latitude, longitude, address } = useSelector((state: RootState) => state.location)
  const [open, setOpen] = useState(false)
  const quickLocations = useSelector((state: RootState) => state.location.quickLocations)

  return (
    <View style={styles.root}>
      <View style={styles.infoContainer}>
        <Text style={styles.deliveryTo}>Delivery To</Text>
        <Text style={styles.nameText}>Suvas</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.deliveryTo} numberOfLines={1}>
            {address}
          </Text>
          {/* {latitude !== null && longitude !== null && (
            <Text style={styles.coordsText}>
              ({latitude.toFixed(4)}, {longitude.toFixed(4)})
            </Text>
          )} */}
        </View>
      </View>
      <Pressable onPress={() => router.push({ pathname: '/location' })}>
        <Text style={styles.changeText}>Change</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <TouchableOpacity style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownTitle}>Saved Locations</Text>
            <FlatList
              data={quickLocations}
              keyExtractor={q => q.id}
              ListEmptyComponent={<Text style={styles.emptyText}>No saved locations</Text>}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.quickItem}
                  onPress={() => {
                    dispatch(useQuickLocation(item.id))
                    setOpen(false)
                  }}
                >
                  <Text style={styles.quickLabel}>{item.label}</Text>
                  <Text style={styles.quickAddress} numberOfLines={1}>
                    {item.address}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  )
}

export default DeliveryTo

const styles = StyleSheet.create({
  root: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 10,
    marginBottom: 10,
  },
  infoContainer: {
    flex: 1,
    paddingRight: 10,
  },
  deliveryTo: {
    fontSize: 14,
    color: 'gray',
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  coordsText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  changeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3a6f24',
  },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', padding: 30 },
  dropdown: { backgroundColor: '#fff', borderRadius: 10, padding: 8, maxHeight: 300 },
  quickItem: { padding: 12, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  dropdownTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  emptyText: { padding: 12, color: 'gray', textAlign: 'center' },
  quickLabel: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A' },
  quickAddress: { fontSize: 12, color: 'gray', marginTop: 2 },
})
