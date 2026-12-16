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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchCategories } from '../redux/slices/productSlice';

export default function CategoriesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { categories, categoriesStatus, categoriesError } = useAppSelector(
    state => state.products,
  );

  useEffect(() => {
    if (categoriesStatus === 'idle') {
      dispatch(fetchCategories());
    }
  }, [categoriesStatus, dispatch]);

  if (categoriesStatus === 'loading' || categoriesStatus === 'idle') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF9900" />
        <Text style={styles.info}>Kategoriler yükleniyor...</Text>
      </View>
    );
  }

  if (categoriesStatus === 'failed') {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Hata: {categoriesError}</Text>
        <Button
          title="Tekrar Dene"
          color="#FF9900"
          onPress={() => dispatch(fetchCategories())}
        />
      </View>
    );
  }

  return (
    <FlatList
      data={categories}
      keyExtractor={item => item}
      ListHeaderComponent={
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('Products')}
        >
          <Text style={styles.rowTitle}>Tüm Ürünler</Text>
        </TouchableOpacity>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('Products', { category: item })}
        >
          <Text style={styles.rowTitle}>{item.replace(/-/g, ' ')}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  info: { marginTop: 12, color: '#131921' },
  error: { color: '#B12704', marginBottom: 12, textAlign: 'center' },
  row: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  rowTitle: { fontSize: 16, color: '#131921', textTransform: 'capitalize' },
});