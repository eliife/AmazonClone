import React from 'react';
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

const { width } = Dimensions.get('window');

const QUICK_CATEGORIES = [
  { id: 'all', title: 'Tüm Kategoriler', icon: '⊞', slug: undefined },
  { id: 'deals', title: 'Fırsatlar', icon: '🏷️', slug: undefined },
  { id: 'electronics', title: 'Elektronik', icon: '💻', slug: 'laptops' },
  { id: 'kitchen', title: 'Mutfak', icon: '🍳', slug: 'kitchen-accessories' },
  { id: 'home', title: 'Ev & Yaşam', icon: '🛋️', slug: 'home-decoration' },
  { id: 'toys', title: 'Oyuncak', icon: '🎲', slug: 'groceries' },
  { id: 'books', title: 'Kitap', icon: '📕', slug: undefined },
  { id: 'office', title: 'Ofis & Kırtasiye', icon: '✏️', slug: undefined },
];

const HERO_BANNERS = [
  {
    id: '1',
    subtitle: 'Her gün yeni fırsatlar',
    title: 'Gerçek\nindirimlerle\nlisteni tamamla!',
    badge: 'Yılın Son Fırsatları',
    date: '14-25 Aralık',
    promoTag: 'Peşin fiyatına\n9 taksit fırsatı*',
    bgColor: '#E85D04',
    image:
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=600&q=80',
    footnote: 'İndirim seçili ürünlerdedir. Detaylar: amazon.com.tr/bankakampanyalari',
  },
  {
    id: '2',
    subtitle: 'Yılın Son Fırsatları',
    title: 'Öne çıkan\nyayınevi\nfırsatları',
    badge: 'Çok Satanlar',
    date: '14-25 Aralık',
    promoTag: 'Ek indirimler',
    bgColor: '#E63946',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    footnote: 'İndirim ve ek avantajlar stoklarla sınırlıdır.',
  },
];

const CIRCLE_CATEGORIES = [
  {
    id: 'c1',
    title: 'Tüm Fırsatlar',
    image:
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=200&q=80',
    slug: undefined,
  },
  {
    id: 'c2',
    title: 'Flaş Fırsatlar',
    image:
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=200&q=80',
    slug: undefined,
  },
  {
    id: 'c3',
    title: 'Cep Telefonları',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80',
    slug: 'smartphones',
  },
  {
    id: 'c4',
    title: 'Bilgisayar',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=200&q=80',
    slug: 'laptops',
  },
  {
    id: 'c5',
    title: 'Mutfak',
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=200&q=80',
    slug: 'kitchen-accessories',
  },
  {
    id: 'c6',
    title: 'Ev ve Yaşam',
    image:
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=200&q=80',
    slug: 'home-decoration',
  },
  {
    id: 'c7',
    title: 'Oyuncak',
    image:
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=200&q=80',
    slug: undefined,
  },
];

const TOP_100_DEALS = [
  {
    id: 't1',
    title: 'Bilgisayar',
    image:
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80',
    slug: 'laptops',
  },
  {
    id: 't2',
    title: 'Mutfak',
    image:
      'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=400&q=80',
    slug: 'kitchen-accessories',
  },
  {
    id: 't3',
    title: 'Ev ve Yaşam',
    image:
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=400&q=80',
    slug: 'home-decoration',
  },
  {
    id: 't4',
    title: 'Oyuncak',
    image:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80',
    slug: undefined,
  },
];

