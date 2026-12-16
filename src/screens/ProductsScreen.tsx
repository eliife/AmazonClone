import React, { useEffect } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProducts } from '../redux/slices/productSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Products'>;

export default function ProductsScreen({ navigation, route }: Props) {
  const category = route.params?.category;
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector(state => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading' || status === 'idle') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF9900" />
        <Text style={styles.info}>Ürünler yükleniyor...</Text>
      </View>
    );
  }

  if (status === 'failed') {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Hata: {error}</Text>
        <Button
          title="Tekrar Dene"
          color="#FF9900"
          onPress={() => dispatch(fetchProducts())}
        />
      </View>
    );
  }

  const visibleItems = category
    ? items.filter(item => item.category === category)
    : items;

  const headerText = category
    ? `${category.replace(/-/g, ' ')}: ${visibleItems.length} ürün`
    : `${visibleItems.length} ürün`;

  return (
    <FlatList
      data={visibleItems}
      keyExtractor={item => String(item.id)}
      ListHeaderComponent={
        <Text style={styles.header}>{headerText}</Text>
      }
      ListEmptyComponent={
        <Text style={styles.empty}>Bu kategoride ürün bulunamadı.</Text>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.row}
          onPress={() =>
            navigation.navigate('ProductDetail', { productId: item.id })
          }
        >
          <Text style={styles.rowTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.rowPrice}>${item.price}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  info: { marginTop: 12, color: '#131921' },
  error: { color: '#B12704', marginBottom: 12, textAlign: 'center' },
  header: {
    padding: 12,
    fontWeight: 'bold',
    color: '#131921',
    textTransform: 'capitalize',
  },
  empty: { padding: 24, textAlign: 'center', color: '#6B7280' },
  row: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  rowTitle: { color: '#131921', fontSize: 15 },
  rowPrice: { color: '#B12704', fontWeight: 'bold', marginTop: 4 },
});