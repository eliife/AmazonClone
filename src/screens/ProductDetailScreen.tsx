import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { addToCart } from '../redux/slices/cartSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ route }: Props) {
  const { productId } = route.params;
  const dispatch = useAppDispatch();

  const product = useAppSelector(state =>
    state.products.items.find(item => item.id === productId),
  );
  const quantityInCart = useAppSelector(
    state =>
      state.cart.items.find(item => item.product.id === productId)?.quantity ??
      0,
  );

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Ürün bulunamadı.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.category}>{product.category.replace(/-/g, ' ')}</Text>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.rating}>
        ⭐ {product.rating.rate} ({product.rating.count} değerlendirme)
      </Text>
      <Text style={styles.price}>${product.price}</Text>

      <View style={styles.buttonBox}>
        <Button
          title="Sepete Ekle"
          color="#FF9900"
          onPress={() => dispatch(addToCart(product))}
        />
      </View>
      {quantityInCart > 0 && (
        <Text style={styles.inCart}>Sepette: {quantityInCart} adet</Text>
      )}

      <Text style={styles.sectionTitle}>Açıklama</Text>
      <Text style={styles.description}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  info: { color: '#131921', fontSize: 16 },
  container: { padding: 16 },
  image: { width: '100%', height: 300, marginBottom: 16 },
  category: { color: '#6B7280', textTransform: 'capitalize', marginBottom: 4 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#131921' },
  rating: { marginTop: 8, color: '#131921' },
  price: { fontSize: 24, fontWeight: 'bold', color: '#B12704', marginTop: 8 },
  buttonBox: { marginTop: 16 },
  inCart: { marginTop: 8, textAlign: 'center', color: '#067D62', fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 16, color: '#131921' },
  description: { marginTop: 6, lineHeight: 20, color: '#374151' },
});