const SELECTED_DEALS = [
  {
    id: 's1',
    discount: '-%10',
    label: '30 günün en düşük fiyatı',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=400&q=80',
    slug: 'tablets',
  },
  {
    id: 's2',
    discount: '-%7',
    label: 'Fırsat',
    image:
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80',
    slug: 'laptops',
  },
  {
    id: 's3',
    discount: '-%3',
    label: 'Fırsat',
    image:
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80',
    slug: 'laptops',
  },
  {
    id: 's4',
    discount: '-%10',
    label: '365 günün en düşük fiyatı',
    image:
      'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=400&q=80',
    slug: 'tablets',
  },
];

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const goToProducts = (categorySlug?: string) => {
    if (categorySlug) {
      navigation.navigate('Products', { category: categorySlug } as any);
    } else {
      navigation.navigate('Products');
    }
  };

  const handleLocationPress = () => {
    Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.root}>
        {/* Üst Arama ve Adres */}
        <View style={styles.headerContainer}>
          <SearchBar />

          <TouchableOpacity
            style={styles.deliveryBar}
            activeOpacity={0.8}
            onPress={handleLocationPress}
          >
            <Text style={styles.pinIcon}>📍</Text>
            <Text style={styles.deliveryText}>Alıcı: Elife - Konya 42090</Text>
            <Text style={styles.chevronDown}>⌄</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hızlı Kategori Çipleri */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipsWrapper}
            contentContainerStyle={styles.chipsContent}
          >
            {QUICK_CATEGORIES.map((item) => (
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

          {/* Hero Banner Carousel */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={width * 0.86 + 12}
            contentContainerStyle={styles.heroScrollContent}
          >
            {HERO_BANNERS.map((banner) => (
              <TouchableOpacity
                key={banner.id}
                style={[styles.heroCard, { backgroundColor: banner.bgColor }]}
                activeOpacity={0.92}
                onPress={() => goToProducts()}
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

                <Image source={{ uri: banner.image }} style={styles.heroImage} />
                <Text style={styles.heroFootnote}>{banner.footnote}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Eşit Genişlikte Alt Alta 5 Kampanya Banner'ı */}
          <View style={styles.promoStack}>
            {/* 1. Pembe: 500 TL Kupon */}
            <TouchableOpacity
              style={[styles.bannerBase, styles.couponBanner]}
              activeOpacity={0.92}
              onPress={() => goToProducts()}
            >
              <View style={styles.couponTopRow}>
                <View style={styles.couponBadgeLight}>
                  <Text style={styles.couponBadgeLightText}>
                    Mobil uygulamaya özel
                  </Text>
                </View>
                <View style={styles.couponBadgeDark}>
                  <Text style={styles.couponBadgeDarkText}>Prime’a özel</Text>
                </View>
              </View>
              <Text style={styles.couponTitle}>
                Görevleri tamamla,{'\n'}500 TL kupon kazan!
              </Text>
              <View style={styles.stepsRow}>
                <View style={styles.stepPill}>
                  <Text style={styles.stepText}>1. görev ✓</Text>
                </View>
                <View style={styles.stepConnector} />
                <View style={styles.stepPill}>
                  <Text style={styles.stepText}>2. görev ✓</Text>
                </View>
                <View style={styles.stepConnector} />
                <View style={styles.rewardPill}>
                  <Text style={styles.rewardText}>500 TL 🎁</Text>
                </View>
              </View>
              <View style={styles.darkCtaPill}>
                <Text style={styles.darkCtaText}>Hemen keşfet ▸</Text>
              </View>
            </TouchableOpacity>

            {/* 2. Mavi: Prime Çark */}
            <TouchableOpacity
              style={[styles.bannerBase, styles.spinBanner]}
              activeOpacity={0.92}
              onPress={() => goToProducts()}
            >
              <View style={styles.spinLeft}>
                <View style={styles.spinTag}>
                  <Text style={styles.spinTagText}>Prime’a özel</Text>
                </View>
                <Text style={styles.spinTitle}>
                  Prime ile çarkı çevir,{'\n'}1300TL’ye varan{'\n'}kupon kazan!
                </Text>
                <View style={styles.redCtaPill}>
                  <Text style={styles.redCtaText}>Hemen yakala</Text>
                </View>
              </View>
              <View style={styles.bannerRightSlot}>
                <View style={styles.wheelCircle}>
                  <View style={styles.wheelPointer} />
                  <Text style={styles.wheelText}>1300 TL</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* 3. Koyu Yeşil: Jacobs Kahveleri */}
            <TouchableOpacity
              style={[styles.bannerBase, styles.jacobsBanner]}
              activeOpacity={0.92}
              onPress={() => goToProducts('groceries')}
            >
              <View style={styles.jacobsLeft}>
                <View style={styles.jacobsMetaRow}>
                  <View style={styles.jacobsPill}>
                    <Text style={styles.jacobsPillText}>Yılın Son Fırsatları</Text>
                  </View>
                  <Text style={styles.jacobsDate}>14-25 Aralık</Text>
                </View>
                <Text style={styles.jacobsTitle}>Jacobs kahveleri keşfet</Text>
                <Text style={styles.jacobsBrand}>JACOBS</Text>
              </View>
              <View style={styles.bannerRightSlot}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=80',
                  }}
                  style={styles.jacobsImage}
                />
              </View>
            </TouchableOpacity>

            {/* 4. Lacivert: Alexa Hediye Banner */}
            <TouchableOpacity
              style={[styles.bannerBase, styles.alexaBanner]}
              activeOpacity={0.92}
              onPress={() => goToProducts()}
            >
              <View style={styles.alexaLeft}>
                <Text style={styles.alexaTitle}>
                  Sevdiklerinin özel{'\n'}günü mü yaklaşıyor?
                </Text>
                <Text style={styles.alexaSubtitle}>
                  Alexa’ya sor, çocukların hayallerine{'\n'}renk katacak hediyeleri keşfet
                </Text>
                <View style={styles.alexaPill}>
                  <Text style={styles.alexaPillText}>alexa ile alışveriş ▸</Text>
                </View>
              </View>
              <View style={styles.bannerRightSlot}>
                <View style={styles.giftBoxOutline}>
                  <Text style={styles.giftIcon}>🎁</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* 5. Koyu Sahne Mavi: LEGO Setleri */}
            <TouchableOpacity
              style={[styles.bannerBase, styles.legoBanner]}
              activeOpacity={0.92}
              onPress={() => goToProducts()}
            >
              <View style={styles.legoLeft}>
                <Text style={styles.legoBrandTitle}>LEGO® setlerinde</Text>
                <Text style={styles.legoMainTitle}>
                  Yılın Son Fırsatlarını Kaçırma
                </Text>
                <Text style={styles.legoCta}>Hemen Keşfet ▸</Text>
              </View>
              <View style={styles.bannerRightSlot}>
                <View style={styles.legoFrame}>
                  <Image
                    source={{
                      uri: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=300&q=80',
                    }}
                    style={styles.legoImage}
                  />
                  <View style={styles.legoBadge}>
                    <Text style={styles.legoBadgeText}>LEGO</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Kategorilerde Fırsatlar (Yuvarlak İkonlar) */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Kategorilerde fırsatlar</Text>
              <TouchableOpacity onPress={() => goToProducts()}>
                <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.circleList}
            >
              {CIRCLE_CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={styles.circleItem}
                  activeOpacity={0.85}
                  onPress={() => goToProducts(cat.slug)}
                >
                  <View style={styles.circleImageWrap}>
                    <Image
                      source={{ uri: cat.image }}
                      style={styles.circleImage}
                    />
                  </View>
                  <Text style={styles.circleLabel} numberOfLines={2}>
                    {cat.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* En iyi 100 fırsat (Mor 2x2 Grid) */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>En iyi 100 fırsat</Text>
              <TouchableOpacity onPress={() => goToProducts()}>
                <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.grid2x2}>
              {TOP_100_DEALS.map((deal) => (
                <TouchableOpacity
                  key={deal.id}
                  style={styles.purpleCardWrap}
                  activeOpacity={0.88}
                  onPress={() => goToProducts(deal.slug)}
                >
                  <View style={styles.purpleCard}>
                    <Image
                      source={{ uri: deal.image }}
                      style={styles.purpleCardImage}
                    />
                  </View>
                  <Text style={styles.purpleCardLabel}>{deal.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Senin için seçilen fırsatlar */}
          <View style={[styles.section, styles.mintSection]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Senin için seçilen fırsatlar</Text>
              <TouchableOpacity onPress={() => goToProducts()}>
                <Text style={styles.seeAllText}>Tümünü Gör ›</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.grid2x2}>
              {SELECTED_DEALS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.selectedCard}
                  activeOpacity={0.88}
                  onPress={() => goToProducts(item.slug)}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.selectedImage}
                  />
                  <View style={styles.discountRow}>
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{item.discount}</Text>
                    </View>
                    <Text style={styles.discountLabel} numberOfLines={2}>
                      {item.label}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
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
  root: {
    flex: 1,
    backgroundColor: '#F3F3F3',
  },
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
  pinIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  deliveryText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#0F1111',
  },
  chevronDown: {
    fontSize: 16,
    color: '#0F1111',
    marginTop: -4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  chipsWrapper: {
    backgroundColor: '#FF9E5E',
    paddingBottom: 10,
  },
  chipsContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
    elevation: 1,
  },
  chipIcon: {
    fontSize: 13,
    marginRight: 5,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F1111',
  },
  heroScrollContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    gap: 12,
  },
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
  heroTextCol: {
    flex: 1,
    paddingRight: 8,
  },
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
  heroPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  heroDate: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  heroImage: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  heroFootnote: {
    color: '#FFFFFF',
    fontSize: 9,
    marginTop: 6,
    opacity: 0.9,
  },

  /* Eşit Genişlikte Alt Alta Kampanya Banner'ları */
  promoStack: {
    marginTop: 12,
    width: '100%',
    alignSelf: 'stretch',
  },
  bannerBase: {
    width: '100%',
    alignSelf: 'stretch',
    borderRadius: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 118,
  },
  bannerRightSlot: {
    width: 112,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 1. 500 TL Kupon
  couponBanner: {
    backgroundColor: '#E91E8C',
    alignItems: 'center',
  },
  couponTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  couponBadgeLight: {
    backgroundColor: '#FDE047',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  couponBadgeLightText: {
    color: '#111827',
    fontSize: 10,
    fontWeight: '800',
  },
  couponBadgeDark: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  couponBadgeDarkText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  couponTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 10,
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepPill: {
    backgroundColor: '#9D174D',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#F9A8D4',
  },
  stepText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  stepConnector: {
    width: 10,
    height: 2,
    backgroundColor: '#FDE047',
  },
  rewardPill: {
    backgroundColor: '#FEF08A',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  rewardText: {
    color: '#111827',
    fontSize: 11,
    fontWeight: '900',
  },
  darkCtaPill: {
    backgroundColor: '#1E1B4B',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  darkCtaText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  // 2. Prime Çark
  spinBanner: {
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spinLeft: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  spinTag: {
    backgroundColor: '#FDE047',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  spinTagText: {
    color: '#111827',
    fontSize: 10,
    fontWeight: '800',
  },
  spinTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 22,
    marginBottom: 8,
  },
  redCtaPill: {
    backgroundColor: '#E11D48',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  redCtaText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  wheelCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FACC15',
    borderWidth: 5,
    borderColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  wheelPointer: {
    position: 'absolute',
    top: -8,
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#FFFFFF',
  },
  wheelText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '900',
  },

  // 3. Jacobs Kahveleri
  jacobsBanner: {
    backgroundColor: '#0F4C3A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  jacobsLeft: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  jacobsMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  jacobsPill: {
    backgroundColor: '#E11D48',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  jacobsPillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  jacobsDate: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  jacobsTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  jacobsBrand: {
    color: '#FDE68A',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  jacobsImage: {
    width: 112,
    height: 84,
    borderRadius: 8,
    resizeMode: 'cover',
  },

  // 4. Alexa Hediye
  alexaBanner: {
    backgroundColor: '#1E3A8A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  alexaLeft: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  alexaTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 4,
  },
  alexaSubtitle: {
    color: '#DBEAFE',
    fontSize: 11,
    lineHeight: 15,
    marginBottom: 8,
  },
  alexaPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  alexaPillText: {
    color: '#1E3A8A',
    fontSize: 11,
    fontWeight: '800',
  },
  giftBoxOutline: {
    width: 112,
    height: 84,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#93C5FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  giftIcon: {
    fontSize: 38,
  },

  // 5. LEGO Setleri
  legoBanner: {
    backgroundColor: '#0A2472',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legoLeft: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  legoBrandTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
  legoMainTitle: {
    color: '#E0E7FF',
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 21,
    marginBottom: 8,
  },
  legoCta: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  legoFrame: {
    width: 112,
    height: 84,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FDE047',
    overflow: 'hidden',
    position: 'relative',
  },
  legoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  legoBadge: {
    position: 'absolute',
    bottom: 4,
    alignSelf: 'center',
    backgroundColor: '#DC2626',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  legoBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  /* Alt Bölümler */
  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  mintSection: {
    backgroundColor: '#D4EAE1',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F1111',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#007185',
  },
  circleList: {
    gap: 14,
  },
  circleItem: {
    width: 72,
    alignItems: 'center',
  },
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
  purpleCardWrap: {
    width: (width - 36) / 2,
  },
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
    resizeMode: 'cover',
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
    resizeMode: 'cover',
    marginBottom: 8,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  discountBadge: {
    backgroundColor: '#CC0C39',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  discountLabel: {
    flex: 1,
    color: '#CC0C39',
    fontSize: 11,
    fontWeight: '700',
  },
});