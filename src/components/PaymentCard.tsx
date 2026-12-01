import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'

const PaymentCard = () => {
  return (
    <View style={styles.root}>
      <View>
        <Text style={styles.deliveryTo}>Payment</Text>
        <Text style={styles.nameText}>Cash on delivery</Text>
      </View>
      <Pressable>
        <Text style={styles.changeText}>Change</Text>
      </Pressable>
    </View>
  )
}

export default PaymentCard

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
  deliveryTo: {
    fontSize: 14,
    color: 'gray',
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  changeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3a6f24',
  },
})
