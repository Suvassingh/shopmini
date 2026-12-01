import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import GeneralButton from './GeneralButton'
import { selectCartItemCount, selectCartTotal } from '../../store/cartSlice'
import { useAppSelector } from '../../store/hooks'
import { useDispatch } from 'react-redux'
const OrderSummary = () => {
  const itemCount = useAppSelector(selectCartItemCount)
  const total = useAppSelector(selectCartTotal)

  const dispatch = useDispatch()
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Order Summary</Text>

      <View style={styles.rowSet}>
        <Text style={styles.label}>Items ({itemCount})</Text>
        <Text style={styles.boldContent}>{total.toFixed(2)}</Text>
      </View>

      <View style={styles.rowSet}>
        <Text style={styles.label}>Delivery</Text>
        <Text style={styles.boldContent}>Free</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.rowSet}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>{total.toFixed(2)}</Text>
      </View>
    </View>
  )
}

export default OrderSummary

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  rowSet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: 'gray',
  },
  boldContent: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3a6f24',
  },
})
