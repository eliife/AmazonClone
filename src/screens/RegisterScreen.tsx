import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearAuthError, registerUser } from '../redux/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector(state => state.auth);

  const initialEmail = route.params?.email ?? '';
  const [step, setStep] = useState<'details' | 'password'>('details');
  const [email, setEmail] = useState(initialEmail);
  const [name, setName] = useState('');
  const [promo, setPromo] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigation.goBack();
    }
  }, [user, navigation]);

  const handleContinue = () => {
    const trimmed = email.trim();
    if (!trimmed.includes('@') || !trimmed.includes('.')) {
      setLocalError('Geçerli bir e-posta adresi girin.');
      return;
    }
    if (!name.trim()) {
      setLocalError('Adınızı ve soyadınızı girin.');
      return;
    }
    setLocalError(null);
    dispatch(clearAuthError());
    setStep('password');
  };

  const handleRegister = () => {
    if (password.length < 6) {
      setLocalError('Şifre en az 6 karakter olmalı.');
      return;
    }
    if (password !== confirm) {
      setLocalError('Şifreler eşleşmiyor.');
      return;
    }
    setLocalError(null);
    dispatch(registerUser({ name, email, password }));
  };

  const goToLogin = () => navigation.replace('Login');
  const shownError = localError ?? error;
  const loading = status === 'loading';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerLeft}
          onPress={() =>
            step === 'password' ? setStep('details') : navigation.goBack()
          }
        >
          <Text style={step === 'password' ? styles.backArrow : styles.cancelText}>
            {step === 'password' ? '←' : 'İptal Et'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Amazon.com.tr</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Hesap oluşturun</Text>

        <View style={styles.card}>
          <Text style={styles.label}>E-posta</Text>
          {initialEmail && step === 'details' ? (
            <View style={styles.emailRow}>
              <Text style={styles.emailText} numberOfLines={1}>
                {email}
              </Text>
              <TouchableOpacity onPress={goToLogin}>
                <Text style={styles.link}>Değiştir</Text>
              </TouchableOpacity>
            </View>
          ) : step === 'details' ? (
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          ) : (
            <Text style={[styles.emailText, styles.emailPlain]} numberOfLines={1}>
              {email.trim()}
            </Text>
          )}

          {step === 'details' ? (
            <>
              <Text style={[styles.label, styles.labelSpaced]}>Adı ve soyadı</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />

              <TouchableOpacity
                style={styles.checkRow}
                activeOpacity={0.7}
                onPress={() => setPromo(!promo)}
              >
                <View style={[styles.checkbox, promo && styles.checkboxOn]}>
                  {promo ? <Text style={styles.checkMark}>✓</Text> : null}
                </View>
                <Text style={styles.checkText}>
                  Amazon'dan teklif ve promosyonlar da dahil olmak üzere her
                  türlü ticari elektronik iletişim almayı ve bu kapsamda kişisel
                  verilerimin işlenmesini kabul ediyorum.
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={[styles.label, styles.labelSpaced]}>Şifre</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="En az 6 karakter"
                placeholderTextColor="#6B7280"
                secureTextEntry
                autoCapitalize="none"
                autoFocus
              />
              <Text style={[styles.label, styles.labelSpaced]}>Şifreyi tekrar girin</Text>
              <TextInput
                style={styles.input}
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                autoCapitalize="none"
              />
            </>
          )}

          {shownError ? <Text style={styles.error}>{shownError}</Text> : null}

          {loading ? (
            <ActivityIndicator size="large" color="#F0B400" style={styles.loading} />
          ) : (
            <TouchableOpacity
              style={styles.button}
              onPress={step === 'details' ? handleContinue : handleRegister}
            >
              <Text style={styles.buttonText}>
                {step === 'details' ? 'Devam Et' : 'Hesap oluştur'}
              </Text>
            </TouchableOpacity>
          )}

          <View style={styles.divider} />
          <Text style={styles.subtitle}>Zaten müşteri misiniz?</Text>
          <TouchableOpacity onPress={goToLogin}>
            <Text style={styles.link}>Bunun yerine giriş yapın</Text>
          </TouchableOpacity>

          <Text style={styles.terms}>
            Bir hesap oluşturduğunuzda, Amazon'un{' '}
            <Text style={styles.link}>Kullanım ve Satış Koşulları</Text>'nı kabul
            etmiş olursunuz. Daha fazla bilgi için{' '}
            <Text style={styles.link}>Gizlilik Bildirimi</Text>,{' '}
            <Text style={styles.link}>Çerez Bildirimi</Text> ve{' '}
            <Text style={styles.link}>İlgi Alanına Dayalı Tanıtımları</Text>{' '}
            inceleyebilirsiniz.
          </Text>
        </View>

        <View style={styles.footerDivider} />
        <Text style={styles.footer}>© 1996-2026, Amazon.com, Inc. ya da bağlı şirketleri</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#EBC99A' },
  header: {
    height: 48,
    backgroundColor: '#EBC99A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerLeft: {
    position: 'absolute',
    left: 16,
    height: 48,
    justifyContent: 'center',
    zIndex: 1,
  },
  backArrow: { fontSize: 24, color: '#131921' },
  cancelText: { fontSize: 14, color: '#131921' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#131921' },
  body: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 12 },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#131921',
    marginTop: 8,
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#D5D9D9',
    borderRadius: 8,
    padding: 16,
  },
  label: { fontSize: 14, fontWeight: 'bold', color: '#131921', marginBottom: 6 },
  labelSpaced: { marginTop: 14 },
  emailRow: { flexDirection: 'row', alignItems: 'center' },
  emailText: { fontSize: 14, color: '#131921', marginRight: 8, flexShrink: 1 },
  emailPlain: { marginRight: 0 },
  input: {
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 8,
    height: 44,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#131921',
  },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 16 },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#565959',
    borderRadius: 3,
    marginRight: 10,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxOn: { backgroundColor: '#007185', borderColor: '#007185' },
  checkMark: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  checkText: { flex: 1, fontSize: 14, lineHeight: 20, color: '#131921' },
  error: { color: '#C40000', marginTop: 12 },
  button: {
    backgroundColor: '#F8D84A',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: { fontSize: 15, color: '#131921' },
  loading: { height: 48, marginTop: 18 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 18 },
  subtitle: { fontSize: 14, fontWeight: 'bold', color: '#131921', marginBottom: 4 },
  link: { color: '#0066C0', fontSize: 14, lineHeight: 20 },
  terms: { fontSize: 14, lineHeight: 21, color: '#131921', marginTop: 18 },
  footerDivider: { height: 1, backgroundColor: '#E5E7EB', marginTop: 30 },
  footer: { fontSize: 11, color: '#565959', textAlign: 'center', marginTop: 18 },
});