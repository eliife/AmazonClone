import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

type Props = {
  onOpenCategory: (slug?: string) => void;
};

export default function PromoBanners({ onOpenCategory }: Props) {
  return (
    <View style={styles.promoStack}>
    
      <TouchableOpacity
        style={[styles.bannerBase, styles.couponBanner]}
        activeOpacity={0.92}
        onPress={() => onOpenCategory('deals')}
      >
        <View style={styles.couponTopRow}>
          <View style={styles.couponBadgeLight}>
            <Text style={styles.couponBadgeLightText}>Mobil uygulamaya özel</Text>
          </View>
          <View style={styles.couponBadgeDark}>
            <Text style={styles.couponBadgeDarkText}>Üye ol</Text>
          </View>
        </View>
        <Text style={styles.couponTitle}>
          "Üye ol,{'\n'}ilk alışverişte kupon kazan"
        </Text>
        <View style={styles.stepsRow}>
          <View style={styles.stepPill}>
            <Text style={styles.stepText}>1. Üye ol✓</Text>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.stepPill}>
            <Text style={styles.stepText}>2. Sepete ekle✓</Text>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.rewardPill}>
            <Text style={styles.rewardText}>Kupon 🎁</Text>
          </View>
        </View>
        <View style={styles.darkCtaPill}>
          <Text style={styles.darkCtaText}>Hemen keşfet ▸</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.bannerBase, styles.spinBanner]}
        activeOpacity={0.92}
        onPress={() => onOpenCategory('deals')}
      >
        <View style={styles.spinLeft}>
          <View style={styles.spinTag}>
            <Text style={styles.spinTagText}>Yılın Son Fırsatları</Text>
          </View>
          <Text style={styles.spinTitle}>
            Süper indirimler{'\n'}seni bekliyor,{'\n'}fırsatları yakala!
          </Text>
          <View style={styles.redCtaPill}>
            <Text style={styles.redCtaText}>Hemen yakala</Text>
          </View>
        </View>
        <View style={styles.bannerRightSlot}>
          <View style={styles.wheelCircle}>
            <View style={styles.wheelPointer} />
            <Text style={styles.wheelText}>%50</Text>
          </View>
        </View>
      </TouchableOpacity>

     
      <TouchableOpacity
        style={[styles.bannerBase, styles.jacobsBanner]}
        activeOpacity={0.92}
        onPress={() => onOpenCategory('groceries')}
      >
        <View style={styles.jacobsLeft}>
          <View style={styles.jacobsMetaRow}>
            <View style={styles.jacobsPill}>
              <Text style={styles.jacobsPillText}>Yılın Son Fırsatları</Text>
            </View>
            <Text style={styles.jacobsDate}>14-25 Aralık</Text>
          </View>
          <Text style={styles.jacobsTitle}>Market'te taze fırsatları keşfet</Text>
          <Text style={styles.jacobsBrand}>Market</Text>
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

      {/* 4. Lacivert: Alexa Hediye */}
      <TouchableOpacity
        style={[styles.bannerBase, styles.alexaBanner]}
        activeOpacity={0.92}
        onPress={() => onOpenCategory('fragrances')}
      >
        <View style={styles.alexaLeft}>
          <Text style={styles.alexaTitle}>
             Günü güzelleştirecek{'\n'}bir hediye mi arıyorsun?
          </Text>
          <Text style={styles.alexaSubtitle}>
            Parfüm seçkisinde sevdiklerin için{'\n'}özel fiyatlı ürünleri keşfet
          </Text>
          <View style={styles.alexaPill}>
            <Text style={styles.alexaPillText}>parfümleri keşfet ▸</Text>
          </View>
        </View>
        <View style={styles.bannerRightSlot}>
          <View style={styles.giftBoxOutline}>
            <Text style={styles.giftIcon}>🎁</Text>
          </View>
        </View>
      </TouchableOpacity>

      
      <TouchableOpacity
        style={[styles.bannerBase, styles.legoBanner]}
        activeOpacity={0.92}
        onPress={() => onOpenCategory('laptops')}
      >
        <View style={styles.legoLeft}>
          <Text style={styles.legoBrandTitle}>Teknoloji günlerinde</Text>
          <Text style={styles.legoMainTitle}>Bilgisayar{'\n'}Fırsatlarını{'\n'}Kaçırma</Text>
          <Text style={styles.legoCta}>Hemen Keşfet ▸</Text>
        </View>
        <View style={styles.bannerRightSlot}>
          <View style={styles.legoFrame}>
            <Image
              source={{
                uri:"https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
              }}
              style={styles.legoImage}
            />
            <View style={styles.legoBadge}>
              <Text style={styles.legoBadgeText}>Laptop</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
});