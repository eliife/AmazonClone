import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { Product } from '../types/product';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../redux/slices/cartSlice';
import { fetchProducts } from '../redux/slices/productSlice';
import { saveForLater, removeSaved } from '../redux/slices/savedForLaterSlice';
import SearchBar from '../components/SearchBar';
import PriceText, { formatMoney } from '../components/PriceText';
import { deliveryDateText } from '../utils/delivery';

function notAvailable() {
  Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.');
}

function discountInfo(p: Product) {
  const d = p.discountPercentage ?? 0;
  if (d < 1) {
    return null;
  }
  return { percent: Math.round(d), previous: p.price / (1 - d / 100) };
}

function stars(rate: number): string {
  const full = Math.round(rate);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function Checkbox({ checked, onPress }: { checked: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} hitSlop={8}>
      <View style={[styles.checkbox, checked && styles.checkboxOn]}>
        {checked ? <Text style={styles.checkMark}>✓</Text> : null}
      </View>
    </TouchableOpacity>
  );
}

function PrimeLine({ date, small }: { date: string; small?: boolean }) {
  return (
    <Text style={[styles.primeLine, small && styles.primeLineSmall]}>
      <Text style={styles.prime}>✓prime</Text>{' '}
      <Text style={styles.bold}>ÜCRETSİZ</Text> teslimat{' '}
      <Text style={styles.bold}>{date}</Text>
    </Text>
  );
}

