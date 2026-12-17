import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  ScrollView,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchCategories } from '../redux/slices/productSlice';

const SHORTCUTS = [
  { id: 'orders', label: 'Siparişlerim' },
  { id: 'account', label: 'Hesabım' },
  { id: 'lists', label: 'Listelerim' },
  { id: 'prime', label: 'Prime' },
];

export default function CategoriesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { categories, categoriesStatus, categoriesError } = useAppSelector(
    state => state.products,
  );

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (categoriesStatus === 'idle') {
      dispatch(fetchCategories());
    }
  }, [categoriesStatus, dispatch]);

  const handleSearchSubmit = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigation.navigate('Products', { category: trimmed });
  };

  const handleShortcutPress = (shortcut: (typeof SHORTCUTS)[number]) => {
    if (shortcut.id === 'account') {
      navigation.navigate('Main', { screen: 'Profile' });
      return;
    }

    Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.', [
      { text: 'OK' },
    ]);
  };

  if (categoriesStatus === 'loading' || categoriesStatus === 'idle') {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#FF9900" />
          <Text style={styles.info}>Kategoriler yükleniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (categoriesStatus === 'failed') {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.center}>
          <Text style={styles.error}>Hata: {categoriesError}</Text>
          <Button
            title="Tekrar Dene"
            color="#FF9900"
            onPress={() => dispatch(fetchCategories())}
          />
        </View>
      </SafeAreaView>
    );
  }

  const renderHeader = () => (
    <View>
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionTitle}>Kısayollarınız</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shortcutsRow}
        >
          {SHORTCUTS.map(shortcut => (
            <TouchableOpacity
              key={shortcut.id}
              style={styles.shortcutChip}
              activeOpacity={0.75}
              onPress={() => handleShortcutPress(shortcut)}
            >
              <Text style={styles.shortcutText}>{shortcut.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.categorySectionHeader}>
        <Text style={styles.sectionTitle}>Kategoriye göre göz atın</Text>
      </View>

      <TouchableOpacity
        style={styles.cardRow}
        activeOpacity={0.75}
        onPress={() => navigation.navigate('Products')}
      >
        <View style={styles.thumbBox}>
          <Text style={styles.thumbBadge}>TÜM</Text>
        </View>
        <Text style={styles.rowTitle}>Tüm Ürünler</Text>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.searchHeader}>
        <View style={styles.searchInner}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearchSubmit}
              placeholder="Amazon'da Ara"
              placeholderTextColor="#6E7378"
              style={styles.searchInput}
              returnKeyType="search"
            />
            <TouchableOpacity
              onPress={handleSearchSubmit}
              activeOpacity={0.7}
              style={styles.cameraBtn}
            >
              <Text style={styles.cameraIcon}>📷</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <FlatList
        data={categories}
        keyExtractor={item => item}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const formattedTitle = item.replace(/-/g, ' ');
          const badgeText = formattedTitle.slice(0, 2).toUpperCase();

          return (
            <TouchableOpacity
              style={styles.cardRow}
              activeOpacity={0.75}
              onPress={() => navigation.navigate('Products', { category: item })}
            >
              <View style={styles.thumbBox}>
                <Text style={styles.thumbBadge}>{badgeText}</Text>
              </View>
              <Text style={styles.rowTitle}>{formattedTitle}</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  info: {
    marginTop: 12,
    color: '#0F1111',
    fontSize: 14,
  },
  error: {
    color: '#B12704',
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 14,
  },
  searchHeader: {
    backgroundColor: '#FBD7A7',
  },
  searchInner: {
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#B8BDC2',
    paddingHorizontal: 14,
    height: 46,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F1111',
    paddingVertical: 0,
  },
  cameraBtn: {
    marginLeft: 10,
    paddingHorizontal: 2,
    paddingVertical: 2,
  },
  cameraIcon: {
    fontSize: 18,
  },
  sectionBlock: {
    paddingTop: 18,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F1111',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  shortcutsRow: {
    paddingHorizontal: 16,
    gap: 10,
  },
  shortcutChip: {
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
  },
  shortcutText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F1111',
  },
  categorySectionHeader: {
    marginTop: 14,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5D9D9',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    minHeight: 58,
  },
  thumbBox: {
    width: 44,
    height: 42,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  thumbBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
    letterSpacing: 0.4,
  },
  rowTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    color: '#0F1111',
    textTransform: 'capitalize',
  },
  chevron: {
    fontSize: 22,
    color: '#0F1111',
    marginLeft: 8,
    lineHeight: 24,
  },
});