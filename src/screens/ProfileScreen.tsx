import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logoutUser } from '../redux/slices/authSlice';
import { removeFavorite } from '../redux/slices/favoritesSlice';
import SearchBar from '../components/SearchBar';

const FEATURES = [
  {
    emoji: '📦',
    text: 'Sipariş durumunu kontrol edin, ürünleri takip edin, değiştirin veya iade edin',
  },
  {
    emoji: '🛍️',
    text: 'Geçmişte satın aldıklarınızı ve günlük temel ürünleri satın alın',
  },
  {
    emoji: '📝',
    text: 'Şimdi veya daha sonra istediğiniz öğelerle listeler oluşturun',
  },
];

const CHIPS = ['Siparişler', 'Tekrar Satın Alın', 'Hesap', 'Listeler'];

function notAvailable() {
  Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.');
}

function Avatar() {
  return (
    <View style={styles.avatar}>
      <View style={styles.avatarHead} />
      <View style={styles.avatarBody} />
    </View>
  );
}

function OutlineButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress: () => void;
  style?: object;
}) {
  return (
    <TouchableOpacity style={[styles.outlineButton, style]} onPress={onPress}>
      <Text style={styles.outlineText}>{label}</Text>
    </TouchableOpacity>
  );
}

function Section({
  title,
  withArrow,
  children,
}: {
  title: string;
  withArrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        activeOpacity={withArrow ? 0.6 : 1}
        onPress={withArrow ? notAvailable : undefined}
      >
        <Text style={styles.sectionTitle}>{title}</Text>
        {withArrow ? <Text style={styles.arrow}>→</Text> : null}
      </TouchableOpacity>
      {children}
    </View>
  );
}