export default function CartScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);
  const products = useAppSelector(state => state.products.items);
  const productsStatus = useAppSelector(state => state.products.status);
  const savedForLater = useAppSelector(state => state.savedForLater.items);
  const [deselected, setDeselected] = useState<number[]>([]);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const totalsY = useRef(0);

  const scrollToTotals = () => {
    scrollRef.current?.scrollTo({
      y: Math.max(totalsY.current - 8, 0),
      animated: true,
    });
  };

  const delivery = deliveryDateText();

  useEffect(() => {
    if (productsStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [productsStatus, dispatch]);

  const recommended = useMemo(() => {
    const inCart = new Set(items.map(i => i.product.id));
    return products
      .filter(p => !inCart.has(p.id))
      .sort((a, b) => b.rating.rate - a.rating.rate)
      .slice(0, 10);
  }, [products, items]);

  const selectedItems = items.filter(i => !deselected.includes(i.product.id));
  const selectedCount = selectedItems.reduce((sum, i) => sum + i.quantity, 0);
  const selectedTotal = selectedItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const allSelected = items.length > 0 && selectedItems.length === items.length;

  const toggleItem = (id: number) =>
    setDeselected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  const toggleAll = () =>
    setDeselected(allSelected ? items.map(i => i.product.id) : []);

  const handleSaveForLater = (product: Product) => {
    dispatch(removeFromCart(product.id));
    setDeselected(prev => prev.filter(x => x !== product.id));
    dispatch(saveForLater(product));
  };

  const handleMoveToCart = (product: Product) => {
    dispatch(removeSaved(product.id));
    dispatch(addToCart(product));
  };

  const handleRemoveSaved = (productId: number) => {
    dispatch(removeSaved(productId));
  };

  const openProduct = (id: number) =>
    navigation.navigate('ProductDetail', { productId: id });

  const renderSavedSection = () => {
    if (savedForLater.length === 0) {
      return null;
    }

    return (
      <View style={styles.savedBand}>
        <Text style={styles.savedTitle}>Sonrası için saklandı</Text>
        {savedForLater.map(p => {
          const discount = discountInfo(p);
          const outOfStock = p.stock !== undefined && p.stock <= 0;

          return (
            <View key={p.id} style={styles.savedCard}>
              <View style={styles.savedTop}>
                <TouchableOpacity onPress={() => openProduct(p.id)}>
                  <Image
                    source={{ uri: p.image }}
                    style={styles.savedImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <View style={styles.savedInfo}>
                  <TouchableOpacity onPress={() => openProduct(p.id)}>
                    <Text style={styles.savedName} numberOfLines={3}>
                      {p.title}
                    </Text>
                  </TouchableOpacity>
                  {outOfStock ? (
                    <Text style={styles.savedUnavailable}>
                      Şu anda mevcut değil.
                    </Text>
                  ) : (
                    <>
                      {discount ? (
                        <View style={styles.savedDealRow}>
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>
                              -%{discount.percent}
                            </Text>
                          </View>
                          <PriceText amount={p.price} size={20} />
                        </View>
                      ) : (
                        <View style={styles.priceRow}>
                          <PriceText amount={p.price} size={20} />
                        </View>
                      )}
                      {discount ? (
                        <Text style={styles.previous}>
                          Önceki Fiyat:{' '}
                          <Text style={styles.strike}>
                            {formatMoney(discount.previous)}
                          </Text>
                        </Text>
                      ) : null}
                      <Text style={styles.prime}>✓prime</Text>
                      <Text style={styles.savedInStock}>Stokta var</Text>
                    </>
                  )}
                </View>
              </View>

              {outOfStock ? (
                <>
                  <View style={styles.savedButtonsRow}>
                    <TouchableOpacity
                      style={styles.savedOutlineButtonFull}
                      onPress={() => openProduct(p.id)}
                    >
                      <Text style={styles.savedOutlineButtonText}>
                        Benzer ürünleri gör
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.savedOutlineButtonFull}
                    onPress={() => handleRemoveSaved(p.id)}
                  >
                    <Text style={styles.savedOutlineButtonText}>Sil</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <View style={styles.savedButtonsRow}>
                  <TouchableOpacity
                    style={styles.savedOutlineButtonHalf}
                    onPress={() => handleRemoveSaved(p.id)}
                  >
                    <Text style={styles.savedOutlineButtonText}>Sil</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.savedOutlineButtonHalf}
                    onPress={() => handleMoveToCart(p)}
                  >
                    <Text style={styles.savedOutlineButtonText}>
                      Sepete Taşı
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const renderRecommendedSection = () => {
    if (recommended.length === 0) {
      return null;
    }

    return (
      <View style={styles.recoBand}>
        <Text style={styles.recoTitle}>
          Sepetinizdeki ürünleri satın alan müşteriler şunları aldı:
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.recoList}
        >
          {recommended.map(p => (
            <View key={p.id} style={styles.recoCard}>
              <TouchableOpacity onPress={() => openProduct(p.id)}>
                <Image
                  source={{ uri: p.image }}
                  style={styles.recoImage}
                  resizeMode="contain"
                />
                <Text style={styles.recoName} numberOfLines={3}>
                  {p.title}
                </Text>
              </TouchableOpacity>
              <Text style={styles.recoRating}>
                {stars(p.rating.rate)}{' '}
                <Text style={styles.recoCount}>{p.rating.count}</Text>
              </Text>
              <PriceText amount={p.price} size={20} />
              <PrimeLine date={delivery} small />
              <TouchableOpacity
                style={styles.recoButton}
                onPress={() => dispatch(addToCart(p))}
              >
                <Text style={styles.recoButtonText}>Sepete Ekle</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  const handleOrder = () => {
    if (selectedItems.length === 0) {
      return;
    }
    Alert.alert(
      'Sipariş alındı',
      `${selectedCount} ürün, toplam ${formatMoney(selectedTotal)}.\n(Bu bir demo siparişidir.)`,
    );
    selectedItems.forEach(i => dispatch(removeFromCart(i.product.id)));
    setDeselected([]);
  };

  const shareProduct = (p: Product) => {
    Share.share({ message: `${p.title} - ${formatMoney(p.price)}` }).catch(
      () => {},
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.searchArea}>
        <SearchBar />
      </View>

      {items.length === 0 ? (
        <ScrollView style={styles.body}>
          {savedForLater.length === 0 ? (
            <>
              <View style={styles.emptyTop}>
                <View style={styles.illustration}>
                  <Text style={styles.illustrationEmoji}>🛒</Text>
                </View>
                <View style={styles.emptyTexts}>
                  <Text style={styles.emptyTitle}>
                    Amazon Klon Sepetiniz boş
                  </Text>
                </View>
              </View>

              <View style={styles.padded}>
                <TouchableOpacity
                  style={styles.yellowButton}
                  onPress={() => navigation.navigate('Products')}
                >
                  <Text style={styles.yellowButtonText}>
                    Alışverişe devam et
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.emptyTop}>
                <View style={styles.illustration}>
                  <Text style={styles.illustrationEmoji}>🛒</Text>
                </View>
                <View style={styles.emptyTexts}>
                  <Text style={styles.emptyTitle}>
                    Amazon Klon Sepetiniz boş
                  </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Products')}
                  >
                    <Text style={styles.link}>
                      Kaldığınız yerden devam edin
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {renderSavedSection()}
            </>
          )}
        </ScrollView>
      ) : (
        <ScrollView
          ref={scrollRef}
          style={styles.body}
          stickyHeaderIndices={[2]}
        >
          {/* Index 0: Toplam fiyat (scroll ile yukarı kayar) */}
          <View style={styles.topSummary}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Toplam </Text>
              <PriceText amount={selectedTotal} size={22} />
            </View>
            <TouchableOpacity onPress={scrollToTotals}>
              <Text style={styles.link}>Ayrıntıları göster</Text>
            </TouchableOpacity>
          </View>

          {/* Index 1: Teklifleri görün (scroll ile yukarı kayar) */}
          <View style={styles.offerBand}>
            <Text style={styles.offerText}>Teklifler ekstra tasarruf edin</Text>
            <TouchableOpacity onPress={notAvailable}>
              <Text style={styles.linkBold}>Teklifleri görün ›</Text>
            </TouchableOpacity>
          </View>

          {/* Index 2: Yalnızca Alışverişi Tamamla butonu scroll'da sabit kalır */}
          <View style={styles.stickyCheckoutOnly}>
            <TouchableOpacity
              style={[
                styles.yellowButton,
                selectedItems.length === 0 && styles.disabled,
              ]}
              onPress={handleOrder}
              disabled={selectedItems.length === 0}
            >
              <Text style={styles.yellowButtonText}>
                Alışverişi Tamamla ({selectedCount} ürün)
              </Text>
            </TouchableOpacity>
          </View>

          {/* Index 3: Kalan scroll içeriği */}
          <View>
            <View style={styles.padded}>
              <TouchableOpacity style={styles.selectAll} onPress={toggleAll}>
                <Text style={styles.link}>
                  {allSelected
                    ? 'Tüm ürünlerin seçimini kaldır'
                    : 'Tüm ürünleri seç'}
                </Text>
              </TouchableOpacity>
            </View>

            {items.map(item => {
              const p = item.product;
              const discount = discountInfo(p);
              const lowStock = p.stock !== undefined && p.stock <= 10;
              const checked = !deselected.includes(p.id);

              return (
                <View key={p.id} style={styles.itemBlock}>
                  <View style={styles.itemTop}>
                    <Checkbox checked={checked} onPress={() => toggleItem(p.id)} />
                    <TouchableOpacity onPress={() => openProduct(p.id)}>
                      <Image
                        source={{ uri: p.image }}
                        style={styles.itemImage}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>

                    <View style={styles.itemInfo}>
                      <Text style={styles.itemTitle} numberOfLines={3}>
                        {p.title}
                      </Text>
                      {discount ? (
                        <Text style={styles.lowest}>30 günün en düşük fiyatı</Text>
                      ) : null}
                      <View style={styles.priceRow}>
                        {discount ? (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>-%{discount.percent}</Text>
                          </View>
                        ) : null}
                        <PriceText amount={p.price} size={22} />
                      </View>
                      {discount ? (
                        <Text style={styles.previous}>
                          Önceki fiyat:{' '}
                          <Text style={styles.strike}>
                            {formatMoney(discount.previous)}
                          </Text>
                        </Text>
                      ) : null}
                      <PrimeLine date={delivery} />
                      {lowStock ? (
                        <Text style={styles.stock}>
                          Yalnızca {p.stock} adet kaldı. Hemen sipariş verin.
                        </Text>
                      ) : null}
                    </View>
                  </View>

                  <View style={styles.itemActions}>
                    <View style={styles.stepper}>
                      <TouchableOpacity
                        style={styles.stepButton}
                        onPress={() =>
                          item.quantity === 1
                            ? dispatch(removeFromCart(p.id))
                            : dispatch(decreaseQuantity(p.id))
                        }
                      >
                        <Text style={styles.stepText}>
                          {item.quantity === 1 ? '🗑️' : '−'}
                        </Text>
                      </TouchableOpacity>
                      <Text style={styles.stepQty}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.stepButton}
                        onPress={() => dispatch(increaseQuantity(p.id))}
                      >
                        <Text style={styles.stepText}>+</Text>
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                      style={styles.pill}
                      onPress={() => dispatch(removeFromCart(p.id))}
                    >
                      <Text style={styles.pillText}>Sil</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.pill}
                      onPress={() => handleSaveForLater(p)}
                    >
                      <Text style={styles.pillText}>Kaydet</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.pill}
                      onPress={() => shareProduct(p)}
                    >
                      <Text style={styles.pillText}>↗</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}

            <View
              style={styles.totals}
              onLayout={e => {
                totalsY.current = e.nativeEvent.layout.y;
              }}
            >
              <Text style={styles.vatText}>
                Sipariş Toplamlarına KDV dahildir.{' '}
                <Text style={styles.link} onPress={scrollToTotals}>
                  Detayları gör
                </Text>
              </Text>
              <View style={styles.totalsRow}>
                <Text style={styles.totalsLabel}>Ürünler:</Text>
                <Text style={styles.totalsValue}>{formatMoney(selectedTotal)}</Text>
              </View>
              <View style={styles.totalsRow}>
                <Text style={styles.totalsLabel}>Kargo ve Paketleme Ücreti:</Text>
                <Text style={styles.totalsValue}>{formatMoney(0)}</Text>
              </View>
              <View style={styles.totalsLine} />
              <View style={styles.totalsRow}>
                <Text style={styles.orderTotalLabel}>Sipariş Toplamı:</Text>
                <Text style={styles.orderTotalValue}>
                  {formatMoney(selectedTotal)}
                </Text>
              </View>
            </View>

            <View style={styles.returnBand}>
              <View style={styles.returnTexts}>
                <Text style={styles.returnTitle}>Kolayca iade edebilirsiniz</Text>
                <Text style={styles.returnSub}>
                  Milyonlarca ürün için 30 günlük iade
                </Text>
              </View>
              <View style={styles.returnIcon}>
                <Text style={styles.returnEmoji}>📦</Text>
              </View>
            </View>

            {renderSavedSection()}
            {renderRecommendedSection()}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8D9B5' },
  searchArea: {
    backgroundColor: '#F8D9B5',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  body: { flex: 1, backgroundColor: '#FFFFFF' },
  stickyCheckoutOnly: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  padded: { paddingHorizontal: 12 },
  link: { fontSize: 14, color: '#0066C0' },
  linkBold: { fontSize: 14, color: '#0066C0', fontWeight: 'bold' },
  bold: { fontWeight: 'bold' },

  emptyTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 18,
  },
  illustration: {
    width: 120,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#EAF4F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  illustrationEmoji: { fontSize: 44 },
  emptyTexts: { flex: 1 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#131921', marginBottom: 6 },
  grayBand: {
    backgroundColor: '#EAEDED',
    paddingHorizontal: 12,
    paddingTop: 22,
    paddingBottom: 14,
  },

  yellowButton: {
    backgroundColor: '#FFD814',
    borderRadius: 24,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yellowButtonText: { fontSize: 15, color: '#131921' },
  disabled: { opacity: 0.5 },

  topSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  totalRow: { flexDirection: 'row', alignItems: 'center' },
  totalLabel: { fontSize: 20, color: '#131921' },
  offerBand: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#D5D9D9',
    backgroundColor: '#FFFFFF',
  },
  offerText: { fontSize: 13, color: '#131921', flexShrink: 1, marginRight: 8 },
  selectAll: { marginTop: 14, marginBottom: 4 },

  itemBlock: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  itemTop: { flexDirection: 'row', alignItems: 'flex-start' },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: '#565959',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  checkboxOn: { backgroundColor: '#007185', borderColor: '#007185' },
  checkMark: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  itemImage: {
    width: 96,
    height: 110,
    borderRadius: 4,
    backgroundColor: '#F3F4F6',
    marginRight: 10,
  },
  itemInfo: { flex: 1 },
  itemTitle: { fontSize: 14, lineHeight: 19, color: '#131921' },
  lowest: { fontSize: 13, fontWeight: 'bold', color: '#CC0C39', marginTop: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  badge: {
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginRight: 8,
  },
  badgeText: { color: '#FFFFFF', fontSize: 13 },
  previous: { fontSize: 12, color: '#565959', marginTop: 2 },
  strike: { textDecorationLine: 'line-through' },
  primeLine: { fontSize: 13, lineHeight: 19, color: '#131921', marginTop: 4 },
  primeLineSmall: { fontSize: 12, lineHeight: 17 },
  prime: { color: '#00A8E1', fontWeight: 'bold', fontStyle: 'italic' },
  stock: { fontSize: 13, color: '#B12704', marginTop: 4 },

  itemActions: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD814',
    borderRadius: 20,
    marginRight: 8,
  },
  stepButton: {
    width: 36,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: { fontSize: 16, color: '#131921' },
  stepQty: { minWidth: 22, textAlign: 'center', fontSize: 14, color: '#131921' },
  pill: {
    borderWidth: 1,
    borderColor: '#D5D9D9',
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 36,
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  pillText: { fontSize: 14, color: '#131921' },

  totals: { padding: 12 },
  vatText: { fontSize: 14, color: '#131921', marginBottom: 10 },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 3,
  },
  totalsLabel: { fontSize: 14, color: '#131921' },
  totalsValue: { fontSize: 14, color: '#131921' },
  totalsLine: { height: 1, backgroundColor: '#D5D9D9', marginVertical: 8 },
  orderTotalLabel: { fontSize: 16, fontWeight: 'bold', color: '#131921' },
  orderTotalValue: { fontSize: 16, fontWeight: 'bold', color: '#131921' },

  returnBand: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    marginHorizontal: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  returnTexts: { flex: 1 },
  returnTitle: { fontSize: 15, fontWeight: 'bold', color: '#131921' },
  returnSub: { fontSize: 13, color: '#565959', marginTop: 4 },
  returnIcon: {
    width: 56,
    height: 44,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  returnEmoji: { fontSize: 26 },

  savedBand: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 6,
  },
  savedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#131921',
    marginBottom: 12,
  },
  savedCard: {
    marginBottom: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  savedTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  savedImage: {
    width: 110,
    height: 120,
    borderRadius: 4,
    backgroundColor: '#F3F4F6',
    marginRight: 12,
  },
  savedInfo: {
    flex: 1,
  },
  savedName: {
    fontSize: 15,
    lineHeight: 20,
    color: '#131921',
  },
  savedUnavailable: {
    fontSize: 14,
    color: '#B12704',
    marginTop: 6,
  },
  savedDealRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  savedInStock: {
    fontSize: 13,
    color: '#007600',
    marginTop: 4,
  },
  savedButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 10,
  },
  savedOutlineButtonHalf: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 20,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  savedOutlineButtonFull: {
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 20,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginTop: 10,
  },
  savedOutlineButtonText: {
    fontSize: 14,
    color: '#131921',
  },

  recoBand: { backgroundColor: '#EAEDED', marginTop: 16, paddingVertical: 14 },
  recoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#131921',
    paddingHorizontal: 12,
    marginBottom: 12,
    lineHeight: 22,
  },
  recoList: { paddingHorizontal: 12 },
  recoCard: {
    width: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 10,
    marginRight: 10,
  },
  recoImage: { width: '100%', height: 130, marginBottom: 8 },
  recoName: { fontSize: 13, lineHeight: 18, color: '#007185', height: 54 },
  recoRating: { fontSize: 12, color: '#FF9900', marginTop: 4, marginBottom: 2 },
  recoCount: { color: '#007185' },
  recoButton: {
    backgroundColor: '#FFD814',
    borderRadius: 20,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  recoButtonText: { fontSize: 13, color: '#131921' },
});