import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { Product } from '../types/product';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { addToCart } from '../redux/slices/cartSlice';
import SearchBar from '../components/SearchBar';
import PriceText, { formatMoney } from '../components/PriceText';
import { deliveryDateText } from '../utils/delivery';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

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

function cap(text: string): string {
  const t = text.replace(/-/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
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

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.accordion}>
      <TouchableOpacity style={styles.accordionHead} onPress={onToggle}>
        <Text style={styles.accordionTitle}>{title}</Text>
        <Text style={styles.chevron}>{open ? '⌃' : '⌄'}</Text>
      </TouchableOpacity>
      {open ? <View style={styles.accordionBody}>{children}</View> : null}
    </View>
  );
}

export default function ProductDetailScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();

  const product = useAppSelector(state =>
    state.products.items.find(item => item.id === productId),
  );
  const allProducts = useAppSelector(state => state.products.items);
  const quantityInCart = useAppSelector(
    state =>
      state.cart.items.find(item => item.product.id === productId)?.quantity ??
      0,
  );
  const user = useAppSelector(state => state.auth.user);

  const pagerRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const [page, setPage] = useState(0);
  const [openKey, setOpenKey] = useState<string | null>('gallery');
  const [showSticky, setShowSticky] = useState(false);

  const related = useMemo(() => {
    if (!product) {
      return [];
    }
    const others = allProducts.filter(p => p.id !== product.id);
    const same = others.filter(p => p.category === product.category);
    const rest = others
      .filter(p => p.category !== product.category)
      .sort((a, b) => b.rating.rate - a.rating.rate);
    return [...same, ...rest].slice(0, 8);
  }, [allProducts, product]);

  if (!product) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <View style={styles.searchArea}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.body, styles.center]}>
          <Text style={styles.bold}>Ürün bulunamadı.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];
  const discount = discountInfo(product);
  const delivery = deliveryDateText();
  const firstName = (user?.displayName || '').trim().split(' ')[0];
  const lowStock = product.stock !== undefined && product.stock <= 10;
  const inStock = product.stock === undefined || product.stock > 0;
  const bestSeller = product.rating.rate >= 4.3;
  const toggle = (key: string) => setOpenKey(openKey === key ? null : key);

  const add = () => dispatch(addToCart(product));
  const share = () =>
    Share.share({
      message: `${product.title} - ${formatMoney(product.price)}`,
    }).catch(() => {});

  const goToImage = (index: number) => {
    pagerRef.current?.scrollTo({ x: index * width, animated: true });
    setPage(index);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.searchArea}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={8}
          style={styles.backBox}
        >
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <View style={styles.searchWrap}>
          <SearchBar />
        </View>
      </View>

      <View style={styles.body}>
        <ScrollView
          scrollEventThrottle={16}
          onScroll={e =>
            setShowSticky(e.nativeEvent.contentOffset.y > width + 200)
          }
          contentContainerStyle={showSticky ? styles.scrollPadded : undefined}
        >
          <View style={styles.padded}>
            <TouchableOpacity onPress={notAvailable}>
              <Text style={styles.storeLink}>
                {product.brand || cap(product.category)} Store'u ziyaret edin
              </Text>
            </TouchableOpacity>
            <Text style={styles.title}>{product.title}</Text>

            {bestSeller ? (
              <View style={styles.bestRow}>
                <View style={styles.bestBadge}>
                  <Text style={styles.bestBadgeText}>
                    Çok Satanlar 1. Sırada
                  </Text>
                </View>
                <Text style={styles.bestCategory} numberOfLines={1}>
                  {cap(product.category)} içinde
                </Text>
              </View>
            ) : null}
            <Text style={styles.bought}>
              Geçen ay 100 adetten fazla satın alındı
            </Text>
          </View>

          <ScrollView
            ref={pagerRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e =>
              setPage(Math.round(e.nativeEvent.contentOffset.x / width))
            }
          >
            {images.map((uri, i) => (
              <Image
                key={`${uri}-${i}`}
                source={{ uri }}
                style={{ width, height: 320 }}
                resizeMode="contain"
              />
            ))}
          </ScrollView>

          <View style={styles.dotsRow}>
            <View style={styles.dots}>
              {images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === page && styles.dotActive]}
                />
              ))}
            </View>
            <TouchableOpacity style={styles.shareButton} onPress={share}>
              <Text style={styles.shareText}>↗</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.padded}>
            {discount ? (
              <View style={styles.lowestBadge}>
                <Text style={styles.lowestText}>365 günün en düşük fiyatı</Text>
              </View>
            ) : null}

            <View style={styles.priceRow}>
              {discount ? (
                <Text style={styles.percent}>-%{discount.percent}</Text>
              ) : null}
              <PriceText amount={product.price} size={32} />
              <TouchableOpacity onPress={notAvailable} style={styles.history}>
                <Text style={styles.link}>Fiyat geçmişi</Text>
              </TouchableOpacity>
            </View>
            {discount ? (
              <Text style={styles.previous}>
                Önceki fiyat:{' '}
                <Text style={styles.strike}>
                  {formatMoney(discount.previous)}
                </Text>
              </Text>
            ) : null}
            <Text style={styles.primeBlue}>✓prime</Text>

            <Text style={styles.installment}>
              9 aya varan taksit seçenekleri{' '}
              <Text style={styles.link} onPress={notAvailable}>
                Taksitler
              </Text>
            </Text>
            <Text style={styles.deliveryLine}>
              <Text style={styles.bold}>ÜCRETSİZ</Text> teslimat{' '}
              <Text style={styles.bold}>{delivery}</Text>
            </Text>
            <TouchableOpacity style={styles.addressRow} onPress={notAvailable}>
              <Text style={styles.pin}>📍</Text>
              <Text style={styles.link}>
                {user
                  ? `Alıcı: ${firstName || 'Kullanıcı'} - Konya 42090`
                  : 'Teslimat adresini seçin'}
              </Text>
            </TouchableOpacity>

            <Text style={[styles.stockText, !inStock && styles.outOfStock]}>
              {inStock
                ? lowStock
                  ? `Yalnızca ${product.stock} adet kaldı`
                  : 'Stokta var'
                : 'Stokta yok'}
            </Text>

            <TouchableOpacity
              style={[styles.addButton, !inStock && styles.disabled]}
              onPress={add}
              disabled={!inStock}
            >
              <Text style={styles.addButtonText}>Sepete ekle</Text>
            </TouchableOpacity>
            {quantityInCart > 0 ? (
              <Text style={styles.inCart}>
                ✓ Sepetinizde {quantityInCart} adet var
              </Text>
            ) : null}

            <View style={styles.bullets}>
              <Text style={styles.bullet}>
                • Gönderen ve satan: <Text style={styles.link}>Amazon</Text>
              </Text>
              <Text style={styles.bullet}>
                •{' '}
                <Text style={styles.link} onPress={notAvailable}>
                  Teslim tarihinden sonra 14 gün içinde iade edilebilir
                </Text>
              </Text>
              <Text style={styles.bullet}>
                • Ödeme sırasında{' '}
                <Text style={styles.link} onPress={notAvailable}>
                  hediye seçenekleri
                </Text>{' '}
                mevcut
              </Text>
            </View>

            <Text style={styles.saveTitle}>Bu ürünü kaydedin</Text>
            <TouchableOpacity style={styles.listButton} onPress={notAvailable}>
              <Text style={styles.listButtonText}>Listeye Ekle</Text>
            </TouchableOpacity>

            <Text style={styles.trustTitle}>Güvenle satın alın</Text>
            <View style={styles.trustRow}>
              <View style={styles.trustItem}>
                <Text style={styles.trustIcon}>🚚</Text>
                <Text style={styles.trustText}>Amazon aracılığıyla gönderilir</Text>
              </View>
              <View style={styles.trustItem}>
                <Text style={styles.trustIcon}>🔒</Text>
                <Text style={styles.trustText}>Güvenli işlem</Text>
              </View>
            </View>
          </View>

          <View style={styles.thickDivider} />

          <View style={styles.padded}>
            <Text style={styles.sectionTitle}>Ürün detayları</Text>
          </View>
          <Accordion
            title="En çok öne çıkanlar"
            open={openKey === 'highlights'}
            onToggle={() => toggle('highlights')}
          >
            <Text style={styles.paragraph}>{product.description}</Text>
          </Accordion>
          <Accordion
            title="Ürün Özellikleri"
            open={openKey === 'features'}
            onToggle={() => toggle('features')}
          >
            <Text style={styles.paragraph}>Marka: {product.brand || '-'}</Text>
            <Text style={styles.paragraph}>Kategori: {cap(product.category)}</Text>
            <Text style={styles.paragraph}>
              Puan: {product.rating.rate} {stars(product.rating.rate)}
            </Text>
            <Text style={styles.paragraph}>
              Değerlendirme sayısı: {product.rating.count}
            </Text>
          </Accordion>
          <Accordion
            title="Ek Detaylar"
            open={openKey === 'extra'}
            onToggle={() => toggle('extra')}
          >
            <Text style={styles.paragraph}>Ürün no: {product.id}</Text>
            <Text style={styles.paragraph}>
              Stok: {product.stock !== undefined ? `${product.stock} adet` : '-'}
            </Text>
          </Accordion>
          <Accordion
            title="Ürün görseli galerisi"
            open={openKey === 'gallery'}
            onToggle={() => toggle('gallery')}
          >
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {images.map((uri, i) => (
                <TouchableOpacity key={`${uri}-${i}`} onPress={() => goToImage(i)}>
                  <Image
                    source={{ uri }}
                    style={[styles.thumb, i === page && styles.thumbActive]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Accordion>

          <View style={styles.thickDivider} />

          <View style={styles.padded}>
            <Text style={styles.sectionTitle}>Güvenlik ve ürün kaynakları</Text>
            <Text style={styles.subHeading}>Görseller ve kişiler</Text>
            <Text style={styles.linksRow}>
              <Text style={styles.link} onPress={notAvailable}>
                Güvenlik görüntüleri
              </Text>
              <Text style={styles.muted}> | </Text>
              <Text style={styles.link} onPress={notAvailable}>
                Kişiler
              </Text>
            </Text>

            <TouchableOpacity
              style={styles.sellersRow}
              onPress={notAvailable}
              activeOpacity={0.7}
            >
              <View style={styles.sellersTexts}>
                <Text style={styles.sellersTitle}>Amazon'daki diğer satıcılar</Text>
                <Text style={styles.sellersSub}>
                  Şundan itibaren Yeni durumdakileri karşılaştır (9):
                </Text>
                <View style={styles.sellersPrice}>
                  <PriceText amount={product.price} size={16} />
                  <Text style={styles.primeSmall}>  ✓prime</Text>
                </View>
              </View>
              <Text style={styles.sellersArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.reportRow} onPress={notAvailable}>
              <Text style={styles.flag}>⚑</Text>
              <Text style={styles.link}>Bu ürünle ilgili bir sorun bildirin</Text>
            </TouchableOpacity>
          </View>

          {related.length > 0 ? (
            <View style={styles.relatedBand}>
              <Text style={styles.relatedTitle}>
                Bu ürünler de ilginizi çekebilir{' '}
                <Text style={styles.sponsored}>Sponsorlu</Text>
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.relatedList}
              >
                {related.map(p => {
                  const d = discountInfo(p);
                  return (
                    <View key={p.id} style={styles.relatedCard}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.push('ProductDetail', { productId: p.id })
                        }
                      >
                        <Image
                          source={{ uri: p.image }}
                          style={styles.relatedImage}
                          resizeMode="contain"
                        />
                        <Text style={styles.relatedName} numberOfLines={3}>
                          {p.title}
                        </Text>
                      </TouchableOpacity>
                      <Text style={styles.relatedRating}>
                        {stars(p.rating.rate)}{' '}
                        <Text style={styles.relatedCount}>{p.rating.count} yorum</Text>
                      </Text>
                      {d ? (
                        <View style={styles.dealBadge}>
                          <Text style={styles.dealText}>Fırsat</Text>
                        </View>
                      ) : null}
                      <View style={styles.relatedPriceRow}>
                        {d ? <Text style={styles.percentSmall}>-%{d.percent}</Text> : null}
                        <PriceText amount={p.price} size={18} />
                      </View>
                      {d ? (
                        <Text style={styles.relatedPrev}>
                          Önceki:{' '}
                          <Text style={styles.strike}>{formatMoney(d.previous)}</Text>
                        </Text>
                      ) : null}
                      <PrimeLine date={delivery} small />
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          ) : null}
        </ScrollView>

        {showSticky ? (
          <View style={styles.stickyBar}>
            <TouchableOpacity
              style={[styles.stickyButton, !inStock && styles.disabled]}
              onPress={add}
              disabled={!inStock}
            >
              <Text style={styles.addButtonText}>Sepete Ekle</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8D9B5' },
  searchArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8D9B5',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backBox: { marginRight: 12 },
  back: { fontSize: 24, color: '#131921' },
  searchWrap: { flex: 1 },
  body: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { justifyContent: 'center', alignItems: 'center' },
  scrollPadded: { paddingBottom: 80 },
  padded: { paddingHorizontal: 12 },
  bold: { fontWeight: 'bold', color: '#131921' },
  link: { fontSize: 14, color: '#0066C0', lineHeight: 20 },
  muted: { color: '#565959' },
  strike: { textDecorationLine: 'line-through' },
  disabled: { opacity: 0.5 },

  storeLink: { fontSize: 14, color: '#0066C0', marginTop: 12 },
  title: {
    fontSize: 15,
    lineHeight: 21,
    color: '#131921',
    marginTop: 6,
  },
  bestRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  bestBadge: {
    backgroundColor: '#C45500',
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  bestBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  bestCategory: { flex: 1, fontSize: 13, color: '#0066C0' },
  bought: { fontSize: 13, color: '#131921', marginTop: 10, marginBottom: 6 },

  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dots: { flexDirection: 'row' },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C7CCD1',
    marginHorizontal: 4,
  },
  dotActive: { backgroundColor: '#131921' },
  shareButton: { position: 'absolute', right: 16 },
  shareText: { fontSize: 24, color: '#131921' },

  lowestBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 6,
  },
  lowestText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  percent: { fontSize: 26, color: '#CC0C39', marginRight: 8 },
  history: { marginLeft: 14, alignSelf: 'flex-end', paddingBottom: 4 },
  previous: { fontSize: 13, color: '#565959', marginTop: 2 },
  primeBlue: {
    color: '#00A8E1',
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginTop: 4,
  },
  primeLine: { fontSize: 13, lineHeight: 19, color: '#131921', marginTop: 4 },
  primeLineSmall: { fontSize: 12, lineHeight: 17 },
  prime: { color: '#00A8E1', fontWeight: 'bold', fontStyle: 'italic' },
  primeSmall: { color: '#00A8E1', fontWeight: 'bold', fontStyle: 'italic', fontSize: 13 },

  installment: { fontSize: 14, color: '#131921', marginTop: 16 },
  deliveryLine: { fontSize: 14, color: '#131921', marginTop: 8 },
  addressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  pin: { fontSize: 14, marginRight: 6 },
  stockText: { fontSize: 18, color: '#007600', marginTop: 14, marginBottom: 12 },
  outOfStock: { color: '#B12704' },
  addButton: {
    backgroundColor: '#FFD814',
    borderRadius: 26,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: { fontSize: 16, color: '#131921' },
  inCart: { marginTop: 8, color: '#007600', fontWeight: 'bold', textAlign: 'center' },

  bullets: { marginTop: 16 },
  bullet: { fontSize: 14, lineHeight: 22, color: '#131921', marginBottom: 6 },
  saveTitle: { fontSize: 14, fontWeight: 'bold', color: '#131921', marginTop: 14, marginBottom: 8 },
  listButton: {
    borderWidth: 1,
    borderColor: '#A2A6AC',
    borderRadius: 8,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listButtonText: { fontSize: 14, color: '#131921' },
  trustTitle: { fontSize: 16, fontWeight: 'bold', color: '#131921', marginTop: 22, marginBottom: 10 },
  trustRow: { flexDirection: 'row', marginBottom: 18 },
  trustItem: { flex: 1, flexDirection: 'row', alignItems: 'flex-start', paddingRight: 8 },
  trustIcon: { fontSize: 18, marginRight: 6 },
  trustText: { flex: 1, fontSize: 13, lineHeight: 18, color: '#0066C0' },

  thickDivider: { height: 8, backgroundColor: '#EAEDED' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#131921', marginTop: 14, marginBottom: 10 },
  accordion: { borderTopWidth: 1, borderTopColor: '#D5D9D9', marginHorizontal: 12 },
  accordionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  accordionTitle: { fontSize: 15, fontWeight: 'bold', color: '#131921' },
  chevron: { fontSize: 20, color: '#131921' },
  accordionBody: { paddingBottom: 14 },
  paragraph: { fontSize: 14, lineHeight: 21, color: '#131921', marginBottom: 4 },
  thumb: {
    width: 72,
    height: 60,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    backgroundColor: '#F3F4F6',
  },
  thumbActive: { borderColor: '#007185', borderWidth: 2 },

  subHeading: { fontSize: 14, fontWeight: 'bold', color: '#131921' },
  linksRow: { marginTop: 4, marginBottom: 12 },
  sellersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#D5D9D9',
    paddingVertical: 14,
    marginTop: 8,
  },
  sellersTexts: { flex: 1 },
  sellersTitle: { fontSize: 16, fontWeight: 'bold', color: '#131921' },
  sellersSub: { fontSize: 13, color: '#131921', marginTop: 6, marginBottom: 4 },
  sellersPrice: { flexDirection: 'row', alignItems: 'center' },
  sellersArrow: { fontSize: 28, color: '#131921' },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#D5D9D9',
    paddingVertical: 14,
    marginBottom: 6,
  },
  flag: { fontSize: 16, color: '#565959', marginRight: 8 },

  relatedBand: { backgroundColor: '#FFFFFF', paddingVertical: 12 },
  relatedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#131921',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  sponsored: { fontSize: 12, fontWeight: 'normal', color: '#565959' },
  relatedList: { paddingHorizontal: 12, paddingBottom: 90 },
  relatedCard: { width: 160, marginRight: 14 },
  relatedImage: { width: '100%', height: 140, backgroundColor: '#F3F4F6', marginBottom: 8 },
  relatedName: { fontSize: 13, lineHeight: 18, color: '#0066C0', height: 54 },
  relatedRating: { fontSize: 12, color: '#FF9900', marginTop: 4 },
  relatedCount: { color: '#0066C0' },
  dealBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 6,
  },
  dealText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  relatedPriceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  percentSmall: { fontSize: 16, color: '#CC0C39', marginRight: 6 },
  relatedPrev: { fontSize: 12, color: '#565959', marginTop: 2 },

  stickyBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
  },
  stickyButton: {
    backgroundColor: '#FFD814',
    borderRadius: 26,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});