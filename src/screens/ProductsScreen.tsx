import React, { useEffect } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchProducts } from '../redux/slices/productSlice';
import {
  addToCart,
  removeFromCart,
  decreaseQuantity,
} from '../redux/slices/cartSlice';
import { toggleFavorite } from '../redux/slices/favoritesSlice';
import SearchBar from '../components/SearchBar';

type Props = NativeStackScreenProps<RootStackParamList, 'Products'>;

function formatPriceParts(price: number) {
  const safePrice = Number.isFinite(price) ? price : 0;
  const fixed = safePrice.toFixed(2);
  const [wholeRaw, cents] = fixed.split('.');
  const wholeFormatted = wholeRaw.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return { wholeFormatted, cents };
}

function renderStars(rating = 4.2) {
  const rounded = Math.round(rating);
  return (
    '★'.repeat(Math.max(0, Math.min(5, rounded))) +
    '☆'.repeat(Math.max(0, 5 - Math.min(5, rounded)))
  );
}

export default function ProductsScreen({ navigation, route }: Props) {
  const category = route.params?.category;
  const deals = route.params?.deals;
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector(state => state.products);
  const cartItems = useAppSelector(state => state.cart.items);
  const favoriteItems = useAppSelector(state => state.favorites.items);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleToggleFavorite = (product: (typeof items)[number]) => {
    const media = product as {
      image?: string;
      thumbnail?: string;
      images?: string[];
      brand?: string;
    };
    dispatch(
      toggleFavorite({
        id: product.id,
        title: product.title,
        price: product.price,
        category: product.category,
        brand: media.brand,
        thumbnail: media.thumbnail,
        image: media.image,
        images: media.images,
      }),
    );
  };

  const handleAddToCart = (product: (typeof items)[number]) => {
    dispatch(addToCart(product));
  };

  const handleDecrementOrRemove = (productId: number, currentQuantity: number) => {
    if (currentQuantity <= 1) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(decreaseQuantity(productId));
    }
  };

  if (status === 'loading' || status === 'idle') {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#FF9900" />
          <Text style={styles.info}>Ürünler yükleniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (status === 'failed') {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.center}>
          <Text style={styles.error}>Hata: {error}</Text>
          <Button
            title="Tekrar Dene"
            color="#FF9900"
            onPress={() => dispatch(fetchProducts())}
          />
        </View>
      </SafeAreaView>
    );
  }

    const visibleItems = deals
    ? items
        .filter(item => (item.discountPercentage ?? 0) >= 10)
        .sort(
          (a, b) => (b.discountPercentage ?? 0) - (a.discountPercentage ?? 0),
        )
    : category
    ? items.filter(item => item.category === category)
    : items;

  const headerText = deals
    ? `Fırsatlar: ${visibleItems.length} ürün`
    : category
    ? `${category.replace(/-/g, ' ')}: ${visibleItems.length} ürün`
    : `${visibleItems.length} ürün`;

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.topHeader}>
        <View style={styles.topHeaderRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            style={styles.backBtn}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={styles.searchBarWrapper}>
            <SearchBar />
          </View>
        </View>
      </SafeAreaView>

      <FlatList
        data={visibleItems}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.header}>{headerText}</Text>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Bu kategoride ürün bulunamadı.</Text>
        }
        renderItem={({ item }) => {
          const { wholeFormatted, cents } = formatPriceParts(item.price);
          const previousPrice = formatPriceParts(item.price * 1.15);
          const isFav = favoriteItems.some(fav => fav.id === item.id);
          const matchedCartItem = cartItems.find(
            cartItem => cartItem.product.id === item.id,
          );
          const quantityInCart = matchedCartItem ? matchedCartItem.quantity : 0;

          const ratingValue =
            typeof (item as { rating?: { rate?: number } }).rating?.rate ===
            'number'
              ? (item as { rating: { rate: number } }).rating.rate
              : 4.0;
          const ratingCount =
            typeof (item as { rating?: { count?: number } }).rating?.count ===
            'number'
              ? (item as { rating: { count: number } }).rating.count
              : 2;
          const productWithMedia = item as {
            image?: string;
            thumbnail?: string;
            images?: string[];
            brand?: string;
          };
          const imageUri =
            productWithMedia.thumbnail ||
            productWithMedia.image ||
            productWithMedia.images?.[0];

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: item.id })
              }
            >
              <View style={styles.leftColumn}>
                {imageUri ? (
                  <Image
                    source={{ uri: imageUri }}
                    style={styles.productImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.placeholderText}>Görsel</Text>
                  </View>
                )}

                <TouchableOpacity
                  style={styles.heartBtn}
                  activeOpacity={0.75}
                  onPress={() => handleToggleFavorite(item)}
                >
                  <Text style={[styles.heartIcon, isFav && styles.heartActive]}>
                    {isFav ? '♥' : '♡'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.rightColumn}>
                <Text style={styles.sponsoredText}>Sponsorlu</Text>

                <Text style={styles.brandText} numberOfLines={1}>
                  {productWithMedia.brand ||
                    (item.category ? item.category.replace(/-/g, ' ') : 'Marka')}
                </Text>

                <Text style={styles.titleText} numberOfLines={3}>
                  {item.title}
                </Text>

                <View style={styles.ratingRow}>
                  <Text style={styles.ratingNum}>
                    {ratingValue.toFixed(1).replace('.', ',')}
                  </Text>
                  <Text style={styles.starsText}>
                    {renderStars(ratingValue)}
                  </Text>
                  <Text style={styles.ratingCount}>({ratingCount})</Text>
                </View>

                <View style={styles.dealBadge}>
                  <Text style={styles.dealBadgeText}>Fırsat</Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceWhole}>{wholeFormatted}</Text>
                  <Text style={styles.priceCents}>{cents}</Text>
                  <Text style={styles.currencyText}> TL</Text>
                </View>

                <Text style={styles.oldPriceText}>
                  Önceki: {previousPrice.wholeFormatted},{previousPrice.cents} TL
                </Text>

                <Text style={styles.promoText}>
                  İlk mobil alışverişte 250,00 TL indirim
                </Text>

                <View style={styles.primeRow}>
                  <Text style={styles.primeCheck}>✓</Text>
                  <Text style={styles.primeLabel}>prime</Text>
                </View>

                <Text style={styles.deliveryText}>
                  ÜCRETSİZ teslimat{' '}
                  <Text style={styles.deliveryBold}>21 Ara Pzt</Text>
                </Text>

                {quantityInCart > 0 ? (
                  <View style={styles.cartStepperBtn}>
                    <TouchableOpacity
                      onPress={() =>
                        handleDecrementOrRemove(item.id, quantityInCart)
                      }
                      activeOpacity={0.7}
                      style={styles.stepperSideBtn}
                    >
                      <Text style={styles.trashIcon}>🗑</Text>
                    </TouchableOpacity>

                    <Text style={styles.cartQtyLabel}>
                      {quantityInCart} ürün sepette
                    </Text>

                    <TouchableOpacity
                      onPress={() => handleAddToCart(item)}
                      activeOpacity={0.7}
                      style={styles.stepperSideBtn}
                    >
                      <Text style={styles.plusIcon}>+</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.addToCartBtn}
                    activeOpacity={0.8}
                    onPress={() => handleAddToCart(item)}
                  >
                    <Text style={styles.addToCartText}>Sepete ekle</Text>
                  </TouchableOpacity>
                )}
              </View>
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  info: {
    marginTop: 12,
    color: '#131921',
  },
  error: {
    color: '#B12704',
    marginBottom: 12,
    textAlign: 'center',
  },
  topHeader: {
    backgroundColor: '#F3CFA0',
  },
  topHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  backBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
  },
  backIcon: {
    fontSize: 22,
    color: '#0F1111',
    fontWeight: '500',
  },
  searchBarWrapper: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 8,
    fontWeight: 'bold',
    color: '#131921',
    textTransform: 'capitalize',
  },
  empty: {
    padding: 24,
    textAlign: 'center',
    color: '#6B7280',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#F6F7F7',
    marginHorizontal: 10,
    marginBottom: 12,
    borderRadius: 6,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  leftColumn: {
    width: 125,
    marginRight: 14,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productImage: {
    width: '100%',
    height: 165,
    borderRadius: 4,
  },
  imagePlaceholder: {
    width: '100%',
    height: 165,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#6B7280',
    fontSize: 12,
  },
  heartBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5D9D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  heartIcon: {
    fontSize: 19,
    color: '#0F1111',
    lineHeight: 21,
  },
  heartActive: {
    color: '#CC0C39',
  },
  rightColumn: {
    flex: 1,
  },
  sponsoredText: {
    fontSize: 12,
    color: '#565959',
    marginBottom: 3,
  },
  brandText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F1111',
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  titleText: {
    fontSize: 14,
    lineHeight: 19,
    color: '#0F1111',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingNum: {
    fontSize: 13,
    color: '#0F1111',
    marginRight: 4,
  },
  starsText: {
    fontSize: 14,
    color: '#E77600',
    marginRight: 4,
  },
  ratingCount: {
    fontSize: 13,
    color: '#007185',
  },
  dealBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginBottom: 8,
  },
  dealBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  priceWhole: {
    fontSize: 22,
    fontWeight: '600',
    color: '#0F1111',
    lineHeight: 26,
  },
  priceCents: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F1111',
    lineHeight: 16,
    marginTop: 2,
    marginLeft: 1,
  },
  currencyText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0F1111',
    lineHeight: 16,
    marginTop: 2,
  },
  oldPriceText: {
    fontSize: 12,
    color: '#565959',
    textDecorationLine: 'line-through',
    marginBottom: 3,
  },
  promoText: {
    fontSize: 12,
    color: '#374151',
    marginBottom: 4,
  },
  primeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  primeCheck: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E77600',
    marginRight: 2,
  },
  primeLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#00A8E1',
    letterSpacing: -0.3,
  },
  deliveryText: {
    fontSize: 12,
    color: '#0F1111',
    marginBottom: 10,
  },
  deliveryBold: {
    fontWeight: '700',
  },
  addToCartBtn: {
    backgroundColor: '#FFD814',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F1111',
  },
  cartStepperBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFD814',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  stepperSideBtn: {
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  trashIcon: {
    fontSize: 14,
    color: '#0F1111',
  },
  cartQtyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F1111',
  },
  plusIcon: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F1111',
    lineHeight: 20,
  },
});