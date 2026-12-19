import React, { useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import SearchBar from '../components/SearchBar';
import PromoBanners from '../components/PromoBanners';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProducts } from '../redux/slices/productSlice';
import {
  QUICK_CATEGORIES,
  HERO_BANNERS,
  CIRCLE_CATEGORIES,
  TOP_100_DEALS,
} from '../data/homeData';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const products = useAppSelector(state => state.products.items);
  const status = useAppSelector(state => state.products.status);

  const firstName = (user?.displayName || 'Kullanıcı').trim().split(' ')[0];
  const deliveryLabel = user
    ? `Alıcı: ${firstName} - Konya 42090`
    : 'Teslimat adresini seçin';

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const topDeals = useMemo(
    () =>
      [...products]
        .filter(p => (p.discountPercentage ?? 0) >= 1)
        .sort(
          (a, b) => (b.discountPercentage ?? 0) - (a.discountPercentage ?? 0),
        ),
    [products],
  );

  const imageFor = (slug?: string): string | undefined => {
    if (!slug || slug === 'categories') {
      return undefined;
    }
    if (slug === 'deals') {
      return topDeals[0]?.image;
    }
    return products.find(p => p.category === slug)?.image;
  };

  const goToProducts = (slug?: string) => {
    if (slug === 'categories') {
      navigation.navigate('Main', { screen: 'Categories' });
    } else if (slug === 'deals') {
      navigation.navigate('Products', { deals: true });
    } else if (slug) {
      navigation.navigate('Products', { category: slug });
    } else {
      navigation.navigate('Products');
    }
  };

  const handleLocationPress = () => {
    Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.');
  };

  const selectedDeals = topDeals.slice(0, 4);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.root}>
        <View style={styles.headerContainer}>
          <SearchBar />

          <TouchableOpacity
            style={styles.deliveryBar}
            activeOpacity={0.8}
            onPress={handleLocationPress}
          >
            <Text style={styles.pinIcon}>📍</Text>
            <Text style={styles.deliveryText}>{deliveryLabel}</Text>
            <Text style={styles.chevronDown}>⌄</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hızlı kategori çipleri */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipsWrapper}
            contentContainerStyle={styles.chipsContent}
          >
            {QUICK_CATEGORIES.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.chip}
                activeOpacity={0.8}
                onPress={() => goToProducts(item.slug)}
              >
                <Text style={styles.chipIcon}>{item.icon}</Text>
                <Text style={styles.chipText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Hero bannerlar */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={width * 0.86 + 12}
            contentContainerStyle={styles.heroScrollContent}
          >
            {HERO_BANNERS.map(banner => {
              const img = imageFor(banner.slug);
              return (
                <TouchableOpacity
                  key={banner.id}
                  style={[styles.heroCard, { backgroundColor: banner.bgColor }]}
                  activeOpacity={0.92}
                  onPress={() => goToProducts(banner.slug)}
                >
                  <View style={styles.heroTopRow}>
                    <View style={styles.heroTextCol}>
                      <Text style={styles.heroSubtitle}>{banner.subtitle}</Text>
                      <Text style={styles.heroTitle}>{banner.title}</Text>
                    </View>
                    <View style={styles.heroPromoBox}>
                      <Text style={styles.heroPromoText}>{banner.promoTag}</Text>
                    </View>
                  </View>

                  <View style={styles.heroBadgeRow}>
                    <View style={styles.heroPill}>
                      <Text style={styles.heroPillText}>{banner.badge}</Text>
                    </View>
                    <Text style={styles.heroDate}>{banner.date}</Text>
                  </View>

                  <View style={styles.heroImageBox}>
                    {img ? (
                      <Image source={{ uri: img }} style={styles.heroImage} />
                    ) : null}
                  </View>
                  <Text style={styles.heroFootnote}>{banner.footnote}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Alt alta 5 kampanya bannerı */}
          <PromoBanners onOpenCategory={goToProducts} />

          {/* Kategorilerde fırsatlar */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Kategorilerde fırsatlar</Text>
              <TouchableOpacity onPress={() => goToProducts('categories')}>
                <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.circleList}
            >
              {CIRCLE_CATEGORIES.map(cat => {
                const img = imageFor(cat.slug);
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={styles.circleItem}
                    activeOpacity={0.85}
                    onPress={() => goToProducts(cat.slug)}
                  >
                    <View style={styles.circleImageWrap}>
                      {img ? (
                        <Image source={{ uri: img }} style={styles.circleImage} />
                      ) : null}
                    </View>
                    <Text style={styles.circleLabel} numberOfLines={2}>
                      {cat.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* En iyi fırsatlar */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>En iyi fırsatlar</Text>
              <TouchableOpacity onPress={() => goToProducts('deals')}>
                <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.grid2x2}>
              {TOP_100_DEALS.map(deal => {
                const img = imageFor(deal.slug);
                return (
                  <TouchableOpacity
                    key={deal.id}
                    style={styles.purpleCardWrap}
                    activeOpacity={0.88}
                    onPress={() => goToProducts(deal.slug)}
                  >
                    <View style={styles.purpleCard}>
                      {img ? (
                        <Image
                          source={{ uri: img }}
                          style={styles.purpleCardImage}
                        />
                      ) : null}
                    </View>
                    <Text style={styles.purpleCardLabel}>{deal.title}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Senin için seçilen fırsatlar (gerçek indirimli ürünler) */}
          {selectedDeals.length > 0 ? (
            <View style={[styles.section, styles.mintSection]}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Senin için seçilen fırsatlar
                </Text>
                <TouchableOpacity onPress={() => goToProducts('deals')}>
                  <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.grid2x2}>
                {selectedDeals.map((item, index) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.selectedCard}
                    activeOpacity={0.88}
                    onPress={() =>
                      navigation.navigate('ProductDetail', {
                        productId: item.id,
                      })
                    }
                  >
                    <Image
                      source={{ uri: item.image }}
                      style={styles.selectedImage}
                    />
                    <View style={styles.discountRow}>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>
                          -%{Math.round(item.discountPercentage ?? 0)}
                        </Text>
                      </View>
                      <Text style={styles.discountLabel} numberOfLines={2}>
                        {index === 0 ? '30 günün en düşük fiyatı' : 'Fırsat'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FF9E5E',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  root: { flex: 1, backgroundColor: '#F3F3F3' },
  headerContainer: {
    backgroundColor: '#FF9E5E',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
  },
  deliveryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 8,
  },
  pinIcon: { fontSize: 14, marginRight: 6 },
  deliveryText: { flex: 1, fontSize: 13, fontWeight: '600', color: '#0F1111' },
  chevronDown: { fontSize: 16, color: '#0F1111', marginTop: -4 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 28 },
  chipsWrapper: { backgroundColor: '#FF9E5E', paddingBottom: 10 },
  chipsContent: { paddingHorizontal: 12, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
    elevation: 1,
  },
  chipIcon: { fontSize: 13, marginRight: 5 },
  chipText: { fontSize: 12, fontWeight: '600', color: '#0F1111' },

  heroScrollContent: { paddingHorizontal: 12, paddingTop: 10, gap: 12 },
  heroCard: {
    width: width * 0.86,
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroTextCol: { flex: 1, paddingRight: 8 },
  heroSubtitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 26,
  },
  heroPromoBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  heroPromoText: {
    color: '#9B1B6B',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    gap: 8,
  },
  heroPill: {
    backgroundColor: '#B5179E',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroPillText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  heroDate: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  heroImageBox: {
    height: 120,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    overflow: 'hidden',
  },
  heroImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  heroFootnote: { color: '#FFFFFF', fontSize: 9, marginTop: 6, opacity: 0.9 },

  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  mintSection: { backgroundColor: '#D4EAE1' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#0F1111' },
  seeAllText: { fontSize: 13, fontWeight: '600', color: '#007185' },
  circleList: { gap: 14 },
  circleItem: { width: 72, alignItems: 'center' },
  circleImageWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#D90429',
    padding: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  circleImage: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },
  circleLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0F1111',
    textAlign: 'center',
  },
  grid2x2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  purpleCardWrap: { width: (width - 36) / 2 },
  purpleCard: {
    backgroundColor: '#A01A7D',
    borderRadius: 10,
    padding: 12,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  purpleCardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    resizeMode: 'contain',
  },
  purpleCardLabel: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F1111',
  },
  selectedCard: {
    width: (width - 36) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
  },
  selectedImage: {
    width: '100%',
    height: 115,
    borderRadius: 6,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  discountRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  discountBadge: {
    backgroundColor: '#CC0C39',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  discountText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  discountLabel: {
    flex: 1,
    color: '#CC0C39',
    fontSize: 11,
    fontWeight: '700',
  },
});