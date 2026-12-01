import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/index'

const DeliveryTo = () => {
  const router = useRouter()
  const { latitude, longitude, address } = useSelector((state: RootState) => state.location)

  return (
    <View style={styles.root}>
      <View style={styles.infoContainer}>
        <Text style={styles.deliveryTo}>Delivery To</Text>
        <Text style={styles.nameText}>Suvas</Text>
        <Text style={styles.deliveryTo} numberOfLines={1}>
          {address}
        </Text>
        {latitude !== null && longitude !== null && (
          <Text style={styles.coordsText}>
            ({latitude.toFixed(4)}, {longitude.toFixed(4)})
          </Text>
        )}
      </View>
      <Pressable onPress={() => router.push({ pathname: '/location' })}>
        <Text style={styles.changeText}>Change</Text>
      </Pressable>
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
})
