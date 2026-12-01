import { StyleSheet, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import DeliveryTo from '../components/DeliveryTo'
import PaymentCard from '../components/PaymentCard'
import OrderSummary from '../components/OrderSummary'
import GeneralButton from '../components/GeneralButton'
const CheckoutScreen = () => {
  return (
    <SafeAreaView style={styles.root} edges={['bottom', 'left', 'right']}>
      <View style={styles.content}>
        <DeliveryTo />
        <PaymentCard />
        <OrderSummary />
      </View>

      <View style={styles.footer}>
        <GeneralButton
          title="Place Order"
          onPress={() => {
            console.log('Pressed')
          }}
        />
      </View>
    </SafeAreaView>
  )
}

export default CheckoutScreen

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  content: {
    flex: 1,
  },
  footer: {
    paddingBottom: 10,
  },
  checkoutText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
})
