import React from 'react';
import {
  View,
  Text,
  Image,
  Button,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  selectCartCount,
  selectCartTotal,
} from '../redux/slices/cartSlice';

export default function CartScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);

  const handleOrder = () => {
    Alert.alert(
      'Sipariş alındı',
      `${count} ürün, toplam $${total.toFixed(2)}.\n(Bu bir demo siparişidir.)`,
    );
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>Sepetiniz boş</Text>
        <Text style={styles.emptyInfo}>
          Ürün detayından "Sepete Ekle" ile ürün ekleyebilirsiniz.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => String(item.product.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle} numberOfLines={2}>
                {item.product.title}
              </Text>
              <Text style={styles.rowPrice}>${item.product.price}</Text>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() => dispatch(decreaseQuantity(item.product.id))}
                >
                  <Text style={styles.qtyButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() => dispatch(increaseQuantity(item.product.id))}
                >
                  <Text style={styles.qtyButtonText}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => dispatch(removeFromCart(item.product.id))}
                >
                  <Text style={styles.removeText}>Sil</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.summary}>Toplam ürün: {count}</Text>
        <Text style={styles.total}>Toplam: ${total.toFixed(2)}</Text>
        <Button title="Sipariş Ver" color="#FF9900" onPress={handleOrder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#131921' },
  emptyInfo: { marginTop: 8, color: '#6B7280', textAlign: 'center' },
  row: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  image: { width: 80, height: 80, marginRight: 12 },
  rowInfo: { flex: 1 },
  rowTitle: { color: '#131921', fontSize: 14 },
  rowPrice: { color: '#B12704', fontWeight: 'bold', marginTop: 4 },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: { fontSize: 18, color: '#131921' },
  qty: { marginHorizontal: 12, fontSize: 16, color: '#131921' },
  removeButton: { marginLeft: 'auto', padding: 6 },
  removeText: { color: '#B12704', fontWeight: 'bold' },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  summary: { color: '#374151' },
  total: { fontSize: 20, fontWeight: 'bold', color: '#131921', marginVertical: 8 },
});