export default function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { user, initializing } = useAppSelector(state => state.auth);
  const favorites = useAppSelector(state => state.favorites.items);

  const firstName = (user?.displayName || 'Kullanıcı').trim().split(' ')[0];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.searchArea}>
        <SearchBar />
      </View>

      <View style={styles.body}>
        <View style={styles.greetingRow}>
          <View style={styles.greetingLeft}>
            {user ? <Avatar /> : null}
            <Text style={styles.greeting}>
              {user ? `Merhaba, ${firstName}` : 'Merhaba'}
            </Text>
          </View>
          <View style={styles.rightIcons}>
            <Text style={styles.gear}>⚙️</Text>
            {user ? <Text style={styles.bell}>🔔</Text> : null}
            <Text style={styles.flag}>🇹🇷</Text>
            <Text style={styles.lang}>TR</Text>
          </View>
        </View>

        {initializing ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#FF9900" />
          </View>
        ) : user ? (
          <ScrollView contentContainerStyle={styles.loggedContent}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {CHIPS.map(chip => (
                <TouchableOpacity
                  key={chip}
                  style={styles.chip}
                  onPress={notAvailable}
                >
                  <Text style={styles.chipText}>{chip}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Section title="Siparişlerim">
              <Text style={styles.sectionText}>
                Merhaba, yeni siparişiniz yok.
              </Text>
              <OutlineButton
                label="Ana sayfaya dön"
                onPress={() => navigation.navigate('Main', { screen: 'Home' })}
              />
            </Section>

            <Section title="Tekrar Satın Al" withArrow>
              <Text style={styles.sectionText}>
                Tekrar Satın Al'da başkalarının yeniden sipariş ettiği ürünleri
                görün
              </Text>
              <OutlineButton
                label="Tekrar Satın Al sayfasını ziyaret edin"
                onPress={notAvailable}
              />
            </Section>

            <Section title="Listeler ve Kayıtlar" withArrow>
              {favorites.length === 0 ? (
                <>
                  <Text style={styles.sectionText}>
                    Hiç liste oluşturmadınız.
                  </Text>
                  <OutlineButton
                    label="Bir Liste Oluştur"
                    onPress={notAvailable}
                  />
                </>
              ) : (
                <>
                  <Text style={styles.sectionText}>
                    Favorilerim ({favorites.length})
                  </Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.favList}
                  >
                    {favorites.map(fav => {
                      const uri =
                        fav.thumbnail || fav.image || fav.images?.[0];
                      return (
                        <TouchableOpacity
                          key={fav.id}
                          style={styles.favCard}
                          activeOpacity={0.8}
                          onPress={() =>
                            navigation.navigate('ProductDetail', {
                              productId: fav.id,
                            })
                          }
                        >
                          {uri ? (
                            <Image
                              source={{ uri }}
                              style={styles.favImage}
                              resizeMode="contain"
                            />
                          ) : (
                            <View
                              style={[styles.favImage, styles.favPlaceholder]}
                            />
                          )}
                          <Text style={styles.favTitle} numberOfLines={2}>
                            {fav.title}
                          </Text>
                          <TouchableOpacity
                            onPress={() => dispatch(removeFavorite(fav.id))}
                          >
                            <Text style={styles.favRemove}>Kaldır</Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </>
              )}
            </Section>

            <Section title="Hesabım" withArrow>
              <View style={styles.buttonRow}>
                <OutlineButton
                  label="Ödemeleriniz"
                  onPress={notAvailable}
                  style={styles.rowButton}
                />
                <OutlineButton
                  label="Adres Defteri"
                  onPress={notAvailable}
                  style={styles.rowButton}
                />
                <OutlineButton
                  label="Siparişleriniz"
                  onPress={notAvailable}
                  style={styles.rowButton}
                />
              </View>
            </Section>

            <OutlineButton
              label="Çıkış yap"
              onPress={() => dispatch(logoutUser())}
              style={styles.logout}
            />
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>En iyi deneyim için oturum açın</Text>

            <TouchableOpacity
              style={[styles.button, styles.yellowButton]}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.buttonText}>Giriş yap</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.grayButton]}
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.buttonText}>Hesap oluştur</Text>
            </TouchableOpacity>

            <View style={styles.features}>
              {FEATURES.map(feature => (
                <View key={feature.emoji} style={styles.featureRow}>
                  <View style={styles.featureIcon}>
                    <Text style={styles.featureEmoji}>{feature.emoji}</Text>
                  </View>
                  <Text style={styles.featureText}>{feature.text}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </View>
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
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  greetingLeft: { flexDirection: 'row', alignItems: 'center' },
  greeting: { fontSize: 14, color: '#131921' },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#8A9099',
    marginRight: 8,
    overflow: 'hidden',
    alignItems: 'center',
  },
  avatarHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  avatarBody: {
    width: 18,
    height: 12,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    backgroundColor: '#FFFFFF',
    marginTop: 2,
  },
  rightIcons: { flexDirection: 'row', alignItems: 'center' },
  gear: { fontSize: 18, marginRight: 14 },
  bell: { fontSize: 18, marginRight: 14 },
  flag: { fontSize: 14, marginRight: 4 },
  lang: { fontSize: 13, color: '#131921' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  loggedContent: { paddingBottom: 32 },
  chips: { paddingHorizontal: 12, paddingBottom: 8 },
  chip: {
    borderWidth: 1,
    borderColor: '#BFC3C7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  chipText: { fontSize: 14, color: '#131921' },
  section: { paddingHorizontal: 12, marginTop: 18 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#131921' },
  arrow: { fontSize: 22, color: '#131921' },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#131921',
    marginBottom: 10,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#A2A6AC',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineText: { fontSize: 14, color: '#131921', textAlign: 'center' },
  buttonRow: { flexDirection: 'row' },
  rowButton: { flex: 1, marginRight: 8 },
  logout: { marginHorizontal: 12, marginTop: 28 },

  favList: { paddingBottom: 4 },
  favCard: {
    width: 120,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#FFFFFF',
  },
  favImage: { width: '100%', height: 90, marginBottom: 6 },
  favPlaceholder: { backgroundColor: '#E5E7EB', borderRadius: 4 },
  favTitle: { fontSize: 12, color: '#131921', marginBottom: 4 },
  favRemove: { fontSize: 12, color: '#007185' },

  content: { padding: 16 },
  title: {
    fontSize: 20,
    color: '#131921',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 12,
  },
  yellowButton: { backgroundColor: '#F7CF6B', borderColor: '#C9A13B' },
  grayButton: { backgroundColor: '#EDEFF0', borderColor: '#A2A6AC' },
  buttonText: { fontSize: 15, color: '#131921' },
  features: { marginTop: 24 },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureEmoji: { fontSize: 28 },
  featureText: { flex: 1, fontSize: 15, lineHeight: 22, color: '#131921' },
});