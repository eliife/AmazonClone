import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logoutUser } from '../redux/slices/authSlice';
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

export default function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { user, initializing } = useAppSelector(state => state.auth);

  const greeting = user ? `Merhaba, ${user.displayName || 'Kullanıcı'}` : 'Merhaba';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.searchArea}>
        <SearchBar />
      </View>

      <View style={styles.body}>
        <View style={styles.greetingRow}>
          <Text style={styles.greeting}>{greeting}</Text>
          <View style={styles.rightIcons}>
            <Text style={styles.gear}>⚙️</Text>
            <Text style={styles.flag}>🇹🇷</Text>
            <Text style={styles.lang}>TR</Text>
          </View>
        </View>

        {initializing ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#FF9900" />
          </View>
        ) : user ? (
          <View style={styles.content}>
            <Text style={styles.email}>{user.email}</Text>
            <TouchableOpacity
              style={[styles.button, styles.grayButton]}
              onPress={() => dispatch(logoutUser())}
            >
              <Text style={styles.buttonText}>Çıkış yap</Text>
            </TouchableOpacity>
          </View>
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
  greeting: { fontSize: 14, color: '#131921' },
  rightIcons: { flexDirection: 'row', alignItems: 'center' },
  gear: { fontSize: 18, marginRight: 14 },
  flag: { fontSize: 14, marginRight: 4 },
  lang: { fontSize: 13, color: '#131921' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: 16 },
  title: {
    fontSize: 20,
    color: '#131921',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  email: { textAlign: 'center', color: '#6B7280', marginVertical: 20 },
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