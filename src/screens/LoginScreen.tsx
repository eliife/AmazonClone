import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearAuthError, loginUser } from '../redux/slices/authSlice';
import { emailHasAccount } from '../services/authService';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
type Step = 'email' | 'password' | 'new';

export default function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector(state => state.auth);
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigation.goBack();
    }
  }, [user, navigation]);

  const handleContinue = async () => {
    const trimmed = email.trim();
    if (!trimmed.includes('@') || !trimmed.includes('.')) {
      setLocalError('Geçerli bir e-posta adresi girin.');
      return;
    }
    setLocalError(null);
    dispatch(clearAuthError());
    setChecking(true);
    const exists = await emailHasAccount(trimmed);
    setChecking(false);
    setStep(exists === false ? 'new' : 'password');
  };

  const handleLogin = () => {
    if (!password) {
      setLocalError('Şifrenizi girin.');
      return;
    }
    setLocalError(null);
    dispatch(loginUser({ email, password }));
  };

  const showHelp = () => {
    Alert.alert(
      'Yardım',
      'Hesabınız yoksa e-postanızı girip devam edin, hesap oluşturmanız için yönlendirileceksiniz.',
    );
  };

  const goBackToEmail = () => {
    setPassword('');
    setLocalError(null);
    setStep('email');
  };

  const shownError = localError ?? error;
  const busy = checking || status === 'loading';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        {step === 'new' ? (
          <TouchableOpacity style={styles.headerLeft} onPress={goBackToEmail}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={styles.headerLeft}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelText}>İptal Et</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Amazon.com.tr</Text>
          </>
        )}
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {step === 'new' ? (
          <>
            <Text style={styles.title}>
              Görünüşe göre Amazon'da yenisiniz
            </Text>
            <View style={styles.emailRow}>
              <Text style={styles.emailText} numberOfLines={1}>
                {email.trim()}
              </Text>
              <TouchableOpacity onPress={goBackToEmail}>
                <Text style={styles.link}>Değiştir</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.paragraph}>
              E-postanızı kullanarak bir hesap oluşturalım
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                navigation.replace('Register', { email: email.trim() })
              }
            >
              <Text style={styles.buttonText}>Hesap oluşturmaya devam edin</Text>
            </TouchableOpacity>

            <View style={styles.dividerShort} />

            <Text style={styles.subtitle}>Zaten müşteri misiniz?</Text>
            <TouchableOpacity onPress={goBackToEmail}>
              <Text style={styles.link}>
                Başka bir e-posta ile giriş yapın
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.title}>Giriş yapın veya hesap oluşturun</Text>

            {step === 'email' ? (
              <>
                <Text style={styles.label}>E-posta adresinizi girin</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </>
            ) : (
              <>
                <View style={styles.emailRow}>
                  <Text style={styles.emailText} numberOfLines={1}>
                    {email.trim()}
                  </Text>
                  <TouchableOpacity onPress={goBackToEmail}>
                    <Text style={styles.link}>Değiştir</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.label}>Şifre</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoFocus
                />
              </>
            )}

            {shownError ? <Text style={styles.error}>{shownError}</Text> : null}

            {busy ? (
              <ActivityIndicator
                size="large"
                color="#F0B400"
                style={styles.loading}
              />
            ) : (
              <TouchableOpacity
                style={styles.button}
                onPress={step === 'email' ? handleContinue : handleLogin}
              >
                <Text style={styles.buttonText}>
                  {step === 'email' ? 'Devam et' : 'Giriş yap'}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity onPress={showHelp}>
              <Text style={styles.link}>Yardıma mı ihtiyacınız var?</Text>
            </TouchableOpacity>
          </>
        )}

        <View style={styles.divider} />
        <Text style={styles.footer}>© 1996-2026,Amazon.com, Inc. ya da bağlı şirketleri</Text>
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
  },
  backArrow: { fontSize: 24, color: '#131921' },
  cancelText: { fontSize: 14, color: '#131921' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#131921' },
  body: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 16 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#131921',
    marginTop: 8,
    marginBottom: 14,
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#131921',
    marginBottom: 6,
  },
  paragraph: { fontSize: 14, color: '#131921', marginBottom: 14 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#131921', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 3,
    height: 44,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#131921',
    marginBottom: 20,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  emailText: { fontSize: 15, color: '#131921', marginRight: 12, flexShrink: 1 },
  error: { color: '#C40000', marginBottom: 12 },
  button: {
    backgroundColor: '#F8D84A',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  buttonText: { fontSize: 15, color: '#131921' },
  loading: { height: 48, marginBottom: 18 },
  link: { color: '#0066C0', fontSize: 14, lineHeight: 20 },
  dividerShort: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 18 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginTop: 40 },
  footer: {
    fontSize: 11,
    color: '#565959',
    textAlign: 'center',
    marginTop: 18,
  },
});